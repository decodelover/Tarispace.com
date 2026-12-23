import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { getPublishedArticles, getPublishedSolutions } from "@/lib/data/public-content";

// Only show content expressly published through the CMS. No placeholder claims.
export async function PublishedHighlights() {
  const [solutions, articles] = await Promise.all([getPublishedSolutions(), getPublishedArticles()]);
  const entries = [
    ...solutions.data.slice(0, 2).map(item => ({ type: "Solution", title: item.title, summary: item.summary, href: `/solutions/${item.slug}` })),
    ...articles.data.slice(0, 2).map(item => ({ type: "Insight", title: item.title, summary: item.excerpt, href: `/insights/${item.slug}` })),
  ].slice(0, 4);
  if (!entries.length) return null;
  return (
    <section className="border-y border-foreground/10 bg-white py-16 sm:py-24">
      <Container>
        <SectionHeading eyebrow="From Tarispace" title="Explore our latest work and thinking." />
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {entries.map(entry => (
            <Link key={entry.href} href={entry.href} className="group flex flex-col rounded-lg border border-foreground/10 bg-milk p-6 transition-colors hover:border-gold-dark sm:p-8">
              <p className="eyebrow">{entry.type}</p>
              <h3 className="mt-4 text-2xl font-semibold tracking-tight group-hover:text-gold-dark">{entry.title}</h3>
              <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted-foreground">{entry.summary}</p>
              <span className="mt-auto flex items-center justify-between pt-6 text-sm font-semibold">Read more <ArrowUpRight aria-hidden="true" className="size-4 text-gold-dark" /></span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
