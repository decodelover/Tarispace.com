import { ArrowRight } from "lucide-react";
import Link from "next/link";

export type SolutionPreview = { slug: string; name: string; summary: string; status: string };

export function SolutionCard({ solution }: { solution: SolutionPreview }) {
  return <Link href={`/solutions/${solution.slug}`} className="group block border-t border-foreground/12 py-7 transition-colors hover:border-gold-dark"><article><div className="flex items-start justify-between gap-6"><div><p className="text-xs font-semibold text-gold-dark">{solution.status}</p><h3 className="mt-3 text-xl font-semibold tracking-[-0.03em] transition-colors group-hover:text-gold-dark">{solution.name}</h3><p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">{solution.summary}</p><span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold">View solution<ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span></div></div></article></Link>;
}
