import { Link } from "react-router-dom";
import { Mail, Phone } from "lucide-react";

const exploreLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Our Services", path: "/services" },
  { name: "Contact", path: "/contact" },
];

const servicesLinks = [
  { name: "NDIS Services", path: "/services/ndis" },
  { name: "DVA Services", path: "/services/dva" },
  { name: "Send an Enquiry", path: "/contact#enquiry" },
];

export default function Footer() {
  return (
    <footer className="bg-teal-950 text-porcelain/80 grain relative">
      <div className="mx-auto max-w-[2200px] lg:px-14 xl:px-20 px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="inline-flex rounded-2xl bg-white p-3 shadow-lg">
              <img src="/elora-logo.webp" width="224" height="224" loading="lazy" decoding="async" alt="Elora Health — Safe Hands. Kind Hearts." className="h-24 w-24 object-contain" />
            </div>
            <p className="mt-6 max-w-sm font-serif text-2xl italic leading-snug text-porcelain">
              Care that sees the person, living the life fully.
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-porcelain/60">
              Support for NDIS participants and veterans, delivered with dignity, warmth and respect — in your home
              and in your community.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-widest2 text-porcelain/50">Explore</h4>
            <ul className="mt-5 space-y-3">
              {exploreLinks.map((l) => (
                <li key={l.path}>
                  <Link to={l.path} className="text-sm transition-colors hover:text-brand-green" data-testid={`footer-link-${l.name.toLowerCase().replace(/\s+/g, "-")}`}>
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-widest2 text-porcelain/50">Services</h4>
            <ul className="mt-5 space-y-3">
              {servicesLinks.map((s) => (
                <li key={s.path}>
                  <Link to={s.path} className="text-sm transition-colors hover:text-brand-green" data-testid={`footer-service-${s.path.split("/").pop().replace("#", "-")}`}>
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-widest2 text-porcelain/50">Talk to us</h4>
            <ul className="mt-5 space-y-4">
              <li>
                <a href="tel:+61474088085" data-testid="footer-phone-link" className="flex items-start gap-3 text-sm transition-colors hover:text-brand-green">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" />
                  +61 474 088 085
                </a>
              </li>
              <li>
                <a href="mailto:elorahealth1@gmail.com" data-testid="footer-email-link" className="flex items-start gap-3 break-all text-sm transition-colors hover:text-brand-green">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" />
                  elorahealth1@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-porcelain/10 pt-8">
          <p className="max-w-3xl font-serif text-sm italic leading-relaxed text-porcelain/50">
            Elora Health acknowledges the Traditional Custodians of the lands across Australia on which we live and
            provide care. We pay our deep respects to Elders past, present and emerging.
          </p>
          <div className="mt-6 flex flex-col gap-2 text-xs text-porcelain/40 sm:flex-row sm:items-center sm:justify-between">
            <p data-testid="footer-legal-line">
              © {new Date().getFullYear()} Elora Health Pty Ltd &nbsp;•&nbsp; ABN 87 698 080 054 &nbsp;•&nbsp; ACN 698 080 054
            </p>
            <p>Safe Hands. Kind Hearts.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
