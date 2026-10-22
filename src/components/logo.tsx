import Link from "next/link";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  compact?: boolean;
};

export function Logo({ className, compact = false }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="Tarispace home, temporary logo treatment"
      className={cn("group/logo inline-flex items-center gap-3 rounded-sm", className)}
      data-logo-status="temporary"
    >
      <span
        aria-hidden="true"
        className="relative grid size-11 shrink-0 place-items-center overflow-hidden border border-gold/50 bg-milk transition-[background-color,border-color,box-shadow] duration-200 group-hover/logo:border-gold-dark group-hover/logo:bg-gold/15 group-hover/logo:shadow-md group-hover/logo:shadow-gold-dark/15"
      >
        <span className="font-display translate-y-[-1px] text-[2.45rem] leading-none text-gold-dark">
          T
        </span>
        <span className="absolute right-1 bottom-1 h-px w-3 bg-gold" />
      </span>
      {!compact && <span className="max-w-24 text-center text-[0.48rem] font-bold leading-tight tracking-[0.2em] text-gold-dark uppercase">Digital Solution</span>}
    </Link>
  );
}
