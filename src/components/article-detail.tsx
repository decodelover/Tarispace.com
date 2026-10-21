import { Container } from "@/components/container";

export type PublishedArticle = {
  title: string;
  summary: string;
  category: string;
  publishedAt: string;
  author: string | null;
  sections: { heading: string; paragraphs: string[] }[];
};

export function ArticleDetail({ article }: { article: PublishedArticle }) {
  return (
    <article className="bg-white py-16 sm:py-20 lg:py-24">
      <Container>
        <header className="mx-auto max-w-3xl border-b border-foreground/12 pb-8">
          <div className="flex flex-wrap gap-3 text-xs font-semibold text-gold-dark"><span>{article.category}</span><span aria-hidden="true">·</span><time>{article.publishedAt}</time>{article.author ? <><span aria-hidden="true">·</span><span>{article.author}</span></> : null}</div>
          <h1 className="text-balance mt-5 text-[clamp(2.5rem,5vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.05em]">{article.title}</h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">{article.summary}</p>
        </header>
        <div className="mx-auto mt-10 max-w-3xl space-y-10">
          {article.sections.map((section) => <section key={section.heading}><h2 className="text-2xl font-semibold tracking-[-0.035em]">{section.heading}</h2><div className="mt-4 space-y-4 text-base leading-8 text-muted-foreground">{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div></section>)}
        </div>
      </Container>
    </article>
  );
}
