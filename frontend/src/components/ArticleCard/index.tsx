import Image from "next/image";
import Link from "next/link";

import type { ArticleSummary } from "@/lib/directus/articles";
import { formatDate } from "@/lib/format-date";

type Props = {
  article: ArticleSummary;
  /** Karta přes celou šířku řady (lib/grid) – fotka vlevo, text vpravo. */
  wide?: boolean;
};

export function ArticleCard({ article, wide = false }: Props) {
  const href = `/blog/${article.slug}`;
  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-raised/50 transition-colors duration-300 hover:border-line-strong ${wide ? "lg:grid lg:grid-cols-2" : ""}`}
    >
      {article.coverUrl && (
        <Link
          href={href}
          tabIndex={-1}
          aria-hidden="true"
          className={`relative block aspect-video overflow-hidden bg-raised ${wide ? "lg:aspect-auto lg:min-h-80" : ""}`}
        >
          <Image
            src={article.coverUrl}
            alt=""
            fill
            sizes={wide ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
            className="object-cover opacity-85 transition duration-700 ease-out group-hover:scale-[1.03] group-hover:opacity-100"
          />
        </Link>
      )}
      <div className={`flex-1 p-7 ${wide ? "lg:flex lg:flex-col lg:justify-center lg:p-12" : ""}`}>
        {article.published_at && (
          <time dateTime={article.published_at} className="font-mono text-xs tracking-wider text-brand-400 uppercase">
            {formatDate(article.published_at)}
          </time>
        )}
        <h3 className="mt-3 text-xl font-semibold tracking-tight text-fg">
          <Link href={href} className="transition-colors hover:text-brand-300">
            {article.title}
          </Link>
        </h3>
        {article.perex && <p className="mt-3 leading-relaxed text-muted">{article.perex}</p>}
      </div>
    </article>
  );
}
