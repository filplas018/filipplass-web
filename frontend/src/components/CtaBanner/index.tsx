import { ButtonLink } from "@/components/ButtonLink";
import { Container } from "@/components/Container";

type Props = {
  title?: string | null;
  text?: string | null;
  label?: string | null;
  href?: string | null;
};

// Výzva na konci stránky – zaoblený panel s jemným nádechem barvy webu a mřížkou.
export function CtaBanner({ title, text, label, href }: Props) {
  return (
    <section className="py-24 md:py-32">
      <Container>
        <div
          data-reveal
          className="relative isolate overflow-hidden rounded-[2rem] border border-line bg-raised/60 px-8 py-16 md:px-16 md:py-20"
        >
          <div aria-hidden="true" className="bg-grid mask-fade-corner absolute inset-0 -z-10" />
          <div className="max-w-2xl">
            {title && <h2 className="text-3xl font-semibold tracking-tight text-balance text-fg md:text-5xl md:leading-[1.1]">{title}</h2>}
            {text && <p className="mt-6 text-lg leading-relaxed text-muted">{text}</p>}
            {label && href && (
              <ButtonLink href={href} arrow className="mt-10">
                {label}
              </ButtonLink>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
