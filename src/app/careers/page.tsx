import type { Metadata } from "next";
import { Briefcase, FileCheck2, MessagesSquare, SearchCheck } from "lucide-react";
import { Suspense } from "react";
import { Container } from "@/components/container";
import { MotionReveal } from "@/components/motion-reveal";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { getActiveCareerOpenings } from "@/lib/data/public-content";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Careers",
  description: "Learn how Tarispace approaches technology work and view current career opportunities.",
  path: "/careers",
});

const workingPrinciples = [
  { title: "Understand before building", text: "Good work starts with careful questions about the users, the operating problem, and the constraints around it.", icon: SearchCheck },
  { title: "Make decisions visible", text: "Clear reasoning, written context, and honest communication help teams review trade-offs and move together.", icon: MessagesSquare },
  { title: "Take ownership of quality", text: "Design, engineering, testing, documentation, and support all contribute to whether a system works well.", icon: FileCheck2 },
] as const;

export default function CareersPage() {
  return (
    <>
      <PageHero eyebrow="Careers" title="Do careful work on technology that has a clear purpose." description="Tarispace brings product thinking, design, software engineering, and operational understanding into the same delivery process." image="/images/hero-company.png" variant="editorial" imagePosition="object-[64%_center] lg:object-center" breadcrumbs={[{ label: "Home", href: "/" }, { label: "Careers" }]} />

      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <Container>
          <MotionReveal><SectionHeading eyebrow="How we work" title="Clear thinking, useful technology, accountable delivery." description="These principles describe the standard Tarispace expects from the work and from the way people work together." /></MotionReveal>
          <div className="mt-12 grid border-t border-foreground/12 md:grid-cols-3">{workingPrinciples.map((item, index) => { const Icon = item.icon; return <MotionReveal key={item.title} delay={index * 0.04}><article className="h-full border-b border-foreground/12 py-8 md:border-r md:px-7"><Icon className="size-5 text-gold-dark" aria-hidden="true" /><h2 className="mt-8 text-xl font-semibold tracking-[-0.03em]">{item.title}</h2><p className="mt-3 text-sm leading-7 text-muted-foreground">{item.text}</p></article></MotionReveal>; })}</div>
        </Container>
      </section>

      <section className="border-y border-foreground/8 bg-milk py-20 sm:py-24">
        <Container>
          <MotionReveal><SectionHeading eyebrow="Career opportunities" title="Current openings at Tarispace." description="Each listing includes the role, working arrangement, responsibilities, requirements, and application method." /></MotionReveal>
          <Suspense fallback={<p className="mt-10 border-y border-foreground/12 py-10 text-sm text-muted-foreground">Loading current openings...</p>}><CareerListing /></Suspense>
        </Container>
      </section>
    </>
  );
}

async function CareerListing() {
  const result = await getActiveCareerOpenings();
  if (result.error || !result.data.length) return <MotionReveal className="mt-10"><div className="flex flex-col gap-5 border-y border-foreground/12 bg-white px-6 py-8 sm:flex-row sm:items-center sm:justify-between"><div><p className="eyebrow">Current status</p><h2 className="mt-3 text-2xl font-semibold tracking-[-0.035em]">There are no open roles at present.</h2><p className="mt-2 text-sm leading-7 text-muted-foreground">New positions will be listed on this page with a specific application method.</p></div><Briefcase className="size-7 shrink-0 text-gold-dark" aria-hidden="true" /></div></MotionReveal>;
  return <div className="mt-10 border-t border-foreground/12">{result.data.map((opening) => <article key={opening.id} className="grid gap-4 border-b border-foreground/12 py-7 sm:grid-cols-[1fr_auto] sm:items-start"><div><p className="text-xs font-semibold text-gold-dark">{opening.department} · {opening.employment_type.replaceAll("_", " ")}</p><h2 className="mt-3 text-xl font-semibold tracking-[-0.03em]">{opening.title}</h2><p className="mt-2 text-sm text-muted-foreground">{opening.location}</p><p className="mt-4 max-w-2xl whitespace-pre-line text-sm leading-7 text-muted-foreground">{opening.description}</p></div><span className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold">Open role</span></article>)}</div>;
}
