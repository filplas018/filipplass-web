import { Clock, Mail, MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";

import type { LocationItem } from "@/lib/directus/collections";
import { emailHref, phoneHref } from "@/lib/contact";

type Props = {
  location: LocationItem;
  /** Nadpis karty – bez něj se použije název provozovny. */
  title?: string;
  children?: ReactNode;
};

const ICON = "mt-0.5 size-5 shrink-0 text-brand-400";
const LINK = "font-medium text-fg underline-offset-4 transition-colors hover:text-brand-300 hover:underline";

// Adresa, telefon, e-mail a otevírací doba provozovny (Obsah → Provozovny v CMS).
export function LocationCard({ location, title, children }: Props) {
  const address = [location.street, location.city].filter(Boolean).join(", ");

  return (
    // Výška podle sousedního obsahu (formulář vedle) – poznámka a obsah karty sednou k dolnímu okraji
    <div data-reveal className="flex h-full flex-col rounded-3xl border border-line bg-raised/60 p-8">
      <h3 className="text-xl font-semibold tracking-tight text-fg">{title ?? location.name}</h3>
      <ul className="mt-6 grid gap-4">
        {address && (
          <li className="flex gap-3">
            <MapPin aria-hidden="true" className={ICON} />
            <span>
              <span className="sr-only">Adresa: </span>
              {location.map_url ? (
                <a href={location.map_url} className={LINK} target="_blank" rel="noopener noreferrer">
                  {address}
                </a>
              ) : (
                address
              )}
            </span>
          </li>
        )}
        {location.phone && (
          <li className="flex gap-3">
            <Phone aria-hidden="true" className={ICON} />
            <a href={phoneHref(location.phone)} className={LINK}>
              <span className="sr-only">Telefon: </span>
              {location.phone}
            </a>
          </li>
        )}
        {location.email && (
          <li className="flex gap-3">
            <Mail aria-hidden="true" className={ICON} />
            <a href={emailHref(location.email)} className={`${LINK} break-all`}>
              <span className="sr-only">E-mail: </span>
              {location.email}
            </a>
          </li>
        )}
      </ul>
      {location.opening_hours && location.opening_hours.length > 0 && (
        <div className="mt-6 border-t border-line pt-6">
          <p className="flex items-center gap-3 font-medium text-fg">
            <Clock aria-hidden="true" className={ICON} />
            Otevírací doba
          </p>
          <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5 pl-8">
            {location.opening_hours.map((row) => (
              <div key={row.days} className="contents">
                <dt className="text-muted">{row.days}</dt>
                <dd className="font-medium text-fg">{row.hours}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
      {(location.note || children) && (
        <div className="mt-auto grid gap-8 pt-6">
          {location.note && <p className="border-t border-line pt-6 text-sm leading-relaxed text-muted">{location.note}</p>}
          {children && <div>{children}</div>}
        </div>
      )}
    </div>
  );
}
