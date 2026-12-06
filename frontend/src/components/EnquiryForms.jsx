import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { CheckCircle2, Loader2 } from "lucide-react";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export const inputCls =
  "w-full rounded-xl border border-teal-900/15 bg-white px-4 py-3 text-sm text-ink outline-none transition focus:border-teal-700 focus:ring-2 focus:ring-teal-700/20";
export const labelCls = "mb-1.5 block text-xs font-semibold text-teal-900";
const btnCls =
  "inline-flex items-center justify-center gap-2 rounded-full bg-teal-800 px-7 py-3 text-sm font-semibold text-porcelain transition hover:bg-teal-900 active:scale-[0.98] disabled:opacity-60";

export function SuccessPanel({ testId, name, title, body, onReset, resetLabel }) {
  return (
    <div data-testid={testId} className="py-6 text-center">
      <CheckCircle2 className="mx-auto h-12 w-12 text-brand-green" />
      <p className="mt-4 font-serif text-2xl text-teal-900">Thank you{name ? `, ${name}` : ""}!</p>
      <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-stone-600">{body}</p>
      {onReset ? (
        <button
          onClick={onReset}
          data-testid={`${testId}-again`}
          className="mt-6 rounded-full border border-teal-800/30 px-6 py-2.5 text-sm font-medium text-teal-900 transition hover:bg-teal-50"
        >
          {resetLabel}
        </button>
      ) : null}
    </div>
  );
}

export function ClientEnquiryForm({ ids }) {
  const [form, setForm] = useState({ full_name: "", phone: "", email: "", support_needed: "NDIS Support", message: "" });
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      await axios.post(`${API}/enquiries/client`, form);
      setDone(true);
      toast.success("Enquiry received — we'll be in touch within one business day.");
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Something went wrong. Please try again or call us.");
    } finally {
      setSending(false);
    }
  };

  if (done)
    return (
      <SuccessPanel
        testId={ids.success}
        name={form.full_name.split(" ")[0]}
        body="We have received your enquiry and a member of our team will contact you within one business day. If it's urgent, please call +61 474 088 085."
        onReset={() => { setDone(false); setSending(false); }}
        resetLabel="Send another enquiry"
      />
    );

  return (
    <form id="client-enquiry" onSubmit={submit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelCls}>Your Name *</label>
          <input required data-testid={ids.name} value={form.full_name} onChange={set("full_name")} className={inputCls} placeholder="e.g. Sarah Mitchell" />
        </div>
        <div>
          <label className={labelCls}>Contact Number *</label>
          <input required type="tel" data-testid={ids.phone} value={form.phone} onChange={set("phone")} className={inputCls} placeholder="e.g. 0412 345 678" />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelCls}>Email (optional — for our confirmation reply)</label>
          <input type="email" data-testid={ids.email} value={form.email} onChange={set("email")} className={inputCls} placeholder="you@example.com" />
        </div>
        <div>
          <label className={labelCls}>What support do you need? *</label>
          <select data-testid={ids.support} value={form.support_needed} onChange={set("support_needed")} className={inputCls}>
            <option>NDIS Support</option>
            <option>DVA Support</option>
            <option>Not sure</option>
          </select>
        </div>
      </div>
      <div>
        <label className={labelCls}>Your message (optional)</label>
        <textarea rows={4} data-testid={ids.message} value={form.message} onChange={set("message")} className={inputCls} placeholder="Tell us a little about your situation — whatever feels comfortable." />
      </div>
      <button type="submit" disabled={sending} data-testid={ids.submit} className={btnCls}>
        {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
        {sending ? "Sending…" : "Send Enquiry"}
      </button>
    </form>
  );
}

