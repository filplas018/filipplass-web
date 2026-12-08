import { Check } from "lucide-react";

import { revealDelay } from "@/lib/reveal";

type Props = {
  items: string[];
};

// Body s jemnou fajfkou v barvě webu (výhody, co služba zahrnuje).
export function BulletList({ items }: Props) {
  return (
    <ul className="grid gap-4">
      {items.map((item, index) => (
        <li key={item} data-reveal style={revealDelay(index, items.length)} className="flex gap-4 text-lg text-fg">
          <span
            aria-hidden="true"
            className="mt-1 flex size-6 shrink-0 items-center justify-center rounded-full border border-brand-400/25 bg-brand-500/10 text-brand-400"
          >
            <Check className="size-3.5" strokeWidth={2.5} />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}
