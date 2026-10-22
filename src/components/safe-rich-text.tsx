import { sanitizeRichText } from "@/lib/security/rich-text";

export function SafeRichText({ html }: { html: string }) {
  return <div className="space-y-5 text-base leading-8 text-muted-foreground [&_a]:font-semibold [&_a]:text-gold-dark [&_a]:underline [&_blockquote]:border-l-2 [&_blockquote]:border-gold [&_blockquote]:pl-5 [&_h2]:pt-4 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-foreground [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-foreground [&_li]:ml-5 [&_ol]:list-decimal [&_ul]:list-disc" dangerouslySetInnerHTML={{ __html: sanitizeRichText(html) }} />;
}
