import Image from "next/image";
import type { ReactNode } from "react";
import { Container } from "@/components/container";
import { cn } from "@/lib/utils";

type FullScreenHeroProps = {
  image: string;
  eyebrow: string;
  title: ReactNode;
  description: string;
  children?: ReactNode;
  imagePosition?: string;
};

export function FullScreenHero({
  image, eyebrow, title, description, children,
  imagePosition = "object-[68%_center]",
}: FullScreenHeroProps) {
  return (
    <section className="relative isolate overflow-hidden border-b border-foreground/10 bg-milk">
      <Container className="pt-28 pb-10 sm:pt-32 sm:pb-14 lg:pt-32 lg:pb-12">
        <div className="grid items-center gap-12 lg:min-h-[calc(100svh-11rem)] lg:grid-cols-[1.05fr_1fr] xl:gap-20">
          <div className="relative z-10 max-w-3xl py-6 lg:py-12">
            <p className="hero-enter flex items-center gap-3 text-xs font-semibold tracking-[0.14em] text-gold-dark uppercase">
              <span className="h-px w-8 bg-gold-dark" aria-hidden="true" />{eyebrow}
            </p>
            <h1 className="hero-enter hero-enter-title mt-7 font-sans text-[clamp(2.75rem,5.1vw,5.75rem)] font-semibold leading-[1.01] tracking-[-0.065em] text-balance">{title}</h1>
            <p className="hero-enter hero-enter-description mt-7 max-w-[35rem] text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">{description}</p>
            <div className="hero-enter hero-enter-actions">{children}</div>
          </div>
          <div className="group relative">
            <div className="pointer-events-none absolute -inset-y-4 -right-4 hidden w-[54%] border border-gold/55 lg:block" aria-hidden="true" />
            <figure className="hero-visual relative overflow-hidden rounded-sm bg-foreground">
              <div className="relative aspect-[5/4] min-h-64 overflow-hidden sm:aspect-[16/10] lg:aspect-[5/6] xl:aspect-[6/7]">
                <Image src={image} alt="" fill preload sizes="(min-width: 1024px) 47vw, 100vw" className={cn("hero-image object-cover transition-transform duration-700 group-hover:scale-[1.02]", imagePosition)} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" aria-hidden="true" />
              </div>
              <figcaption className="flex items-center justify-between gap-4 bg-white px-5 py-4 sm:px-6">
                <span className="text-xs font-semibold tracking-wide text-foreground">Design. Engineering. Delivery.</span>
                <span className="h-px w-8 bg-gold-dark" aria-hidden="true" />
              </figcaption>
            </figure>
            <div className="pointer-events-none absolute -bottom-4 -left-4 hidden size-10 border-b border-l border-gold-dark/70 lg:block" aria-hidden="true" />
          </div>
        </div>
      </Container>
    </section>
  );
}
