import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useCallbackModal } from "@/context/CallbackContext";
import { HEADER } from "@/constants/testIds";

const NAV = [
  { name: "Home", path: "/", id: HEADER.navHome },
  { name: "About Us", path: "/about", id: HEADER.navAbout },
  { name: "Our Services", path: "/services", id: HEADER.navServices },
  { name: "Contact", path: "/contact", id: HEADER.navContact },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { openCallback, openJobs } = useCallbackModal();
  const location = useLocation();

  useEffect(() => setOpen(false), [location.pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-porcelain/90 backdrop-blur-xl shadow-[0_1px_0_rgba(32,84,82,0.14)]"
          : "bg-porcelain/70 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-[78px] max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link to="/" data-testid={HEADER.logo} className="flex items-center gap-3" aria-label="Elora Health home">
          <img
            src="/elora-mark.png"
            alt="Elora Health"
            className="logo-beat h-11 w-auto object-contain sm:h-12"
          />
          <span className="hidden flex-col leading-none sm:flex">
            <span className="font-serif text-[1.35rem] font-semibold tracking-tight text-teal-900">Elora Health</span>
            <span className="mt-1 text-[0.58rem] font-semibold uppercase tracking-widest2 text-teal-700/80">
              Safe Hands. Kind Hearts.
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-5 lg:flex xl:gap-8">
          {NAV.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              data-testid={item.id}
              className={({ isActive }) =>
                `group relative whitespace-nowrap text-[0.82rem] font-semibold uppercase tracking-[0.14em] transition-colors ${
                  isActive ? "text-teal-800" : "text-ink/70 hover:text-teal-800"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.name}
                  <span
                    className={`absolute -bottom-1.5 left-0 h-[2px] rounded-full bg-brand-green transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex xl:gap-2.5">
          <button
            data-testid={HEADER.findJobBtn}
            onClick={() => openJobs("find")}
            className="rounded-full px-3 py-2 text-xs font-semibold text-teal-900 transition hover:bg-teal-50 active:scale-[0.98]"
          >
            Find a Job
          </button>
          <button
            data-testid={HEADER.registerJobBtn}
            onClick={() => openJobs("register")}
            className="rounded-full border border-brand-green/70 bg-brand-green/10 px-3.5 py-2 text-xs font-semibold text-teal-900 transition hover:bg-brand-green/25 active:scale-[0.98]"
          >
            Register for Jobs
          </button>
          <span className="mx-0.5 hidden h-5 w-px bg-teal-900/15 xl:block" />
          <button
            data-testid={HEADER.callBackBtn}
            onClick={openCallback}
            className="rounded-full border border-teal-800/30 bg-white/80 px-3.5 py-2 text-xs font-medium text-teal-900 transition hover:border-teal-700 hover:bg-teal-50 active:scale-[0.98] xl:px-4 xl:text-sm"
          >
            Request a Call Back
          </button>
          <Link
            data-testid={HEADER.contactBtn}
            to="/contact"
            className="rounded-full bg-teal-800 px-4 py-2 text-xs font-medium text-porcelain shadow-sm transition hover:bg-teal-900 active:scale-[0.98] xl:px-5 xl:text-sm"
          >
            Contact Us
          </Link>
        </div>

        <button
          data-testid={HEADER.mobileToggle}
          onClick={() => setOpen((v) => !v)}
          className="rounded-full p-2 text-teal-900 transition hover:bg-teal-50 lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-teal-900/10 bg-porcelain/95 px-5 pb-8 pt-4 backdrop-blur-xl lg:hidden"
          >
            <nav className="flex flex-col gap-1">
              {NAV.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  data-testid={item.id}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3 font-serif text-2xl transition ${
                      isActive ? "bg-teal-50 text-teal-800" : "text-ink hover:bg-teal-50/60"
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              ))}
            </nav>
            <div className="mt-5 flex flex-col gap-3">
              <div className="grid grid-cols-2 gap-3">
                <button
                  data-testid={HEADER.findJobBtn}
                  onClick={() => {
                    setOpen(false);
                    openJobs("find");
                  }}
                  className="rounded-full border border-teal-800/30 bg-white px-4 py-2.5 text-xs font-semibold text-teal-900"
                >
                  Find a Job
                </button>
                <button
                  data-testid={HEADER.registerJobBtn}
                  onClick={() => {
                    setOpen(false);
                    openJobs("register");
                  }}
                  className="rounded-full border border-brand-green/70 bg-brand-green/10 px-4 py-2.5 text-xs font-semibold text-teal-900"
                >
                  Register for Jobs
                </button>
              </div>
              <button
                data-testid={HEADER.callBackBtn}
                onClick={() => {
                  setOpen(false);
                  openCallback();
                }}
                className="rounded-full border border-teal-800/30 bg-white px-5 py-3 text-sm font-medium text-teal-900"
              >
                Request a Call Back
              </button>
              <Link
                data-testid={HEADER.contactBtn}
                to="/contact"
                className="rounded-full bg-teal-800 px-5 py-3 text-center text-sm font-medium text-porcelain"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
