"use client";

import { ArrowRight, Menu, Phone, X } from "lucide-react";
import { useLenis } from "lenis/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { Container } from "@/components/Container";
import { phoneHref } from "@/lib/contact";
import type { MenuLink } from "@/lib/directus/menu";

import { isActive } from "./navigation";
import { useScrolled } from "./useScrolled";

const SCROLL_THRESHOLD = 24;

type Props = {
  siteName: string;
  /** Světlé logo na tmavý podklad (Nastavení webu → Logo na tmavém pozadí, jinak Logo). */
  logoUrl: string | null;
  /** Odkazy menu z CMS (Menu → Hlavička). */
  links: MenuLink[];
  ctaLabel: string | null;
  ctaUrl: string | null;
  phone: string | null;
};

// Lišta zarovnaná na hrany obsahu stránky: logo vlevo, menu přesně uprostřed (aktivní stránku podtrhne
// jemná linka v barvě webu), výzva vpravo. Nahoře průhledná, po odscrollování matné sklo s linkou dole.
// Na mobilu menu přes celou obrazovku s očíslovanými odkazy; Esc ho zavře, stránka se pod ním neposouvá.
export function SiteHeader({ siteName, logoUrl, links, ctaLabel, ctaUrl, phone }: Props) {
  const pathname = usePathname();
  const scrolled = useScrolled(SCROLL_THRESHOLD);
  const [menuOpen, setMenuOpen] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    if (!menuOpen) {
      return;
    }
    lenis?.stop();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      lenis?.start();
    };
  }, [menuOpen, lenis]);

  const close = () => setMenuOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      {/* Sklo lišty ve vlastní vrstvě: backdrop-filter přímo na <header> by z něj udělal rámec pro
          position: fixed a mobilní menu přes celou obrazovku by se ořízlo na výšku lišty */}
      <div
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-20 border-b transition-colors duration-500 ${scrolled || menuOpen ? "border-line bg-canvas/80 backdrop-blur-xl" : "border-transparent"}`}
      />
      {/* Tři sloupce: menu je přesně uprostřed, logo a výzva na hranách obsahu */}
      <Container className="relative z-10 grid h-20 grid-cols-[1fr_auto] items-center gap-6 md:grid-cols-[1fr_auto_1fr]">
        <Link href="/" className="justify-self-start rounded-lg" onClick={close}>
          {logoUrl ? (
            // SVG logo z CMS – bez transformací Directusu (unoptimized)
            <Image src={logoUrl} alt={siteName} width={98} height={60} unoptimized className="h-10 w-auto" />
          ) : (
            <span className="text-lg font-semibold tracking-tight">{siteName}</span>
          )}
        </Link>

        <nav aria-label="Hlavní navigace" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {links.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.href}
                  aria-current={isActive(pathname, item.href) ? "page" : undefined}
                  className="relative block py-2 text-sm font-medium text-muted transition-colors duration-300 after:absolute after:inset-x-0 after:-bottom-px after:h-px after:origin-center after:scale-x-0 after:bg-brand-400 after:transition-transform after:duration-300 hover:text-fg aria-[current=page]:text-fg aria-[current=page]:after:scale-x-100"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center justify-self-end gap-2">
          {ctaLabel && ctaUrl && (
            <Link
              href={ctaUrl}
              className="group/cta hidden items-center gap-2 rounded-full bg-brand-500 py-2.5 pr-4 pl-5 text-sm font-medium text-on-brand transition-colors hover:bg-brand-400 sm:inline-flex"
            >
              {ctaLabel}
              <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover/cta:translate-x-0.5" />
            </Link>
          )}
          <button
            type="button"
            className="-mr-3 inline-flex size-12 items-center justify-center rounded-full text-fg transition-colors hover:bg-white/[0.06] md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobilni-menu"
            aria-label={menuOpen ? "Zavřít menu" : "Otevřít menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
          </button>
        </div>
      </Container>

      {menuOpen && (
        <nav
          id="mobilni-menu"
          aria-label="Mobilní navigace"
          data-lenis-prevent
          className="animate-fade-in fixed inset-0 flex flex-col overflow-y-auto bg-canvas/95 px-6 pt-28 pb-8 backdrop-blur-2xl md:hidden"
        >
          <div aria-hidden="true" className="bg-grid mask-fade-center pointer-events-none absolute inset-0 -z-10" />
          <ul className="grid">
            {links.map((item, index) => (
              <li key={item.id} className="border-b border-line">
                <Link
                  href={item.href}
                  aria-current={isActive(pathname, item.href) ? "page" : undefined}
                  className="group/item flex items-baseline gap-5 py-5 text-3xl font-medium tracking-tight text-fg/85 transition-colors hover:text-fg aria-[current=page]:text-fg"
                  onClick={close}
                >
                  <span aria-hidden="true" className="font-mono text-xs text-muted group-aria-[current=page]/item:text-brand-400">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-auto grid gap-3 pt-10">
            {ctaLabel && ctaUrl && (
              <Link
                href={ctaUrl}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-500 px-6 py-3.5 font-medium text-on-brand"
                onClick={close}
              >
                {ctaLabel}
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            )}
            {phone && (
              <a
                href={phoneHref(phone)}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-line-strong px-6 py-3.5 font-medium text-fg"
              >
                <Phone aria-hidden="true" className="size-4 text-brand-400" />
                {phone}
              </a>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
