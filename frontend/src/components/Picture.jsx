const srcSet = (src) => {
  if (src.startsWith("/images/")) return `${src.replace("-1200.", "-640.")} 640w, ${src} 1200w`;
  if (src.includes("w=1200")) return `${src.replace("w=1200", "w=640")} 640w, ${src} 1200w`;
  return undefined;
};

export default function Picture({ src, alt, className, eager = false, sizes = "(min-width: 1024px) 50vw, 100vw" }) {
  return (
    <img
      src={src}
      srcSet={srcSet(src)}
      sizes={sizes}
      alt={alt}
      className={className}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
    />
  );
}
