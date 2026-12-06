import hashlib
import logging
import os
import re
import secrets
from datetime import datetime, timedelta, timezone
from html import escape

import bcrypt
import jwt
from bson import ObjectId
from fastapi import APIRouter, HTTPException, Request, Response
from pydantic import BaseModel, Field
from pymongo.errors import DuplicateKeyError

logger = logging.getLogger(__name__)

JWT_ALGORITHM = "HS256"
ACCESS_MAX_AGE = 900
REFRESH_MAX_AGE = 604800
MAX_FAILED_LOGINS = 5
LOCKOUT = timedelta(minutes=15)
RESET_CODE_TTL = timedelta(minutes=15)
RESET_RESEND_WAIT = timedelta(seconds=60)
MAX_RESET_ATTEMPTS = 5
EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")
INVALID_RESET = "That code is incorrect or has expired. Please request a new one."


class RegisterIn(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    email: str = Field(min_length=5, max_length=160)
    password: str = Field(min_length=8, max_length=128)


class LoginIn(BaseModel):
    email: str = Field(min_length=5, max_length=160)
    password: str = Field(min_length=1, max_length=128)


class ForgotIn(BaseModel):
    email: str = Field(min_length=5, max_length=160)


class ResetIn(BaseModel):
    email: str = Field(min_length=5, max_length=160)
    code: str = Field(min_length=6, max_length=6)
    new_password: str = Field(min_length=8, max_length=128)


def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")


def verify_password(plain_password: str, hashed_password: str) -> bool:
    return bcrypt.checkpw(plain_password.encode("utf-8"), hashed_password.encode("utf-8"))


def get_jwt_secret() -> str:
    return os.environ["JWT_SECRET"]


def _now() -> datetime:
    return datetime.now(timezone.utc)


def create_access_token(user_id: str, email: str) -> str:
    payload = {"sub": user_id, "email": email, "exp": _now() + timedelta(seconds=ACCESS_MAX_AGE), "type": "access"}
    return jwt.encode(payload, get_jwt_secret(), algorithm=JWT_ALGORITHM)


def create_refresh_token(user_id: str) -> str:
    payload = {"sub": user_id, "exp": _now() + timedelta(seconds=REFRESH_MAX_AGE), "type": "refresh"}
    return jwt.encode(payload, get_jwt_secret(), algorithm=JWT_ALGORITHM)


def _set_cookie(response: Response, key: str, value: str, max_age: int) -> None:
    # The site and its API share one origin, so "lax" keeps the cookies out of cross-site requests.
    response.set_cookie(key=key, value=value, httponly=True, secure=True, samesite="lax", max_age=max_age, path="/")


def _set_session(response: Response, user: dict) -> None:
    user_id = str(user["_id"])
    _set_cookie(response, "access_token", create_access_token(user_id, user["email"]), ACCESS_MAX_AGE)
    _set_cookie(response, "refresh_token", create_refresh_token(user_id), REFRESH_MAX_AGE)


def _public(user: dict) -> dict:
    return {"id": str(user["_id"]), "email": user["email"], "name": user["name"]}


def _email(value: str) -> str:
    email = value.strip().lower()
    if not EMAIL_RE.match(email):
        raise HTTPException(status_code=400, detail="Please provide a valid email address.")
    return email


def _decode(token: str | None, expected_type: str) -> dict:
    if not token:
        raise HTTPException(status_code=401, detail="Not authenticated")
    try:
        payload = jwt.decode(token, get_jwt_secret(), algorithms=[JWT_ALGORITHM])
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expired")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid token")
    if payload.get("type") != expected_type:
        raise HTTPException(status_code=401, detail="Invalid token type")
    return payload


def _hash_code(code: str) -> str:
    return hashlib.sha256(code.encode("utf-8")).hexdigest()


