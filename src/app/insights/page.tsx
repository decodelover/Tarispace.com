import type { Metadata } from "next";
import { Search } from "lucide-react";
import { Suspense } from "react";
import { ArticleCard } from "@/components/article-card";
import { Container } from "@/components/container";
import { EmptyState } from "@/components/empty-state";
import { MotionReveal } from "@/components/motion-reveal";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { getPublishedArticles } from "@/lib/data/public-content";

export const metadata: Metadata = { title: "Insights & News", description: "The future home of approved Tarispace perspectives, practical guides, and company news." };

const categories = ["All", "Perspectives", "Practical guides", "Company news"];

export default function InsightsPage() {
  return (
    <>
      <PageHero eyebrow="Insights & news" title="Useful thinking, published with care." description="The Tarispace editorial space is being prepared for approved perspectives, practical technology guidance, and verified company updates." image="/images/hero-company.png" variant="centered" imagePosition="object-[60%_center] lg:object-center" breadcrumbs={[{ label: "Home", href: "/" }, { label: "Insights" }]} />
      <section className="bg-white py-20 sm:py-24 lg:py-28"><Container><MotionReveal><SectionHeading eyebrow="Editorial desk" title="No placeholder stories presented as real news." description="Articles appear here only after their authorship, content, category, publication date, and company approval have been confirmed." /></MotionReveal><MotionReveal delay={0.04} className="mt-10"><div className="flex flex-col gap-4 border-y border-foreground/12 py-5 sm:flex-row sm:items-center sm:justify-between"><div className="flex flex-wrap gap-2" aria-label="Article categories">{categories.map((category, index) => <span key={category} className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${index === 0 ? "border-gold bg-gold/10 text-foreground" : "border-foreground/12 text-muted-foreground"}`}>{category}</span>)}</div><div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground"><Search className="size-4" aria-hidden="true" />Search activates after approved content exists</div></div></MotionReveal><Suspense fallback={<p className="mt-10 border-y border-foreground/12 py-10 text-sm text-muted-foreground">Loading approved articles…</p>}><InsightsListing /></Suspense></Container></section>
    </>
  );
}

async function InsightsListing() {
  const result = await getPublishedArticles();
  if (result.error?.code === "query_failed") return <div className="mt-10"><EmptyState eyebrow="Temporarily unavailable" title="The editorial archive could not be loaded." description="No substitute stories are being displayed. Please try again later." /></div>;
  if (!result.data.length) return <MotionReveal delay={0.06} className="mt-10"><EmptyState eyebrow="No published articles" title="The editorial archive is being prepared." description="Search, category filtering, featured content, and article detail templates are prepared for future approved content. No demonstration article is being represented as a company publication." /></MotionReveal>;
  return <div className="mt-10 grid gap-x-10 lg:grid-cols-2">{result.data.map((article) => <ArticleCard key={article.id} article={{ slug: article.slug, title: article.title, summary: article.excerpt, category: article.category, publishedAt: new Intl.DateTimeFormat("en-NG", { dateStyle: "medium" }).format(new Date(article.published_at!)) }} />)}</div>;
}
