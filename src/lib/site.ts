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
    title: "Practical innovation",
    text: "We examine the business need before choosing the technology stack.",
  },
  {
    title: "Engineering discipline",
    text: "We account for testing, accessibility, maintainability and security during development.",
  },
  {
    title: "Maintainable systems",
    text: "We design clear foundations that can evolve without unnecessary complexity.",
  },
  {
    title: "Clear communication",
    text: "We make requirements, decisions, trade-offs and progress visible throughout the engagement.",
  },
] as const;

export const industries = [
  { name: "Financial services" },
  { name: "Health & wellbeing" },
  { name: "Professional services" },
  { name: "Public-interest organizations" },
] as const;

export const approach = [
  ["01", "Discover", "Understand the business problem, users and desired outcome."],
  ["02", "Strategize", "Agree on the scope, priorities and technical plan."],
  ["03", "Design", "Design the interface and validate the essential user journeys."],
  ["04", "Develop", "Build in stages, integrate the systems and test the work."],
  ["05", "Launch and support", "Prepare the release, handover and a plan for ongoing support."],
] as const;
