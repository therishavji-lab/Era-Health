import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { useCallbackModal } from "@/context/CallbackContext";
import { HEADER } from "@/constants/testIds";
import { LoginMenu } from "@/components/LoginMenu";
import { ABOUT_LINKS, DVA, EMAIL, NDIS } from "@/data/site";

const serviceLinks = (base, items) => items.map((s) => ({ name: s.name, to: `${base}#${s.slug}` }));

const NAV = [
  { name: "Home", path: "/", id: HEADER.navHome },
  { name: "About Us", path: "/about", id: HEADER.navAbout, groups: [{ links: ABOUT_LINKS }] },
  {
    name: "Our Services",
    path: "/services",
    id: HEADER.navServices,
    groups: [
      { title: "NDIS Services", to: "/services/ndis", links: serviceLinks("/services/ndis", NDIS) },
      { title: "DVA Services", to: "/services/dva", links: serviceLinks("/services/dva", DVA) },
    ],
  },
  {
    name: "Contact",
    path: "/contact",
    id: HEADER.navContact,
    groups: [
      {
        links: [
          { name: "General Enquiries", to: "/contact#enquiry" },
          { name: "Request a Call Back", callback: true },
          { name: `Email: ${EMAIL}`, href: `mailto:${EMAIL}` },
        ],
      },
    ],
  },
];

const subCls =
  "block w-full rounded-lg px-3 py-2 text-left text-sm text-teal-900 transition-colors hover:bg-teal-50 hover:text-teal-700 focus-visible:bg-teal-50 focus-visible:outline-none";
const testId = (name) => `header-sub-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "")}`;

function SubLink({ link, parent, prefix, onCallback }) {
  const id = `${prefix}${testId(link.name)}${parent ? `-${parent}` : ""}`;
  if (link.callback)
    return <button data-testid={id} onClick={onCallback} className={subCls}>{link.name}</button>;
  if (link.href)
    return <a data-testid={id} href={link.href} className={`${subCls} break-all`}>{link.name}</a>;
  return <Link data-testid={id} to={link.to} className={subCls}>{link.name}</Link>;
}

