import Image from "next/image";

import { CARD_GRID, cardSpan } from "@/lib/grid";
import { revealDelay } from "@/lib/reveal";

export type ImageTile = { id: number; title: string; text?: string | null; image: string | null };
export type ImageTilesVariant = "overlay" | "cards";

type Props = {
  tiles: ImageTile[];
  /** overlay = text přes fotku, cards = fotka nad textem. */
  variant: ImageTilesVariant;
};

const SIZES = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw";

// Fotodlaždice z bloku Fotodlaždice v CMS – typy zákazníků, sortiment, reference…
// Řady po třech bez děr: zbylé dlaždice poslední řady se roztáhnou (lib/grid).
export function ImageTiles({ tiles, variant }: Props) {
  return (
    <ul className={CARD_GRID}>
      {tiles.map((tile, index) =>
        variant === "overlay" ? (
          <OverlayTile key={tile.id} tile={tile} index={index} span={cardSpan(index, tiles.length)} />
        ) : (
          <CardTile key={tile.id} tile={tile} index={index} span={cardSpan(index, tiles.length)} />
        ),
      )}
    </ul>
  );
}

type TileProps = { tile: ImageTile; index: number; span: string };

function OverlayTile({ tile, index, span }: TileProps) {
  return (
    <li
      data-reveal
      style={revealDelay(index)}
      className={`group relative isolate flex min-h-80 flex-col justify-end overflow-hidden rounded-3xl border border-line bg-raised p-7 ${span}`}
    >
      {tile.image && (
        <Image
          src={tile.image}
          alt=""
          fill
          sizes={SIZES}
          className="-z-20 object-cover opacity-55 saturate-[0.85] transition duration-700 ease-out group-hover:scale-[1.03] group-hover:opacity-70"
        />
      )}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-canvas via-canvas/60 to-transparent" />
      <h3 className="text-xl font-semibold tracking-tight text-fg">{tile.title}</h3>
      {tile.text && <p className="mt-2 max-w-md leading-relaxed text-muted">{tile.text}</p>}
    </li>
  );
}

function CardTile({ tile, index, span }: TileProps) {
  return (
    <li
      data-reveal
      style={revealDelay(index)}
      className={`group flex flex-col overflow-hidden rounded-3xl border border-line bg-raised/50 ${span}`}
    >
      <div className="relative aspect-3/2 overflow-hidden bg-raised">
        {tile.image && (
          <Image
            src={tile.image}
            alt=""
            fill
            sizes={SIZES}
            className="object-cover opacity-90 transition duration-700 ease-out group-hover:scale-[1.03]"
          />
        )}
      </div>
      <div className="p-7">
        <h3 className="text-xl font-semibold tracking-tight text-fg">{tile.title}</h3>
        {tile.text && <p className="mt-2 leading-relaxed text-muted">{tile.text}</p>}
      </div>
    </li>
  );
}
