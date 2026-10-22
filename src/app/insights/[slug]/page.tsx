import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";
import { SafeRichText } from "@/components/safe-rich-text";
import { getPublishedArticleBySlug } from "@/lib/data/public-content";
import { absoluteSiteUrl, createPageMetadata, serializeJsonLd } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };
export const instant = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const result = await getPublishedArticleBySlug(slug);
  if (!result.data && result.error?.code !== "query_failed") notFound();
  if (!result.data) return createPageMetadata({ title: "Insight unavailable", description: "This article is temporarily unavailable.", path: `/insights/${slug}`, noIndex: true });
  return createPageMetadata({ title: result.data.seo_title ?? result.data.title, description: result.data.meta_description ?? result.data.excerpt, path: `/insights/${result.data.slug}`, type: "article", publishedTime: result.data.published_at, image: result.data.cover_image });
}

export default async function InsightDetailPage({ params }: Props) {
  const result = await getPublishedArticleBySlug((await params).slug);
  if (!result.data && result.error?.code !== "query_failed") notFound();
  if (!result.data) return <PageHero eyebrow="Insights unavailable" title="This article cannot be loaded right now." description="No substitute article content is being shown. Please return to the Insights page and try again later." image="/images/hero-company.png" variant="compact" breadcrumbs={[{ label: "Home", href: "/" }, { label: "Insights", href: "/insights" }, { label: "Unavailable" }]} />;

  const article = result.data;
  const articleUrl=absoluteSiteUrl(`/insights/${article.slug}`);
  const structuredData=articleUrl?{"@context":"https://schema.org","@type":"Article",headline:article.title,description:article.excerpt,datePublished:article.published_at,url:articleUrl,author:{"@type":"Organization",name:"Tarispace Digital Solutions Ltd"},publisher:{"@type":"Organization",name:"Tarispace Digital Solutions Ltd"}}:null;
  return <>{structuredData?<script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeJsonLd(structuredData)}}/>:null}<PageHero eyebrow={article.category} title={article.title} description={article.excerpt} image="/images/hero-company.png" variant="compact" breadcrumbs={[{ label: "Home", href: "/" }, { label: "Insights", href: "/insights" }, { label: article.title }]} /><section className="bg-white py-20 sm:py-24"><Container><article className="mx-auto max-w-3xl"><p className="mb-8 text-xs font-semibold uppercase tracking-wider text-gold-dark">Published {new Intl.DateTimeFormat("en-NG",{dateStyle:"long"}).format(new Date(article.published_at!))}</p><SafeRichText html={article.content}/></article></Container></section></>;
}