function Groups({ item, onCallback, prefix = "" }) {
  return item.groups.map((g, i) => (
    <div key={g.title || i} className="min-w-[15rem]">
      {g.title && (
        <Link
          to={g.to}
          data-testid={`${prefix}${testId(g.title)}`}
          className="mb-1 block rounded-lg px-3 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-teal-700 transition-colors hover:bg-teal-50"
        >
          {g.title}
        </Link>
      )}
      {g.links.map((l) => (
        <SubLink key={l.name} link={l} prefix={prefix} parent={g.title ? g.title.split(" ")[0].toLowerCase() : ""} onCallback={onCallback} />
      ))}
    </div>
  ));
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { openCallback, openJobs } = useCallbackModal();
  const location = useLocation();

  const [menusClosed, setMenusClosed] = useState(false);
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    setOpen(false);
    setExpanded(null);
    setMenusClosed(true);
    document.activeElement?.blur();
  }, [location.pathname, location.hash]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const callback = () => {
    setOpen(false);
    openCallback();
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
        scrolled || open ? "bg-porcelain/95 backdrop-blur-xl shadow-[0_1px_0_rgba(32,84,82,0.14)]" : "bg-porcelain/80 backdrop-blur-md"
      }`}
    >
      <div className="flex h-[78px] items-center gap-6 px-5 sm:px-8 lg:px-14 xl:gap-10 xl:px-20">
        <Link to="/" data-testid={HEADER.logo} className="flex shrink-0 items-center gap-2.5 sm:gap-3" aria-label="Elora Health home">
          <img src="/elora-mark.webp" width="251" height="112" decoding="async" alt="" className="logo-beat h-9 w-auto object-contain sm:h-12" />
          <span className="flex flex-col leading-none">
            <span className="whitespace-nowrap font-serif text-xl font-semibold tracking-tight text-teal-900 sm:text-[1.35rem]">Elora Health</span>
            <span className="mt-1 whitespace-nowrap text-[0.5rem] font-semibold uppercase tracking-[0.16em] text-teal-700/80 sm:text-[0.58rem] sm:tracking-widest2">Safe Hands. Kind Hearts.</span>
          </span>
        </Link>

        <nav
          className="hidden items-center gap-1 lg:flex xl:gap-3"
          onMouseEnter={() => setMenusClosed(false)}
          onMouseLeave={() => setMenusClosed(false)}
          onKeyDown={() => setMenusClosed(false)}
        >
          {NAV.map((item) => (
            <div key={item.path} className="group relative">
              <NavLink
                to={item.path}
                end={item.path === "/"}
                data-testid={item.id}
                className={({ isActive }) =>
                  `flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 text-[0.82rem] font-semibold uppercase tracking-[0.14em] transition-colors hover:text-teal-800 ${
                    isActive ? "text-teal-800" : "text-ink/75"
                  }`
                }
              >
                {item.name}
                {item.groups && <ChevronDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-180" />}
              </NavLink>
              {item.groups && !menusClosed && (
                <div className="invisible absolute left-0 top-full pt-3 opacity-0 transition-opacity duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <div data-testid={`${item.id}-menu`} className="flex gap-3 rounded-2xl border border-teal-900/10 bg-porcelain p-3 shadow-[0_18px_40px_rgba(22,62,60,0.14)]">
                    <Groups item={item} onCallback={callback} />
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="ml-auto hidden items-center gap-2.5 lg:flex">
          <LoginMenu />
          <button
            data-testid={HEADER.registerJobBtn}
            onClick={() => openJobs("register")}
            className="whitespace-nowrap rounded-full border-2 border-brand-green px-4 py-2 text-sm font-semibold text-teal-900 transition-colors hover:bg-brand-green/20 active:scale-[0.98]"
          >
            Register for Jobs
          </button>
          <button
            data-testid={HEADER.findJobBtn}
            onClick={() => openJobs("find")}
            className="whitespace-nowrap rounded-full border-2 border-teal-800 bg-teal-800 px-4 py-2 text-sm font-semibold text-porcelain shadow-sm transition-colors hover:border-teal-900 hover:bg-teal-900 active:scale-[0.98]"
          >
            Find a Job
          </button>
        </div>

        <button
          data-testid={HEADER.mobileToggle}
          onClick={() => setOpen((v) => !v)}
          className="ml-auto rounded-full p-2 text-teal-900 transition-colors hover:bg-teal-50 lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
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
            data-lenis-prevent
            data-testid="header-mobile-menu"
            className="max-h-[calc(100svh-78px)] overflow-y-auto border-t border-teal-900/10 bg-porcelain px-5 pb-8 pt-4 lg:hidden"
          >
            <div className="grid grid-cols-2 gap-3">
              <button
                data-testid="mobile-register-job-button"
                onClick={() => {
                  setOpen(false);
                  openJobs("register");
                }}
                className="rounded-full border-2 border-brand-green px-4 py-2.5 text-xs font-semibold text-teal-900"
              >
                Register for Jobs
              </button>
              <button
                data-testid="mobile-find-job-button"
                onClick={() => {
                  setOpen(false);
                  openJobs("find");
                }}
                className="rounded-full border-2 border-teal-800 bg-teal-800 px-4 py-2.5 text-xs font-semibold text-porcelain"
              >
                Find a Job
              </button>
            </div>
            <div className="mt-3">
              <LoginMenu className="w-full py-2" />
            </div>
            <nav className="mt-4 flex flex-col">
              {NAV.map((item) => {
                const isOpen = expanded === item.name;
                return (
                  <div key={item.path} className="border-t border-teal-900/10">
                    <div className="flex items-center">
                      <NavLink
                        to={item.path}
                        end={item.path === "/"}
                        data-testid={`mobile-${item.id}`}
                        className={({ isActive }) =>
                          `flex-1 px-3 py-3.5 font-serif text-2xl transition-colors ${isActive ? "text-teal-700" : "text-ink"}`
                        }
                      >
                        {item.name}
                      </NavLink>
                      {item.groups && (
                        <button
                          data-testid={`mobile-${item.id}-toggle`}
                          onClick={() => setExpanded(isOpen ? null : item.name)}
                          aria-expanded={isOpen}
                          aria-label={`${isOpen ? "Hide" : "Show"} ${item.name} menu`}
                          className="flex h-11 w-11 items-center justify-center rounded-full text-teal-800 transition-colors hover:bg-teal-50"
                        >
                          <ChevronDown className={`h-5 w-5 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
                        </button>
                      )}
                    </div>
                    <AnimatePresence initial={false}>
                      {item.groups && isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="pb-3 pl-2">
                            <Groups item={item} onCallback={callback} prefix="mobile-" />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
