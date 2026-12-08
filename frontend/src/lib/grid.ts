// Mřížka karet bez děr: 2 sloupce od sm, 3 od lg (mřížka lg:grid-cols-6, karta = 2 sloupce).
// Neúplná poslední řada se roztáhne přes celou šířku – od sm lichá poslední karta na oba sloupce,
// od lg zbylá 1 karta přes celou řadu a zbylé 2 karty po polovinách.
export const CARD_GRID = "grid gap-5 sm:grid-cols-2 lg:grid-cols-6";

/** Třídy pro šířku karty `index` z `count` v mřížce CARD_GRID. */
export function cardSpan(index: number, count: number): string {
  const smLast = count % 2 === 1 && index === count - 1 ? "sm:col-span-2" : "";
  const lastRow = count % 3;
  const lg = index < count - lastRow ? "lg:col-span-2" : lastRow === 1 ? "lg:col-span-6" : "lg:col-span-3";
  return `${smLast} ${lg}`.trim();
}

/** Je karta sama v poslední řadě přes celou šířku (od lg) – karta ji může vykreslit na šířku. */
export function isLoneLast(index: number, count: number): boolean {
  return count % 3 === 1 && index === count - 1;
}
