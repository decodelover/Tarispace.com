import type { Metadata } from "next";
import { Boxes, CircleCheck, ShieldCheck } from "lucide-react";
import { Suspense } from "react";
import { Container } from "@/components/container";
import { EmptyState } from "@/components/empty-state";
import { MotionReveal } from "@/components/motion-reveal";
import { PageCta } from "@/components/page-cta";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { SolutionCard } from "@/components/solution-card";
import { getPublishedSolutions } from "@/lib/data/public-content";

export const metadata: Metadata = { title: "Solutions", description: "The future home of verified software platforms and digital products developed and owned by Tarispace." };

const principles = [
  { title: "Useful by design", text: "Every product should begin with a defined user or operational need.", icon: CircleCheck },
  { title: "Responsible by default", text: "Security, privacy, accessibility, and maintainability belong in the product foundation.", icon: ShieldCheck },
  { title: "Ready to evolve", text: "Clear architecture and measured iteration should support responsible improvement over time.", icon: Boxes },
] as const;

export default function SolutionsPage() {
  return (
    <>
      <PageHero eyebrow="Tarispace solutions" title="Products will be introduced when they are real and ready." description="This space is being prepared for software platforms and digital products developed and owned by Tarispace. Nothing is presented as launched before it has been verified and approved." image="/images/hero-technology.png" variant="editorial" imagePosition="object-[68%_center] lg:object-center" breadcrumbs={[{ label: "Home", href: "/" }, { label: "Solutions" }]} />
      <section className="bg-white py-20 sm:py-24 lg:py-28"><Container><MotionReveal><SectionHeading eyebrow="Product portfolio" title="An honest view of what is available today." description="Only verified products approved for publication appear here. The portfolio remains empty until a record is published through the protected content system." /></MotionReveal><Suspense fallback={<PortfolioLoading label="Loading approved products…" />}><SolutionsPortfolio /></Suspense></Container></section>
      <section className="border-y border-foreground/8 bg-milk py-20 sm:py-24"><Container><MotionReveal><SectionHeading eyebrow="Product standard" title="What future Tarispace solutions should demonstrate." /></MotionReveal><div className="mt-12 grid border-t border-foreground/12 md:grid-cols-3">{principles.map((item, index) => { const Icon = item.icon; return <MotionReveal key={item.title} delay={index * 0.05}><article className="h-full border-b border-foreground/12 py-7 md:border-r md:px-7"><Icon className="size-5 text-gold-dark" aria-hidden="true" /><h3 className="mt-7 text-xl font-semibold tracking-[-0.03em]">{item.title}</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">{item.text}</p></article></MotionReveal>; })}</div></Container></section>
      <PageCta />
    </>
  );
}

async function SolutionsPortfolio() {
  const result = await getPublishedSolutions();
  if (result.error?.code === "query_failed") return <div className="mt-12"><EmptyState eyebrow="Temporarily unavailable" title="The product portfolio could not be loaded." description="No substitute product information is being shown. Please try again later." /></div>;
  if (!result.data.length) return <MotionReveal className="mt-12"><EmptyState eyebrow="No published products" title="The product showcase is intentionally empty." description="Future entries will include a verified product overview, intended users, core capabilities, status, and approved supporting media. We will not use invented demonstrations as company products." action={{ label: "Explore services", href: "/services" }} /></MotionReveal>;
  return <div className="mt-12 grid gap-x-10 lg:grid-cols-2">{result.data.map((solution) => <SolutionCard key={solution.id} solution={{ name: solution.title, summary: solution.summary, status: "Published solution", href: solution.product_url }} />)}</div>;
}

function PortfolioLoading({ label }: { label: string }) { return <p className="mt-12 border-y border-foreground/12 py-10 text-sm text-muted-foreground">{label}</p>; }
