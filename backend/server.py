import asyncio
import ipaddress
import logging
import os
import re
import uuid
from contextlib import suppress
from datetime import datetime, timezone
from html import escape
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse

import httpx
from dotenv import load_dotenv
from fastapi import FastAPI, APIRouter, HTTPException
from motor.motor_asyncio import AsyncIOMotorClient
from pymongo import ASCENDING, DESCENDING, IndexModel
from pydantic import BaseModel, Field
from starlette.middleware.cors import CORSMiddleware

from auth import create_auth_router

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / ".env")

mongo_url = os.environ["MONGO_URL"]
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ["DB_NAME"]]

INDEXES: dict[str, list[IndexModel]] = {
    "enquiries": [
        IndexModel([("created_at", DESCENDING)], name="created_at_desc"),
        IndexModel([("id", ASCENDING)], name="id", unique=True),
    ],
    "users": [IndexModel([("email", ASCENDING)], name="email", unique=True)],
    "password_reset_tokens": [IndexModel([("expires_at", ASCENDING)], name="expires_at_ttl", expireAfterSeconds=0)],
    "login_attempts": [
        IndexModel([("identifier", ASCENDING)], name="identifier"),
        IndexModel([("updated_at", ASCENDING)], name="updated_at_ttl", expireAfterSeconds=86400),
    ],
}


async def ensure_indexes() -> None:
    for collection, models in INDEXES.items():
        for model in models:
            try:
                await db[collection].create_indexes([model])
            except Exception as exc:
                logging.getLogger(__name__).error("ensure_indexes(%s): %s", collection, exc)


# Emergent managed email proxy (constant survives deployment)
EMAIL_BASE_URL = "https://integrations.emergentagent.com"
EMAIL_KEY = os.environ["EMERGENT_EMAIL_KEY"]
EMAIL_FROM_NAME = os.environ["EMAIL_FROM_NAME"]
EMAIL_REPLY_TO = os.environ.get("EMAIL_REPLY_TO")
BUSINESS_EMAIL = "elorahealth1@gmail.com"
BUSINESS_PHONE_DISPLAY = "+61 474 088 085"
BUSINESS_PHONE_TEL = "tel:+61474088085"
RESPONSE_TIME = "1 business day"

app = FastAPI()
api_router = APIRouter(prefix="/api")


# ---------- email guardrail gate (per playbook) ----------
_SHORTENERS = ("bit.ly", "tinyurl.com", "t.co", "is.gd", "cutt.ly", "goo.gl", "rebrand.ly")
_CRED_ASK = ("reply with your password", "reply with the code", "send your password", "cvv",
             "send us your password", "enter your password below", "confirm your card number",
             "your full card number", "seed phrase", "recovery phrase", "verify your card",
             "social security number", "confirm your bank details")
_HOSTISH = re.compile(r"\b(?:https?://)?((?:[a-z0-9-]+\.)+[a-z]{2,})", re.I)


def _host_ok(host: str) -> bool:
    if not host or "xn--" in host:
        return False
    try:
        ipaddress.ip_address(host)
        return False
    except ValueError:
        pass
    return not any(host == s or host.endswith("." + s) for s in _SHORTENERS)


def _same_site(shown: str, real: str) -> bool:
    return shown == real or real.endswith("." + shown) or shown.endswith("." + real)


class _EmailScan(HTMLParser):
    def __init__(self):
        super().__init__()
        self.tags, self.urls, self.anchors = set(), [], []
        self._href, self._text = None, []

    def handle_starttag(self, tag, attrs):
        self.tags.add(tag.lower())
        self.urls += [v for k, v in attrs if k.lower() in ("href", "src") and v]
        if tag.lower() == "a":
            self._href = dict((k.lower(), v) for k, v in attrs).get("href")
            self._text = []

    def handle_data(self, data):
        if self._href is not None:
            self._text.append(data)

    def handle_endtag(self, tag):
        if tag.lower() == "a" and self._href is not None:
            self.anchors.append((self._href, "".join(self._text)))
            self._href, self._text = None, []


