import { describe, expect, it } from "vitest";

import type { LocationItem } from "./directus/collections";
import {
  buildArticle,
  buildBreadcrumbs,
  buildBusiness,
  buildService,
  buildWebSite,
  companyIds,
  openingHoursSpecification,
  postalAddress,
  profileLinks,
  serializeJsonLd,
} from "./structured-data";

const SITE_URL = "https://example.cz";
const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

const OFFICE: LocationItem = {
  id: 1,
  name: "Kancelář Praha",
  street: "Ukázková 1",
  city: "110 00 Praha 1",
  phone: "+420 123 456 789",
  email: "info@example.cz",
  opening_hours: [
    { days: "Pondělí – pátek", hours: "9:00 – 17:00" },
    { days: "Sobota – neděle", hours: "zavřeno" },
  ],
};

// Jak to uvidí vyhledávač: bez klíčů s prázdnou hodnotou
const asJson = (value: unknown) => JSON.parse(JSON.stringify(value)) as Record<string, unknown>;

describe("openingHoursSpecification", () => {
  it("rozsah dnů, jednotlivý den i víc časů za den; řádky bez dnů a časů vynechá", () => {
    expect(
      openingHoursSpecification([
        { days: "Pondělí – Pátek", hours: "7:00 – 12:00, 13:00 – 15:30" },
        { days: "So", hours: "8.00-11.00" },
        { days: "Neděle", hours: "zavřeno" },
        { days: "Mimo pracovní dobu", hours: "8:00 – 16:00" },
      ]),
    ).toEqual([
      { "@type": "OpeningHoursSpecification", dayOfWeek: WEEKDAYS, opens: "07:00", closes: "12:00" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: WEEKDAYS, opens: "13:00", closes: "15:30" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Saturday"], opens: "08:00", closes: "11:00" },
    ]);
  });

  it("výčet dnů se zkratkami s tečkou", () => {
    expect(openingHoursSpecification([{ days: "Po., St, Pá", hours: "9:00–17:00" }])).toEqual([
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Wednesday", "Friday"],
        opens: "09:00",
        closes: "17:00",
      },
    ]);
  });

  it("obrácený rozsah, neznámý konec rozsahu a víc pomlček nejsou dny", () => {
    const hours = "8:00 – 16:00";
    expect(
      openingHoursSpecification([
        { days: "Pátek – Pondělí", hours },
        { days: "Pondělí – svátky", hours },
        { days: "Po – St – Pá", hours },
      ]),
    ).toEqual([]);
  });

  it("bez otevírací doby prázdné", () => {
    expect(openingHoursSpecification(null)).toEqual([]);
  });
});

describe("postalAddress", () => {
  it("rozdělí PSČ a obec", () => {
    expect(postalAddress(OFFICE)).toEqual({
      "@type": "PostalAddress",
      streetAddress: "Ukázková 1",
      postalCode: "110 00",
      addressLocality: "Praha 1",
      addressCountry: "CZ",
    });
  });

  it("obec bez PSČ a adresa jen s ulicí", () => {
    expect(asJson(postalAddress({ street: null, city: "Brno" }))).toEqual({
      "@type": "PostalAddress",
      addressLocality: "Brno",
      addressCountry: "CZ",
    });
    expect(asJson(postalAddress({ street: "Ukázková 1", city: null }))).toEqual({
      "@type": "PostalAddress",
      streetAddress: "Ukázková 1",
      addressCountry: "CZ",
    });
  });

  it("bez ulice i obce žádná adresa", () => {
    expect(postalAddress({ street: "", city: null })).toBeUndefined();
  });
});

describe("companyIds", () => {
  it("IČ a DIČ z povinných údajů", () => {
    expect(companyIds("Launchpad s.r.o., Ukázková 1 · IČ: 12345678 · DIČ: CZ12345678 · Zapsáno …")).toEqual({
      identifier: { "@type": "PropertyValue", propertyID: "IČO", value: "12345678" },
      vatID: "CZ12345678",
    });
  });

  it("IČO bez DIČ; DIČ se za IČO nepovažuje", () => {
    expect(asJson(companyIds("IČO 87654321"))).toEqual({
      identifier: { "@type": "PropertyValue", propertyID: "IČO", value: "87654321" },
    });
    expect(asJson(companyIds("DIČ: CZ12345678"))).toEqual({ vatID: "CZ12345678" });
    expect(asJson(companyIds(null))).toEqual({});
  });
});

