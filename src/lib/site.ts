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
  title: string;
  description: string;
  number: string;
};

export const services: Service[] = [
  {
    title: "Custom Software Development",
    description:
      "Purpose-built software shaped around distinct operational needs and long-term goals.",
    number: "01",
  },
  {
    title: "Web Applications & Platforms",
    description:
      "Responsive web products that bring together clear experiences and dependable engineering.",
    number: "02",
  },
  {
    title: "Mobile Application Development",
    description:
      "Mobile-first experiences designed to feel useful, intuitive, and ready to evolve.",
    number: "03",
  },
  {
    title: "Artificial Intelligence & Automation",
    description:
      "Practical AI integrations and workflows focused on reducing friction and improving decisions.",
    number: "04",
  },
  {
    title: "UI/UX Design",
    description:
      "Research-led interfaces and product systems that make complex tasks easier to understand.",
    number: "05",
  },
  {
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
    title: "Scalable solutions",
    text: "Foundations are designed to support responsible growth and changing requirements.",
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
  ["05", "Launch & Support", "Release with care, learn from use, and support responsible evolution."],
] as const;

export const placeholderPages = {
  about: {
    eyebrow: "Company",
    title: "Building technology around real needs.",
    description:
      "The full Tarispace company story, mission, vision, and values will be introduced in Phase 1B after content review.",
  },
  services: {
    eyebrow: "Capabilities",
    title: "Digital services with a clear purpose.",
    description:
      "Detailed service pages are being prepared. The proposed capability areas on the homepage remain subject to company approval.",
  },
  solutions: {
    eyebrow: "Products",
    title: "Solutions are taking shape.",
    description:
      "This space is reserved for verified Tarispace platforms and software products. Nothing will be presented as launched until it is real and approved.",
  },
  industries: {
    eyebrow: "Focus areas",
    title: "Technology that meets its context.",
    description:
      "Detailed sector pages will describe intended areas of focus without implying unverified client experience or completed engagements.",
  },
  insights: {
    eyebrow: "Perspectives",
    title: "The editorial desk is being prepared.",
    description:
      "Approved articles, company news, and practical technology perspectives will appear here in a later phase.",
  },
  contact: {
    eyebrow: "Start a conversation",
    title: "Let’s explore what comes next.",
    description:
      "Official contact details and the secure inquiry workflow are being finalized. No message form is shown until submissions can be handled responsibly.",
  },
  privacy: {
    eyebrow: "Legal",
    title: "Privacy policy under review.",
    description:
      "The company’s privacy terms will be published here after legal and operational review. This placeholder is not legal advice or a final policy.",
  },
  terms: {
    eyebrow: "Legal",
    title: "Terms of service under review.",
    description:
      "The company’s website terms will be published here after legal review. This placeholder is not a final agreement.",
  },
} as const;

export type PlaceholderSlug = keyof typeof placeholderPages;
