import { cn } from "@/lib/utils";

export const LogoMark = ({ className = "w-9 h-9", light = false }) => (
  <svg
    className={className}
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M20 36C20 36 6 26.5 6 16.5C6 11.25 10.25 7 15.5 7C17.5 7 19.3 7.6 20 8.5C20.7 7.6 22.5 7 24.5 7C29.75 7 34 11.25 34 16.5C34 26.5 20 36 20 36Z"
      fill={light ? "rgba(250,248,245,0.14)" : "#E6F0EE"}
      stroke={light ? "#FAF8F5" : "#205452"}
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M13 18C13 18 16 15 20 18C24 21 27 18 27 18"
      stroke={light ? "#FAF8F5" : "#205452"}
      strokeWidth="2"
      strokeLinecap="round"
    />
    <circle cx="20" cy="14" r="2.5" fill="#C86D51" />
  </svg>
);

export default function Logo({ light = false, className = "" }) {
  return (
    <span className={cn("flex items-center gap-3", className)} data-logo="">
      <LogoMark className="w-10 h-10 shrink-0" light={light} />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-serif text-[1.45rem] font-semibold tracking-tight",
            light ? "text-porcelain" : "text-teal-900"
          )}
        >
          Elora Health
        </span>
        <span
          className={cn(
            "text-[0.6rem] uppercase tracking-widest2 font-semibold mt-1",
            light ? "text-porcelain/70" : "text-teal-700/80"
          )}
        >
          Safe Hands. Kind Hearts.
        </span>
      </span>
    </span>
  );
}
