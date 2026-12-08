import Image from "next/image";
import type { ReactNode } from "react";

import { revealDelay } from "@/lib/reveal";

import { Container } from "@/components/Container";

const SIZES = {
  // Úvodní stránka – nejvíc vzduchu a největší nadpis
  full: { section: "pt-40 pb-24 md:min-h-[88svh] md:pt-52 md:pb-36", title: "md:text-7xl lg:text-8xl" },
  // Hlavní stránky (Služby, detail služby, článek s obálkou)
  page: { section: "pt-40 pb-20 md:pt-52 md:pb-28", title: "md:text-7xl" },
  // Stránky bez fotky (reference, kontakt, textové stránky, 404)
  compact: { section: "pt-40 pb-14 md:pt-48 md:pb-20", title: "md:text-6xl" },
} as const;

type Props = {
  title: string;
  text?: string | null;
  imageUrl?: string | null;
  size?: keyof typeof SIZES;
  /** Malý text nad nadpisem (např. drobečková navigace). */
  eyebrow?: ReactNode;
  /** Tlačítka pod textem. */
  children?: ReactNode;
};

// Začátek každé stránky jako jeden celek: vycentrovaný nadpis na tmavém podkladu s jemnou technickou
// mřížkou. Fotka z CMS je jen sotva znatelná textura v pozadí, k okrajům se rozpustí do podkladu.
// Obsah vyjede postupně hned při načtení (CSS animace v globals.css, ne až po JavaScriptu).
export function Hero({ title, text, imageUrl, size = "page", eyebrow, children }: Props) {
  const sizing = SIZES[size];
  return (
    <section className={`relative isolate flex flex-col justify-center overflow-hidden ${sizing.section}`}>
      {imageUrl && (
        <Image
          src={imageUrl}
          alt=""
          fill
          preload
          loading="eager"
          sizes="100vw"
          className="animate-fade-in mask-fade-center -z-20 object-cover opacity-[0.22] grayscale"
        />
      )}
      <div aria-hidden="true" className="bg-grid mask-fade-center absolute inset-0 -z-10" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-linear-to-t from-canvas to-transparent" />
      <Container className="flex flex-col items-center text-center">
        {eyebrow && (
          <div className="animate-reveal mb-8 inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-4 py-1.5 font-mono text-xs tracking-[0.12em] text-muted uppercase">
            {eyebrow}
          </div>
        )}
        <h1
          className={`animate-reveal max-w-5xl text-4xl leading-[1.04] font-semibold tracking-tight text-balance text-fg sm:text-5xl ${sizing.title}`}
        >
          {title}
        </h1>
        {text && (
          <p className="animate-reveal mt-8 max-w-2xl text-lg leading-relaxed text-pretty text-muted md:text-xl" style={revealDelay(1, 4)}>
            {text}
          </p>
        )}
        {children && (
          <div className="animate-reveal mt-10 flex flex-wrap justify-center gap-3" style={revealDelay(2, 4)}>
            {children}
          </div>
        )}
      </Container>
    </section>
  );
}
