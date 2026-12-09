import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { BulletList } from "@/components/BulletList";
import { ButtonLink } from "@/components/ButtonLink";
import { Container } from "@/components/Container";
import { Hero } from "@/components/Hero";
import { InquirySection } from "@/components/InquirySection";
import { INQUIRY_ANCHOR } from "@/components/InquirySection/anchor";
import { Markdown } from "@/components/Markdown";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceGrid } from "@/components/ServiceGrid";
import { StructuredData } from "@/components/StructuredData";
import { getBreadcrumbTrail } from "@/lib/directus/pages";
import { getServiceBySlug, getServices } from "@/lib/directus/services";
import { getSiteSettings } from "@/lib/directus/settings";
import { pageMetadata } from "@/lib/page-metadata";
import { getRuntimeEnv } from "@/lib/runtime-env";
import { buildBreadcrumbs, buildService } from "@/lib/structured-data";

export async function generateMetadata({ params }: PageProps<"/sluzby/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) {
    notFound();
  }
  return pageMetadata({
    path: `/sluzby/${service.slug}`,
    title: service.title,
    description: service.seo_description || service.summary,
    image: service.image,
  });
}

export default async function ServicePage({ params }: PageProps<"/sluzby/[slug]">) {
  const { slug } = await params;
  // Stejný fetch jako v generateMetadata – Next.js ho v rámci požadavku provede jen jednou
  // Texty šablony stránky služby jsou v Nastavení webu (Stránka jednotlivé služby)
  const [service, services, settings, env] = await Promise.all([
    getServiceBySlug(slug),
    getServices(),
    getSiteSettings(),
    getRuntimeEnv(),
  ]);
  if (!service) {
    notFound();
  }
  const otherServices = services.filter((item) => item.id !== service.id);
  const breadcrumbs = await getBreadcrumbTrail(`/sluzby/${service.slug}`, service.title);

  return (
    <>
      <StructuredData
        data={buildService({
          siteUrl: env.SITE_URL,
          title: service.title,
          slug: service.slug,
          description: service.seo_description || service.summary,
          image: service.image,
        })}
      />
      {breadcrumbs.length > 1 && <StructuredData data={buildBreadcrumbs(env.SITE_URL, breadcrumbs)} />}
      <Hero
        title={service.title}
        text={service.intro || service.summary}
        imageUrl={service.image}
        eyebrow={
          <Link href="/sluzby" className="transition-colors hover:text-fg">
            ← Všechny služby
          </Link>
        }
      >
        {settings.service_cta_label && (
          <ButtonLink href={`#${INQUIRY_ANCHOR}`} arrow>
            {settings.service_cta_label}
          </ButtonLink>
        )}
      </Hero>

      <section className="py-24 md:py-32">
        <Container className="grid gap-16 lg:grid-cols-[1fr_24rem] lg:gap-24">
          {/* lg:pt-8 = vnitřní odsazení karty vedle: první nadpis textu sedí na lince s nadpisem karty */}
          <div data-reveal className={`text-lg text-muted ${service.highlights?.length ? "lg:pt-8" : ""}`}>
            {service.content && <Markdown content={service.content} />}
          </div>
          {service.highlights && service.highlights.length > 0 && (
            <aside data-reveal className="self-start rounded-3xl border border-line bg-raised/60 p-8 lg:sticky lg:top-28">
              {settings.service_highlights_title && (
                <h2 className="font-mono text-xs font-medium tracking-[0.18em] text-brand-400 uppercase">{settings.service_highlights_title}</h2>
              )}
              <div className="mt-6">
                <BulletList items={service.highlights.map((item) => item.text)} />
              </div>
            </aside>
          )}
        </Container>
      </section>

      {otherServices.length > 0 && (
        <section className="pb-24 md:pb-32">
          <Container>
            <SectionHeading eyebrow={settings.service_other_eyebrow} title={settings.service_other_title} />
            <div className="mt-12">
              <ServiceGrid services={otherServices} />
            </div>
          </Container>
        </section>
      )}

      <InquirySection
        eyebrow={settings.service_form_eyebrow}
        title={settings.service_form_title}
        text={settings.service_form_text}
        location={settings.service_form_location}
        privacyPage={settings.privacy_page}
      />
    </>
  );
}
