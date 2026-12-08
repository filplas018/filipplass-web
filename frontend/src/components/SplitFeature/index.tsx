import Image from "next/image";
import type { ReactNode } from "react";

import { revealDelay } from "@/lib/reveal";

type Props = {
  imageUrl: string | null;
  /** Fotka vpravo místo vlevo. */
  reverse?: boolean;
  children: ReactNode;
};

// Fotka a text vedle sebe (blok Fotka a text) – fotka v zaobleném rámu s jemnou linkou.
export function SplitFeature({ imageUrl, reverse = false, children }: Props) {
  return (
    <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
      {imageUrl && (
        <div
          data-reveal
          className={`relative aspect-4/3 overflow-hidden rounded-3xl border border-line bg-raised ${reverse ? "lg:order-2" : ""}`}
        >
          <Image src={imageUrl} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover opacity-90" />
        </div>
      )}
      <div data-reveal style={revealDelay(1)}>
        {children}
      </div>
    </div>
  );
}
