import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { HighlightShowcase } from "@/components/highlight-showcase";
import { getPublishedArticles, getPublishedCaseStudies, getPublishedSolutions } from "@/lib/data/public-content";

// Use published CMS entries only. Never invent projects, clients or outcomes.
export async function PublishedHighlights() {
  const [solutions, articles, projects] = await Promise.all([getPublishedSolutions(), getPublishedArticles(), getPublishedCaseStudies()]);
  const entries = [
    ...projects.data.slice(0, 2).map(item => ({ type: "Project", title: item.title, summary: item.summary, href: `/case-studies#case-study-${item.id}` })),
    ...solutions.data.slice(0, 2).map(item => ({ type: "Solution", title: item.title, summary: item.summary, href: `/solutions/${item.slug}` })),
    ...articles.data.slice(0, 2).map(item => ({ type: "Insight", title: item.title, summary: item.excerpt, href: `/insights/${item.slug}` })),
  ].slice(0, 6);
  if (!entries.length) return null;
  return (
    <section className="border-y border-foreground/10 bg-white py-16 sm:py-24">
      <Container>
        <SectionHeading eyebrow="From Tarispace" title="Explore our latest work and thinking." />
        <div className="mt-10"><HighlightShowcase entries={entries}/></div>
      </Container>
    </section>
  );
}
