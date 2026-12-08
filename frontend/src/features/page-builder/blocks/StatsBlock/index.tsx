import { ButtonLink } from "@/components/ButtonLink";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { Stats } from "@/components/Stats";
import type { BlockItems } from "@/lib/directus/pages";

// Nadpis s textem a tlačítkem vedle sebe, pod nimi čísla v jedné řadě
export function StatsBlock({ block }: { block: BlockItems["block_stats"] }) {
  return (
    <Section>
      <div className="grid items-end gap-10 lg:grid-cols-[1fr_auto] lg:gap-24">
        <SectionHeading eyebrow={block.eyebrow} title={block.title} text={block.text} />
        {block.button_label && block.button_url && (
          <ButtonLink href={block.button_url} variant="outline" arrow className="justify-self-start">
            {block.button_label}
          </ButtonLink>
        )}
      </div>
      {block.stats && block.stats.length > 0 && (
        <div className="mt-16">
          <Stats items={block.stats} />
        </div>
      )}
    </Section>
  );
}
