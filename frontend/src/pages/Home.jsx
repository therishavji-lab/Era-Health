import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, HeartHandshake, PhoneCall, ShieldCheck } from "lucide-react";
import HeroVideo from "@/components/HeroVideo";
import Marquee from "@/components/Marquee";
import Reveal from "@/components/Reveal";
import Picture from "@/components/Picture";
import { useCallbackModal } from "@/context/CallbackContext";
import { HOME } from "@/constants/testIds";
import { IMG as SITE_IMG } from "@/data/site";

export default function Home() {
  const { openCallback } = useCallbackModal();

  return (
    <main data-testid={HOME.hero ? "home-page" : "home-page"}>
      <HeroVideo />

      {/* Mission statement */}
      <section data-testid={HOME.mission} className="relative overflow-hidden bg-porcelain">
        <div className="mx-auto grid max-w-[2200px] lg:px-14 xl:px-20 gap-12 px-5 py-24 sm:px-8 lg:grid-cols-12 lg:py-32">
          <Reveal className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-widest2 text-teal-700">Our Promise</p>
            <h2 className="mt-6 font-serif text-4xl font-medium leading-[1.12] text-teal-950 sm:text-5xl lg:text-6xl">
              A little more understanding.
              <br />
              <em className="text-teal-700">A little more kindness.</em>
            </h2>
            <div className="mt-8 h-[3px] w-24 rounded-full bg-brand-green" />
          </Reveal>
          <Reveal delay={0.12} className="flex flex-col justify-end lg:col-span-5">
            <p className="text-lg font-light leading-relaxed text-teal-900/80 sm:text-xl">
              The right support to help people live with dignity, independence and a sense of belonging. Because
              belonging should never depend on ability.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {["NDIS Support", "DVA Support", "In-Home & Community Care"].map((chip) => (
                <span key={chip} className="inline-flex items-center gap-2 rounded-full border border-teal-800/20 bg-white px-4 py-2 text-xs font-semibold text-teal-900">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-blue" />
                  {chip}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <Marquee />

      {/* Pillars bento */}
      <section data-testid={HOME.pillars} className="bg-linen/60">
        <div className="mx-auto max-w-[2200px] lg:px-14 xl:px-20 px-5 py-24 sm:px-8 lg:py-32">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest2 text-teal-700">What We Stand For</p>
            <h2 className="mt-5 font-serif text-4xl font-medium leading-[1.12] text-teal-950 sm:text-5xl">
              Care that begins with <em>listening.</em>
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            <Reveal>
              <div className="group relative flex h-full min-h-[420px] flex-col justify-end overflow-hidden rounded-3xl">
                <Picture
                  src={SITE_IMG.safeHands}
                  alt="A carer holding the hands of an older woman at home"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-teal-950/90 via-teal-950/30 to-transparent" />
                <div className="relative p-8">
                  <ShieldCheck className="h-8 w-8 text-brand-green" />
                  <h3 className="mt-4 font-serif text-3xl text-porcelain">Safe Hands</h3>
                  <p className="mt-3 max-w-xs text-sm leading-relaxed text-porcelain/80">
                    Support grounded in dignity, trust, safety and respect for each person's choices.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="group relative flex h-full min-h-[420px] flex-col justify-end overflow-hidden rounded-3xl">
                <Picture
                  src={SITE_IMG.kindHearts}
                  alt="A support worker and an older woman laughing together"
                 
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-teal-950/90 via-teal-950/30 to-transparent" />
                <div className="relative p-8">
                  <HeartHandshake className="h-8 w-8 text-brand-green" />
                  <h3 className="mt-4 font-serif text-3xl text-porcelain">Kind Hearts</h3>
                  <p className="mt-3 max-w-xs text-sm leading-relaxed text-porcelain/80">
                    Care guided by empathy, patience and the belief that every person deserves to belong.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="relative flex h-full min-h-[420px] flex-col justify-between overflow-hidden rounded-3xl bg-teal-800 p-8 text-porcelain grain">
                <PhoneCall className="h-8 w-8 text-brand-green" />
                <div>
                  <h3 className="mt-6 font-serif text-3xl">Prefer to talk it through?</h3>
                  <p className="mt-3 text-sm leading-relaxed text-porcelain/70">
                    A friendly voice, an unhurried conversation, zero obligation. We're here when you're ready.
                  </p>
                  <a
                    href="tel:+61474088085"
                    data-testid="home-hotline-call-button"
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-porcelain px-6 py-3 text-sm font-semibold text-teal-900 transition hover:bg-white active:scale-[0.98]"
                  >
                    Call +61 474 088 085
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Dual service preview */}
      <section data-testid={HOME.servicesPreview} className="bg-porcelain">
        <div className="mx-auto max-w-[2200px] lg:px-14 xl:px-20 px-5 py-24 sm:px-8 lg:py-32">
          <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-widest2 text-teal-700">Our Services</p>
              <h2 className="mt-5 font-serif text-4xl font-medium leading-[1.12] text-teal-950 sm:text-5xl">
                Tailored pathways for Australians
              </h2>
            </div>
            <Link to="/services" data-testid={HOME.exploreBtn} className="group inline-flex items-center gap-2 text-sm font-semibold text-teal-800">
              View all services
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            {[
              {
                title: "NDIS Support",
                img: SITE_IMG.sil,
                text: "Empowering choice, independence and community life for people with disability — supports built around your goals.",
                testid: "home-ndis-card",
                cta: "Explore NDIS",
              },
              {
                title: "DVA Support",
                img: SITE_IMG.dvaCommunity,
                text: "Honouring veterans with respectful, dignified in-home and clinical care, arranged with warmth and understanding.",
                testid: "home-dva-card",
                cta: "Explore DVA",
              },
            ].map((card, i) => (
              <Reveal key={card.title} delay={i * 0.1}>
                <Link
                  to={card.testid === "home-ndis-card" ? "/services/ndis" : "/services/dva"}
                  data-testid={card.testid}
                  className="group relative block overflow-hidden rounded-3xl"
                >
                  <div className="relative h-0 w-full overflow-hidden pb-[75%] sm:pb-[62.5%]">
                    <Picture
                      src={card.img}
                      alt={card.title}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-teal-950/90 via-teal-950/25 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-8">
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <h3 className="font-serif text-3xl text-porcelain sm:text-4xl">{card.title}</h3>
                        <p className="mt-2 max-w-md text-sm leading-relaxed text-porcelain/80">{card.text}</p>
                      </div>
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-porcelain/30 bg-porcelain/10 text-porcelain backdrop-blur-sm transition-all duration-300 group-hover:bg-brand-green group-hover:text-teal-950">
                        <ArrowRight className="h-5 w-5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Conversation banner */}
      <section className="relative overflow-hidden bg-teal-950 grain">
        <div className="mx-auto max-w-[2200px] lg:px-14 xl:px-20 px-5 py-24 text-center sm:px-8 lg:py-28">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-widest2 text-brand-green">Let's Talk</p>
            <h2 className="mx-auto mt-5 max-w-3xl font-serif text-4xl font-medium leading-[1.15] text-porcelain sm:text-5xl">
              Ready to talk through what's possible?
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-base font-light leading-relaxed text-porcelain/70">
              Whether you're planning your NDIS journey, seeking DVA assistance, or helping a loved one take their
              next step — our team is right here with you.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                data-testid={HOME.conversationCta}
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-porcelain px-8 py-3.5 text-sm font-semibold text-teal-900 transition hover:bg-white active:scale-[0.98]"
              >
                Start a Conversation
                <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                onClick={openCallback}
                data-testid="home-banner-callback-button"
                className="inline-flex items-center gap-2 rounded-full border border-porcelain/30 px-8 py-3.5 text-sm font-semibold text-porcelain transition hover:bg-porcelain/10 active:scale-[0.98]"
              >
                Request a Call Back
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
