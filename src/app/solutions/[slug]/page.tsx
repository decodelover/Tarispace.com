import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { Container } from "@/components/container";
import { PageCta } from "@/components/page-cta";
import { PageHero } from "@/components/page-hero";
import { buttonVariants } from "@/components/ui/button";
import { getPublishedSolutionBySlug } from "@/lib/data/public-content";
import { createPageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };
export const instant = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const result = await getPublishedSolutionBySlug(slug);
  if (!result.data && result.error?.code !== "query_failed") notFound();
  if (!result.data) return createPageMetadata({ title: "Solution unavailable", description: "This solution is temporarily unavailable.", path: `/solutions/${slug}`, noIndex: true });
  return createPageMetadata({ title: result.data.title, description: result.data.summary, path: `/solutions/${result.data.slug}` });
}

export default async function SolutionDetailPage({ params }: Props) {
  const result = await getPublishedSolutionBySlug((await params).slug);
  if (!result.data && result.error?.code !== "query_failed") notFound();
  if (!result.data) return <PageHero eyebrow="Solution unavailable" title="This solution cannot be loaded right now." description="Please return to the solutions page and try again later." image="/images/hero-technology.png" variant="compact" breadcrumbs={[{ label: "Home", href: "/" }, { label: "Solutions", href: "/solutions" }, { label: "Unavailable" }]} />;

  const solution = result.data;
  return <><PageHero eyebrow="Tarispace solution" title={solution.title} description={solution.summary} image="/images/hero-technology.png" variant="compact" breadcrumbs={[{ label: "Home", href: "/" }, { label: "Solutions", href: "/solutions" }, { label: solution.title }]} /><section className="bg-white py-20 sm:py-24"><Container><div className="mx-auto max-w-3xl"><p className="eyebrow">Solution overview</p><p className="mt-5 whitespace-pre-line text-lg leading-8 text-muted-foreground">{solution.description}</p>{solution.product_url ? <a href={solution.product_url} target="_blank" rel="noopener noreferrer" className={`${buttonVariants({ variant: "outline" })} mt-8`}>Visit approved product website<ArrowUpRight aria-hidden="true" /></a> : null}</div></Container></section><PageCta title={`Discuss ${solution.title} with Tarispace.`} /></>;
}
