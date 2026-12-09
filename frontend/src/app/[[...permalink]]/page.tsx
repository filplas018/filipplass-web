import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { StructuredData } from "@/components/StructuredData";
import { CookiePolicy } from "@/features/cookie-consent/CookiePolicy";
import { PageBlocks } from "@/features/page-builder";
import { getBreadcrumbTrail, getPageByPermalink, toPermalink } from "@/lib/directus/pages";
import { getSiteSettings } from "@/lib/directus/settings";
import { pageMetadata } from "@/lib/page-metadata";
import { getRuntimeEnv } from "@/lib/runtime-env";
import { buildBreadcrumbs } from "@/lib/structured-data";

// Všechny stránky z CMS (Stránky → adresa + bloky), včetně úvodní „/“. Šablony /sluzby/<služba>
// a /blog/<článek> mají v Next.js přednost, tahle routa chytí zbytek.
export async function generateMetadata({ params }: PageProps<"/[[...permalink]]">): Promise<Metadata> {
  const { permalink } = await params;
  const page = await getPageByPermalink(toPermalink(permalink));
  if (!page) {
    notFound();
  }
  const firstBlock = page.blocks[0];
  return pageMetadata({
    path: page.permalink,
    // Úvodní stránka má v titulku jen název webu (nebo vlastní SEO titulek)
    title: page.seo_title || (page.permalink === "/" ? null : page.title),
    description: page.seo_description,
    image: page.seo_image ?? (firstBlock?.collection === "block_hero" ? firstBlock.item.image : null),
  });
}

export default async function CmsPage({ params }: PageProps<"/[[...permalink]]">) {
  const { permalink } = await params;
  const [page, settings, env] = await Promise.all([
    getPageByPermalink(toPermalink(permalink)),
    getSiteSettings(),
    getRuntimeEnv(),
  ]);
  if (!page) {
    notFound();
  }
  // Stránka o ochraně údajů z Nastavení webu dostane sekci Cookies podle GTM_ID (text v CMS ji nemá)
  const isPrivacyPage = page.permalink === settings.privacy_page?.permalink;
  const breadcrumbs = await getBreadcrumbTrail(page.permalink, page.title);
  return (
    <>
      {breadcrumbs.length > 1 && <StructuredData data={buildBreadcrumbs(env.SITE_URL, breadcrumbs)} />}
      <PageBlocks page={page} />
      {isPrivacyPage && <CookiePolicy gtmEnabled={Boolean(env.GTM_ID)} />}
    </>
  );
}
