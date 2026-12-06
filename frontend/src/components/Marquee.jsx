const items = [
  "Safe Hands",
  "Kind Hearts",
  "Dignity First",
  "Everyday Independence",
  "Respecting Choices",
  "Connection & Belonging",
  "NDIS Support",
  "DVA Support",
  "Care With Understanding",
];

export default function Marquee() {
  return (
    <div data-testid="home-marquee" className="relative overflow-hidden bg-teal-900 py-6 grain" aria-hidden="true">
      <div className="flex w-max animate-marquee items-center gap-16 pr-16">
        {[...items, ...items].map((item, i) => (
          <span key={i} className="flex items-center gap-16">
            <span className="whitespace-nowrap font-serif text-2xl italic text-porcelain/90 sm:text-3xl">
              {item}
            </span>
            <span className="h-2 w-2 rounded-full bg-brand-green" />
          </span>
        ))}
      </div>
    </div>
  );
}
