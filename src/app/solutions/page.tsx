import type { Metadata } from "next";
import { Bot, Boxes, PanelsTopLeft, ShieldCheck, Workflow } from "lucide-react";
import { Suspense } from "react";
import { Container } from "@/components/container";
import { MotionReveal } from "@/components/motion-reveal";
import { PageCta } from "@/components/page-cta";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { SolutionCard } from "@/components/solution-card";
import { getPublishedSolutions } from "@/lib/data/public-content";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Solutions",
  description: "Explore the digital systems and solution patterns Tarispace develops for customer services, operations, and business workflows.",
  path: "/solutions",
});

const solutionAreas = [
  { id: "customer-portals", title: "Customer and service portals", text: "Secure web experiences that give customers, partners, or members a clear way to access services, submit information, and track activity.", icon: PanelsTopLeft },
  { id: "operations", title: "Operations and workflow systems", text: "Internal tools that organize requests, approvals, records, tasks, and reporting around the way a team works.", icon: Workflow },
  { id: "automation", title: "Automation and AI-assisted tools", text: "Focused automations that move information, reduce repetitive work, and keep people in control of important decisions.", icon: Bot },
  { id: "platforms", title: "Integrated digital platforms", text: "Connected applications and services that bring separate workflows into a more coherent operating system.", icon: Boxes },
] as const;

const solutionQuestions = [
  ["The operating problem", "What is slow, fragmented, difficult to track, or hard for users to complete today?"],
  ["The people involved", "Who uses the system, who manages it, and what information does each person need?"],
  ["The working environment", "Which devices, connectivity conditions, policies, integrations, and support constraints matter?"],
  ["The first useful release", "What is the smallest complete version that can improve the work and produce reliable feedback?"],
] as const;

export default function SolutionsPage() {
  return (
    <>
      <PageHero eyebrow="Digital solutions" title="Business solutions built around actual workflows." description="Explore customer portals, operational systems, AI workflows and connected platforms that can support how your organisation works." image="/images/hero-technology.png" variant="editorial" imagePosition="object-[68%_center] lg:object-center" breadcrumbs={[{ label: "Home", href: "/" }, { label: "Solutions" }]} />

      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <Container>
          <MotionReveal><SectionHeading eyebrow="Solution areas" title="Four solution areas." description="We define the people, processes and information involved before deciding how the system should work." /></MotionReveal>
          <div className="mt-12 grid border-t border-foreground/12 md:grid-cols-2">
            {solutionAreas.map((item, index) => { const Icon = item.icon; return <MotionReveal key={item.title} delay={(index % 2) * 0.04}><article id={item.id} className={`scroll-mt-28 h-full border-b border-foreground/12 py-8 md:px-7 ${index % 2 ? "md:border-l" : ""}`}><Icon className="size-5 text-gold-dark" aria-hidden="true" /><h2 className="mt-8 text-2xl font-semibold tracking-[-0.035em]">{item.title}</h2><p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground">{item.text}</p></article></MotionReveal>; })}
          </div>
        </Container>
      </section>

      <section className="border-y border-foreground/8 bg-milk py-20 sm:py-24 lg:py-28">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <MotionReveal className="lg:col-span-5"><SectionHeading eyebrow="Solution definition" title="What we establish before development." description="A useful brief helps clarify the scope, the technical requirements and what the first version should deliver." /><ShieldCheck className="mt-8 size-8 text-gold-dark" aria-hidden="true" /></MotionReveal>
            <div className="lg:col-span-7">{solutionQuestions.map(([title, text], index) => <MotionReveal key={title} delay={index * 0.04}><article className="grid gap-3 border-t border-foreground/12 py-6 sm:grid-cols-[3rem_1fr]"><span className="font-mono text-xs font-semibold text-gold-dark">0{index + 1}</span><div><h2 className="text-lg font-semibold tracking-[-0.025em]">{title}</h2><p className="mt-2 text-sm leading-7 text-muted-foreground">{text}</p></div></article></MotionReveal>)}</div>
          </div>
        </Container>
      </section>

      <Suspense fallback={null}><PublishedProducts /></Suspense>
      <PageCta title="Let’s discuss the system you need." description="Tell us about the current process and the change you want to make. We can discuss the suitable scope and technical approach." />
    </>
  );
}

async function PublishedProducts() {
  const result = await getPublishedSolutions();
  if (result.error || !result.data.length) return null;
  return <section className="bg-white py-20 sm:py-24"><Container><MotionReveal><SectionHeading eyebrow="Tarispace products" title="Products from Tarispace." description="Explore the software products and information published by Tarispace." /></MotionReveal><div className="mt-12 grid gap-x-10 lg:grid-cols-2">{result.data.map((solution) => <SolutionCard key={solution.id} solution={{ slug: solution.slug, name: solution.title, summary: solution.summary, status: "Published" }} />)}</div></Container></section>;
}
