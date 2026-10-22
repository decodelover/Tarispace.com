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
    title: "Start with the operating problem",
    text: "A useful brief explains what happens today, where work breaks down, who feels the impact, and what a better result would change. That context is more useful than arriving with a fixed feature list.",
  },
  {
    number: "02",
    title: "Automate a defined decision or task",
    text: "Automation works best when the input, expected output, exceptions, and human responsibility are clear. A narrow workflow can provide better evidence than a broad system built around assumptions.",
  },
  {
    number: "03",
    title: "Plan for operation, not only launch",
    text: "Software needs ownership, support, security updates, useful documentation, and room to change. Those needs should influence the architecture and scope before development begins.",
  },
] as const;

export default function InsightsPage() {
  return (
    <>
      <PageHero eyebrow="Insights & news" title="Ideas for better digital decisions." description="Perspectives from Tarispace on product planning, software delivery, automation, and the day-to-day operation of digital systems." image="/images/hero-company.png" variant="centered" imagePosition="object-[60%_center] lg:object-center" breadcrumbs={[{ label: "Home", href: "/" }, { label: "Insights" }]} />

      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <Container>
          <MotionReveal><SectionHeading eyebrow="Our perspective" title="Three principles we bring to technology work." description="They help teams move from a broad idea to a clearer problem, a realistic scope, and a system that can be operated well." /></MotionReveal>
          <div className="mt-12 grid border-t border-foreground/12 lg:grid-cols-3">
            {perspectives.map((item, index) => <MotionReveal key={item.title} delay={index * 0.04}><article className="h-full border-b border-foreground/12 py-8 lg:border-r lg:px-7"><span className="font-mono text-xs font-semibold text-gold-dark">{item.number}</span><h2 className="mt-10 text-2xl font-semibold tracking-[-0.035em]">{item.title}</h2><p className="mt-4 text-sm leading-7 text-muted-foreground">{item.text}</p></article></MotionReveal>)}
          </div>
        </Container>
      </section>

      <Suspense fallback={null}><PublishedInsights /></Suspense>
      <PageCta title="Have a technology question worth examining?" description="Talk to Tarispace about the operating context, the decisions involved, and the outcome you need." />
    </>
  );
}

async function PublishedInsights() {
  const result = await getPublishedArticles();
  if (result.error || !result.data.length) return null;
  return <section className="border-y border-foreground/8 bg-milk py-20 sm:py-24"><Container><MotionReveal><SectionHeading eyebrow="Latest writing" title="Articles and company updates." /></MotionReveal><div className="mt-10 grid gap-x-10 lg:grid-cols-2">{result.data.map((article) => <ArticleCard key={article.id} article={{ slug: article.slug, title: article.title, summary: article.excerpt, category: article.category, publishedAt: new Intl.DateTimeFormat("en-NG", { dateStyle: "medium" }).format(new Date(article.published_at!)) }} />)}</div></Container></section>;
}