describe("buildBusiness", () => {
  it("firma s adresou, kontakty, otevírací dobou, údaji z rejstříku, profily a nabídkou", () => {
    expect(
      asJson(
        buildBusiness({
          siteUrl: SITE_URL,
          name: "Launchpad",
          description: "Služby pro malé firmy",
          logo: "https://cms.example.cz/assets/logo",
          image: "https://cms.example.cz/assets/og",
          legalText: "IČ: 12345678 · DIČ: CZ12345678",
          location: OFFICE,
          services: [{ title: "Realizace", slug: "realizace" }],
          profiles: ["https://www.linkedin.com/company/launchpad"],
        }),
      ),
    ).toEqual({
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "@id": "https://example.cz/#firma",
      name: "Launchpad",
      description: "Služby pro malé firmy",
      url: "https://example.cz/",
      logo: "https://cms.example.cz/assets/logo",
      image: "https://cms.example.cz/assets/og",
      telephone: "+420 123 456 789",
      email: "info@example.cz",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Ukázková 1",
        postalCode: "110 00",
        addressLocality: "Praha 1",
        addressCountry: "CZ",
      },
      openingHoursSpecification: [
        { "@type": "OpeningHoursSpecification", dayOfWeek: WEEKDAYS, opens: "09:00", closes: "17:00" },
      ],
      identifier: { "@type": "PropertyValue", propertyID: "IČO", value: "12345678" },
      vatID: "CZ12345678",
      sameAs: ["https://www.linkedin.com/company/launchpad"],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: "Realizace", url: "https://example.cz/sluzby/realizace" },
          },
        ],
      },
    });
  });

  it("bez provozovny a služeb jen název a adresa webu; obrázek bez obrázku pro sdílení = logo", () => {
    expect(
      asJson(
        buildBusiness({
          siteUrl: SITE_URL,
          name: "Launchpad",
          description: "",
          logo: "https://cms.example.cz/assets/logo",
          location: undefined,
          services: [],
          profiles: [],
        }),
      ),
    ).toEqual({
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "@id": "https://example.cz/#firma",
      name: "Launchpad",
      url: "https://example.cz/",
      logo: "https://cms.example.cz/assets/logo",
      image: "https://cms.example.cz/assets/logo",
    });
  });

  it("provozovna bez kontaktů a otevírací doby", () => {
    expect(
      asJson(
        buildBusiness({
          siteUrl: SITE_URL,
          name: "Launchpad",
          location: { id: 1, name: "Kancelář", street: null, city: null, phone: "", opening_hours: null },
          services: [],
        }),
      ),
    ).toEqual({
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "@id": "https://example.cz/#firma",
      name: "Launchpad",
      url: "https://example.cz/",
    });
  });
});

describe("buildService", () => {
  it("služba odkazuje na firmu jako poskytovatele", () => {
    expect(
      asJson(
        buildService({
          siteUrl: SITE_URL,
          title: "Realizace",
          slug: "realizace",
          description: "Od návrhu po spuštění",
          image: "https://cms.example.cz/assets/realizace",
        }),
      ),
    ).toEqual({
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Realizace",
      description: "Od návrhu po spuštění",
      url: "https://example.cz/sluzby/realizace",
      image: "https://cms.example.cz/assets/realizace",
      provider: { "@id": "https://example.cz/#firma" },
    });
  });

  it("bez popisu a fotky jen název, adresa a poskytovatel", () => {
    expect(asJson(buildService({ siteUrl: SITE_URL, title: "Realizace", slug: "realizace" }))).toEqual({
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Realizace",
      url: "https://example.cz/sluzby/realizace",
      provider: { "@id": "https://example.cz/#firma" },
    });
  });
});