def _assert_safe_email(subject: str, html: str) -> None:
    scan = _EmailScan()
    scan.feed(html)
    if scan.tags & {"form", "input", "textarea", "select"}:
        raise ValueError("No forms or input fields in email (G2)")
    body = f"{subject}\n{html}".lower()
    for p in _CRED_ASK:
        if p in body:
            raise ValueError(f"Email asks the recipient for credentials: {p!r} (G2)")
    for url in scan.urls:
        low = url.strip().lower()
        if low.startswith(("mailto:", "tel:", "cid:", "#")):
            continue
        if not low.startswith("https://"):
            raise ValueError(f"Email links/assets must be absolute https: {url!r} (G3)")
        host = urlparse(low).hostname or ""
        if not _host_ok(host) or urlparse(low).username is not None:
            raise ValueError(f"Shortened, numeric-host or credential-bearing URL: {url!r} (G3)")
    for href, text in scan.anchors:
        real = urlparse(href.strip().lower()).hostname or ""
        if not real:
            continue
        for m in _HOSTISH.finditer(text):
            if not _same_site(m.group(1).lower(), real):
                raise ValueError(f"Anchor text {m.group(1)!r} != real link host {real!r} (G3)")


async def send_email(*, to: str, subject: str, html: str, reply_to: str | None = None) -> str | None:
    _assert_safe_email(subject, html)
    payload = {"to": [to], "subject": subject, "html": html, "from_name": EMAIL_FROM_NAME}
    if reply_to or EMAIL_REPLY_TO:
        payload["contact_email"] = reply_to or EMAIL_REPLY_TO
    try:
        async with httpx.AsyncClient(timeout=30) as http:
            resp = await http.post(
                f"{EMAIL_BASE_URL}/api/v1/email/send",
                headers={"X-Email-Key": EMAIL_KEY},
                json=payload,
            )
        resp.raise_for_status()
        return resp.json().get("id")
    except httpx.HTTPStatusError as e:
        try:
            code = e.response.json().get("code", "")
        except ValueError:
            code = ""
        if code in ("insufficient_credits", "integration_disabled", "daily_limit_reached"):
            logger.warning(f"Email paused: {code} ({e.response.status_code})")
            raise HTTPException(status_code=503, detail="Email is temporarily unavailable")
        logger.error(f"Email send failed: {e.response.status_code} {e.response.text}")
        raise HTTPException(status_code=502, detail="Failed to send email")
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Email send error: {e}")
        raise HTTPException(status_code=500, detail="Failed to send email")


# ---------- email templates (server-side only; all user values escaped) ----------
_P = 'style="margin:0 0 12px 0;font-size:14px;color:#3d4a49;line-height:1.7;"'


def _shell(title: str, inner: str) -> str:
    return (
        '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" '
        'style="background:#F3EFEA;padding:32px 12px;font-family:Arial,Helvetica,sans-serif;">'
        '<tr><td align="center"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" '
        'style="max-width:560px;background:#ffffff;border-radius:14px;overflow:hidden;'
        'border:1px solid rgba(32,84,82,0.12);">'
        '<tr><td style="background:#205452;padding:22px 28px;">'
        '<span style="color:#FAF8F5;font-size:17px;font-weight:bold;">Elora Health</span><br/>'
        '<span style="color:#E6F0EE;font-size:12px;">Safe Hands. Kind Hearts.</span></td></tr>'
        f'<tr><td style="padding:28px 28px 8px 28px;"><h2 style="margin:0 0 14px 0;color:#163E3C;'
        f'font-size:18px;">{title}</h2>{inner}</td></tr>'
        '<tr><td style="padding:18px 28px 26px 28px;border-top:1px solid rgba(32,84,82,0.12);">'
        '<p style="margin:0;font-size:12px;color:#556563;line-height:1.7;">Elora Health Pty Ltd<br/>'
        '<a href="mailto:elorahealth1@gmail.com" style="color:#205452;">elorahealth1@gmail.com</a>'
        f' &bull; <a href="{BUSINESS_PHONE_TEL}" style="color:#205452;">{BUSINESS_PHONE_DISPLAY}</a><br/>'
        'Sent by Elora Health. We never ask for your password or card details by email.</p>'
        "</td></tr></table></td></tr></table>"
    )


