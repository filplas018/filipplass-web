// Strukturovaná data schema.org (JSON-LD) o firmě, webu, službách a článcích – vyhledávač z nich bere
// název, adresu, kontakty, otevírací dobu, nabídku, drobečkovou navigaci a údaje článku bez odhadování
// z textu stránky. Všechno z CMS: Nastavení webu (název, popis, logo, povinné údaje), první provozovna
// (adresa, kontakty, otevírací doba), služby, menu (profily na sociálních sítích), stránky a články.
// Prázdné údaje se vynechají.

import type { LocationItem } from "./directus/collections";

export type JsonLd = { [key: string]: unknown };

const CONTEXT = "https://schema.org";

/**
 * Typ firmy podle schema.org – web ze šablony ho nastaví podle oboru (kap. 8 README), např.
 * `Electrician`, `HomeAndConstructionBusiness`, `Store`, `ProfessionalService`, `Restaurant`.
 */
export const BUSINESS_TYPE = "LocalBusiness";

const DAYS: Record<string, string> = {
  po: "Monday",
  pondělí: "Monday",
  út: "Tuesday",
  úterý: "Tuesday",
  st: "Wednesday",
  středa: "Wednesday",
  čt: "Thursday",
  čtvrtek: "Thursday",
  pá: "Friday",
  pátek: "Friday",
  so: "Saturday",
  sobota: "Saturday",
  ne: "Sunday",
  neděle: "Sunday",
};
const WEEK = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const DASH = /\s*[-–—]\s*/;
const TIME_RANGE = /(\d{1,2})[:.](\d{2})\s*[-–—]\s*(\d{1,2})[:.](\d{2})/g;
const POSTAL_CITY = /^(\d{3}\s?\d{2})\s+(.+)$/;
// „IČ: 12345678“ / „IČO 12345678“, ne „DIČ“
const COMPANY_ID = /(?<!\p{L})IČO?\s*:?\s*(\d{8})\b/u;
const VAT_ID = /DIČ\s*:?\s*([A-Z]{2}\d{8,10})\b/;

// Profily firmy na sociálních sítích (sameAs) – odkazy z menu na tyto domény
const PROFILE_HOSTS = [
  "linkedin.com",
  "facebook.com",
  "instagram.com",
  "x.com",
  "twitter.com",
  "youtube.com",
  "github.com",
  "tiktok.com",
];
const LANGUAGE = "cs-CZ";

/** Kotva firmy v grafu – služby, web a články na ni odkazují jako na poskytovatele / vydavatele. */
export function businessId(siteUrl: string): string {
  return `${siteUrl}/#firma`;
}

/** Odkazy z menu, které vedou na profil na sociální síti (LinkedIn, Facebook …), bez duplicit. */
export function profileLinks(hrefs: string[]): string[] {
  const profiles = hrefs.filter((href) => {
    // Odkaz na stránku webu („/kontakt“) není absolutní URL
    if (!URL.canParse(href)) {
      return false;
    }
    const host = new URL(href).hostname.replace(/^www\./, "");
    return PROFILE_HOSTS.some((profileHost) => host === profileHost || host.endsWith(`.${profileHost}`));
  });
  return [...new Set(profiles)];
}

// „Pondělí – Pátek“, „Po–Pá“, „Po, St, Pá“ → dny v angličtině podle schema.org; jinak null
function parseDays(text: string): string[] | null {
  const result: string[] = [];
  for (const part of text.split(",")) {
    const [start = -1, end = start, ...rest] = part
      .split(DASH)
      .map((token) => WEEK.indexOf(DAYS[token.trim().toLowerCase().replace(/\.$/, "")] ?? ""));
    if (start < 0 || end < start || rest.length > 0) {
      return null;
    }
    result.push(...WEEK.slice(start, end + 1));
  }
  return result;
}

/**
 * Otevírací doba provozovny („Pondělí – Pátek“ + „7:00 – 12:00, 13:00 – 15:30“) jako
 * OpeningHoursSpecification. Řádky, které nejsou dny a časy („po domluvě“, „zavřeno“), se vynechají.
 */
export function openingHoursSpecification(rows: LocationItem["opening_hours"]): JsonLd[] {
  return (rows ?? []).flatMap((row) => {
    const days = parseDays(row.days);
    if (!days) {
      return [];
    }
    return [...row.hours.matchAll(TIME_RANGE)].map(([, openH = "", openM = "", closeH = "", closeM = ""]) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: days,
      opens: `${openH.padStart(2, "0")}:${openM}`,
      closes: `${closeH.padStart(2, "0")}:${closeM}`,
    }));
  });
}

/** Adresa provozovny; obec ve tvaru „110 00 Praha 1“ se rozdělí na PSČ a obec. */
export function postalAddress(location: Pick<LocationItem, "street" | "city">): JsonLd | undefined {
  if (!location.street && !location.city) {
    return undefined;
  }
  const match = location.city ? POSTAL_CITY.exec(location.city) : null;
  return {
    "@type": "PostalAddress",
    streetAddress: location.street || undefined,
    postalCode: match?.[1],
    addressLocality: match ? match[2] : location.city || undefined,
    addressCountry: "CZ",
  };
}