describe("buildWebSite", () => {
  it("web vydává firma; prázdný popis vynechá", () => {
    expect(asJson(buildWebSite({ siteUrl: SITE_URL, name: "Launchpad", description: "" }))).toEqual({
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": "https://example.cz/#web",
      name: "Launchpad",
      url: "https://example.cz/",
      inLanguage: "cs-CZ",
      publisher: { "@id": "https://example.cz/#firma" },
    });
  });
});

describe("profileLinks", () => {
  it("z odkazů menu vybere profily na sociálních sítích (i s www a subdoménou) bez duplicit", () => {
    expect(
      profileLinks([
        "/kontakt",
        "#formular",
        "https://www.linkedin.com/in/jan-novak/",
        "https://cz.linkedin.com/company/acme",
        "https://www.facebook.com/acme",
        "https://www.linkedin.com/in/jan-novak/",
        "https://example.cz/blog",
        "mailto:info@example.cz",
      ]),
    ).toEqual(["https://www.linkedin.com/in/jan-novak/", "https://cz.linkedin.com/company/acme", "https://www.facebook.com/acme"]);
  });

  it("doménu, která jen končí stejnými písmeny, za profil nepovažuje", () => {
    expect(profileLinks(["https://notlinkedin.com/x", "https://box.com/acme"])).toEqual([]);
  });
});

describe("buildBreadcrumbs", () => {
  it("položky číslované od 1 s absolutní adresou", () => {
    expect(
      buildBreadcrumbs(SITE_URL, [
        { name: "Úvod", path: "/" },
        { name: "Služby", path: "/sluzby" },
        { name: "Realizace", path: "/sluzby/realizace" },
      ]),
    ).toEqual({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Úvod", item: "https://example.cz/" },
        { "@type": "ListItem", position: 2, name: "Služby", item: "https://example.cz/sluzby" },
        { "@type": "ListItem", position: 3, name: "Realizace", item: "https://example.cz/sluzby/realizace" },
      ],
    });
  });
});

describe("buildArticle", () => {
  const ARTICLE = { siteUrl: SITE_URL, siteName: "Launchpad", title: "První článek", slug: "prvni-clanek" };
  const BUSINESS = { "@type": "LocalBusiness", "@id": "https://example.cz/#firma", name: "Launchpad", url: "https://example.cz/" };

  it("článek s firmou jako autorem i vydavatelem, datem vydání a úpravy", () => {
    expect(
      asJson(
        buildArticle({
          ...ARTICLE,
          description: "Perex",
          image: "https://cms.example.cz/assets/cover",
          publishedTime: "2026-05-01T09:00:00.000Z",
          modifiedTime: "2026-05-03T10:00:00.000Z",
        }),
      ),
    ).toEqual({
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: "První článek",
      description: "Perex",
      image: "https://cms.example.cz/assets/cover",
      datePublished: "2026-05-01T09:00:00.000Z",
      dateModified: "2026-05-03T10:00:00.000Z",
      url: "https://example.cz/blog/prvni-clanek",
      mainEntityOfPage: "https://example.cz/blog/prvni-clanek",
      inLanguage: "cs-CZ",
      author: BUSINESS,
      publisher: BUSINESS,
    });
  });

  it("neupravený článek má datum úpravy rovné datu vydání; bez perexu a obálky je vynechá", () => {
    const article = asJson(buildArticle({ ...ARTICLE, publishedTime: "2026-05-01T09:00:00.000Z", modifiedTime: null }));

    expect(article).toMatchObject({ datePublished: "2026-05-01T09:00:00.000Z", dateModified: "2026-05-01T09:00:00.000Z" });
    expect(article).not.toHaveProperty("description");
    expect(article).not.toHaveProperty("image");
  });

  it("článek bez data vydání nemá ani datum úpravy (nevymýšlí ho)", () => {
    const article = asJson(buildArticle({ ...ARTICLE, publishedTime: null, modifiedTime: null }));

    expect(article).not.toHaveProperty("datePublished");
    expect(article).not.toHaveProperty("dateModified");
  });
});

describe("serializeJsonLd", () => {
  it("text z CMS nemůže ukončit značku <script>", () => {
    const json = serializeJsonLd({ name: "</script><script>alert(1)</script>" });

    expect(json).not.toContain("<");
    expect(JSON.parse(json)).toEqual({ name: "</script><script>alert(1)</script>" });
  });
});
