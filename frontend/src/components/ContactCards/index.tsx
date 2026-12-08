import { Mail, Phone } from "lucide-react";
import Image from "next/image";
import type { CSSProperties } from "react";

import type { ContactItem } from "@/lib/directus/pages";
import { emailHref, phoneHref } from "@/lib/contact";
import { revealDelay } from "@/lib/reveal";

type Props = {
  contacts: ContactItem[];
};

// Šířka kartičky od lg výš; řada je tak široká, kolik karet se do ní má vejít (CSS proměnné níže)
const CARD_REM = 18;
const GAP_REM = 1.25;

/**
 * Kolik karet dát do řady, aby řady byly co nejvyrovnanější: 5 → 3 + 2, 6 → 3 + 3, 7 → 4 + 3
 * (ne 4 + 1 nebo 4 + 2). Řady začínají vlevo jako obsah ostatních bloků.
 */
export function balancedColumns(count: number, max: number): number {
  return Math.ceil(count / Math.ceil(count / max));
}

function rowWidth(columns: number): string {
  return `${columns * CARD_REM + (columns - 1) * GAP_REM}rem`;
}

// Kartičky kontaktních osob vedle sebe (blok Kontaktní osoby): fotka nebo silueta, jméno, pozice,
// telefon a e-mail. Mobil 1 v řadě, tablet 2, od lg vyrovnané řady po nejvýš 3, od xl po nejvýš 4.
// Jediná osoba = jedna karta přes celou šířku s údaji vedle sebe (žádné prázdné místo vedle ní).
export function ContactCards({ contacts }: Props) {
  const single = contacts.length === 1;
  const rows = {
    "--contacts-row-lg": rowWidth(balancedColumns(contacts.length, 3)),
    "--contacts-row-xl": rowWidth(balancedColumns(contacts.length, 4)),
  } as CSSProperties;
  const link = "font-medium break-all text-fg underline-offset-4 transition-colors hover:text-brand-300 hover:underline";

  return (
    <ul style={single ? undefined : rows} className={single ? "grid" : "flex flex-wrap gap-5 lg:max-w-(--contacts-row-lg) xl:max-w-(--contacts-row-xl)"}>
      {contacts.map((contact, index) => (
        <li
          key={contact.id}
          data-reveal
          style={revealDelay(index)}
          className={`rounded-3xl border border-line bg-raised/60 p-7 ${single ? "grid gap-6 sm:grid-cols-[auto_1fr] sm:items-center md:grid-cols-[auto_1fr_auto] md:gap-10 md:p-10" : "w-full sm:w-[calc((100%-1.25rem)/2)] lg:w-72"}`}
        >
          <div className="relative size-16 overflow-hidden rounded-full border border-line bg-elevated">
            {contact.photo ? (
              <Image src={contact.photo} alt="" fill sizes="64px" className="object-cover" />
            ) : (
              <Silhouette variant={contact.silhouette} className="text-white/25" />
            )}
          </div>
          <div className={single ? "" : "mt-6"}>
            <h3 className="text-lg font-semibold tracking-tight text-fg">{contact.name}</h3>
            {contact.position && <p className="mt-1 text-sm text-muted">{contact.position}</p>}
          </div>
          {(contact.phone || contact.email) && (
            <ul
              className={`grid gap-2.5 text-sm ${single ? "border-t border-line pt-5 sm:col-span-2 md:col-span-1 md:border-t-0 md:border-l md:pt-0 md:pl-10 md:text-base" : "mt-6 border-t border-line pt-5"}`}
            >
              {contact.phone && (
                <li className="flex items-center gap-3">
                  <Phone aria-hidden="true" className="size-4 shrink-0 text-brand-400" />
                  <a href={phoneHref(contact.phone)} className={link}>
                    <span className="sr-only">Telefon: </span>
                    {contact.phone}
                  </a>
                </li>
              )}
              {contact.email && (
                <li className="flex items-center gap-3">
                  <Mail aria-hidden="true" className="size-4 shrink-0 text-brand-400" />
                  <a href={emailHref(contact.email)} className={link}>
                    <span className="sr-only">E-mail: </span>
                    {contact.email}
                  </a>
                </li>
              )}
            </ul>
          )}
        </li>
      ))}
    </ul>
  );
}

// Silueta místo chybějící fotky – hlava a ramena, žena s vlasy po ramena
function Silhouette({ variant, className }: { variant: ContactItem["silhouette"]; className: string }) {
  return (
    <svg viewBox="0 0 80 80" aria-hidden="true" data-silhouette={variant} className={`absolute inset-0 size-full ${className}`}>
      {variant === "female" ? (
        <path
          fill="currentColor"
          d="M40 14c-10.5 0-17 7.6-17 18.5 0 7.2-1.8 12.6-4.6 16.6 4.6 1.5 9.4 1.4 13-.4a15 15 0 0 0 17.2 0c3.6 1.8 8.4 1.9 13 .4C58.8 45.1 57 39.7 57 32.5 57 21.6 50.5 14 40 14Zm0 39c-12.6 0-23 6.5-26 16.5L14 80h52l-.1-10.5C63 59.5 52.6 53 40 53Z"
        />
      ) : (
        <path
          fill="currentColor"
          d="M40 16a13 13 0 1 0 0 26 13 13 0 0 0 0-26Zm0 31c-14.4 0-26 8.3-27 20l-.1 13h54.2l-.1-13c-1-11.7-12.6-20-27-20Z"
        />
      )}
    </svg>
  );
}
