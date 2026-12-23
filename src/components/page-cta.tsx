import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/container";
import { MotionReveal } from "@/components/motion-reveal";
import { buttonVariants } from "@/components/ui/button";

export function PageCta({ title = "Let’s talk about your next digital project.", description = "Share what you need to build, improve or simplify. We can discuss the right approach." }: { title?: string; description?: string }) {
  return (
    <section className="border-t border-foreground/10 bg-milk py-6 sm:py-8">
      <Container>
        <MotionReveal>
          <div className="rounded-xl border border-foreground/10 bg-white px-6 py-12 shadow-[0_18px_55px_rgba(62,55,33,0.06)] sm:px-10 sm:py-14 lg:px-14">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <p className="eyebrow">Start a conversation</p>
                <h2 className="text-balance mt-4 max-w-3xl text-[clamp(2.1rem,4.5vw,4rem)] font-semibold leading-[1.02] tracking-[-0.05em]">{title}</h2>
                <p className="mt-5 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">{description}</p>
              </div>
              <div className="lg:col-span-4 lg:flex lg:justify-end">
                <Link href="/contact" className={buttonVariants({ size: "xl" })}>Contact Tarispace<ArrowRight aria-hidden="true" /></Link>
              </div>
            </div>
          </div>
        </MotionReveal>
      </Container>
    </section>
  );
}
