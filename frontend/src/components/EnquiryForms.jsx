import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { CheckCircle2, Loader2 } from "lucide-react";
import { PHONE_DISPLAY } from "@/data/site";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export const inputCls =
  "w-full rounded-xl border border-teal-900/15 bg-white px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-teal-700 focus:ring-2 focus:ring-teal-700/20";
export const labelCls = "mb-1.5 block text-sm font-semibold text-teal-900";
const btnCls =
  "flex w-full items-center justify-center gap-2 rounded-full bg-teal-800 px-7 py-3.5 text-sm font-semibold text-porcelain transition-colors hover:bg-teal-900 active:scale-[0.98] disabled:opacity-60";

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export function SuccessPanel({ testId, name, body, onReset, resetLabel }) {
  return (
    <div data-testid={testId} className="py-6 text-center">
      <CheckCircle2 className="mx-auto h-12 w-12 text-brand-green" />
      <p className="mt-4 font-serif text-2xl text-teal-900">Thank you{name ? `, ${name}` : ""}!</p>
      <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-stone-600">{body}</p>
      {onReset ? (
        <button
          onClick={onReset}
          data-testid={`${testId}-again`}
          className="mt-6 rounded-full border border-teal-800/30 px-6 py-2.5 text-sm font-medium text-teal-900 transition-colors hover:bg-teal-50"
        >
          {resetLabel}
        </button>
      ) : null}
    </div>
  );
}

function Field({ field, prefix, value, onChange }) {
  const id = `${prefix}-${field.key}`;
  if (field.options)
    return (
      <fieldset>
        <legend className={labelCls}>{field.label}</legend>
        <div className="flex flex-wrap gap-2">
          {field.options.map((o) => (
            <label
              key={o.value}
              className={`cursor-pointer rounded-full border px-4 py-2 text-sm transition-colors focus-within:ring-2 focus-within:ring-teal-700/30 ${
                value === o.value
                  ? "border-teal-800 bg-teal-800 text-porcelain"
                  : "border-teal-900/20 bg-white text-teal-900 hover:bg-teal-50"
              }`}
            >
              <input
                type="radio"
                name={id}
                value={o.value}
                checked={value === o.value}
                onChange={onChange}
                data-testid={`${id}-${slug(o.value)}`}
                className="sr-only"
              />
              {o.label}
            </label>
          ))}
        </div>
      </fieldset>
    );
  const shared = { id, value, onChange, placeholder: field.placeholder, className: inputCls, "data-testid": `${id}-input` };
  return (
    <div>
      <label htmlFor={id} className={labelCls}>{field.label}</label>
      {field.type === "textarea" ? (
        <textarea rows={3} maxLength={2000} {...shared} />
      ) : (
        <input required type={field.type || "text"} {...shared} />
      )}
    </div>
  );
}

function EnquiryForm({ prefix, endpoint, initial, fields, submitLabel, successBody, againLabel }) {
  const [form, setForm] = useState(initial);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      await axios.post(`${API}/enquiries/${endpoint}`, form);
      setDone(true);
      toast.success("Thank you. We have received your details.");
    } catch (err) {
      const detail = err?.response?.data?.detail;
      toast.error(typeof detail === "string" ? detail : `Something went wrong. Please try again or call ${PHONE_DISPLAY}.`);
    } finally {
      setSending(false);
    }
  };

  if (done)
    return (
      <SuccessPanel
        testId={`${prefix}-success`}
        name={form.full_name.split(" ")[0]}
        body={successBody(form)}
        onReset={() => {
          setForm(initial);
          setDone(false);
        }}
        resetLabel={againLabel}
      />
    );

  return (
    <form onSubmit={submit} data-testid={`${prefix}-form`} className="space-y-5">
      {fields.map((f) => (
        <Field
          key={f.key}
          field={f}
          prefix={prefix}
          value={form[f.key]}
          onChange={(e) => setForm((s) => ({ ...s, [f.key]: e.target.value }))}
        />
      ))}
      <button type="submit" disabled={sending} data-testid={`${prefix}-submit-button`} className={btnCls}>
        {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
        {sending ? "Sending…" : submitLabel}
      </button>
    </form>
  );
}

const SUPPORT = [
  { value: "NDIS Support", label: "NDIS support" },
  { value: "DVA Support", label: "DVA support" },
];

export const ClientEnquiryForm = () => (
  <EnquiryForm
    prefix="client-enquiry"
    endpoint="client"
    initial={{ full_name: "", phone: "", support_needed: "NDIS Support", message: "" }}
    fields={[
      { key: "full_name", label: "Your name", placeholder: "Enter your name" },
      { key: "phone", label: "Your contact number", type: "tel", placeholder: "Enter your phone number" },
      { key: "support_needed", label: "What support do you need?", options: [...SUPPORT, { value: "Not sure", label: "Not sure" }] },
      { key: "message", label: "Your message (optional)", type: "textarea", placeholder: "Tell us how we can help..." },
    ]}
    submitLabel="Send Enquiry"
    againLabel="Send another enquiry"
    successBody={() => `We have received your enquiry and will be in touch soon. If it is urgent, please call ${PHONE_DISPLAY}.`}
  />
);

export const ProfessionalEnquiryForm = () => (
  <EnquiryForm
    prefix="prof-enquiry"
    endpoint="professional"
    initial={{ full_name: "", organisation: "", work_email: "", enquiry_type: "NDIS referral", message: "" }}
    fields={[
      { key: "full_name", label: "Your name", placeholder: "Full name" },
      { key: "organisation", label: "Organisation", placeholder: "Organisation name" },
      { key: "work_email", label: "Work email", type: "email", placeholder: "Your work email" },
      {
        key: "enquiry_type",
        label: "Type of enquiry",
        options: [
          { value: "NDIS referral", label: "NDIS referral" },
          { value: "DVA referral", label: "DVA referral" },
          { value: "Partnership", label: "Partnership opportunity" },
          { value: "General enquiry", label: "General enquiry" },
        ],
      },
      { key: "message", label: "Message (optional)", type: "textarea", placeholder: "How can we assist?" },
    ]}
    submitLabel="Submit Enquiry"
    againLabel="Submit another enquiry"
    successBody={(f) => `We have received your enquiry for ${f.organisation} and will reply to ${f.work_email} soon.`}
  />
);

export const CallbackForm = () => (
  <EnquiryForm
    prefix="callback"
    endpoint="callback"
    initial={{ full_name: "", phone: "", enquiry_about: "NDIS Support", best_time: "Anytime" }}
    fields={[
      { key: "full_name", label: "Your name", placeholder: "Enter your name" },
      { key: "phone", label: "Your phone number", type: "tel", placeholder: "Enter your contact number" },
      { key: "enquiry_about", label: "What is your enquiry about?", options: [...SUPPORT, { value: "General enquiry", label: "General enquiry" }] },
      { key: "best_time", label: "When would you prefer us to call?", options: ["Anytime", "Morning", "Afternoon"].map((v) => ({ value: v, label: v })) },
    ]}
    submitLabel="Request a Call Back"
    againLabel="Request another call back"
    successBody={(f) => `We have noted your preferred time as ${f.best_time.toLowerCase()} and will call you on ${f.phone}.`}
  />
);
