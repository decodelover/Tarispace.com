import type { Metadata } from "next";
import { Clock3, MessageSquareText, ShieldCheck } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { Container } from "@/components/container";
import { MotionReveal } from "@/components/motion-reveal";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = { title: "Contact", description: "Submit a validated business or project inquiry to Tarispace Digital Solutions Ltd through the secure inquiry endpoint." };

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Start a conversation" title="Begin with the need. We’ll help clarify the path." description="Use the secure inquiry workspace to outline a project or business need. Delivery becomes available when the approved Supabase environment is connected." image="/images/hero-company.png" variant="compact" imagePosition="object-[62%_center] lg:object-center" breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
      <section className="bg-white py-20 sm:py-24 lg:py-28"><Container><div className="grid gap-14 lg:grid-cols-12 lg:gap-16"><MotionReveal className="lg:col-span-5"><SectionHeading eyebrow="Business inquiries" title="Share enough context for a useful first discussion." description="The most helpful starting point is the business problem, who it affects, what currently happens, and what a better outcome could look like." /><div className="mt-10 space-y-6 border-t border-foreground/12 pt-7">{[
                { title: "No invented contact details", text: "An official email address, phone number, and office address have not yet been approved for publication.", icon: MessageSquareText },
                { title: "Verified delivery states", text: "Success appears only after server validation, rate-limit checks, and database persistence all complete.", icon: ShieldCheck },
                { title: "Response times pending", text: "Service hours and response commitments will be published after the official inquiry process is approved.", icon: Clock3 },
              ].map((item) => { const Icon = item.icon; return <div key={item.title} className="flex gap-4"><Icon className="mt-1 size-4 shrink-0 text-gold-dark" aria-hidden="true" /><div><h2 className="text-sm font-semibold">{item.title}</h2><p className="mt-1 text-sm leading-6 text-muted-foreground">{item.text}</p></div></div>; })}</div></MotionReveal><MotionReveal delay={0.06} className="lg:col-span-7"><div className="rounded-xl border border-foreground/10 bg-milk p-5 sm:p-8 lg:p-10"><ContactForm /></div></MotionReveal></div></Container></section>
    </>
  );
}
