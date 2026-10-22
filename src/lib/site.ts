export const navigation = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Solutions", href: "/solutions" },
  { label: "Industries", href: "/industries" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
] as const;
export type Service = {
  slug: string;
  title: string;
  description: string;
  number: string;
};

export const services: Service[] = [
  {
    slug: "custom-software-development",
    title: "Custom Software Development",
    description:
      "Purpose-built software shaped around distinct operational needs and long-term goals.",
    number: "01",
  },
  {
    slug: "web-application-development",
    title: "Web Applications",
    description:
      "Responsive web products that bring together clear experiences and dependable engineering.",
    number: "02",
  },
  {
    slug: "mobile-application-development",
    title: "Mobile Application Development",
    description:
      "Mobile-first experiences designed to feel useful, intuitive, and ready to evolve.",
    number: "03",
  },
  {
    slug: "artificial-intelligence-automation",
    title: "Artificial Intelligence and Automation",
    description:
      "Practical AI integrations and workflows focused on reducing friction and improving decisions.",
    number: "04",
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    description:
      "Research-led interfaces and product systems that make complex tasks easier to understand.",
    number: "05",
  },
  {
    slug: "enterprise-digital-solutions",
    title: "Enterprise Digital Solutions",
    description:
      "Scalable foundations for organizations modernizing services, processes, and internal tools.",
    number: "06",
  },
];

export const principles = [
  {
    title: "Innovative thinking",
    text: "We examine the real problem before selecting the technology.",
  },
  {
    title: "Quality engineering",
    text: "Maintainable systems and thoughtful details are part of the product, not an afterthought.",
  },
  {
    title: "Adaptable foundations",
    text: "Systems should support measured growth and changing requirements.",
  },
  {
    title: "Business-focused development",
    text: "Every delivery choice stays connected to a clear organizational outcome.",
  },
] as const;

export const industries = [
  { name: "Financial services" },
  { name: "Health & wellbeing" },
  { name: "Professional services" },
  { name: "Public-interest organizations" },
] as const;

export const approach = [
  ["01", "Discover", "Understand the opportunity, users, constraints, and definition of success."],
  ["02", "Strategize", "Set the product direction, priorities, technical approach, and delivery plan."],
  ["03", "Design", "Shape accessible experiences and validate how the product should work."],
  ["04", "Develop", "Build with clear architecture, quality checks, and visible progress."],
  ["05", "Launch and support", "Release with care, learn from use, and support measured improvement."],
] as const;
