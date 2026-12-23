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
    <section className={cn("hero-stage relative isolate flex overflow-hidden bg-foreground", compact ? "min-h-[34rem] items-end" : "min-h-[72svh] items-center")}>
      <Image src={image} alt="" fill priority sizes="100vw" className={cn("hero-image -z-30 object-cover", imagePosition)} />
      <div className="absolute inset-0 -z-20 bg-foreground/38" aria-hidden="true" />
      <div className={cn("absolute inset-0 -z-10", centered ? "bg-foreground/58" : "bg-[linear-gradient(90deg,rgba(26,26,26,0.92)_0%,rgba(26,26,26,0.75)_47%,rgba(26,26,26,0.28)_100%)]")} aria-hidden="true" />
      <Container className={cn("pt-32 pb-16 sm:pt-36 sm:pb-20", compact ? "lg:pt-40 lg:pb-20" : "lg:pt-44 lg:pb-24")}>
        <div className={cn("hero-content max-w-[52rem] text-white", centered && "mx-auto text-center")}>
          <div className={cn("hero-enter", centered && "flex justify-center")}><Breadcrumbs items={breadcrumbs} light /></div>
          <p className={cn("hero-enter mt-10 flex items-center gap-3 text-[0.68rem] font-semibold tracking-[0.12em] text-gold uppercase", centered && "justify-center")}>
            <span className="h-px w-8 bg-gold" aria-hidden="true" />{eyebrow}
          </p>
          <h1 className={cn("hero-enter hero-enter-title text-balance mt-5 text-[clamp(2.8rem,6vw,5.4rem)] font-semibold leading-[0.98] tracking-[-0.055em]", compact && "text-[clamp(2.6rem,5vw,4.5rem)]")}>{title}</h1>
          <p className={cn("hero-enter hero-enter-description mt-6 max-w-[43rem] text-base leading-7 text-white/78 sm:text-lg sm:leading-8", centered && "mx-auto")}>{description}</p>
          <div className="hero-enter hero-enter-actions">{children}</div>
        </div>
      </Container>
    </section>
  );
}
