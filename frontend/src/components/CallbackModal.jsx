import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { CheckCircle2, Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { CALLBACK } from "@/constants/testIds";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const inputCls =
  "w-full rounded-xl border border-teal-900/15 bg-white px-4 py-3 text-sm text-ink outline-none transition focus:border-teal-700 focus:ring-2 focus:ring-teal-700/20";

export default function CallbackModal({ open, onOpenChange }) {
  const [form, setForm] = useState({ full_name: "", phone: "", email: "", enquiry_about: "NDIS Support", best_time: "Anytime" });
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      await axios.post(`${API}/enquiries/callback`, form);
      setDone(true);
      toast.success("Call back requested — we'll ring you soon.");
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Something went wrong. Please call us instead.");
    } finally {
      setSending(false);
    }
  };

  const close = (v) => {
    onOpenChange(v);
    if (!v) setTimeout(() => { setDone(false); setSending(false); }, 300);
  };

  return (
    <Dialog open={open} onOpenChange={close}>
      <DialogContent data-testid={CALLBACK.modal} className="max-w-md rounded-2xl border-teal-900/15 bg-porcelain p-0 overflow-hidden">
        <div className="bg-teal-800 px-7 py-6">
          <DialogHeader>
            <DialogTitle className="font-serif text-2xl font-medium text-porcelain">Request a Call Back</DialogTitle>
            <DialogDescription className="mt-1 text-sm leading-relaxed text-porcelain/70">
              Leave your details and preferred time — one of our care coordinators will ring you for an unhurried,
              obligation-free chat.
            </DialogDescription>
          </DialogHeader>
        </div>

        <div className="px-7 py-6">
          {done ? (
            <div data-testid={CALLBACK.success} className="py-6 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-brand-green" />
              <p className="mt-4 font-serif text-xl text-teal-900">Thank you!</p>
              <p className="mt-2 text-sm text-stone-600">
                We have received your request and will call you at your preferred time.
              </p>
              <button
                data-testid={CALLBACK.closeBtn}
                onClick={() => close(false)}
                className="mt-6 rounded-full bg-teal-800 px-6 py-2.5 text-sm font-medium text-porcelain transition hover:bg-teal-900"
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-teal-900">Your Name *</label>
                <input required data-testid={CALLBACK.nameInput} value={form.full_name} onChange={set("full_name")} className={inputCls} placeholder="e.g. Sarah Mitchell" />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-teal-900">Phone Number *</label>
                <input required type="tel" data-testid={CALLBACK.phoneInput} value={form.phone} onChange={set("phone")} className={inputCls} placeholder="e.g. 0412 345 678" />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-teal-900">Email (optional, for confirmation)</label>
                <input type="email" data-testid={CALLBACK.emailInput} value={form.email} onChange={set("email")} className={inputCls} placeholder="you@example.com" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-teal-900">Enquiry About *</label>
                  <select data-testid={CALLBACK.topicSelect} value={form.enquiry_about} onChange={set("enquiry_about")} className={inputCls}>
                    <option>NDIS Support</option>
                    <option>DVA Support</option>
                    <option>General enquiry</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-teal-900">Best Time *</label>
                  <select data-testid={CALLBACK.timeSelect} value={form.best_time} onChange={set("best_time")} className={inputCls}>
                    <option>Anytime</option>
                    <option>Morning</option>
                    <option>Afternoon</option>
                  </select>
                </div>
              </div>
              <button
                type="submit"
                disabled={sending}
                data-testid={CALLBACK.submitBtn}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-teal-800 py-3 text-sm font-semibold text-porcelain transition hover:bg-teal-900 active:scale-[0.98] disabled:opacity-60"
              >
                {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                {sending ? "Sending…" : "Request a Call Back"}
              </button>
            </form>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
