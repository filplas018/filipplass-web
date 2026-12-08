import { Check } from "lucide-react";

import { FeatureBand } from "@/components/FeatureBand";
import { SectionHeading } from "@/components/SectionHeading";
import { CARD_GRID, cardSpan } from "@/lib/grid";
import type { BlockItems } from "@/lib/directus/pages";
import { revealDelay } from "@/lib/reveal";

// Pruh s výhodami: vycentrovaný nadpis a text, pod nimi body jako karty s fajfkou (mřížka bez děr)
export function FeatureBandBlock({ block }: { block: BlockItems["block_feature_band"] }) {
  const points = block.points ?? [];
  return (
    <FeatureBand imageUrl={block.image}>
      <SectionHeading eyebrow={block.eyebrow} title={block.title} text={block.text} align="center" />
      {points.length > 0 && (
        <ul className={`mt-14 ${CARD_GRID}`}>
          {points.map((point, index) => (
            <li
              key={point.text}
              data-reveal
              style={revealDelay(index)}
              className={`flex items-start gap-4 rounded-2xl border border-line bg-canvas/70 p-6 backdrop-blur-sm ${cardSpan(index, points.length)}`}
            >
              <span
                aria-hidden="true"
                className="flex size-8 shrink-0 items-center justify-center rounded-full border border-brand-400/25 bg-brand-500/10 text-brand-400"
              >
                <Check className="size-4" strokeWidth={2.5} />
              </span>
              <span className="pt-1 leading-relaxed text-fg">{point.text}</span>
            </li>
          ))}
        </ul>
      )}
    </FeatureBand>
  );
}
