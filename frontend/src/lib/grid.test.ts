import { describe, expect, it } from "vitest";

import { cardSpan, isLoneLast } from "./grid";

const spans = (count: number) => Array.from({ length: count }, (_, index) => cardSpan(index, count));

describe("cardSpan", () => {
  it.each([
    [3, ["lg:col-span-2", "lg:col-span-2", "sm:col-span-2 lg:col-span-2"]],
    [4, ["lg:col-span-2", "lg:col-span-2", "lg:col-span-2", "lg:col-span-6"]],
    [5, ["lg:col-span-2", "lg:col-span-2", "lg:col-span-2", "lg:col-span-3", "sm:col-span-2 lg:col-span-3"]],
    [2, ["lg:col-span-3", "lg:col-span-3"]],
    [1, ["sm:col-span-2 lg:col-span-6"]],
  ])("%i karet – poslední řada bez díry na sm i lg", (count, expected) => {
    expect(spans(count)).toEqual(expected);
  });

  it("7 karet: 3 + 3 + jedna přes celou šířku", () => {
    expect(spans(7).at(-1)).toBe("sm:col-span-2 lg:col-span-6");
    expect(spans(7).slice(0, 6).every((span) => span === "lg:col-span-2")).toBe(true);
  });
});

describe("isLoneLast", () => {
  it("jen poslední karta, která zbyla sama v řadě (i jediná karta)", () => {
    expect([0, 1, 2, 3].map((index) => isLoneLast(index, 4))).toEqual([false, false, false, true]);
    expect(isLoneLast(2, 3)).toBe(false);
    expect(isLoneLast(0, 1)).toBe(true);
  });
});
