import { ContactCards } from "@/components/ContactCards";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import type { BlockItems } from "@/lib/directus/pages";

// Kontaktní osoby zadané přímo v bloku (pořadí přetažením v CMS) – např. pod kartami provozoven
export function ContactsBlock({ block }: { block: BlockItems["block_contacts"] }) {
  const hasHeading = Boolean(block.eyebrow || block.title || block.text);
  return (
    <Section background={block.background}>
      {hasHeading && <SectionHeading eyebrow={block.eyebrow} title={block.title} text={block.text} />}
      {block.contacts.length > 0 && (
        <div className={hasHeading ? "mt-14" : ""}>
          <ContactCards contacts={block.contacts} />
        </div>
      )}
    </Section>
  );
}
