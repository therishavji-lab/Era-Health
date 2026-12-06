import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import Picture from "@/components/Picture";
import { IMG } from "@/data/site";

const OPTIONS = [
  { title: "NDIS Services", text: "Support for participants, families and carers.", cta: "Explore NDIS", to: "/services/ndis", img: IMG.sil, alt: "Housemates and a support worker laughing in a shared living room", testid: "services-ndis-card" },
  { title: "DVA Services", text: "Care and support options for veterans.", cta: "Explore DVA", to: "/services/dva", img: IMG.dvaCommunity, alt: "A support worker walking with an older man in a park", testid: "services-dva-card" },
];

export default function Services() {
  return (
    <main data-testid="services-page">
      <section className="bg-linen/70 pt-[78px]">
        <div className="grid lg:min-h-[calc(100svh-78px)] lg:grid-cols-2">
          <Reveal className="flex flex-col justify-center px-5 py-16 sm:px-8 lg:px-14 xl:px-20">
            <p className="text-xs font-semibold uppercase tracking-widest2 text-teal-700">Compassionate Care · Personal Support</p>
            <h1 className="mt-6 font-serif text-5xl font-medium leading-[1.06] text-teal-950 sm:text-6xl lg:text-7xl">
              Care with compassion. <em className="text-teal-700">Support with heart.</em>
            </h1>
            <p className="mt-7 max-w-xl text-lg font-light leading-relaxed text-teal-900/80">
              Everyone deserves to feel safe, valued and supported. We believe in care that respects your choices,
              protects your dignity and supports your independence.
            </p>
            <a
              href="#options"
              data-testid="services-explore-button"
              className="mt-9 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-blue px-7 py-4 text-sm font-semibold text-teal-950 transition-colors hover:bg-brand-sky sm:w-fit"
            >
              Explore Our Services
              <ArrowRight className="h-4 w-4" />
            </a>
          </Reveal>
          <div className="relative min-h-[320px]">
            <Picture src={IMG.servicesHero} alt="A carer kneeling and holding the hands of a man in a wheelchair at home" eager className="absolute inset-0 h-full w-full object-cover" />
          </div>
        </div>
      </section>

      <section id="options" className="scroll-mt-20 bg-porcelain">
        <div className="mx-auto max-w-[2200px] px-5 py-20 sm:px-8 lg:px-14 xl:px-20 lg:py-24">
          <Reveal className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest2 text-teal-700">Our Services</p>
            <h2 className="mt-5 font-serif text-4xl font-medium leading-[1.1] text-teal-950 sm:text-5xl">
              Your goals. Your choices. Your journey.
            </h2>
            <p className="mt-5 text-lg font-light leading-relaxed text-teal-900/80">
              Explore the support options available through Elora Health. We believe care should be personal,
              respectful and centred around what matters to you.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {OPTIONS.map((o, i) => (
              <Reveal key={o.to} delay={i * 0.08}>
                <Link
                  to={o.to}
                  data-testid={o.testid}
                  className="group relative flex min-h-[460px] items-end overflow-hidden rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 lg:min-h-[560px]"
                >
                  <Picture src={o.img} alt={o.alt} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <span className="absolute inset-0 bg-gradient-to-t from-teal-950/90 via-teal-950/30 to-transparent" />
                  <span className="relative block p-8 sm:p-10">
                    <span className="block font-serif text-4xl text-porcelain sm:text-5xl">{o.title}</span>
                    <span className="mt-3 block text-lg font-light text-porcelain/85">{o.text}</span>
                    <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-porcelain px-6 py-3 text-sm font-semibold text-teal-900 transition-colors group-hover:bg-brand-green">
                      {o.cta}
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
