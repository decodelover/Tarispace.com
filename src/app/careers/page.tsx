import type { Metadata } from "next";
import { ArrowRight, Briefcase, FileCheck2, SearchCheck } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { Container } from "@/components/container";
import { EmptyState } from "@/components/empty-state";
import { MotionReveal } from "@/components/motion-reveal";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { getActiveCareerOpenings } from "@/lib/data/public-content";

export const metadata: Metadata = { title: "Careers", description: "Learn about the intended working principles at Tarispace and view approved career opportunities when available." };

export default function CareersPage() {
  return (
    <>
      <PageHero eyebrow="Careers" title="Help build technology that earns its place." description="Tarispace is establishing a company where thoughtful problem-solving, responsible engineering, and honest communication guide the work. Verified role information will be published here when available." image="/images/hero-company.png" variant="editorial" imagePosition="object-[64%_center] lg:object-center" breadcrumbs={[{ label: "Home", href: "/" }, { label: "Careers" }]} />
      <section className="bg-white py-20 sm:py-24 lg:py-28"><Container><div className="grid gap-12 lg:grid-cols-12 lg:gap-16"><MotionReveal className="lg:col-span-5"><SectionHeading eyebrow="Working at Tarispace" title="A culture must be demonstrated, not invented." /></MotionReveal><MotionReveal delay={0.05} className="lg:col-span-7"><p className="text-lg leading-8 text-muted-foreground">As a newly incorporated company, Tarispace is still defining its formal employee experience, policies, and benefits. Our intended working principles are clear thinking, respect for users and colleagues, accountable delivery, continuous learning, and responsible use of technology. Detailed culture claims will be published only when they reflect established practice.</p></MotionReveal></div></Container></section>
      <section className="border-y border-foreground/8 bg-milk py-20 sm:py-24"><Container><MotionReveal><SectionHeading eyebrow="Career opportunities" title="Open roles will be specific, verified, and transparent." /></MotionReveal><Suspense fallback={<p className="mt-10 border-y border-foreground/12 py-10 text-sm text-muted-foreground">Loading approved openings…</p>}><CareerListing /></Suspense></Container></section>
      <section className="bg-white py-20 sm:py-24"><Container><div className="grid gap-8 md:grid-cols-3">{[
        { title: "Review the role", text: "Confirm the scope, requirements, working arrangement, and application period.", icon: SearchCheck },
        { title: "Prepare evidence", text: "Share relevant experience and work honestly; avoid sensitive information that was not requested.", icon: FileCheck2 },
        { title: "Use the listed channel", text: "Apply only through the official method shown on the verified vacancy page.", icon: Briefcase },
      ].map((item, index) => { const Icon = item.icon; return <MotionReveal key={item.title} delay={index * 0.04}><article className="border-t border-foreground/12 pt-6"><Icon className="size-5 text-gold-dark" aria-hidden="true" /><h2 className="mt-7 text-xl font-semibold tracking-[-0.03em]">{item.title}</h2><p className="mt-3 text-sm leading-6 text-muted-foreground">{item.text}</p></article></MotionReveal>; })}</div><MotionReveal className="mt-12"><Link href="/about" className={buttonVariants({ variant: "link" })}>Learn about Tarispace<ArrowRight aria-hidden="true" /></Link></MotionReveal></Container></section>
    </>
  );
}

async function CareerListing() {
  const result = await getActiveCareerOpenings();
  if (result.error?.code === "query_failed") return <div className="mt-10"><EmptyState eyebrow="Temporarily unavailable" title="Career openings could not be loaded." description="No substitute vacancies are being displayed. Please try again later." /></div>;
  if (!result.data.length) return <MotionReveal delay={0.05} className="mt-10"><EmptyState eyebrow="No approved vacancies" title="No positions are currently listed." description="When recruitment begins, each vacancy will include a verified role scope, location or working arrangement, requirements, application deadline, and approved application method. Tarispace does not currently publish a recruitment email address." /></MotionReveal>;
  return <div className="mt-10 border-t border-foreground/12">{result.data.map((opening) => <article key={opening.id} className="grid gap-4 border-b border-foreground/12 py-7 sm:grid-cols-[1fr_auto] sm:items-start"><div><p className="text-xs font-semibold text-gold-dark">{opening.department} · {opening.employment_type.replaceAll("_", " ")}</p><h2 className="mt-3 text-xl font-semibold tracking-[-0.03em]">{opening.title}</h2><p className="mt-2 text-sm text-muted-foreground">{opening.location}</p><p className="mt-4 max-w-2xl whitespace-pre-line text-sm leading-7 text-muted-foreground">{opening.description}</p></div><span className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold">Active opening</span></article>)}</div>;
}
