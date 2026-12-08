import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/Container";
import { CookieSettingsButton } from "@/features/cookie-consent/CookieSettingsButton";
import type { LocationItem } from "@/lib/directus/collections";
import type { MenuLink } from "@/lib/directus/menu";
import type { ServiceSummary } from "@/lib/directus/services";
import type { SiteSettings } from "@/lib/directus/settings";
import { emailHref, phoneHref } from "@/lib/contact";

type Props = {
  settings: SiteSettings;
  services: ServiceSummary[];
  locations: LocationItem[];
  /** Odkazy menu z CMS (Menu → Patička). */
  links: MenuLink[];
  year: number;
  /** Odkaz Nastavení cookies – jen když web používá nástroje vyžadující souhlas (GTM). */
  cookieSettings: boolean;
};

const linkClass = "text-muted transition-colors hover:text-fg";
const headingClass = "font-mono text-xs font-medium tracking-[0.18em] text-brand-400 uppercase";

// Patička: nahoře text z Nastavení webu a velký e-mail první provozovny, pod nimi sloupce služeb, odkazů
// a kontaktů, dole logo s povinnými údaji.
export function SiteFooter({ settings, services, locations, links, year, cookieSettings }: Props) {
  const logo = settings.logo_inverted ?? settings.logo;
  const email = locations[0]?.email;
  return (
    <footer className="border-t border-line bg-deep">
      <Container className="pt-20 pb-10 md:pt-28">
        <div className="grid gap-10 border-b border-line pb-16 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-2xl">
            {settings.tagline && <p className={headingClass}>{settings.tagline}</p>}
            {settings.footer_text && (
              <p className="mt-6 text-2xl leading-snug font-medium tracking-tight text-balance text-fg md:text-3xl">
                {settings.footer_text}
              </p>
            )}
          </div>
          {email && (
            <a
              href={emailHref(email)}
              className="group inline-flex items-center gap-3 justify-self-start text-xl font-medium tracking-tight break-all text-fg transition-colors hover:text-brand-300 md:text-2xl"
            >
              {email}
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-line-strong text-brand-400 transition-colors group-hover:border-brand-400/50">
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </span>
            </a>
          )}
        </div>

        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-3">
          <nav aria-label="Služby">
            <p className={headingClass}>Služby</p>
            <ul className="mt-6 grid gap-3 text-sm">
              {services.map((service) => (
                <li key={service.id}>
                  <Link href={`/sluzby/${service.slug}`} className={linkClass}>
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Odkazy">
            <p className={headingClass}>Web</p>
            <ul className="mt-6 grid gap-3 text-sm">
              {links.map((item) => (
                <li key={item.id}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="grid content-start gap-8">
            {locations.map((location) => (
              <address key={location.id} className="text-sm not-italic">
                <p className={headingClass}>{location.name}</p>
                <div className="mt-6 grid gap-1.5 text-muted">
                  {/* Jen vyplněné řádky – bez prázdných mezer */}
                  {[location.street, location.city].filter(Boolean).map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                  {location.phone && (
                    <a href={phoneHref(location.phone)} className={linkClass}>
                      {location.phone}
                    </a>
                  )}
                  {location.email && (
                    <a href={emailHref(location.email)} className={`break-all ${linkClass}`}>
                      {location.email}
                    </a>
                  )}
                </div>
              </address>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-6 border-t border-line pt-8 text-sm text-muted md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            {logo ? (
              <Image src={logo} alt={settings.site_name} width={130} height={80} unoptimized className="h-8 w-auto" />
            ) : (
              <p className="text-lg font-semibold tracking-tight text-fg">{settings.site_name}</p>
            )}
            <p>
              {settings.legal_text && <span>{settings.legal_text} · </span>}© {year} {settings.site_name}
            </p>
          </div>
          {cookieSettings && <CookieSettingsButton />}
        </div>
      </Container>
    </footer>
  );
}
