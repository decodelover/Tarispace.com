export const permanentServiceSlugs = [
  "custom-software-development",
  "web-application-development",
  "mobile-application-development",
  "artificial-intelligence-automation",
  "ui-ux-design",
  "enterprise-digital-solutions",
] as const;

const permanentServiceSlugSet = new Set<string>(permanentServiceSlugs);

export function isPermanentServiceSlug(slug: string) {
  return permanentServiceSlugSet.has(slug);
}