/** IČO a DIČ z povinných údajů v Nastavení webu. */
export function companyIds(legalText: string | null | undefined): JsonLd {
  const companyId = COMPANY_ID.exec(legalText ?? "")?.[1];
  const vatId = VAT_ID.exec(legalText ?? "")?.[1];
  return {
    identifier: companyId ? { "@type": "PropertyValue", propertyID: "IČO", value: companyId } : undefined,
    vatID: vatId,
  };
}

export type BusinessInput = {
  siteUrl: string;
  name: string;
  description?: string | null;
  logo?: string | null;
  image?: string | null;
  legalText?: string | null;
  location?: LocationItem | null;
  services: { title: string; slug: string }[];
  /** Profily na sociálních sítích (`profileLinks`). */
  profiles?: string[];
};

export function buildBusiness(input: BusinessInput): JsonLd {
  const { siteUrl, location, services } = input;
  const hours = openingHoursSpecification(location?.opening_hours);
  return {
    "@context": CONTEXT,
    "@type": BUSINESS_TYPE,
    "@id": businessId(siteUrl),
    name: input.name,
    description: input.description || undefined,
    url: `${siteUrl}/`,
    logo: input.logo || undefined,
    image: input.image || input.logo || undefined,
    telephone: location?.phone || undefined,
    email: location?.email || undefined,
    address: location ? postalAddress(location) : undefined,
    openingHoursSpecification: hours.length > 0 ? hours : undefined,
    ...companyIds(input.legalText),
    sameAs: input.profiles?.length ? input.profiles : undefined,
    hasOfferCatalog:
      services.length > 0
        ? {
            "@type": "OfferCatalog",
            itemListElement: services.map((service) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: service.title, url: `${siteUrl}/sluzby/${service.slug}` },
            })),
          }
        : undefined,
  };
}

export type ServiceInput = {
  siteUrl: string;
  title: string;
  slug: string;
  description?: string | null;
  image?: string | null;
};

/** Služba na své stránce – poskytovatelem je firma z layoutu (`@id`). */
export function buildService(input: ServiceInput): JsonLd {
  return {
    "@context": CONTEXT,
    "@type": "Service",
    name: input.title,
    description: input.description || undefined,
    url: `${input.siteUrl}/sluzby/${input.slug}`,
    image: input.image || undefined,
    provider: { "@id": businessId(input.siteUrl) },
  };
}

export type WebSiteInput = {
  siteUrl: string;
  name: string;
  description?: string | null;
};

/** Web jako celek – vydává ho firma z layoutu (`@id`). */
export function buildWebSite(input: WebSiteInput): JsonLd {
  return {
    "@context": CONTEXT,
    "@type": "WebSite",
    "@id": `${input.siteUrl}/#web`,
    name: input.name,
    description: input.description || undefined,
    url: `${input.siteUrl}/`,
    inLanguage: LANGUAGE,
    publisher: { "@id": businessId(input.siteUrl) },
  };
}

export type Breadcrumb = { name: string; path: string };

/** Drobečková navigace od úvodní stránky po aktuální (cesty od kořene webu). */
export function buildBreadcrumbs(siteUrl: string, trail: Breadcrumb[]): JsonLd {
  return {
    "@context": CONTEXT,
    "@type": "BreadcrumbList",
    itemListElement: trail.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: new URL(crumb.path, siteUrl).toString(),
    })),
  };
}

export type ArticleInput = {
  siteUrl: string;
  /** Název webu z Nastavení webu – autor a vydavatel článku. */
  siteName: string;
  title: string;
  slug: string;
  description?: string | null;
  image?: string | null;
  publishedTime?: string | null;
  modifiedTime?: string | null;
};

/**
 * Článek blogu. Autor a vydavatel je firma: s `@id` ji vyhledávač spojí s firmou z layoutu, název
 * a adresa jsou tu i tak, protože je Google u autora vyžaduje.
 */
export function buildArticle(input: ArticleInput): JsonLd {
  const url = `${input.siteUrl}/blog/${input.slug}`;
  const business = { "@type": BUSINESS_TYPE, "@id": businessId(input.siteUrl), name: input.siteName, url: `${input.siteUrl}/` };
  return {
    "@context": CONTEXT,
    "@type": "BlogPosting",
    headline: input.title,
    description: input.description || undefined,
    image: input.image || undefined,
    datePublished: input.publishedTime || undefined,
    dateModified: input.modifiedTime || input.publishedTime || undefined,
    url,
    mainEntityOfPage: url,
    inLanguage: LANGUAGE,
    author: business,
    publisher: business,
  };
}

/** JSON pro `<script type="application/ld+json">` – `<` jako \u003c, aby text z CMS neukončil značku. */
export function serializeJsonLd(data: JsonLd): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
