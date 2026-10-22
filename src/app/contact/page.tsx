import type { Metadata } from "next";
import { MessageSquareText, Route, ShieldCheck } from "lucide-react";
import { Suspense } from "react";
import { ApprovedContactDetails } from "@/components/approved-contact";
import { ContactForm } from "@/components/contact-form";
import { Container } from "@/components/container";
import { MotionReveal } from "@/components/motion-reveal";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({ title: "Contact", description: "Send a business, project, or partnership inquiry to Tarispace Digital Solutions Ltd.", path: "/contact" });

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Start a conversation" title="Begin with the need. We’ll help clarify the path." description="Tell us about a project, partnership, or business need through the secure inquiry form." image="/images/hero-company.png" variant="compact" imagePosition="object-[62%_center] lg:object-center" breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
      <section className="bg-white py-20 sm:py-24 lg:py-28"><Container><div className="grid gap-14 lg:grid-cols-12 lg:gap-16"><MotionReveal className="lg:col-span-5"><SectionHeading eyebrow="Business inquiries" title="Share enough context for a useful first discussion." description="A helpful starting point is the business problem, who it affects, what happens today, and the outcome you want to reach." /><div className="mt-10 space-y-6 border-t border-foreground/12 pt-7"><Suspense fallback={<p className="text-sm text-muted-foreground">Loading contact details…</p>}><ApprovedContactDetails /></Suspense>{[
                { title: "Your inquiry", text: "Describe the problem, the people affected, the current process, and the result you need.", icon: MessageSquareText },
                { title: "First discussion", text: "The conversation covers goals, constraints, priorities, and the information needed to define the work.", icon: ShieldCheck },
                { title: "A practical next step", text: "We determine whether there is a clear fit and what should happen next before a larger commitment is made.", icon: Route },
              ].map((item) => { const Icon = item.icon; return <div key={item.title} className="flex gap-4"><Icon className="mt-1 size-4 shrink-0 text-gold-dark" aria-hidden="true" /><div><h2 className="text-sm font-semibold">{item.title}</h2><p className="mt-1 text-sm leading-6 text-muted-foreground">{item.text}</p></div></div>; })}</div></MotionReveal><MotionReveal delay={0.06} className="lg:col-span-7"><div className="rounded-xl border border-foreground/10 bg-milk p-5 sm:p-8 lg:p-10"><ContactForm /></div></MotionReveal></div></Container></section>
    </>
  );
}
