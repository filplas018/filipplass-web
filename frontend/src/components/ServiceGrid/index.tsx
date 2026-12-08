import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { ServiceIcon } from "@/components/ServiceIcon";
import { CARD_GRID, cardSpan, isLoneLast } from "@/lib/grid";
import type { ServiceSummary } from "@/lib/directus/services";
import { revealDelay } from "@/lib/reveal";

type Props = {
  services: ServiceSummary[];
};

// Karty služeb: fotka služby, přes její spodní hranu ikona, pořadové číslo, název, krátký popis a šipka
// na stránku služby. Mřížka bez děr (lib/grid) – karta, která zbyde sama v poslední řadě, je přes celou
// šířku s fotkou vlevo a textem vpravo.
export function ServiceGrid({ services }: Props) {
  return (
    <ul className={CARD_GRID}>
      {services.map((service, index) => {
        const wide = isLoneLast(index, services.length);
        return (
          <li key={service.id} data-reveal style={revealDelay(index)} className={cardSpan(index, services.length)}>
            <Link
              href={`/sluzby/${service.slug}`}
              className={`group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-raised/50 transition-colors duration-300 hover:border-line-strong hover:bg-raised ${wide ? "lg:grid lg:grid-cols-[2fr_3fr]" : ""}`}
            >
              {/* Široká karta má fotku v poměru 16:9 jako ostatní – výřez se neořízne na nízký pruh */}
              <div className="relative aspect-[16/9] overflow-hidden bg-raised">
                {service.image && (
                  <Image
                    src={service.image}
                    alt=""
                    fill
                    sizes={wide ? "(min-width: 1024px) 40vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
                    className="object-cover opacity-75 saturate-[0.85] transition duration-700 ease-out group-hover:scale-[1.03] group-hover:opacity-90"
                  />
                )}
                <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-raised/90 via-transparent to-transparent" />
              </div>
              <div className={`relative flex flex-1 flex-col px-8 pb-8 ${wide ? "lg:justify-center lg:p-10" : ""}`}>
                <div className={`flex items-end justify-between ${wide ? "lg:mt-0" : "-mt-6"}`}>
                  <span className="flex size-12 items-center justify-center rounded-2xl border border-brand-400/25 bg-canvas text-brand-400">
                    <ServiceIcon name={service.icon} className="size-6" />
                  </span>
                  <span aria-hidden="true" className="font-mono text-xs text-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-semibold tracking-tight text-fg">{service.title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-muted">{service.summary}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-brand-400 transition-colors group-hover:text-brand-300">
                  Více o službě
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
