import "./globals.css";

import localFont from "next/font/local";

import { ScrollEffects } from "@/components/ScrollEffects";
import { SentryInit } from "@/components/SentryInit";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { StructuredData } from "@/components/StructuredData";
import { CookieConsent } from "@/features/cookie-consent";
import { PromoBanner } from "@/features/promo-banner";
import { getLocations } from "@/lib/directus/collections";
import { getMenus } from "@/lib/directus/menu";
import { getActivePromoBanner } from "@/lib/directus/promo-banner";
import { getServices } from "@/lib/directus/services";
import { getSiteSettings } from "@/lib/directus/settings";
import { getRuntimeEnv } from "@/lib/runtime-env";
import { buildBusiness, buildWebSite, profileLinks } from "@/lib/structured-data";

// Geist a Geist Mono (OFL, soubory v app/fonts) – Next.js je servíruje z vlastní domény, proměnné
// --font-geist* čte @theme v globals.css
const geist = localFont({ src: "./fonts/Geist-Variable.woff2", variable: "--font-geist", display: "swap", weight: "100 900" });
const geistMono = localFont({
  src: "./fonts/GeistMono-Variable.woff2",
  variable: "--font-geist-mono",
  display: "swap",
  weight: "100 900",
});

// Animace při scrollu skrývají prvky jen s JavaScriptem a bez „omezit pohyb“ – třídu je nutné nastavit
// před prvním vykreslením, jinak by obsah nejdřív blikl. Pojistka: když se sledování do 3 s nespustí
// (chyba v JS), třída zmizí a všechno je vidět.
const REVEAL_BOOTSTRAP = `(function(){var h=document.documentElement;if(!("IntersectionObserver" in window)||matchMedia("(prefers-reduced-motion: reduce)").matches)return;h.classList.add("reveal-ready");setTimeout(function(){if(!h.hasAttribute("data-reveal-active"))h.classList.remove("reveal-ready")},3000)})()`;

export default async function RootLayout({ children }: LayoutProps<"/">) {
  // Runtime proměnné (DSN, GTM) se klientským komponentám předávají jako props – žádné NEXT_PUBLIC_*.
  const [env, settings, services, locations, menus, promoBanner] = await Promise.all([
    getRuntimeEnv(),
    getSiteSettings(),
    getServices(),
    getLocations(),
    getMenus(),
    getActivePromoBanner(new Date()),
  ]);

  return (
    // suppressHydrationWarning: skript níže přidá <html> třídu reveal-ready ještě před hydratací
    <html lang="cs" className={`${geist.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: REVEAL_BOOTSTRAP }} />
        {/* Firma pro vyhledávače: sídlo = první provozovna, jako kontakty v hlavičce; profily z menu */}
        <StructuredData
          data={buildBusiness({
            siteUrl: env.SITE_URL,
            name: settings.site_name,
            description: settings.seo_description,
            logo: settings.logo,
            image: settings.og_image,
            legalText: settings.legal_text,
            location: locations[0],
            services,
            profiles: profileLinks([...menus.header, ...menus.footer].map((link) => link.href)),
          })}
        />
        <StructuredData
          data={buildWebSite({ siteUrl: env.SITE_URL, name: settings.site_name, description: settings.seo_description })}
        />
      </head>
      <body className="flex min-h-screen flex-col">
        <SentryInit dsn={env.SENTRY_DSN} environment={env.SITE_ENV} />
        <SiteHeader
          siteName={settings.site_name}
          // Tmavý web – světlá varianta loga (bez ní běžné logo)
          logoUrl={settings.logo_inverted ?? settings.logo}
          links={menus.header}
          ctaLabel={settings.header_cta_label ?? null}
          ctaUrl={settings.header_cta_url ?? null}
          // Telefon v mobilním menu: první provozovna (pořadí v Obsah → Provozovny)
          phone={locations[0]?.phone ?? null}
        />
        <main className="flex-1">{children}</main>
        <SiteFooter
          settings={settings}
          services={services}
          locations={locations}
          links={menus.footer}
          year={new Date().getFullYear()}
          cookieSettings={Boolean(env.GTM_ID)}
        />
        {/* Bez GTM web nic, co vyžaduje souhlas (§ 89 odst. 3 ZEK), nespouští – lišta by byla jen na ozdobu */}
        {env.GTM_ID && <CookieConsent gtmId={env.GTM_ID} privacyPage={settings.privacy_page} />}
        {/* key: jiný banner (konec termínu, nová kampaň) = nový stav zavření a odpočtu */}
        {promoBanner && (
          <PromoBanner key={promoBanner.id} banner={promoBanner} waitForConsent={Boolean(env.GTM_ID)} />
        )}
        <ScrollEffects />
      </body>
    </html>
  );
}