def _sig() -> str:
    return (
        f'<p {_P}>Kind regards,<br/><strong>Elora Health Team</strong><br/>'
        f"Elora Health Pty Ltd<br/>{BUSINESS_PHONE_DISPLAY} | "
        f'<a href="mailto:elorahealth1@gmail.com" style="color:#205452;">elorahealth1@gmail.com</a><br/>'
        "Safe Hands. Kind Hearts.</p>"
    )


def _client_reply(name: str, support: str) -> str:
    inner = (
        f'<p {_P}>Dear {escape(name)},</p>'
        f'<p {_P}>Thank you for reaching out to Elora Health. We have received your enquiry about '
        f"{escape(support)} support.</p>"
        f'<p {_P}>A member of our team will contact you within {RESPONSE_TIME}. If your enquiry is urgent, '
        f'please call us on <a href="{BUSINESS_PHONE_TEL}" style="color:#205452;">{BUSINESS_PHONE_DISPLAY}</a>.</p>'
        f'<p {_P}>We understand that reaching out for support can take courage, and we are glad you have '
        f"contacted us.</p>" + _sig()
    )
    return _shell("Thank you for contacting Elora Health", inner)


def _professional_reply(name: str, organisation: str, enquiry_type: str) -> str:
    inner = (
        f'<p {_P}>Dear {escape(name)},</p>'
        f"<p {_P}>Thank you for contacting Elora Health regarding {escape(enquiry_type)}. "
        f'We have received your details for {escape(organisation)}.</p>'
        f"<p {_P}>Our team will review your enquiry and respond within {RESPONSE_TIME}. "
        f"If you need to share referral documents, please reply to this email with your secure file "
        f"or a suitable contact method.</p>"
        f'<p {_P}>We look forward to working with you.</p>' + _sig()
    )
    return _shell("Thank you for your referral enquiry | Elora Health", inner)


def _callback_reply(name: str, phone: str, best_time: str) -> str:
    inner = (
        f'<p {_P}>Dear {escape(name)},</p>'
        f"<p {_P}>Thank you for requesting a call back from Elora Health. We have noted your preferred "
        f'time as {escape(best_time)} and will call you on {escape(phone)}.</p>'
        f"<p {_P}>If you need to change your preferred time, please reply to this email or call us on "
        f'<a href="{BUSINESS_PHONE_TEL}" style="color:#205452;">{BUSINESS_PHONE_DISPLAY}</a>.</p>' + _sig()
    )
    return _shell("Your call back request | Elora Health", inner)


def _internal_notification(kind: str, name: str, contact: str, detail: str, message: str) -> str:
    inner = (
        f'<p {_P}>A new enquiry has been received through the Elora Health website.</p>'
        f'<p {_P}><strong>Name:</strong> {escape(name)}<br/>'
        f"<strong>Contact:</strong> {escape(contact)}<br/>"
        f"<strong>Type:</strong> {escape(kind)}<br/>"
        f"{detail}</p>"
        f'<p {_P}><strong>Message:</strong> {escape(message) if message else "—"}</p>'
        f'<p {_P}><strong>Action:</strong> Please respond within {RESPONSE_TIME}.</p>'
    )
    return _shell(f"New {kind} enquiry: {name}", inner)


def _job_reply(name: str, role: str) -> str:
    inner = (
        f'<p {_P}>Dear {escape(name)},</p>'
        f"<p {_P}>Thank you for registering your interest in joining the Elora Health team. We have noted "
        f"your interest in a {escape(role)} role.</p>"
        f"<p {_P}>Our team will keep your details on file and contact you when a suitable role becomes "
        f"available. If you would like to share your resume in the meantime, please reply to this email.</p>"
        + _sig()
    )
    return _shell("Thank you for registering your interest | Elora Health", inner)


