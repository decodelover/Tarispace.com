import type { Metadata } from "next";
import { Suspense } from "react";
import { ArticleCard } from "@/components/article-card";
import { Container } from "@/components/container";
import { MotionReveal } from "@/components/motion-reveal";
import { PageCta } from "@/components/page-cta";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { getPublishedArticles } from "@/lib/data/public-content";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Insights & News",
  description: "Read Tarispace perspectives on software delivery, product design, automation, and digital operations.",
  path: "/insights",
});

const perspectives = [
  {
    number: "01",
    title: "Define the business problem first",
    text: "Before choosing features, explain how the process works today, where people struggle and what a better outcome would look like. This gives the product team a clear starting point.",
  },
  {
    number: "02",
    title: "Start automation with a specific task",
    text: "Identify the information going in, the expected result, the exceptions and the decisions that still require a person. A focused workflow makes it easier to test whether automation is useful.",
  },
  {
    number: "03",
    title: "Plan beyond launch day",
    text: "Decide who will operate the system, maintain it, update it and support its users. Those responsibilities influence the scope and architecture long before release.",
  },
] as const;

export default function InsightsPage() {
  return (
    <>
      <PageHero eyebrow="Insights & news" title="Tarispace insights." description="Perspectives on planning software projects, designing better digital products, AI and the realities of maintaining systems." image="/images/hero-company.png" variant="centered" imagePosition="object-[60%_center] lg:object-center" breadcrumbs={[{ label: "Home", href: "/" }, { label: "Insights" }]} />

      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <Container>
          <MotionReveal><SectionHeading eyebrow="Our perspective" title="What to consider before building." description="Three practical starting points for organisations planning a digital project." /></MotionReveal>
          <div className="mt-12 grid border-t border-foreground/12 lg:grid-cols-3">
            {perspectives.map((item, index) => <MotionReveal key={item.title} delay={index * 0.04}><article className="h-full border-b border-foreground/12 py-8 lg:border-r lg:px-7"><span className="font-mono text-xs font-semibold text-gold-dark">{item.number}</span><h2 className="mt-10 text-2xl font-semibold tracking-[-0.035em]">{item.title}</h2><p className="mt-4 text-sm leading-7 text-muted-foreground">{item.text}</p></article></MotionReveal>)}
          </div>
        </Container>
      </section>

      <Suspense fallback={null}><PublishedInsights /></Suspense>
      <PageCta title="Discuss a technology challenge." description="Share the business problem and the decisions you are weighing. We can discuss how technology could help." />
    </>
  );
}

async function PublishedInsights() {
  const result = await getPublishedArticles();
  if (result.error || !result.data.length) return null;
  return <section className="border-y border-foreground/8 bg-milk py-20 sm:py-24"><Container><MotionReveal><SectionHeading eyebrow="Latest writing" title="Articles and company updates." /></MotionReveal><div className="mt-10 grid gap-x-10 lg:grid-cols-2">{result.data.map((article) => <ArticleCard key={article.id} article={{ slug: article.slug, title: article.title, summary: article.excerpt, category: article.category, publishedAt: new Intl.DateTimeFormat("en-NG", { dateStyle: "medium" }).format(new Date(article.published_at!)) }} />)}</div></Container></section>;
}