def create_auth_router(db, send_email, reset_email_html) -> APIRouter:
    router = APIRouter(prefix="/auth")

    async def _user_from_payload(payload: dict) -> dict:
        user = await db.users.find_one({"_id": ObjectId(payload["sub"])})
        if not user:
            raise HTTPException(status_code=401, detail="User not found")
        return user

    @router.post("/register")
    async def register(input: RegisterIn, response: Response):
        email = _email(input.email)
        doc = {
            "email": email,
            "name": input.name.strip(),
            "password_hash": hash_password(input.password),
            "created_at": _now(),
        }
        try:
            result = await db.users.insert_one(doc)
        except DuplicateKeyError:
            raise HTTPException(status_code=400, detail="An account with this email already exists. Please log in.")
        doc["_id"] = result.inserted_id
        _set_session(response, doc)
        return _public(doc)

    @router.post("/login")
    async def login(input: LoginIn, request: Request, response: Response):
        email = _email(input.email)
        ip = request.headers.get("x-forwarded-for", "").split(",")[0].strip() or (
            request.client.host if request.client else "unknown"
        )
        identifier = f"{ip}:{email}"
        if await db.login_attempts.find_one({"identifier": identifier, "locked_until": {"$gt": _now()}}):
            raise HTTPException(status_code=429, detail="Too many failed attempts. Please try again in 15 minutes.")

        user = await db.users.find_one({"email": email})
        if not user or not verify_password(input.password, user["password_hash"]):
            attempt = await db.login_attempts.find_one_and_update(
                {"identifier": identifier},
                {"$inc": {"count": 1}, "$set": {"updated_at": _now()}},
                upsert=True,
                return_document=True,
            )
            if attempt["count"] >= MAX_FAILED_LOGINS:
                await db.login_attempts.update_one(
                    {"identifier": identifier}, {"$set": {"count": 0, "locked_until": _now() + LOCKOUT}}
                )
            raise HTTPException(status_code=401, detail="Incorrect email or password.")

        await db.login_attempts.update_one({"identifier": identifier}, {"$set": {"count": 0, "locked_until": None}})
        _set_session(response, user)
        return _public(user)

    @router.post("/logout")
    async def logout(response: Response):
        response.delete_cookie("access_token", path="/")
        response.delete_cookie("refresh_token", path="/")
        return {"status": "success"}

    @router.get("/me")
    async def me(request: Request):
        token = request.cookies.get("access_token")
        if not token:
            header = request.headers.get("Authorization", "")
            if header.startswith("Bearer "):
                token = header[7:]
        return _public(await _user_from_payload(_decode(token, "access")))

    @router.get("/session")
    async def session(request: Request, response: Response):
        """Signed-in user or null. Never 401s, so signed-out visitors cause no console errors."""
        try:
            return {"user": _public(await _user_from_payload(_decode(request.cookies.get("access_token"), "access")))}
        except HTTPException:
            pass
        try:
            user = await _user_from_payload(_decode(request.cookies.get("refresh_token"), "refresh"))
        except HTTPException:
            return {"user": None}
        _set_cookie(response, "access_token", create_access_token(str(user["_id"]), user["email"]), ACCESS_MAX_AGE)
        return {"user": _public(user)}

    @router.post("/refresh")
    async def refresh(request: Request, response: Response):
        user = await _user_from_payload(_decode(request.cookies.get("refresh_token"), "refresh"))
        _set_cookie(response, "access_token", create_access_token(str(user["_id"]), user["email"]), ACCESS_MAX_AGE)
        return _public(user)

    @router.post("/forgot-password")
    async def forgot_password(input: ForgotIn):
        email = _email(input.email)
        generic = {"status": "success", "detail": "If an account exists for that email, a reset code has been sent."}
        user = await db.users.find_one({"email": email})
        if not user:
            return generic
        if await db.password_reset_tokens.find_one({"email": email, "created_at": {"$gt": _now() - RESET_RESEND_WAIT}}):
            return generic
        code = f"{secrets.randbelow(1_000_000):06d}"
        await db.password_reset_tokens.update_many({"email": email, "used": False}, {"$set": {"used": True}})
        await db.password_reset_tokens.insert_one({
            "email": email,
            "code_hash": _hash_code(code),
            "attempts": 0,
            "used": False,
            "created_at": _now(),
            "expires_at": _now() + RESET_CODE_TTL,
        })
        try:
            await send_email(
                to=email,
                subject="Your Elora Health password reset code",
                html=reset_email_html(escape(user["name"]), code),
            )
        except Exception as exc:
            logger.warning("Password reset email failed: %s", exc)
        return generic

    @router.post("/reset-password")
    async def reset_password(input: ResetIn):
        email = _email(input.email)
        record = await db.password_reset_tokens.find_one({"email": email, "used": False, "expires_at": {"$gt": _now()}})
        if not record or record["attempts"] >= MAX_RESET_ATTEMPTS:
            raise HTTPException(status_code=400, detail=INVALID_RESET)
        if not secrets.compare_digest(record["code_hash"], _hash_code(input.code.strip())):
            await db.password_reset_tokens.update_one({"_id": record["_id"]}, {"$inc": {"attempts": 1}})
            raise HTTPException(status_code=400, detail=INVALID_RESET)
        await db.users.update_one({"email": email}, {"$set": {"password_hash": hash_password(input.new_password)}})
        await db.password_reset_tokens.update_one({"_id": record["_id"]}, {"$set": {"used": True}})
        await db.login_attempts.update_many(
            {"identifier": {"$regex": f":{re.escape(email)}$"}}, {"$set": {"count": 0, "locked_until": None}}
        )
        return {"status": "success"}

    return router
