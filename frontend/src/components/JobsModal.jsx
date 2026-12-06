import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { Briefcase, CheckCircle2, Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useAuth } from "@/context/AuthContext";
import { SuccessPanel, inputCls, labelCls } from "@/components/EnquiryForms";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const ROLES = ["Support Worker", "Registered Nurse", "Support Coordinator", "Other"];

export default function JobsModal({ open, initialTab, onOpenChange }) {
  const [tab, setTab] = useState(initialTab || "find");
  const [form, setForm] = useState({ full_name: "", email: "", phone: "", role_interest: "Support Worker", message: "" });
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    if (open) {
      setTab(initialTab || "find");
      setDone(false);
      if (user) setForm((f) => ({ ...f, full_name: f.full_name || user.name, email: f.email || user.email }));
    }
  }, [open, initialTab, user]);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      await axios.post(`${API}/jobs/register`, form);
      setDone(true);
      toast.success("Registration received — we'll be in touch about roles.");
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Something went wrong. Please email us instead.");
    } finally {
      setSending(false);
    }
  };

  const close = (v) => onOpenChange(v);

  return (
    <Dialog open={open} onOpenChange={close}>
      <DialogContent data-testid="jobs-modal" className="max-w-lg rounded-2xl border-teal-900/15 bg-porcelain p-0 overflow-hidden">
        <div className="bg-teal-800 px-7 py-6">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 font-serif text-2xl font-medium text-porcelain">
              <Briefcase className="h-5 w-5 text-brand-green" />
              Join the Elora Team
            </DialogTitle>
            <DialogDescription className="mt-1 text-sm leading-relaxed text-porcelain/70">
              Kind, skilled people make care feel like family. Find a role with us or register your interest.
            </DialogDescription>
          </DialogHeader>
        </div>

        <div className="px-7 py-6">
          <div className="flex w-full rounded-full border border-teal-900/15 bg-white p-1.5">
            {[
              { key: "find", label: "Find a Job", id: "jobs-find-tab" },
              { key: "register", label: "Register for Jobs", id: "jobs-register-tab" },
            ].map((t) => (
              <button
                key={t.key}
                data-testid={t.id}
                onClick={() => setTab(t.key)}
                className={`flex-1 rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                  tab === t.key ? "bg-teal-800 text-porcelain shadow" : "text-teal-900 hover:bg-teal-50"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {tab === "find" ? (
            <div className="mt-6" data-testid="jobs-find-panel">
              <h3 className="font-serif text-2xl text-teal-950">Roles we recruit for</h3>
              <ul className="mt-4 space-y-3">
                {["Support Workers — daily living, personal care & community access", "Registered Nurses — clinical care at home", "Support Coordinators — guiding NDIS journeys"].map((r) => (
                  <li key={r} className="flex items-start gap-3 rounded-2xl border border-teal-900/10 bg-white p-4 text-sm text-stone-700">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-green" />
                    {r}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm leading-relaxed text-stone-600">
                We're always looking for people with warm hearts and safe hands. New openings are shared with our
                registered candidates first — so register below, or email us at{" "}
                <a href="mailto:elorahealth1@gmail.com" className="font-semibold text-teal-700 hover:text-teal-800">
                  elorahealth1@gmail.com
                </a>
                .
              </p>
              <button
                data-testid="jobs-find-register-button"
                onClick={() => setTab("register")}
                className="mt-6 w-full rounded-full bg-teal-800 py-3 text-sm font-semibold text-porcelain transition hover:bg-teal-900 active:scale-[0.98]"
              >
                Register Your Interest
              </button>
            </div>
          ) : done ? (
            <div className="py-6">
              <SuccessPanel
                testId="jobs-register-success"
                name={form.full_name.split(" ")[0]}
                body="Thank you for registering your interest in joining Elora Health. Our team will keep your details on file and contact you when a suitable role opens."
              />
            </div>
          ) : (
            <form onSubmit={submit} className="mt-6 space-y-4" data-testid="jobs-register-form">
              <div>
                <label className={labelCls}>Your Name *</label>
                <input required data-testid="jobs-register-name-input" value={form.full_name} onChange={set("full_name")} className={inputCls} placeholder="e.g. Emma Walker" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelCls}>Email *</label>
                  <input required type="email" data-testid="jobs-register-email-input" value={form.email} onChange={set("email")} className={inputCls} placeholder="you@example.com" />
                </div>
                <div>
                  <label className={labelCls}>Phone *</label>
                  <input required type="tel" data-testid="jobs-register-phone-input" value={form.phone} onChange={set("phone")} className={inputCls} placeholder="e.g. 0412 345 678" />
                </div>
              </div>
              <div>
                <label className={labelCls}>Role of Interest *</label>
                <select data-testid="jobs-register-role-select" value={form.role_interest} onChange={set("role_interest")} className={inputCls}>
                  {ROLES.map((r) => (
                    <option key={r}>{r}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelCls}>Experience or message (optional)</label>
                <textarea rows={3} data-testid="jobs-register-message-input" value={form.message} onChange={set("message")} className={inputCls} placeholder="A line or two about your experience." />
              </div>
              <button
                type="submit"
                disabled={sending}
                data-testid="jobs-register-submit-button"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-teal-800 py-3 text-sm font-semibold text-porcelain transition hover:bg-teal-900 active:scale-[0.98] disabled:opacity-60"
              >
                {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCircle2 className="h-4 w-4" />}
                {sending ? "Sending…" : "Register for Jobs"}
              </button>
            </form>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
