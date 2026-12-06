import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Loader2, UserRound } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { inputCls, labelCls } from "@/components/EnquiryForms";
import { formatApiError, useAuth } from "@/context/AuthContext";

const COPY = {
  login: { title: "Welcome back", text: "Log in to your Elora Health account.", submit: "Log In" },
  register: { title: "Create your account", text: "Join Elora Health in less than a minute.", submit: "Create Account" },
  forgot: { title: "Reset your password", text: "We'll email you a 6-digit code to reset it.", submit: "Email Me a Code" },
  reset: { title: "Choose a new password", text: "Enter the code we emailed you and a new password.", submit: "Save New Password" },
};

const EMPTY = { name: "", email: "", password: "", code: "" };
const linkCls = "font-semibold text-teal-700 underline-offset-4 transition-colors hover:text-teal-900 hover:underline";

export default function AuthModal({ open, initialMode, onOpenChange }) {
  const { login, register, requestReset, resetPassword } = useAuth();
  const [mode, setMode] = useState(initialMode);
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (open) {
      setMode(initialMode);
      setForm(EMPTY);
      setError("");
    }
  }, [open, initialMode]);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const go = (next) => {
    setMode(next);
    setError("");
  };

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      if (mode === "login") {
        await login({ email: form.email, password: form.password });
        toast.success("You're logged in.");
        onOpenChange(false);
      } else if (mode === "register") {
        await register({ name: form.name, email: form.email, password: form.password });
        toast.success("Your account is ready. Welcome to Elora Health.");
        onOpenChange(false);
      } else if (mode === "forgot") {
        await requestReset(form.email);
        toast.success("If an account exists for that email, a code is on its way.");
        setForm((f) => ({ ...f, password: "", code: "" }));
        go("reset");
      } else {
        await resetPassword({ email: form.email, code: form.code, new_password: form.password });
        toast.success("Password updated. Please log in.");
        setForm((f) => ({ ...f, password: "", code: "" }));
        go("login");
      }
    } catch (err) {
      setError(formatApiError(err));
    } finally {
      setBusy(false);
    }
  };

  const copy = COPY[mode];
  const showPassword = mode !== "forgot";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent data-testid="auth-modal" className="max-w-md overflow-hidden rounded-2xl border-teal-900/15 bg-porcelain p-0">
        <div className="bg-teal-800 px-7 py-6">
          <DialogHeader>
            <DialogTitle data-testid="auth-modal-title" className="flex items-center gap-2 font-serif text-2xl font-medium text-porcelain">
              <UserRound className="h-5 w-5 text-brand-green" />
              {copy.title}
            </DialogTitle>
            <DialogDescription className="mt-1 text-sm leading-relaxed text-porcelain/70">{copy.text}</DialogDescription>
          </DialogHeader>
        </div>

        <form onSubmit={submit} data-testid="auth-form" className="space-y-4 px-7 py-6">
          {mode === "register" && (
            <div>
              <label htmlFor="auth-name" className={labelCls}>Your Name *</label>
              <input id="auth-name" required maxLength={120} autoComplete="name" data-testid="auth-name-input" value={form.name} onChange={set("name")} className={inputCls} placeholder="e.g. Emma Walker" />
            </div>
          )}
          <div>
            <label htmlFor="auth-email" className={labelCls}>Email *</label>
            <input id="auth-email" required type="email" autoComplete="email" data-testid="auth-email-input" value={form.email} onChange={set("email")} className={inputCls} placeholder="you@example.com" />
          </div>
          {mode === "reset" && (
            <div>
              <label htmlFor="auth-code" className={labelCls}>6-digit Code *</label>
              <input id="auth-code" required inputMode="numeric" pattern="[0-9]{6}" maxLength={6} autoComplete="one-time-code" data-testid="auth-code-input" value={form.code} onChange={set("code")} className={inputCls} placeholder="123456" />
            </div>
          )}
          {showPassword && (
            <div>
              <label htmlFor="auth-password" className={labelCls}>{mode === "reset" ? "New Password *" : "Password *"}</label>
              <input
                id="auth-password"
                required
                type="password"
                minLength={mode === "login" ? undefined : 8}
                autoComplete={mode === "login" ? "current-password" : "new-password"}
                data-testid="auth-password-input"
                value={form.password}
                onChange={set("password")}
                className={inputCls}
                placeholder={mode === "login" ? "Your password" : "At least 8 characters"}
              />
            </div>
          )}

          {error && (
            <p role="alert" data-testid="auth-error" className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm text-red-800">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={busy}
            data-testid="auth-submit-button"
            className="flex w-full items-center justify-center gap-2 rounded-full bg-teal-800 py-3 text-sm font-semibold text-porcelain transition-colors hover:bg-teal-900 active:scale-[0.98] disabled:opacity-60"
          >
            {busy && <Loader2 className="h-4 w-4 animate-spin" />}
            {copy.submit}
          </button>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-sm text-stone-600">
            {mode === "login" ? (
              <>
                <button type="button" data-testid="auth-forgot-link" onClick={() => go("forgot")} className={linkCls}>
                  Forgot password?
                </button>
                <button type="button" data-testid="auth-switch-register" onClick={() => go("register")} className={linkCls}>
                  Create an account
                </button>
              </>
            ) : (
              <>
                <span>{mode === "register" ? "Already have an account?" : "Remembered it?"}</span>
                <button type="button" data-testid="auth-switch-login" onClick={() => go("login")} className={linkCls}>
                  Log in
                </button>
              </>
            )}
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
