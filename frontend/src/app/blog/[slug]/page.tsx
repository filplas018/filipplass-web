import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Container } from "@/components/Container";
import { Hero } from "@/components/Hero";
import { Markdown } from "@/components/Markdown";
import { StructuredData } from "@/components/StructuredData";
import { getArticleBySlug } from "@/lib/directus/articles";
import { getBreadcrumbTrail } from "@/lib/directus/pages";
import { getSiteSettings } from "@/lib/directus/settings";
import { formatDate } from "@/lib/format-date";
import { pageMetadata } from "@/lib/page-metadata";
import { getRuntimeEnv } from "@/lib/runtime-env";
import { buildArticle, buildBreadcrumbs } from "@/lib/structured-data";

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) {
    notFound();
  }
  return pageMetadata({
    path: `/blog/${article.slug}`,
    title: article.title,
    description: article.perex,
    image: article.coverUrl,
    publishedTime: article.published_at,
  });
}

export default async function ArticlePage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  // Stejný fetch jako v generateMetadata – Next.js ho v rámci požadavku provede jen jednou
  const [article, settings, env] = await Promise.all([getArticleBySlug(slug), getSiteSettings(), getRuntimeEnv()]);
  if (!article) {
    notFound();
  }
  const breadcrumbs = await getBreadcrumbTrail(`/blog/${article.slug}`, article.title);
  return (
    <article>
      <StructuredData
        data={buildArticle({
          siteUrl: env.SITE_URL,
          siteName: settings.site_name,
          title: article.title,
          slug: article.slug,
          description: article.perex,
          image: article.coverUrl,
          publishedTime: article.published_at,
          modifiedTime: article.date_updated,
        })}
      />
      {breadcrumbs.length > 1 && <StructuredData data={buildBreadcrumbs(env.SITE_URL, breadcrumbs)} />}
      <Hero
        title={article.title}
        text={article.perex}
        imageUrl={article.coverUrl}
        eyebrow={
          <>
            <Link href="/blog" className="transition-colors hover:text-fg">
              ← Všechny články
            </Link>
            {article.published_at && (
              <>
                <span aria-hidden="true"> · </span>
                <time dateTime={article.published_at}>{formatDate(article.published_at)}</time>
              </>
            )}
          </>
        }
      />
      {article.content && (
        <Container className="max-w-3xl py-20 text-lg text-muted md:py-28">
          <Markdown content={article.content} />
        </Container>
      )}
    </article>
  );
}
