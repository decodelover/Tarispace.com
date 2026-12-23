import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/container";
import { MotionReveal } from "@/components/motion-reveal";
import { PageCta } from "@/components/page-cta";
import { PageHero } from "@/components/page-hero";
import { buttonVariants } from "@/components/ui/button";
import { getService } from "@/lib/content";
import { getPublishedServiceBySlug } from "@/lib/data/public-content";
import { createPageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };
export const instant = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const [result, fallback] = await Promise.all([getPublishedServiceBySlug(slug), Promise.resolve(getService(slug))]);
  const service = result.data ?? fallback;
  if (!service) notFound();
  return createPageMetadata({ title: service.title, description: service.summary, path: `/services/${slug}` });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const result = await getPublishedServiceBySlug(slug);
  const fallback = getService(slug);
  const service = result.data ?? fallback;
  if (!service) notFound();

  const title = service.title;
  const summary = service.summary;
  const overview = "description" in service ? service.description : service.overview;
  const capabilities = service.capabilities;
  const detail = fallback;

  return (
    <>
      <PageHero eyebrow="Tarispace service" title={title} description={summary} image="/images/hero-technology.png" variant="compact" breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: title }]} />

      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <MotionReveal className="lg:col-span-7">
              <p className="eyebrow">Service overview</p>
              <p className="mt-5 whitespace-pre-line text-lg leading-8 text-muted-foreground">{overview}</p>
              {detail ? <div className="mt-10 border-t border-foreground/12 pt-8"><h2 className="text-2xl font-semibold tracking-[-0.035em]">Where this service can help</h2><div className="mt-6 grid gap-x-8 sm:grid-cols-2">{detail.challenges.map((item) => <div key={item} className="flex gap-3 border-t border-foreground/10 py-4 text-sm leading-6"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />{item}</div>)}</div></div> : null}
            </MotionReveal>
            <MotionReveal delay={0.05} className="lg:col-span-5">
              <div className="border-t-2 border-gold bg-milk p-6 sm:p-8">
                <p className="eyebrow">Capabilities</p>
                <ul className="mt-5 divide-y divide-foreground/12 border-y border-foreground/12">
                  {capabilities.map((item) => <li key={item} className="flex gap-3 py-4 text-sm"><Check className="mt-0.5 size-4 shrink-0 text-gold-dark" aria-hidden="true" />{item}</li>)}
                </ul>
              </div>
            </MotionReveal>
          </div>
        </Container>
      </section>

      {detail ? <section className="border-y border-foreground/8 bg-milk py-20 sm:py-24"><Container><div className="grid gap-14 lg:grid-cols-12 lg:gap-16"><MotionReveal className="lg:col-span-4"><p className="eyebrow">How the work develops</p><h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em]">What delivery looks like.</h2></MotionReveal><div className="lg:col-span-8">{detail.approach.map((step, index) => <MotionReveal key={step} delay={index * 0.03}><article className="grid grid-cols-[2.5rem_1fr] gap-4 border-t border-foreground/12 py-5"><span className="font-mono text-xs font-semibold text-gold-dark">{String(index + 1).padStart(2, "0")}</span><p className="text-sm leading-7 text-muted-foreground">{step}</p></article></MotionReveal>)}</div></div></Container></section> : null}

      <section className="bg-white py-16 sm:py-20"><Container><MotionReveal><div className="flex flex-col gap-6 border-y border-foreground/12 py-8 sm:flex-row sm:items-center sm:justify-between"><div><p className="eyebrow">Related services</p><p className="mt-2 text-sm text-muted-foreground">These services can complement the work where the project requires them.</p></div><div className="flex flex-wrap gap-3">{detail?.related.slice(0, 3).map((relatedSlug) => { const related = getService(relatedSlug); return related ? <Link key={relatedSlug} href={`/services/${relatedSlug}`} className={buttonVariants({ variant: "outline", size: "sm" })}>{related.shortTitle}<ArrowRight aria-hidden="true" /></Link> : null; }) ?? <Link href="/services" className={buttonVariants({ variant: "outline", size: "sm" })}>All services<ArrowRight aria-hidden="true" /></Link>}</div></div></MotionReveal></Container></section>
      <PageCta title={`Discuss ${title.toLowerCase()} with Tarispace.`} description="Describe your requirements, the people who will use the system and the outcome you want to achieve." />
    </>
  );
}