def _reset_code_email(safe_name: str, code: str) -> str:
    inner = (
        f'<p {_P}>Dear {safe_name},</p>'
        f'<p {_P}>We received a request to reset the password for your Elora Health account. '
        f"Enter this code on the Elora Health website to choose a new password:</p>"
        f'<p style="margin:0 0 14px 0;font-size:28px;font-weight:bold;letter-spacing:6px;color:#163E3C;">{code}</p>'
        f'<p {_P}>The code expires in 15 minutes. If you did not ask for it, you can ignore this email '
        f"and your password will stay the same.</p>" + _sig()
    )
    return _shell("Your password reset code", inner)


# ---------- models ----------
class ClientEnquiryIn(BaseModel):
    full_name: str = Field(min_length=1, max_length=120)
    phone: str = Field(min_length=4, max_length=40)
    email: str | None = Field(default=None, max_length=160)
    support_needed: str
    message: str | None = Field(default=None, max_length=2000)


class ProfessionalEnquiryIn(BaseModel):
    full_name: str = Field(min_length=1, max_length=120)
    organisation: str = Field(min_length=1, max_length=160)
    work_email: str = Field(min_length=5, max_length=160)
    enquiry_type: str
    message: str | None = Field(default=None, max_length=2000)


class CallbackIn(BaseModel):
    full_name: str = Field(min_length=1, max_length=120)
    phone: str = Field(min_length=4, max_length=40)
    email: str | None = Field(default=None, max_length=160)
    enquiry_about: str
    best_time: str


class JobsRegisterIn(BaseModel):
    full_name: str = Field(min_length=1, max_length=120)
    email: str = Field(min_length=5, max_length=160)
    phone: str = Field(min_length=4, max_length=40)
    role_interest: str
    message: str | None = Field(default=None, max_length=2000)


EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")


def _check_email(email: str | None, field: str = "email") -> str | None:
    if email is None or email.strip() == "":
        return None
    email = email.strip()
    if not EMAIL_RE.match(email):
        raise HTTPException(status_code=400, detail=f"Please provide a valid {field}.")
    return email


def _now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


async def _notify(kind: str, name: str, contact: str, detail: str, message: str | None) -> None:
    subject = f"New {kind} enquiry: {name}"
    try:
        await send_email(
            to=BUSINESS_EMAIL,
            subject=subject,
            html=_internal_notification(kind, name, contact, detail, message or ""),
        )
    except Exception as exc:
        logger.warning("Internal notification failed (enquiry still saved): %s", exc)


# ---------- routes ----------
@api_router.get("/")
async def root():
    return {"status": "ok", "service": "Elora Health API"}


@api_router.post("/enquiries/client")
async def create_client_enquiry(input: ClientEnquiryIn):
    if input.support_needed not in ("NDIS Support", "DVA Support", "Not sure"):
        raise HTTPException(status_code=400, detail="Please choose the support you need.")
    email = _check_email(input.email)
    doc = {
        "id": str(uuid.uuid4()),
        "type": "client",
        "full_name": input.full_name.strip(),
        "phone": input.phone.strip(),
        "email": email,
        "support_needed": input.support_needed,
        "message": (input.message or "").strip(),
        "created_at": _now_iso(),
    }
    await db.enquiries.insert_one(doc)

    auto_sent = False
    if email:
        try:
            await send_email(
                to=email,
                subject="Thank you for contacting Elora Health",
                html=_client_reply(doc["full_name"], input.support_needed.replace(" Support", "")),
            )
            auto_sent = True
        except Exception as exc:
            logger.warning("Client auto-reply failed (enquiry still saved): %s", exc)

    await _notify(
        "Client",
        doc["full_name"],
        f"{doc['phone']}" + (f" | {email}" if email else ""),
        f"Support needed: {input.support_needed}",
        doc["message"],
    )
    return {"status": "success", "id": doc["id"], "auto_reply_sent": auto_sent}


