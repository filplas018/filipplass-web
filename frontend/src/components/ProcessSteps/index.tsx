import { CARD_GRID, cardSpan } from "@/lib/grid";
import { revealDelay } from "@/lib/reveal";

type Props = {
  steps: { title: string; text: string }[];
};

// Očíslovaný postup spolupráce (blok Postup) – karty v mřížce bez děr (lib/grid).
export function ProcessSteps({ steps }: Props) {
  return (
    <ol className={CARD_GRID}>
      {steps.map((step, index) => (
        <li
          key={step.title}
          data-reveal
          style={revealDelay(index)}
          className={`rounded-3xl border border-line bg-raised/50 p-8 ${cardSpan(index, steps.length)}`}
        >
          <span className="font-mono text-sm text-brand-400">{String(index + 1).padStart(2, "0")}</span>
          <h3 className="mt-6 text-xl font-semibold tracking-tight text-fg">{step.title}</h3>
          <p className="mt-3 leading-relaxed text-muted">{step.text}</p>
        </li>
      ))}
    </ol>
  );
}
