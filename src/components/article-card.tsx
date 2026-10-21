import { ArrowRight } from "lucide-react";
import Link from "next/link";

export type ArticlePreview = { slug: string; title: string; summary: string; category: string; publishedAt: string };

export function ArticleCard({ article }: { article: ArticlePreview }) {
  return (
    <Link href={`/insights/${article.slug}`} className="group block border-t border-foreground/12 py-7 transition-colors hover:border-gold-dark">
      <div className="flex items-center gap-3 text-xs font-semibold text-gold-dark"><span>{article.category}</span><span aria-hidden="true">·</span><time>{article.publishedAt}</time></div>
      <h3 className="mt-4 text-xl font-semibold tracking-[-0.03em] transition-colors group-hover:text-gold-dark">{article.title}</h3>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">{article.summary}</p>
      <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold">Read article<ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
    </Link>
  );
}