export function ProfessionalEnquiryForm({ ids }) {
  const [form, setForm] = useState({ full_name: "", organisation: "", work_email: "", enquiry_type: "NDIS referral", message: "" });
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      await axios.post(`${API}/enquiries/professional`, form);
      setDone(true);
      toast.success("Referral enquiry received — we'll respond within one business day.");
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Something went wrong. Please try again or email us.");
    } finally {
      setSending(false);
    }
  };

  if (done)
    return (
      <SuccessPanel
        testId={ids.success}
        name={form.full_name.split(" ")[0]}
        body={`We have received your ${form.enquiry_type.toLowerCase()} for ${form.organisation}. Our team will review it and respond within one business day.`}
        onReset={() => { setDone(false); setSending(false); }}
        resetLabel="Submit another enquiry"
      />
    );

  return (
    <form id="professional-enquiry" onSubmit={submit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelCls}>Your Name *</label>
          <input required data-testid={ids.name} value={form.full_name} onChange={set("full_name")} className={inputCls} placeholder="e.g. David Okafor" />
        </div>
        <div>
          <label className={labelCls}>Organisation *</label>
          <input required data-testid={ids.org} value={form.organisation} onChange={set("organisation")} className={inputCls} placeholder="e.g. Northside Community Care" />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelCls}>Work Email *</label>
          <input required type="email" data-testid={ids.email} value={form.work_email} onChange={set("work_email")} className={inputCls} placeholder="name@organisation.com.au" />
        </div>
        <div>
          <label className={labelCls}>Enquiry Type *</label>
          <select data-testid={ids.type} value={form.enquiry_type} onChange={set("enquiry_type")} className={inputCls}>
            <option>NDIS referral</option>
            <option>DVA referral</option>
            <option>Partnership</option>
            <option>General enquiry</option>
          </select>
        </div>
      </div>
      <div>
        <label className={labelCls}>Message (optional)</label>
        <textarea rows={4} data-testid={ids.message} value={form.message} onChange={set("message")} className={inputCls} placeholder="Referral details, availability, or anything we should know." />
      </div>
      <button type="submit" disabled={sending} data-testid={ids.submit} className={btnCls}>
        {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
        {sending ? "Sending…" : "Submit Enquiry"}
      </button>
    </form>
  );
}

export function CallbackForm({ ids }) {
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
      toast.success("Call back requested — we'll ring you at your preferred time.");
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Something went wrong. Please try again or call us.");
    } finally {
      setSending(false);
    }
  };

  if (done)
    return (
      <SuccessPanel
        testId={ids.success}
        name={form.full_name.split(" ")[0]}
        body={`We have noted your preferred time as ${form.best_time.toLowerCase()} and will call you on ${form.phone}.`}
        onReset={() => { setDone(false); setSending(false); }}
        resetLabel="Request another call back"
      />
    );

  return (
    <form id="callback-form" onSubmit={submit} className="space-y-4">
      <div>
        <label className={labelCls}>Your Name *</label>
        <input required data-testid={ids.name} value={form.full_name} onChange={set("full_name")} className={inputCls} placeholder="e.g. Sarah Mitchell" />
      </div>
      <div>
        <label className={labelCls}>Phone Number *</label>
        <input required type="tel" data-testid={ids.phone} value={form.phone} onChange={set("phone")} className={inputCls} placeholder="e.g. 0412 345 678" />
      </div>
      <div>
        <label className={labelCls}>Email (optional — for our confirmation reply)</label>
        <input type="email" data-testid={ids.email} value={form.email} onChange={set("email")} className={inputCls} placeholder="you@example.com" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelCls}>Enquiry About *</label>
          <select data-testid={ids.topic} value={form.enquiry_about} onChange={set("enquiry_about")} className={inputCls}>
            <option>NDIS Support</option>
            <option>DVA Support</option>
            <option>General enquiry</option>
          </select>
        </div>
        <div>
          <label className={labelCls}>Best Time to Call *</label>
          <select data-testid={ids.time} value={form.best_time} onChange={set("best_time")} className={inputCls}>
            <option>Anytime</option>
            <option>Morning</option>
            <option>Afternoon</option>
          </select>
        </div>
      </div>
      <button type="submit" disabled={sending} data-testid={ids.submit} className={btnCls}>
        {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
        {sending ? "Sending…" : "Request a Call Back"}
      </button>
    </form>
  );
}
