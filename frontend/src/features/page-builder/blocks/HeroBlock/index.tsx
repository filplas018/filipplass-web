import { ButtonLink } from "@/components/ButtonLink";
import { Hero } from "@/components/Hero";
import type { BlockItems } from "@/lib/directus/pages";

export function HeroBlock({ block }: { block: BlockItems["block_hero"] }) {
  return (
    <Hero title={block.title} text={block.text} imageUrl={block.image} size={block.size ?? "page"}>
      {block.buttons?.map((button, index) => (
        <ButtonLink
          key={`${button.url}-${button.label}`}
          href={button.url}
          variant={button.variant === "outline" ? "outline" : "primary"}
          arrow={index === 0}
        >
          {button.label}
        </ButtonLink>
      ))}
    </Hero>
  );
}
