import Image from "next/image";
import type { ReactNode } from "react";
import { Breadcrumbs, type BreadcrumbItem } from "@/components/breadcrumbs";
import { Container } from "@/components/container";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  breadcrumbs: BreadcrumbItem[];
  variant?: "editorial" | "centered" | "compact";
  children?: ReactNode;
  imagePosition?: string;
};

export function PageHero({ eyebrow, title, description, image, breadcrumbs, variant = "editorial", children, imagePosition = "object-center" }: PageHeroProps) {
  const centered = variant === "centered";
  const compact = variant === "compact";
  return (
    <section className="relative isolate overflow-hidden border-b border-foreground/10 bg-milk">
      <Container className={cn("pt-28 pb-10 sm:pt-32 sm:pb-14", compact ? "lg:pt-36" : "lg:pt-40")}>
        <div className="hero-enter"><Breadcrumbs items={breadcrumbs}/></div>
        <div className={cn("mt-8 grid gap-10 sm:mt-10", centered ? "lg:grid-cols-[1fr_0.68fr]" : "lg:grid-cols-[1.15fr_0.85fr]", "lg:items-center lg:gap-16")}>
          <div className={cn("max-w-[48rem] py-3 lg:py-8", compact && "lg:py-4")}>
            <p className="hero-enter flex items-center gap-3 text-xs font-semibold tracking-[0.14em] text-gold-dark uppercase">
              <span className="h-px w-8 bg-gold-dark" aria-hidden="true"/>{eyebrow}
            </p>
            <h1 className={cn("hero-enter hero-enter-title mt-5 font-sans text-[clamp(2.55rem,5vw,4.8rem)] font-semibold leading-[1.04] tracking-[-0.06em] text-balance", compact && "text-[clamp(2.35rem,4.3vw,4rem)]")}>{title}</h1>
            <p className="hero-enter hero-enter-description mt-5 max-w-[40rem] text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">{description}</p>
            {children ? <div className="hero-enter hero-enter-actions">{children}</div> : null}
          </div>
          <div className="relative">
            <div className="absolute -right-3 -top-3 hidden size-20 border-r border-t border-gold-dark/60 lg:block" aria-hidden="true"/>
            <figure className={cn("hero-visual relative overflow-hidden rounded-sm bg-foreground", compact ? "aspect-[16/7] lg:aspect-[4/3]" : "aspect-[16/9] lg:aspect-[5/4]")}>
              <Image src={image} alt="" fill preload sizes="(min-width: 1024px) 42vw, 100vw" className={cn("hero-image object-cover", imagePosition)} />
            </figure>
          </div>
        </div>
      </Container>
    </section>
  );
}
