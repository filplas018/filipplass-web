import { expect, test } from "@playwright/test";

import { BASE_URL, dismissCookieBanner, jsonLd, seededArticle } from "../env";

// Obsah pochází z výchozího seedu CMS (cms/seed/content.mjs), který scripts/e2e.sh nahraje do čistého Directusu.

test.describe("obsah z Directusu", () => {
  test("úvodní stránka: hero, karty služeb, fotodlaždice a SEO metadata", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByRole("link", { name: /Aplikace na míru/ }).first()).toHaveAttribute("href", "/sluzby/aplikace-na-miru");
    await expect(page.getByRole("heading", { level: 3, name: "Velké projekty" })).toBeVisible();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", BASE_URL);
    // SEO titulek úvodní stránky z CMS + název webu
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
      "content",
      "Software na míru, digitalizace a automatizace | Filip Plass",
    );
    // SEO obrázek stránky z CMS
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /\/assets\//);
    // Strukturovaná data o firmě z Nastavení webu a první provozovny
    const [business, website] = await jsonLd(page);
    expect(business).toMatchObject({
      "@type": "LocalBusiness",
      "@id": `${BASE_URL}/#firma`,
      name: "Filip Plass",
      telephone: "+420 773 030 015",
      address: { addressLocality: "Liberec", addressCountry: "CZ" },
      // IČO z povinných údajů v Nastavení webu
      identifier: { "@type": "PropertyValue", propertyID: "IČO", value: "17384451" },
      // Profil z odkazu v patičce
      sameAs: ["https://www.linkedin.com/in/filip-plass-5167b0241/"],
    });
    expect(website).toMatchObject({ "@type": "WebSite", url: `${BASE_URL}/`, publisher: { "@id": `${BASE_URL}/#firma` } });
    // Úvodní stránka drobečkovou navigaci nemá
    expect(await jsonLd(page)).not.toContainEqual(expect.objectContaining({ "@type": "BreadcrumbList" }));
  });

  test("hlavička: logo z CMS a odkaz na aktuální stránku", async ({ page }) => {
    await page.goto("/kontakt");

    await expect(page.getByRole("banner").getByRole("img", { name: "Filip Plass" })).toBeVisible();
    await expect(page.getByRole("navigation", { name: "Hlavní navigace" }).getByRole("link", { name: "Kontakt" })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  test("služby: přehled vede na stránku služby s obsahem z Markdownu a seznamem bodů", async ({ page }) => {
    await page.goto("/sluzby");
    await page.getByRole("main").getByRole("link", { name: /Automatizace/ }).first().click();

    await expect(page).toHaveURL("/sluzby/automatizace");
    await expect(page.getByRole("heading", { level: 1, name: "Automatizace" })).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: "Co se dá automatizovat" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Co zahrnuje" })).toBeVisible();

    // Metadata tak, jak je vidí vyhledávač (přímé načtení, ne klientská navigace)
    await page.reload();
    await expect(page).toHaveTitle("Automatizace | Filip Plass");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `${BASE_URL}/sluzby/automatizace`);
    // Služba s firmou jako poskytovatelem (firma je v layoutu) a cesta Úvod → Služby → služba
    const data = await jsonLd(page);
    expect(data).toContainEqual(
      expect.objectContaining({ "@type": "Service", name: "Automatizace", provider: { "@id": `${BASE_URL}/#firma` } }),
    );
    expect(data).toContainEqual({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Úvod", item: `${BASE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Služby", item: `${BASE_URL}/sluzby` },
        { "@type": "ListItem", position: 3, name: "Automatizace", item: `${BASE_URL}/sluzby/automatizace` },
      ],
    });
  });

  test("kontakt: kontaktní osoba s telefonem a e-mailem a fakturační údaje", async ({ page }) => {
    await page.goto("/kontakt");

    const people = page.locator("section", { has: page.getByRole("heading", { level: 2, name: "S kým budete mluvit" }) });
    await expect(people.getByRole("heading", { level: 3, name: "Bc. Filip Plass" })).toBeVisible();
    await expect(people.getByRole("link", { name: /773 030 015/ })).toHaveAttribute("href", "tel:+420773030015");
    await expect(people.getByRole("link", { name: /filipplass@gmail.com/ })).toHaveAttribute("href", "mailto:filipplass@gmail.com");
    await expect(page.getByRole("main").getByText("IČO: 17384451")).toBeVisible();
  });

  test("textová stránka z CMS je na vlastní adrese a odkazuje na ni patička", async ({ page }) => {
    await page.goto("/");
    await dismissCookieBanner(page);
    await page.getByRole("contentinfo").getByRole("link", { name: "Ochrana osobních údajů" }).click();

    await expect(page).toHaveURL("/ochrana-osobnich-udaju");
    await expect(page.getByRole("heading", { level: 1, name: "Ochrana osobních údajů" })).toBeVisible();
  });

  test("blog vede na detail článku s vykresleným Markdownem bez raw HTML", async ({ page }) => {
    const { title, slug } = seededArticle();

    await page.goto("/blog");
    await page.getByRole("link", { name: title }).click();

    await expect(page).toHaveURL(`/blog/${slug}`);
    await expect(page.getByRole("heading", { level: 1, name: title })).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: "Podnadpis z Markdownu" })).toBeVisible();
    await expect(page.locator("strong", { hasText: "tučným" })).toBeVisible();
    expect(await page.evaluate(() => "__xss" in window)).toBe(false);

    // Metadata tak, jak je vidí vyhledávač (přímé načtení, ne klientská navigace)
    await page.reload();
    await expect(page).toHaveTitle(new RegExp(title));
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `${BASE_URL}/blog/${slug}`);
    await expect(page.locator('meta[property="og:type"]')).toHaveAttribute("content", "article");
    // Článek s firmou jako autorem a cesta Úvod → Blog → článek
    const data = await jsonLd(page);
    expect(data).toContainEqual(
      expect.objectContaining({
        "@type": "BlogPosting",
        headline: title,
        url: `${BASE_URL}/blog/${slug}`,
        author: expect.objectContaining({ "@id": `${BASE_URL}/#firma`, name: "Filip Plass" }),
      }),
    );
    expect(data).toContainEqual(
      expect.objectContaining({
        "@type": "BreadcrumbList",
        itemListElement: [
          expect.objectContaining({ position: 1, name: "Úvod" }),
          expect.objectContaining({ position: 2, name: "Blog", item: `${BASE_URL}/blog` }),
          expect.objectContaining({ position: 3, name: title, item: `${BASE_URL}/blog/${slug}` }),
        ],
      }),
    );
  });

  test("neexistující stránka, služba i článek vrátí 404", async ({ page }) => {
    for (const path of ["/tato-stranka-neexistuje", "/sluzby/neexistuje", "/blog/tento-clanek-neexistuje"]) {
      const response = await page.goto(path);

      expect(response?.status()).toBe(404);
      await expect(page.getByRole("heading", { name: "Stránka nenalezena" })).toBeVisible();
    }
  });

  test("sitemap obsahuje stránky, služby, textové stránky i publikovaný článek", async ({ request }) => {
    const response = await request.get("/sitemap.xml");

    expect(response.status()).toBe(200);
    const body = await response.text();
    for (const path of ["/sluzby", "/reference", "/o-mne", "/kontakt", "/blog", "/sluzby/aplikace-na-miru", "/ochrana-osobnich-udaju"]) {
      expect(body).toContain(`<loc>${BASE_URL}${path}</loc>`);
    }
    expect(body).toContain(`<loc>${BASE_URL}/blog/${seededArticle().slug}</loc>`);
  });
});
