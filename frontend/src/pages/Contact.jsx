import { useState } from "react";
import { Mail, PhoneCall, FileText, Phone } from "lucide-react";
import Reveal from "@/components/Reveal";
import { CallbackForm, ClientEnquiryForm, ProfessionalEnquiryForm } from "@/components/EnquiryForms";
import { CONTACT } from "@/constants/testIds";

const clientIds = {
  name: CONTACT.clientName,
  phone: CONTACT.clientPhone,
  email: CONTACT.clientEmail,
  support: CONTACT.clientSupport,
  message: CONTACT.clientMessage,
  submit: CONTACT.clientSubmit,
  success: CONTACT.clientSuccess,
};

const profIds = {
  name: CONTACT.profName,
  org: CONTACT.profOrg,
  email: CONTACT.profEmail,
  type: CONTACT.profType,
  message: CONTACT.profMessage,
  submit: CONTACT.profSubmit,
  success: CONTACT.profSuccess,
};

const callbackIds = {
  name: CONTACT.callbackName,
  phone: CONTACT.callbackPhone,
  email: CONTACT.callbackEmail,
  topic: CONTACT.callbackTopic,
  time: CONTACT.callbackTime,
  submit: CONTACT.callbackSubmit,
  success: CONTACT.callbackSuccess,
};

const METHODS = [
  {
    icon: Phone,
    title: "Call Us",
    detail: "+61 474 088 085",
    sub: "A friendly voice, ready to listen",
    href: "tel:+61474088085",
    testid: CONTACT.callCard,
  },
  {
    icon: Mail,
    title: "Email Us",
    detail: "elorahealth1@gmail.com",
    sub: "We reply within one business day",
    href: "mailto:elorahealth1@gmail.com",
    testid: CONTACT.emailCard,
  },
  {
    icon: FileText,
    title: "Send an Enquiry",
    detail: "Client or professional",
    sub: "Choose your pathway below",
    action: "enquiry",
    testid: CONTACT.enquiryCard,
  },
  {
    icon: PhoneCall,
    title: "Request a Call Back",
    detail: "At a time that suits you",
    sub: "Unhurried, obligation-free chat",
    action: "callback",
    testid: CONTACT.callbackCard,
  },
];

export default function Contact() {
  const [tab, setTab] = useState("client");

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <main data-testid="contact-page">
      {/* Hero band */}
      <section className="relative overflow-hidden bg-linen/70 pt-36 pb-20 lg:pt-44 lg:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-widest2 text-teal-700">Contact</p>
            <h1 className="mt-6 max-w-3xl font-serif text-5xl font-medium leading-[1.08] text-teal-950 sm:text-6xl">
              We're here to help. <em className="text-teal-700">Let's start a conversation.</em>
            </h1>
            <p className="mt-7 max-w-2xl text-lg font-light leading-relaxed text-teal-900/80">
              Whether you're taking your first steps with the NDIS, arranging veteran care, or seeking reliable
              support for someone you love — our friendly team is ready to listen.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Contact methods */}
      <section className="bg-porcelain">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {METHODS.map((m, i) => {
              const inner = (
                <>
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-50 transition-colors duration-300 group-hover:bg-teal-800">
                    <m.icon className="h-5 w-5 text-teal-700 transition-colors duration-300 group-hover:text-brand-green" />
                  </span>
                  <h3 className="mt-5 font-serif text-xl text-teal-950">{m.title}</h3>
                  <p className="mt-2 break-all text-sm font-medium text-teal-800">{m.detail}</p>
                  <p className="mt-1 text-xs text-stone-500">{m.sub}</p>
                </>
              );
              const cls =
                "group flex h-full flex-col rounded-3xl border border-teal-900/10 bg-white p-7 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(22,62,60,0.08)]";
              return (
                <Reveal key={m.title} delay={i * 0.06} className="h-full">
                  {m.href ? (
                    <a href={m.href} data-testid={m.testid} className={cls}>
                      {inner}
                    </a>
                  ) : (
                    <button data-testid={m.testid} onClick={() => scrollTo(m.action)} className={cls}>
                      {inner}
                    </button>
                  )}
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Enquiry forms */}
      <section id="enquiry" className="scroll-mt-24 bg-linen/60">
        <div className="mx-auto max-w-4xl px-5 py-20 sm:px-8 lg:py-28">
          <Reveal className="text-center">
            <p className="text-xs font-semibold uppercase tracking-widest2 text-teal-700">Send an Enquiry</p>
            <h2 className="mt-5 font-serif text-4xl font-medium text-teal-950 sm:text-5xl">Who is this enquiry for?</h2>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mx-auto mt-10 flex w-fit rounded-full border border-teal-900/15 bg-white p-1.5">
              {[
                { key: "client", label: "For Clients & Families", id: CONTACT.clientTab },
                { key: "prof", label: "For Professionals", id: CONTACT.profTab },
              ].map((t) => (
                <button
                  key={t.key}
                  data-testid={t.id}
                  onClick={() => setTab(t.key)}
                  className={`rounded-full px-6 py-2.5 text-sm font-semibold transition-all duration-200 ${
                    tab === t.key ? "bg-teal-800 text-porcelain shadow" : "text-teal-900 hover:bg-teal-50"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="mt-10 rounded-3xl border border-teal-900/10 bg-white p-7 shadow-[0_2px_20px_rgba(22,62,60,0.04)] sm:p-10">
              {tab === "client" ? <ClientEnquiryForm ids={clientIds} /> : <ProfessionalEnquiryForm ids={profIds} />}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Callback */}
      <section id="callback" className="scroll-mt-24 relative overflow-hidden bg-teal-950 grain">
        <div className="mx-auto max-w-4xl px-5 py-20 sm:px-8 lg:py-28">
          <Reveal className="text-center">
            <p className="text-xs font-semibold uppercase tracking-widest2 text-brand-green">Request a Call Back</p>
            <h2 className="mt-5 font-serif text-4xl font-medium text-porcelain sm:text-5xl">
              We'll ring you, at a time that suits you.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base font-light leading-relaxed text-porcelain/70">
              Leave your number and preferred time window — one of our senior care coordinators will call you for an
              unhurried, obligation-free chat.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-12 rounded-3xl bg-porcelain p-7 shadow-2xl sm:p-10" data-testid={CONTACT.callbackForm}>
              <CallbackForm ids={callbackIds} />
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
