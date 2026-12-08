type Props = {
  eyebrow?: string | null;
  title?: string | null;
  text?: string | null;
  align?: "left" | "center";
  className?: string;
};

// Nadtitulek (drobný technický popisek v Geist Mono s linkou) + nadpis + text – rytmus celého webu.
export function SectionHeading({ eyebrow, title, text, align = "left", className = "" }: Props) {
  const center = align === "center";
  return (
    <div data-reveal className={`${center ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      {eyebrow && (
        <p
          className={`flex items-center gap-3 font-mono text-xs font-medium tracking-[0.18em] text-brand-400 uppercase ${center ? "justify-center" : ""}`}
        >
          <span aria-hidden="true" className="h-px w-6 bg-brand-400/60" />
          {eyebrow}
        </p>
      )}
      {title && (
        <h2 className="mt-5 text-3xl font-semibold tracking-tight text-balance text-fg md:text-5xl md:leading-[1.1]">{title}</h2>
      )}
      {text && <p className="mt-6 text-lg leading-relaxed text-pretty text-muted">{text}</p>}
    </div>
  );
}
