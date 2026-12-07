import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import Picture from "@/components/Picture";
import { DVA, NDIS } from "@/data/site";

const PAGES = {
  ndis: {
    label: "NDIS Services",
    title: "NDIS Support",
    text: "Support that respects your choices, encourages independence and helps you work towards your goals.",
    items: NDIS,
    other: { to: "/services/dva", label: "Explore DVA Services" },
  },
  dva: {
    label: "DVA Services",
    title: "Veteran Support",
    text: "Recognising the service of veterans through respectful, compassionate support that considers individual needs and circumstances.",
    items: DVA,
    other: { to: "/services/ndis", label: "Explore NDIS Services" },
  },
};

export default function ServiceList({ kind }) {
  const page = PAGES[kind];
  return (
    <main data-testid={`${kind}-services-page`}>
      <section className="bg-linen/70 pt-32 pb-14 lg:pt-40 lg:pb-16">
        <div className="mx-auto max-w-[2200px] px-5 sm:px-8 lg:px-14 xl:px-20">
          <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest2 text-teal-700">
                <Link to="/services" className="transition-colors hover:text-teal-900">Our Services</Link> · {page.label}
              </p>
              <h1 className="mt-6 font-serif text-5xl font-medium leading-[1.06] text-teal-950 sm:text-6xl lg:text-7xl">{page.title}</h1>
              <p className="mt-6 max-w-2xl text-lg font-light leading-relaxed text-teal-900/80">{page.text}</p>
            </div>
            <Link
              to={page.other.to}
              data-testid={`${kind}-other-services-link`}
              className="inline-flex w-fit items-center gap-2 rounded-full border-2 border-brand-green px-6 py-3 text-sm font-semibold text-teal-900 transition-colors hover:bg-brand-green/20"
            >
              {page.other.label}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="bg-porcelain">
        <div className="mx-auto grid max-w-[2200px] gap-6 px-5 py-16 sm:grid-cols-2 sm:px-8 lg:px-14 xl:px-20 lg:py-20 xl:grid-cols-4">
          {page.items.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 4) * 0.06} className="h-full">
              <article
                id={s.slug}
                data-testid={`${kind}-service-${s.slug}`}
                className="group flex h-full scroll-mt-28 flex-col overflow-hidden rounded-3xl border border-teal-900/10 bg-white transition-shadow duration-300 hover:shadow-[0_18px_40px_rgba(22,62,60,0.1)]"
              >
                <div className="relative h-0 overflow-hidden pb-[75%]">
                  <Picture src={s.img} alt={s.name} sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <h2 className="font-serif text-2xl leading-snug text-teal-950">{s.name}</h2>
                  <p className="mt-3 text-base leading-relaxed text-stone-600">{s.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
          {page.items.length % 2 === 1 && (
            <Reveal className="h-full">
              <div className="grain relative flex h-full min-h-[320px] flex-col justify-end overflow-hidden rounded-3xl bg-teal-900 p-8">
                <p className="font-serif text-3xl leading-snug text-porcelain">Not sure which support fits?</p>
                <p className="mt-3 text-base font-light leading-relaxed text-porcelain/75">Tell us what matters to you and we'll talk it through together.</p>
                <Link
                  to="/contact#enquiry"
                  data-testid={`${kind}-enquire-link`}
                  className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-porcelain px-6 py-3 text-sm font-semibold text-teal-900 transition-colors hover:bg-brand-green"
                >
                  Send an Enquiry
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          )}
        </div>
      </section>
    </main>
  );
}
