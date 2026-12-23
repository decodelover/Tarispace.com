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
  image,
  eyebrow,
  title,
  description,
  children,
  imagePosition = "object-[68%_center] lg:object-center",
}: FullScreenHeroProps) {
  return (
    <section className="hero-stage relative isolate flex min-h-svh items-center overflow-hidden bg-foreground">
      <Image
        src={image}
        alt=""
        fill
        priority
        sizes="100vw"
        className={cn("hero-image -z-30 object-cover", imagePosition)}
      />
      <div className="absolute inset-0 -z-20 bg-foreground/25" aria-hidden="true" />
      <div
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(26,26,26,0.94)_0%,rgba(26,26,26,0.82)_36%,rgba(26,26,26,0.32)_72%,rgba(26,26,26,0.18)_100%)]"
        aria-hidden="true"
      />

      <Container className="pt-32 pb-14 sm:pt-36 sm:pb-16 lg:pt-40 lg:pb-20">
        <div className="hero-content max-w-[52rem] text-white">
          <p className="hero-enter flex items-center gap-3 text-[0.75rem] font-semibold tracking-[0.12em] text-gold uppercase">
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            {eyebrow}
          </p>
          <h1 className="hero-enter hero-enter-title text-balance mt-6 font-sans text-[clamp(2.75rem,6vw,5.4rem)] font-semibold leading-[0.98] tracking-[-0.055em]">
            {title}
          </h1>
          <p className="hero-enter hero-enter-description mt-6 max-w-[39rem] text-base leading-7 text-white/78 sm:text-lg sm:leading-8">
            {description}
          </p>
          <div className="hero-enter hero-enter-actions">{children}</div>
        </div>
      </Container>
    </section>
  );
}
