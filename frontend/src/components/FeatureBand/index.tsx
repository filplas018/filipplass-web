import Image from "next/image";
import type { ReactNode } from "react";

import { Container } from "@/components/Container";

type Props = {
  imageUrl: string | null;
  children: ReactNode;
};

// Nejtmavší pruh přes celou šířku se ztlumenou fotkou v pozadí – k horní a dolní hraně pruhu
// i k okrajům plynule vybledne do podkladu.
export function FeatureBand({ imageUrl, children }: Props) {
  return (
    <section className="relative isolate overflow-hidden border-y border-line bg-deep py-24 md:py-32">
      {imageUrl && (
        <>
          <Image src={imageUrl} alt="" fill sizes="100vw" className="mask-fade-center -z-20 object-cover opacity-30 saturate-[0.8]" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-b from-deep/70 via-deep/40 to-deep/90" />
        </>
      )}
      <Container>{children}</Container>
    </section>
  );
}
