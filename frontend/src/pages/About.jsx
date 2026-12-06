import { CheckCircle2, Compass, HeartHandshake, ShieldCheck, Sparkles, Users } from "lucide-react";
import Reveal from "@/components/Reveal";
import { ABOUT } from "@/constants/testIds";

const IMG = {
  gumtrees: "https://images.unsplash.com/photo-1609998277445-c238f9d1d024?auto=format&fit=crop&w=1400&q=80",
  garden: "https://images.unsplash.com/photo-1756312177475-eb9a92b6dc4f?auto=format&fit=crop&w=1200&q=80",
};

const VALUES = [
  {
    icon: ShieldCheck,
    title: "Safe Hands",
    text: "Support grounded in dignity, trust, safety and unwavering respect. Our qualified team is vetted, dependable and trained to safeguard wellbeing.",
  },
  {
    icon: HeartHandshake,
    title: "Kind Hearts",
    text: "Care guided by empathy, patience and a deep belief in belonging. We see the person first, approaching every interaction with genuine warmth.",
  },
  {
    icon: Compass,
    title: "Support for Every Journey",
    text: "Different people, different journeys, one shared belief in care and understanding. We adapt our support to your rhythm, goals and culture.",
  },
  {
    icon: Sparkles,
    title: "Everyday Independence",
    text: "Practical support for routines, personal goals and choices. We don't take over — we walk beside you, fostering autonomy at home and in the community.",
  },
  {
    icon: Users,
    title: "Connection & Belonging",
    text: "Encouraging meaningful relationships and community participation, because quality of life comes from being an active, valued member of society.",
  },
  {
    icon: CheckCircle2,
    title: "Care with Understanding",
    text: "A thoughtful, clinically sound approach to personal and health needs — responsive care that evolves as your life moves forward.",
  },
];

const WHY = [
  "Care with compassion — support workers selected for their empathy and authentic commitment.",
  "Support with heart — always listening first, honouring personal preferences and routines.",
  "Respecting choices — you are the decision-maker of your care journey.",
  "Dignity and independence — building capability while safeguarding comfort and peace of mind.",
];

export default function About() {
  return (
    <main data-testid="about-page">
      {/* Hero band */}
      <section className="relative overflow-hidden bg-linen/70 pt-36 pb-20 lg:pt-44 lg:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-widest2 text-teal-700">About Elora Health</p>
            <h1 className="mt-6 max-w-3xl font-serif text-5xl font-medium leading-[1.08] text-teal-950 sm:text-6xl">
              Care with heart, <em className="text-teal-700">built on trust.</em>
            </h1>
            <p className="mt-7 max-w-2xl text-lg font-light leading-relaxed text-teal-900/80">
              Elora Health provides NDIS and DVA support services across Australia — delivered with the calm,
              warmth and respect every person deserves.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Meaning behind the name */}
      <section data-testid={ABOUT.meaning} className="bg-porcelain">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 sm:px-8 lg:grid-cols-12 lg:py-32">
          <Reveal className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl">
              <img src={IMG.gumtrees} alt="Australian gum trees in golden light" className="aspect-[4/5] w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-teal-950/40 to-transparent" />
            </div>
          </Reveal>
          <Reveal delay={0.12} className="lg:col-span-7 lg:pl-8">
            <p className="text-xs font-semibold uppercase tracking-widest2 text-teal-700">Our Name</p>
            <h2 className="mt-5 font-serif text-4xl font-medium leading-[1.12] text-teal-950 sm:text-5xl">
              The meaning behind <em>"Elora"</em>
            </h2>
            <p className="mt-7 text-lg font-light leading-relaxed text-teal-900/80">
              In ancient roots, Elora carries the meaning of light, hope, new beginnings and a blessing.
            </p>
            <p className="mt-5 leading-relaxed text-stone-600">
              For us at Elora Health, every person who welcomes us into their home or their day brings a unique
              story. Elora is our promise to be that spark of renewal, patience and warmth — making a tangible
              difference so every individual feels safe, valued and empowered to flourish on their own terms.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {["Hope", "New Beginnings", "Making a Difference"].map((chip) => (
                <span key={chip} className="inline-flex items-center gap-2 rounded-full border border-teal-800/20 bg-white px-4 py-2 text-xs font-semibold text-teal-900">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-green" />
                  {chip}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section data-testid={ABOUT.values} className="bg-linen/60">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest2 text-teal-700">Our Values</p>
            <h2 className="mt-5 font-serif text-4xl font-medium leading-[1.12] text-teal-950 sm:text-5xl">
              The heart of everything we do
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={(i % 3) * 0.08}>
                <div className="flex h-full flex-col rounded-3xl border border-teal-900/10 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(22,62,60,0.08)]">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50">
                    <v.icon className="h-6 w-6 text-teal-700" />
                  </span>
                  <h3 className="mt-6 font-serif text-2xl text-teal-950">{v.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-stone-600">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section data-testid={ABOUT.why} className="bg-porcelain">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-12 lg:py-32">
          <Reveal className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-widest2 text-teal-700">Why Elora</p>
            <h2 className="mt-5 font-serif text-4xl font-medium leading-[1.12] text-teal-950 sm:text-5xl">
              Why choose <em>Elora Health?</em>
            </h2>
            <div className="relative mt-10 hidden overflow-hidden rounded-3xl lg:block">
              <img src={IMG.garden} alt="Support in the garden, living life fully" className="aspect-[4/3] w-full object-cover" />
            </div>
          </Reveal>
          <div className="lg:col-span-7">
            {WHY.map((w, i) => (
              <Reveal key={w} delay={i * 0.06}>
                <div className="flex gap-6 border-b border-teal-900/10 py-7 first:pt-0">
                  <span className="font-mono text-sm text-teal-700">0{i + 1}</span>
                  <p className="text-base leading-relaxed text-stone-700 sm:text-lg">{w}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
