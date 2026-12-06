import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { ArrowRight, FileText, Mail, Phone, PhoneCall } from "lucide-react";
import Reveal from "@/components/Reveal";
import Picture from "@/components/Picture";
import EnquiryDialog, { ENQUIRY_TYPES, EnquiryTypeCard } from "@/components/EnquiryDialog";
import { useCallbackModal } from "@/context/CallbackContext";
import { EMAIL, IMG, PHONE_DISPLAY, PHONE_HREF } from "@/data/site";

const cardCls =
  "group flex h-full w-full flex-col rounded-3xl border border-teal-900/10 bg-white p-8 text-left transition-shadow duration-300 hover:shadow-[0_18px_40px_rgba(22,62,60,0.1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700";

export default function Contact() {
  const [step, setStep] = useState(null);
  const { openCallback } = useCallbackModal();
  const { hash } = useLocation();

  useEffect(() => {
    if (hash === "#enquiry") setStep("choose");
  }, [hash]);

  const methods = [
    { icon: Phone, title: "Call Us", text: "Speak with our team directly.", detail: PHONE_DISPLAY, href: PHONE_HREF, testid: "contact-call-card" },
    { icon: Mail, title: "Email Us", text: "Send us your questions anytime.", detail: EMAIL, href: `mailto:${EMAIL}`, testid: "contact-email-card" },
    { icon: FileText, title: "Send an Enquiry", text: "Tell us what support you are looking for.", detail: "Choose your enquiry type", onClick: () => setStep("choose"), testid: "contact-enquiry-card" },
    { icon: PhoneCall, title: "Request a Callback", text: "Ask us to contact you at a convenient time.", detail: "Request a call", onClick: openCallback, testid: "contact-callback-card" },
  ];

  return (
    <main data-testid="contact-page">
      <section className="bg-linen/70 pt-[78px]">
        <div className="grid lg:min-h-[calc(100svh-78px)] lg:grid-cols-2">
          <Reveal className="flex flex-col justify-center px-5 py-16 sm:px-8 lg:px-14 xl:px-20">
            <p className="text-xs font-semibold uppercase tracking-widest2 text-teal-700">Contact Elora Health</p>
            <h1 className="mt-6 font-serif text-5xl font-medium leading-[1.06] text-teal-950 sm:text-6xl lg:text-7xl">
              We're here to help.
            </h1>
            <p className="mt-4 font-serif text-2xl italic text-teal-700 sm:text-3xl">Let's start a conversation.</p>
            <p className="mt-7 max-w-xl text-lg font-light leading-relaxed text-teal-900/80">
              Whether you are looking for support for yourself, a family member or someone you care for, we'd love to
              hear from you.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <button
                data-testid="contact-hero-enquiry-button"
                onClick={() => setStep("choose")}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-teal-800 px-7 py-3.5 text-sm font-semibold text-porcelain transition-colors hover:bg-teal-900 active:scale-[0.98]"
              >
                Send an Enquiry
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                data-testid="contact-hero-phone-link"
                href={PHONE_HREF}
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-brand-green px-7 py-3.5 text-sm font-semibold text-teal-900 transition-colors hover:bg-brand-green/20"
              >
                <Phone className="h-4 w-4" />
                {PHONE_DISPLAY}
              </a>
            </div>
          </Reveal>
          <div className="relative min-h-[320px]">
            <Picture src={IMG.reception} alt="A smiling Elora Health team member at the front desk" eager className="absolute inset-0 h-full w-full object-cover" />
          </div>
        </div>
      </section>

      <section className="bg-porcelain">
        <div className="mx-auto max-w-[2200px] px-5 py-20 sm:px-8 lg:px-14 xl:px-20 lg:py-24">
          <Reveal>
            <h2 className="font-serif text-4xl font-medium text-teal-950 sm:text-5xl">How would you like to connect?</h2>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {methods.map((m, i) => {
              const inner = (
                <>
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 transition-colors duration-300 group-hover:bg-teal-800">
                    <m.icon className="h-5 w-5 text-teal-700 transition-colors duration-300 group-hover:text-brand-green" />
                  </span>
                  <span className="mt-6 block font-serif text-2xl text-teal-950">{m.title}</span>
                  <span className="mt-2 block flex-1 text-sm leading-relaxed text-stone-600">{m.text}</span>
                  <span data-testid={`${m.testid}-detail`} className="mt-5 inline-flex items-center gap-2 break-all text-base font-semibold text-teal-800">
                    {m.detail}
                    {m.onClick && <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />}
                  </span>
                </>
              );
              return (
                <Reveal key={m.title} delay={i * 0.06} className="h-full">
                  {m.href ? (
                    <a href={m.href} data-testid={m.testid} className={cardCls}>{inner}</a>
                  ) : (
                    <button data-testid={m.testid} onClick={m.onClick} className={cardCls}>{inner}</button>
                  )}
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-linen/60">
        <div className="mx-auto max-w-[2200px] px-5 py-20 sm:px-8 lg:px-14 xl:px-20 lg:py-24">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest2 text-teal-700">Send an Enquiry</p>
            <h2 className="mt-5 font-serif text-4xl font-medium text-teal-950 sm:text-5xl">Who is this enquiry for?</h2>
            <p className="mt-5 text-lg font-light leading-relaxed text-teal-900/80">
              Choose the option that best describes your enquiry, and we'll guide you through the next steps.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {ENQUIRY_TYPES.map((t, i) => (
              <Reveal key={t.key} delay={i * 0.08} className="h-full">
                <EnquiryTypeCard type={t} onSelect={setStep} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <EnquiryDialog step={step} onStepChange={setStep} />
    </main>
  );
}
