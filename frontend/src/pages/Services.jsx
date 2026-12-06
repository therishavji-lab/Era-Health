import { Link } from "react-router-dom";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import { SERVICES } from "@/constants/testIds";

const NDIS = [
  { name: "Daily Living Support", desc: "Assistance with meal preparation, domestic tasks, shopping, appointments and household organisation — tailored to your preferred routine." },
  { name: "Personal Care", desc: "Respectful, discreet assistance with morning and evening routines, showering, grooming, mobility transfers and hygiene, preserving your dignity at all times." },
  { name: "Community Participation", desc: "Accompaniment to social outings, sporting clubs, educational classes, art groups and recreational activities that nurture your passions." },
  { name: "Support Coordination", desc: "Expert guidance from experienced coordinators to help navigate your NDIS plan, connect with allied health specialists and make the most of your funding." },
  { name: "Supported Independent Living (SIL)", desc: "Around-the-clock or scheduled assistance in shared or individual living spaces, promoting safety, autonomy and lifelong living skills." },
  { name: "Nursing and Clinical Care", desc: "Delivered by registered nurses — wound care, medication management, catheter care, diabetes monitoring and complex health maintenance at home." },
  { name: "Plan Management", desc: "Hassle-free financial administration, prompt invoice payments, budget tracking and real-time statements, without draining your personal time." },
];

const DVA = [
  { name: "In-Home Support", desc: "Dedicated domestic assistance, personal care, meal preparation and gentle household maintenance, helping veterans continue living safely at home." },
  { name: "Nursing and Clinical Care", desc: "Comprehensive clinical assessments, post-hospitalisation recovery, wound dressing, chronic illness management and medication administration." },
  { name: "Community Support", desc: "Transport and companionship for medical specialist consultations, RSL visits, memorial services, community events and social connection." },
  { name: "Care and Support Enquiries", desc: "A dedicated consultation service helping veterans and families understand eligible entitlements, referral processes and service schedules." },
];

function ServiceBox({ badge, title, desc, services, testid, cta }) {
  return (
    <div
      data-testid={testid}
      className="overflow-hidden rounded-3xl border border-teal-900/10 bg-white shadow-[0_2px_20px_rgba(22,62,60,0.04)]"
    >
      <div className="flex flex-col gap-6 border-b border-teal-900/10 bg-gradient-to-r from-teal-50 to-linen p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
        <div>
          <span className="inline-flex rounded-full bg-teal-800 px-3.5 py-1.5 text-[0.65rem] font-semibold uppercase tracking-widest2 text-porcelain">
            {badge}
          </span>
          <h2 className="mt-4 font-serif text-3xl text-teal-950 sm:text-4xl">{title}</h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-stone-600">{desc}</p>
        </div>
        <Link
          to="/contact"
          className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-teal-800 px-6 py-3 text-sm font-semibold text-porcelain transition hover:bg-teal-900 active:scale-[0.98] sm:self-auto"
          data-testid={`${testid}-cta`}
        >
          {cta}
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      </div>
      <div className="p-6 sm:p-10">
        <Accordion type="single" collapsible data-testid={`${testid}-accordion`}>
          {services.map((s, i) => (
            <AccordionItem key={s.name} value={s.name} className="border-teal-900/10">
              <AccordionTrigger className="py-5 text-left font-serif text-xl font-medium text-teal-950 hover:text-teal-700 hover:no-underline">
                <span className="flex items-baseline gap-4">
                  <span className="font-mono text-xs text-teal-700">{String(i + 1).padStart(2, "0")}</span>
                  {s.name}
                </span>
              </AccordionTrigger>
              <AccordionContent className="pb-5 pl-9 text-sm leading-relaxed text-stone-600">
                {s.desc}
                <Link to="/contact" className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-800">
                  Enquire about this service
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
}

export default function Services() {
  return (
    <main data-testid="services-page">
      <section className="relative overflow-hidden bg-linen/70 pt-36 pb-20 lg:pt-44 lg:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-widest2 text-teal-700">Our Services</p>
            <h1 className="mt-6 max-w-3xl font-serif text-5xl font-medium leading-[1.08] text-teal-950 sm:text-6xl">
              Support that fits <em className="text-teal-700">your life.</em>
            </h1>
            <p className="mt-7 max-w-2xl text-lg font-light leading-relaxed text-teal-900/80">
              Your goals. Your choices. Your journey. Comprehensive, compassionate support designed around your NDIS
              goals and DVA entitlements.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-porcelain">
        <div className="mx-auto max-w-7xl space-y-10 px-5 py-20 sm:px-8 lg:py-28">
          <Reveal>
            <ServiceBox
              badge="National Disability Insurance Scheme"
              title="NDIS Services"
              desc="Participant-led supports empowering you to live independently, achieve personal milestones and engage actively in your local community."
              services={NDIS}
              testid={SERVICES.ndisBox}
              cta="Enquire about NDIS"
            />
          </Reveal>
          <Reveal delay={0.08}>
            <ServiceBox
              badge="Department of Veterans' Affairs"
              title="DVA Services"
              desc="Honouring Australian veterans and their families with premium in-home clinical, domestic and respite care, arranged with dignity."
              services={DVA}
              testid={SERVICES.dvaBox}
              cta="Enquire about DVA"
            />
          </Reveal>
        </div>
      </section>
    </main>
  );
}
