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
  ["01", "Understand the challenge", "Review the current process, the users and the business outcome the system must support."],
  ["02", "Confirm the scope", "Agree on the essential requirements, technical approach and what the first release should include."],
  ["03", "Build and review", "Develop in visible stages, review important workflows, and test the system against agreed requirements."],
  ["04", "Prepare for operation", "Prepare the release, access, documentation, support and the decisions needed after launch."],
] as const;

export default function ProjectWorkPage() {
  return (
    <>
      <PageHero eyebrow="Project work" title="Project work and delivery." description="Learn how we approach technology projects, define the scope and prepare software for real-world use." image="/images/hero-company.png" variant="editorial" breadcrumbs={[{ label: "Home", href: "/" }, { label: "Project work" }]} />

      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <MotionReveal className="lg:col-span-4"><SectionHeading eyebrow="Delivery framework" title="Our delivery framework." description="Each project has its own requirements. We establish the priorities, responsibilities and decisions needed to deliver it." /></MotionReveal>
            <div className="lg:col-span-8">{deliveryStages.map(([number, title, text], index) => <MotionReveal key={title} delay={index * 0.04}><article className="grid gap-4 border-t border-foreground/12 py-6 sm:grid-cols-[3rem_12rem_1fr]"><span className="font-mono text-xs font-semibold text-gold-dark">{number}</span><h2 className="text-lg font-semibold tracking-[-0.025em]">{title}</h2><p className="text-sm leading-7 text-muted-foreground">{text}</p></article></MotionReveal>)}</div>
          </div>
        </Container>
      </section>

      <section className="border-y border-foreground/8 bg-milk py-20 sm:py-24">
        <Container>
          <MotionReveal><SectionHeading eyebrow="How we document project work" title="Clear project context and outcomes." description="Case studies show the challenge, the delivery approach and the outcome where information is approved to share." /></MotionReveal>
          <div className="mt-10 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">{["The original business or service problem", "Important product and technical decisions", "The system or capability delivered", "Results supported by agreed evidence"].map((item, index) => <MotionReveal key={item} delay={index * 0.04}><div className="flex gap-3 border-t border-foreground/12 py-5"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-gold-dark" aria-hidden="true" /><p className="text-sm leading-6">{item}</p></div></MotionReveal>)}</div>
        </Container>
      </section>

      <Suspense fallback={null}><PublishedCaseStudies /></Suspense>
      <PageCta title="Tell us about your next project." description="Describe the challenge and what an improved solution would mean for your organisation." />
    </>
  );
}

async function PublishedCaseStudies() {
  const result = await getPublishedCaseStudies();
  if (result.error || !result.data.length) return null;
  return <section className="bg-white py-20 sm:py-24"><Container><MotionReveal><SectionHeading eyebrow="Published engagements" title="Selected project work." /></MotionReveal><div className="mt-10 grid gap-8 lg:grid-cols-2">{result.data.map((study) => <MotionReveal key={study.id}><article id={`case-study-${study.id}`} className="scroll-mt-28 h-full border-t-2 border-gold bg-milk p-7 sm:p-8"><p className="eyebrow">Case study</p><h2 className="mt-4 text-2xl font-semibold tracking-[-0.035em]">{study.title}</h2><p className="mt-4 text-sm leading-7 text-muted-foreground">{study.summary}</p>{study.verified_results ? <div className="mt-6 border-t border-foreground/10 pt-5"><h3 className="text-sm font-semibold">Results</h3><p className="mt-2 whitespace-pre-wrap text-sm leading-7 text-muted-foreground">{study.verified_results}</p></div> : null}</article></MotionReveal>)}</div></Container></section>;
}
