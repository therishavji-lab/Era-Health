import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, PhoneCall } from "lucide-react";
import { useCallbackModal } from "@/context/CallbackContext";
import { HOME } from "@/constants/testIds";

export default function HeroVideo() {
  const ref = useRef(null);
  const { openCallback } = useCallbackModal();
  const videoRef = useRef(null);

  // Some phones (low power or data saver mode) block autoplay: retry on the first touch.
  useEffect(() => {
    const play = () => videoRef.current?.play().catch(() => {});
    play();
    window.addEventListener("touchstart", play, { once: true, passive: true });
    return () => window.removeEventListener("touchstart", play);
  }, []);

  const [desktop] = useState(() => window.matchMedia("(min-width: 768px)").matches);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.4]);

  return (
    <section ref={ref} data-testid={HOME.hero} className="relative flex flex-col bg-teal-950 md:min-h-[100svh] md:justify-end md:overflow-hidden">
      {/* Phones: the whole 16:9 film sits in its own frame. Tablets and up: it fills the hero. */}
      <div className="relative mt-[78px] h-0 w-full overflow-hidden pb-[56.25%] md:absolute md:inset-0 md:mt-0 md:h-auto md:pb-0 md:scale-[1.12]">
        <motion.div style={desktop ? { y } : undefined} className="absolute left-0 top-0 h-full w-full">
          <video
            data-testid={HOME.heroVideo}
            className="h-full w-full object-cover [filter:brightness(1.14)_saturate(1.12)_contrast(1.03)]"
            ref={videoRef}
            poster={desktop ? "/videos/poster.jpg" : "/videos/poster-mobile.jpg"}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          >
            <source src="/videos/elora-story-mobile.mp4" type="video/mp4" media="(max-width: 767px)" />
            <source src="/videos/elora-story.mp4" type="video/mp4" />
          </video>
        </motion.div>
      </div>

      <motion.div style={{ opacity: overlayOpacity }} className="absolute inset-0 hidden bg-gradient-to-t from-teal-950/75 via-teal-950/15 to-teal-950/10 md:block" />
      <div className="pointer-events-none absolute inset-0 hidden grain md:block" />

      <div className="relative z-10 mx-auto w-full max-w-[2200px] px-5 pb-16 pt-10 sm:px-8 md:pb-20 md:pt-40 lg:px-14 lg:pb-28 xl:px-20">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-porcelain/25 bg-teal-950/40 px-4 py-2 backdrop-blur-md"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-brand-green" />
          <span className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-porcelain/90">
            NDIS &amp; DVA Support Services · Australia
          </span>
        </motion.div>

        <h1 className="max-w-4xl font-serif text-porcelain">
          <span data-testid={HOME.heroLine1} className="mask-line text-3xl italic text-porcelain/85 sm:text-4xl lg:text-5xl">
            <span style={{ animationDelay: "0.25s" }}>Care that sees the person,</span>
          </span>
          <span data-testid={HOME.heroLine2} className="mask-line mt-1 text-5xl font-medium leading-[1.05] sm:text-6xl lg:text-[5.2rem]">
            <span style={{ animationDelay: "0.45s" }}>living the life fully.</span>
          </span>
          <span data-testid={HOME.heroLine3} className="mask-line mt-2 text-4xl font-light leading-[1.1] text-brand-green sm:text-5xl lg:text-6xl">
            <span style={{ animationDelay: "0.65s" }}>Every life deserves to flourish.</span>
          </span>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9 }}
          className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
        >
          <Link
            data-testid={HOME.exploreBtn}
            to="/services"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-porcelain px-7 py-3.5 text-sm font-semibold text-teal-900 shadow-lg transition-all duration-200 hover:bg-white active:scale-[0.98]"
          >
            Explore Our Services
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
          <button
            data-testid={HOME.callbackBtn}
            onClick={openCallback}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-porcelain/40 bg-teal-950/30 px-7 py-3.5 text-sm font-semibold text-porcelain backdrop-blur-md transition-all duration-200 hover:bg-teal-950/50 active:scale-[0.98]"
          >
            <PhoneCall className="h-4 w-4" />
            Request a Call Back
          </button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 right-8 z-10 hidden lg:block"
        aria-hidden="true"
      >
        <div className="h-14 w-[1px] overflow-hidden bg-porcelain/20">
          <motion.div
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="h-full w-full bg-porcelain/80"
          />
        </div>
      </motion.div>
    </section>
  );
}
