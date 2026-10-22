import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { Suspense } from "react";
import { Container } from "@/components/container";
import { MotionReveal } from "@/components/motion-reveal";
import { PageCta } from "@/components/page-cta";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { getPublishedCaseStudies } from "@/lib/data/public-content";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Project Work",
  description: "See how Tarispace structures technology engagements and presents approved project work.",
  path: "/case-studies",
});

const deliveryStages = [
  ["01", "Understand the work", "Map the current process, users, constraints, dependencies, and the result the organization needs."],
  ["02", "Define the release", "Turn the problem into priorities, product requirements, technical choices, and a scope the team can test."],
  ["03", "Build and review", "Develop in visible stages, review important workflows, and test the system against agreed requirements."],
  ["04", "Prepare for operation", "Plan release, access, documentation, support, and the next decisions that real use will create."],
] as const;

export default function ProjectWorkPage() {
  return (
    <>
      <PageHero eyebrow="Project work" title="A clear path from business need to working system." description="Tarispace structures delivery around the operating problem, the people involved, and the decisions needed to move the work forward." image="/images/hero-company.png" variant="editorial" breadcrumbs={[{ label: "Home", href: "/" }, { label: "Project work" }]} />

      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <MotionReveal className="lg:col-span-4"><SectionHeading eyebrow="Delivery framework" title="Work that stays connected to its purpose." description="The details vary by project. The discipline of making scope, trade-offs, and responsibilities visible does not." /></MotionReveal>
            <div className="lg:col-span-8">{deliveryStages.map(([number, title, text], index) => <MotionReveal key={title} delay={index * 0.04}><article className="grid gap-4 border-t border-foreground/12 py-6 sm:grid-cols-[3rem_12rem_1fr]"><span className="font-mono text-xs font-semibold text-gold-dark">{number}</span><h2 className="text-lg font-semibold tracking-[-0.025em]">{title}</h2><p className="text-sm leading-7 text-muted-foreground">{text}</p></article></MotionReveal>)}</div>
          </div>
        </Container>
      </section>

      <section className="border-y border-foreground/8 bg-milk py-20 sm:py-24">
        <Container>
          <MotionReveal><SectionHeading eyebrow="What good project records show" title="Context, decisions, delivery, and evidence." description="A useful project account explains the work without exposing confidential information or turning estimates into claims." /></MotionReveal>
          <div className="mt-10 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">{["The original business or service problem", "Important product and technical decisions", "The system or capability delivered", "Results supported by agreed evidence"].map((item, index) => <MotionReveal key={item} delay={index * 0.04}><div className="flex gap-3 border-t border-foreground/12 py-5"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-gold-dark" aria-hidden="true" /><p className="text-sm leading-6">{item}</p></div></MotionReveal>)}</div>
        </Container>
      </section>

      <Suspense fallback={null}><PublishedCaseStudies /></Suspense>
      <PageCta title="Discuss the work behind the technology." description="Tell us what happens today, where the friction sits, and what a useful result would change." />
    </>
  );
}

async function PublishedCaseStudies() {
  const result = await getPublishedCaseStudies();
  if (result.error || !result.data.length) return null;
  return <section className="bg-white py-20 sm:py-24"><Container><MotionReveal><SectionHeading eyebrow="Published engagements" title="Selected project work." /></MotionReveal><div className="mt-10 grid gap-8 lg:grid-cols-2">{result.data.map((study) => <MotionReveal key={study.id}><article className="h-full border-t-2 border-gold bg-milk p-7 sm:p-8"><p className="eyebrow">Case study</p><h2 className="mt-4 text-2xl font-semibold tracking-[-0.035em]">{study.title}</h2><p className="mt-4 text-sm leading-7 text-muted-foreground">{study.summary}</p>{study.verified_results ? <div className="mt-6 border-t border-foreground/10 pt-5"><h3 className="text-sm font-semibold">Results</h3><p className="mt-2 whitespace-pre-wrap text-sm leading-7 text-muted-foreground">{study.verified_results}</p></div> : null}</article></MotionReveal>)}</div></Container></section>;
}
