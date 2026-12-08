import { ArticleCard } from "@/components/ArticleCard";
import type { ArticleSummary } from "@/lib/directus/articles";
import { CARD_GRID, cardSpan, isLoneLast } from "@/lib/grid";
import { revealDelay } from "@/lib/reveal";

type Props = {
  articles: ArticleSummary[];
  /** Text prázdného výpisu z CMS (blok Výpis článků). */
  emptyText?: string | null;
};

export function ArticleList({ articles, emptyText }: Props) {
  if (articles.length === 0) {
    return emptyText ? <p className="text-lg text-muted">{emptyText}</p> : null;
  }
  return (
    <ul className={CARD_GRID}>
      {articles.map((article, index) => (
        <li key={article.id} data-reveal style={revealDelay(index)} className={cardSpan(index, articles.length)}>
          <ArticleCard article={article} wide={isLoneLast(index, articles.length)} />
        </li>
      ))}
    </ul>
  );
}
