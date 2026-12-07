import { ArrowLeft, ArrowRight } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ClientEnquiryForm, ProfessionalEnquiryForm } from "@/components/EnquiryForms";
import { IMG } from "@/data/site";
import Picture from "@/components/Picture";

export const ENQUIRY_TYPES = [
  {
    key: "client",
    title: "For Clients & Families",
    text: "Looking for support for yourself, a family member or someone you care for?",
    cta: "Client Enquiry",
    img: IMG.kindHearts,
    alt: "A support worker and an older woman laughing together",
    heading: "How can we help you?",
    sub: "We'd love to hear from you. Leave your details and we'll get in touch.",
    Form: ClientEnquiryForm,
  },
  {
    key: "professional",
    title: "For Professionals",
    text: "Are you a support coordinator, healthcare professional or organisation looking to make a referral?",
    cta: "Professional Enquiry",
    img: IMG.coordination,
    alt: "A coordinator talking with a young man at a dining table",
    heading: "Let's work together.",
    sub: "Thank you for connecting with Elora Health. Please leave your details below.",
    Form: ProfessionalEnquiryForm,
  },
];

export function EnquiryTypeCard({ type, onSelect, compact = false }) {
  return (
    <button
      data-testid={`enquiry-type-${type.key}`}
      onClick={() => onSelect(type.key)}
      className="group flex h-full w-full flex-col overflow-hidden rounded-3xl border border-teal-900/10 bg-white text-left transition-shadow duration-300 hover:shadow-[0_18px_40px_rgba(22,62,60,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700"
    >
      <span className={`relative block h-0 w-full overflow-hidden ${compact ? "pb-[56.25%]" : "pb-[50%]"}`}>
        <Picture src={type.img} alt={type.alt} sizes="(min-width: 1024px) 40vw, 100vw" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
      </span>
      <span className={`flex flex-1 flex-col ${compact ? "p-5" : "p-8"}`}>
        <span className={`font-serif text-teal-950 ${compact ? "text-xl" : "text-3xl"}`}>{type.title}</span>
        <span className="mt-2 flex-1 text-sm leading-relaxed text-stone-600">{type.text}</span>
        <span className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-teal-800 px-5 py-2.5 text-sm font-semibold text-porcelain transition-colors group-hover:bg-teal-900">
          {type.cta}
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </span>
      </span>
    </button>
  );
}

// step: null (closed) | "choose" | "client" | "professional"
export default function EnquiryDialog({ step, onStepChange }) {
  const type = ENQUIRY_TYPES.find((t) => t.key === step);
  return (
    <Dialog open={step !== null} onOpenChange={(open) => !open && onStepChange(null)}>
      <DialogContent
        data-testid="enquiry-dialog"
        data-lenis-prevent
        className={`max-h-[92svh] overflow-y-auto rounded-2xl border-teal-900/15 bg-porcelain p-0 ${type ? "max-w-lg" : "max-w-3xl"}`}
      >
        <div className="bg-teal-800 px-7 py-6">
          <DialogHeader>
            <DialogTitle data-testid="enquiry-dialog-title" className="font-serif text-2xl font-medium text-porcelain">
              {type ? type.heading : "Send an Enquiry"}
            </DialogTitle>
            <DialogDescription className="mt-1 text-sm leading-relaxed text-porcelain/75">
              {type ? type.sub : "Choose the option that best describes your enquiry, and we'll guide you through the next steps."}
            </DialogDescription>
          </DialogHeader>
        </div>
        <div className="px-7 py-6">
          {type ? (
            <>
              <button
                data-testid="enquiry-back-button"
                onClick={() => onStepChange("choose")}
                className="mb-5 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 transition-colors hover:text-teal-900"
              >
                <ArrowLeft className="h-4 w-4" />
                Change enquiry type
              </button>
              <type.Form />
            </>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2">
              {ENQUIRY_TYPES.map((t) => (
                <EnquiryTypeCard key={t.key} type={t} onSelect={onStepChange} compact />
              ))}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
