import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/container";
import { PageHero } from "@/components/page-hero";
import { SafeRichText } from "@/components/safe-rich-text";
import { getPublishedArticleBySlug } from "@/lib/data/public-content";

type Props = { params: Promise<{ slug: string }> };
export const instant = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const result = await getPublishedArticleBySlug((await params).slug);
  if (!result.data) return { title: "Insight unavailable", robots: { index: false, follow: false } };
  return { title: result.data.title, description: result.data.excerpt, openGraph: { type: "article", title: result.data.title, description: result.data.excerpt, publishedTime: result.data.published_at ?? undefined } };
}

export default async function InsightDetailPage({ params }: Props) {
  const result = await getPublishedArticleBySlug((await params).slug);
  if (!result.data && result.error?.code !== "query_failed") notFound();
  if (!result.data) return <PageHero eyebrow="Insights unavailable" title="This article cannot be loaded right now." description="No substitute article content is being shown. Please return to the Insights page and try again later." image="/images/hero-company.png" variant="compact" breadcrumbs={[{ label: "Home", href: "/" }, { label: "Insights", href: "/insights" }, { label: "Unavailable" }]} />;

  const article = result.data;
  return <><PageHero eyebrow={article.category} title={article.title} description={article.excerpt} image="/images/hero-company.png" variant="compact" breadcrumbs={[{ label: "Home", href: "/" }, { label: "Insights", href: "/insights" }, { label: article.title }]} /><section className="bg-white py-20 sm:py-24"><Container><article className="mx-auto max-w-3xl"><p className="mb-8 text-xs font-semibold uppercase tracking-wider text-gold-dark">Published {new Intl.DateTimeFormat("en-NG",{dateStyle:"long"}).format(new Date(article.published_at!))}</p><SafeRichText html={article.content}/></article></Container></section></>;
}
