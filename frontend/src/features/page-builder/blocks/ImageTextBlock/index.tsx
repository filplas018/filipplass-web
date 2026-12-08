import { ButtonLink } from "@/components/ButtonLink";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { SplitFeature } from "@/components/SplitFeature";
import type { BlockItems } from "@/lib/directus/pages";

export function ImageTextBlock({ block }: { block: BlockItems["block_image_text"] }) {
  return (
    <Section background={block.background}>
      <SplitFeature imageUrl={block.image} reverse={block.image_position === "right"}>
        <SectionHeading eyebrow={block.eyebrow} title={block.title} text={block.text} />
        {block.button_label && block.button_url && (
          <ButtonLink href={block.button_url} variant="outline" arrow className="mt-10">
            {block.button_label}
          </ButtonLink>
        )}
      </SplitFeature>
    </Section>
  );
}
