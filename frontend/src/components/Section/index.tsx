import type { ReactNode } from "react";

import { Container } from "@/components/Container";

// Pozadí sekce volitelné v CMS (pole Pozadí u bloků). Tmavý web: „Bílé“ = podklad stránky,
// „Světle šedé“ = o odstín světlejší pruh s jemnou linkou, „Tmavé“ = nejtmavší pruh.
const BACKGROUNDS = {
  white: "",
  surface: "border-y border-line bg-raised/40",
  dark: "border-y border-line bg-deep",
} as const;

export type SectionBackground = keyof typeof BACKGROUNDS;

type Props = {
  background?: SectionBackground | null;
  id?: string;
  /** Užší kontejner pro čtení textu. */
  narrow?: boolean;
  children: ReactNode;
};

export function Section({ background, id, narrow = false, children }: Props) {
  return (
    <section id={id} className={`py-24 md:py-32 ${BACKGROUNDS[background ?? "white"]}`}>
      <Container className={narrow ? "max-w-4xl" : ""}>{children}</Container>
    </section>
  );
}
