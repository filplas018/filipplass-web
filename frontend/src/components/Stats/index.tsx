import { revealDelay } from "@/lib/reveal";

type Props = {
  items: { value: string; label: string }[];
};

// Sloupce podle počtu čísel – od md všechna v jedné řadě oddělená jemnou linkou (nejvýš 4 v řadě).
const COLUMNS = ["md:grid-cols-1", "md:grid-cols-2", "md:grid-cols-3", "md:grid-cols-4"] as const;

// Velká čísla s popiskem (blok Text s čísly). Mobil: dva sloupce, lichá poslední položka přes oba.
export function Stats({ items }: Props) {
  return (
    <dl className={`grid grid-cols-2 gap-y-10 border-y border-line py-10 ${COLUMNS[Math.min(items.length, 4) - 1]}`}>
      {items.map((item, index) => (
        <div
          key={`${item.value}-${item.label}`}
          data-reveal
          style={revealDelay(index)}
          // Číslo nahoře u všech stejně (justify-end v obráceném sloupci = začátek nahoře), popisek pod ním.
          // Mobil: linka před každým druhým číslem; md: před každým kromě prvního
          className={`flex flex-col-reverse justify-end border-line pr-6 ${index % 2 === 1 ? "border-l pl-6" : "pl-0"} ${index > 0 ? "md:border-l md:pl-6" : ""} ${items.length % 2 === 1 && index === items.length - 1 ? "col-span-2 md:col-span-1" : ""}`}
        >
          <dt className="mt-3 max-w-56 text-sm leading-relaxed text-muted">{item.label}</dt>
          <dd className="text-4xl font-semibold tracking-tight text-fg tabular-nums md:text-5xl">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
