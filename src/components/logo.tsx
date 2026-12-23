import Link from "next/link";
import { WebsiteImage } from "@/components/website-image";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  compact?: boolean;
  stacked?: boolean;
  imageSrc?: string;
};

export function Logo({ className, compact = false, stacked = false, imageSrc }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="Tarispace home"
      className={cn("group/logo inline-flex items-center rounded-sm", stacked ? "w-[6.3rem] flex-col gap-1.5" : "gap-3", className)}
      data-logo-status="temporary"
    >
      <span
        aria-hidden="true"
        className="relative grid size-11 shrink-0 place-items-center overflow-hidden border border-gold/50 bg-milk transition-[background-color,border-color,box-shadow] duration-200 group-hover/logo:border-gold-dark group-hover/logo:bg-gold/15 group-hover/logo:shadow-md group-hover/logo:shadow-gold-dark/15"
      >
        {imageSrc ? <WebsiteImage src={imageSrc} alt="" fill sizes="44px" className="object-contain"/> : <span className="font-display translate-y-[-1px] text-[2.45rem] leading-none text-gold-dark">T</span>}
        <span className="absolute right-1 bottom-1 h-px w-3 bg-gold" />
      </span>
      {!compact && <span className={cn("text-center text-[0.55rem] font-bold leading-tight tracking-[0.13em] text-gold-dark uppercase", stacked ? "whitespace-nowrap" : "max-w-26")}>Digital Solution</span>}
    </Link>
  );
}