@api_router.post("/enquiries/professional")
async def create_professional_enquiry(input: ProfessionalEnquiryIn):
    if input.enquiry_type not in ("NDIS referral", "DVA referral", "Partnership", "General enquiry"):
        raise HTTPException(status_code=400, detail="Please choose an enquiry type.")
    email = _check_email(input.work_email, "work email")
    doc = {
        "id": str(uuid.uuid4()),
        "type": "professional",
        "full_name": input.full_name.strip(),
        "organisation": input.organisation.strip(),
        "work_email": email,
        "enquiry_type": input.enquiry_type,
        "message": (input.message or "").strip(),
        "created_at": _now_iso(),
    }
    await db.enquiries.insert_one(doc)

    auto_sent = False
    try:
        await send_email(
            to=email,
            subject="Thank you for your referral enquiry | Elora Health",
            html=_professional_reply(doc["full_name"], doc["organisation"], input.enquiry_type),
        )
        auto_sent = True
    except Exception as exc:
        logger.warning("Professional auto-reply failed (enquiry still saved): %s", exc)

    await _notify(
        "Professional",
        doc["full_name"],
        f"{email} | {doc['organisation']}",
        f"Enquiry type: {input.enquiry_type}",
        doc["message"],
    )
    return {"status": "success", "id": doc["id"], "auto_reply_sent": auto_sent}


@api_router.post("/enquiries/callback")
async def create_callback_request(input: CallbackIn):
    if input.enquiry_about not in ("NDIS Support", "DVA Support", "General enquiry"):
        raise HTTPException(status_code=400, detail="Please choose what your enquiry is about.")
    if input.best_time not in ("Anytime", "Morning", "Afternoon"):
        raise HTTPException(status_code=400, detail="Please choose a preferred call time.")
    email = _check_email(input.email)
    doc = {
        "id": str(uuid.uuid4()),
        "type": "callback",
        "full_name": input.full_name.strip(),
        "phone": input.phone.strip(),
        "email": email,
        "enquiry_about": input.enquiry_about,
        "best_time": input.best_time,
        "created_at": _now_iso(),
    }
    await db.enquiries.insert_one(doc)

    auto_sent = False
    if email:
        try:
            await send_email(
                to=email,
                subject="Your call back request | Elora Health",
                html=_callback_reply(doc["full_name"], doc["phone"], input.best_time),
            )
            auto_sent = True
        except Exception as exc:
            logger.warning("Callback auto-reply failed (enquiry still saved): %s", exc)

    await _notify(
        "Call back",
        doc["full_name"],
        doc["phone"] + (f" | {email}" if email else ""),
        f"About: {input.enquiry_about} | Preferred time: {input.best_time}",
        None,
    )
    return {"status": "success", "id": doc["id"], "auto_reply_sent": auto_sent}


@api_router.post("/jobs/register")
async def register_job_interest(input: JobsRegisterIn):
    if input.role_interest not in ("Support Worker", "Registered Nurse", "Support Coordinator", "Other"):
        raise HTTPException(status_code=400, detail="Please choose a role.")
    email = _check_email(input.email, "email")
    doc = {
        "id": str(uuid.uuid4()),
        "type": "job",
        "full_name": input.full_name.strip(),
        "email": email,
        "phone": input.phone.strip(),
        "role_interest": input.role_interest,
        "message": (input.message or "").strip(),
        "created_at": _now_iso(),
    }
    await db.enquiries.insert_one(doc)

    auto_sent = False
    try:
        await send_email(
            to=email,
            subject="Thank you for registering your interest | Elora Health",
            html=_job_reply(doc["full_name"], input.role_interest),
        )
        auto_sent = True
    except Exception as exc:
        logger.warning("Job registration auto-reply failed (registration still saved): %s", exc)

    await _notify(
        "Job registration",
        doc["full_name"],
        f"{email} | {doc['phone']}",
        f"Role interest: {input.role_interest}",
        doc["message"],
    )
    return {"status": "success", "id": doc["id"], "auto_reply_sent": auto_sent}


api_router.include_router(create_auth_router(db, send_email, _reset_code_email))
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get("CORS_ORIGINS", "*").split(","),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s",
)
logger = logging.getLogger(__name__)


@app.on_event("startup")
async def start_index_build():
    app.state.index_task = asyncio.create_task(ensure_indexes())


@app.on_event("shutdown")
async def shutdown_db_client():
    app.state.index_task.cancel()
    with suppress(asyncio.CancelledError):
        await app.state.index_task
    client.close()
