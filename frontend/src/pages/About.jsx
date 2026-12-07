import Reveal from "@/components/Reveal";
import Picture from "@/components/Picture";
import { IMG } from "@/data/site";

const VALUES = [
  { title: "Safe Hands", text: "Support grounded in dignity, trust, safety and respect for each person's choices.", img: IMG.safeHands, alt: "A carer holding the hands of an older woman at home" },
  { title: "Kind Hearts", text: "Care guided by empathy, patience and the belief that every person deserves to belong.", img: IMG.kindHearts, alt: "A support worker and an older woman laughing together" },
];

const JOURNEYS = [
  { title: "Everyday independence", text: "Support that respects personal routines, individual goals and the freedom to make choices.", img: IMG.dailyLiving, alt: "A support worker and an older man preparing vegetables in a kitchen" },
  { title: "Connection and belonging", text: "Encouraging meaningful relationships, community participation and opportunities to feel included.", img: IMG.belonging, alt: "Older friends talking and smiling together" },
  { title: "Care with understanding", text: "A thoughtful approach to personal support and health needs, guided by individual circumstances.", img: IMG.nursing, alt: "A nurse checking an older man's blood pressure at home" },
];

const WHY = [
  { title: "We listen first", text: "Support starts with understanding you, your routines and what matters most to you." },
  { title: "Your choices lead", text: "You decide how your support looks. We walk beside you, not ahead of you." },
  { title: "Dignity in every detail", text: "Respect, privacy and patience shape the way we care, every single day." },
  { title: "One team for NDIS and DVA", text: "Participants, veterans, families and carers are all welcomed with the same warmth." },
  { title: "Clear, kind communication", text: "Families, coordinators and health professionals are kept informed in plain language." },
  { title: "Belonging matters", text: "We make room for everyone to feel included, at home and in the community." },
];

const eyebrow = "text-xs font-semibold uppercase tracking-widest2 text-teal-700";
const wrap = "mx-auto max-w-[2200px] px-5 sm:px-8 lg:px-14 xl:px-20";

export default function About() {
  return (
    <main data-testid="about-page">
      <section id="meaning" data-testid="about-meaning-section" className="bg-linen/70 pt-[78px]">
        <div className="grid lg:min-h-[calc(100svh-78px)] lg:grid-cols-2">
          <Reveal className="flex flex-col justify-center px-5 py-16 sm:px-8 lg:px-14 xl:px-20">
            <p className={eyebrow}>About Us · The Meaning Behind Our Name</p>
            <h1 className="mt-6 font-serif text-5xl font-medium leading-[1.08] text-teal-950 sm:text-6xl">
              A name inspired by a blessing. <em className="text-teal-700">A purpose rooted in kindness.</em>
            </h1>
            <p className="mt-7 max-w-xl text-lg font-light leading-relaxed text-teal-900/85">
              To us, Elora represents a blessing from God, a symbol of hope, new beginnings and the opportunity to
              make a meaningful difference in someone's life.
            </p>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-stone-600">
              We believe care is more than helping with everyday needs. It is listening without judgement,
              recognising each person's strengths and making room for everyone to feel included.
            </p>
            <p className="mt-8 border-l-2 border-brand-green pl-5 font-serif text-2xl italic text-teal-800">
              A blessing in the way we care.
            </p>
          </Reveal>
          <div className="relative min-h-[360px]">
            <Picture src={IMG.gumtrees} alt="Australian gum trees in golden light" eager className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-teal-950/75 via-transparent to-transparent" />
            <p className="absolute inset-x-0 bottom-0 p-8 font-serif text-2xl italic leading-snug text-porcelain sm:p-12 sm:text-3xl">
              Because belonging should never depend on ability.
            </p>
          </div>
        </div>
      </section>

      <section id="values" data-testid="about-values-grid" className="scroll-mt-20 bg-porcelain">
        <div className={`${wrap} py-20 lg:py-28`}>
          <Reveal>
            <p className={eyebrow}>Our Values</p>
            <h2 className="mt-5 font-serif text-4xl font-medium leading-[1.1] text-teal-950 sm:text-6xl">Safe Hands. Kind Hearts.</h2>
          </Reveal>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08}>
                <div className="group relative flex min-h-[440px] items-end overflow-hidden rounded-3xl lg:min-h-[560px]">
                  <Picture src={v.img} alt={v.alt} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-teal-950/90 via-teal-950/25 to-transparent" />
                  <div className="relative p-8 sm:p-10">
                    <h3 className="font-serif text-4xl text-porcelain sm:text-5xl">{v.title}</h3>
                    <p className="mt-3 max-w-md text-lg font-light leading-relaxed text-porcelain/90">{v.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section data-testid="about-journey-section" className="bg-linen/60">
        <div className={`${wrap} py-20 lg:py-28`}>
          <Reveal className="max-w-3xl">
            <p className={eyebrow}>Support for every journey</p>
            <h2 className="mt-5 font-serif text-4xl font-medium leading-[1.12] text-teal-950 sm:text-5xl">
              Different people. Different journeys. One shared belief: everyone deserves to be treated with care and
              understanding.
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {JOURNEYS.map((j, i) => (
              <Reveal key={j.title} delay={i * 0.08} className="h-full">
                <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-teal-900/10 bg-white">
                  <div className="relative h-0 overflow-hidden pb-[75%]">
                    <Picture src={j.img} alt={j.alt} sizes="(min-width: 1024px) 33vw, 100vw" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <div className="p-8">
                    <h3 className="font-serif text-3xl text-teal-950">{j.title}</h3>
                    <p className="mt-3 text-base leading-relaxed text-stone-600">{j.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="why" data-testid="about-why-section" className="scroll-mt-20 grain relative bg-teal-950">
        <div className={`${wrap} relative py-20 lg:py-28`}>
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-widest2 text-brand-green">Why Elora</p>
            <h2 className="mt-5 font-serif text-4xl font-medium leading-[1.1] text-porcelain sm:text-6xl">
              Why choose <em>Elora Health?</em>
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {WHY.map((w, i) => (
              <Reveal key={w.title} delay={(i % 3) * 0.06}>
                <div className="border-t border-porcelain/15 py-8">
                  <span className="font-mono text-sm text-brand-green">0{i + 1}</span>
                  <h3 className="mt-3 font-serif text-2xl text-porcelain">{w.title}</h3>
                  <p className="mt-2 text-base font-light leading-relaxed text-porcelain/75">{w.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
