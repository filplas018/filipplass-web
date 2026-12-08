import { Plus } from "lucide-react";

import { Markdown } from "@/components/Markdown";

type Props = {
  items: { question: string; answer?: string | null }[];
};

// Akordeon z nativního <details> – funguje bez JavaScriptu a se čtečkami obrazovky.
export function FaqList({ items }: Props) {
  return (
    <div className="grid gap-3">
      {items.map((faq) => (
        <details
          key={faq.question}
          data-reveal
          className="group rounded-2xl border border-line bg-raised/40 transition-colors open:border-line-strong open:bg-raised/70"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-6 py-5 text-lg font-medium text-fg [&::-webkit-details-marker]:hidden">
            {faq.question}
            <Plus aria-hidden="true" className="size-5 shrink-0 text-brand-400 transition-transform duration-300 group-open:rotate-45" />
          </summary>
          {faq.answer && (
            <div className="px-6 pb-6 text-muted">
              <Markdown content={faq.answer} />
            </div>
          )}
        </details>
      ))}
    </div>
  );
}
