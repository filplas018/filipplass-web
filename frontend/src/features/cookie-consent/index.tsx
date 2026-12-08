"use client";

import Link from "next/link";

import { useCookieConsent } from "./useCookieConsent";

type Props = {
  /** GTM kontejner z runtime proměnné GTM_ID. Bez něj web nic nevyžadující souhlas nespouští a lišta se nevykreslí (layout). */
  gtmId: string;
  /** Stránka o zpracování osobních údajů z Nastavení webu (podrobnosti o cookies). */
  privacyPage: { permalink: string; title: string } | null;
};

const CATEGORIES = [
  {
    key: "analytics",
    label: "Analytika",
    description:
      "Google Analytics: počet návštěv, které stránky se čtou a odkud návštěvníci přicházejí. Ukládá cookies _ga " +
      "(až 2 roky) a předává údaje o návštěvě společnosti Google.",
  },
  {
    key: "marketing",
    label: "Marketing",
    description:
      "Reklamní nástroje Google (např. Google Ads): měření úspěšnosti reklam a jejich přizpůsobení. Ukládá cookies " +
      "_gcl (až 90 dní) a předává údaje o návštěvě společnosti Google.",
  },
] as const;

// Přijmout i Odmítnout mají stejnou podobu – volba nesmí být k souhlasu postrkovaná (ÚOOÚ, EDPB)
const choiceClass =
  "rounded-full border border-line-strong bg-elevated px-5 py-2.5 text-sm font-medium text-fg transition-colors hover:border-white/30 hover:bg-white/[0.08]";

export function CookieConsent({ gtmId, privacyPage }: Props) {
  const consent = useCookieConsent(gtmId);
  if (!consent.isOpen) {
    return null;
  }

  return (
    <section
      role="dialog"
      aria-labelledby="cookie-consent-title"
      className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-2xl rounded-3xl border border-line-strong bg-raised/95 p-6 text-fg shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-7"
    >
      <h2 id="cookie-consent-title" className="text-lg font-semibold">
        Cookies a soukromí
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Statistiky návštěvnosti a reklamní nástroje Google spustíme jen s vaším souhlasem. Bez něj web funguje stejně.
        Volbu můžete kdykoliv změnit nebo odvolat přes Nastavení cookies v patičce.
        {privacyPage && (
          <>
            {" "}
            Podrobnosti v dokumentu{" "}
            <Link href={privacyPage.permalink} className="underline underline-offset-4 transition-colors hover:text-fg">
              {privacyPage.title}
            </Link>
            .
          </>
        )}
      </p>

      {consent.showDetails && (
        <fieldset className="mt-4 space-y-3">
          <legend className="sr-only">Kategorie cookies</legend>
          {CATEGORIES.map((category) => (
            <label key={category.key} className="flex items-start gap-3">
              <input
                type="checkbox"
                className="mt-1 accent-brand-500"
                checked={consent.draft[category.key]}
                onChange={() => consent.toggle(category.key)}
              />
              <span>
                <span className="block font-medium">{category.label}</span>
                <span className="block text-sm text-muted">{category.description}</span>
              </span>
            </label>
          ))}
        </fieldset>
      )}

      <div className="mt-6 flex flex-wrap gap-3">
        <button type="button" className={choiceClass} onClick={consent.acceptAll}>
          Přijmout vše
        </button>
        <button type="button" className={choiceClass} onClick={consent.rejectAll}>
          Odmítnout vše
        </button>
        {consent.showDetails ? (
          <button
            type="button"
            className="rounded-full border border-line px-5 py-2.5 text-sm font-medium transition-colors hover:border-line-strong"
            onClick={consent.saveDraft}
          >
            Uložit volbu
          </button>
        ) : (
          <button
            type="button"
            className="rounded-full px-5 py-2.5 text-sm font-medium underline underline-offset-4"
            onClick={consent.openDetails}
          >
            Nastavení
          </button>
        )}
      </div>
    </section>
  );
}
