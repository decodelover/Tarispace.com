import type { LucideIcon } from "lucide-react";
import {
  Blocks,
  Bot,
  BriefcaseBusiness,
  Building2,
  GraduationCap,
  HeartPulse,
  LayoutTemplate,
  MonitorSmartphone,
  PanelsTopLeft,
  ShoppingBag,
  Smartphone,
  WalletCards,
} from "lucide-react";

export type ServiceDetail = {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  overview: string;
  challenges: string[];
  capabilities: string[];
  approach: string[];
  benefits: string[];
  related: string[];
  icon: LucideIcon;
};

export const serviceDetails: ServiceDetail[] = [
  {
    slug: "custom-software-development",
    number: "01",
    title: "Custom Software Development",
    shortTitle: "Custom software",
    summary: "Purpose-built systems shaped around distinct workflows, operational priorities, and responsible growth.",
    overview: "Tarispace approaches custom software as an operating capability, not simply a codebase. The proposed service begins with a clear understanding of the business context, then translates verified requirements into maintainable software foundations.",
    challenges: ["Processes constrained by disconnected tools", "Manual work that limits visibility and consistency", "Legacy systems that are difficult to extend", "Requirements that do not fit off-the-shelf software"],
    capabilities: ["Business and technical discovery", "Solution architecture", "Web-based business systems", "API and systems integration", "Quality assurance and release planning", "Maintenance planning"],
    approach: ["Frame the operational problem and desired outcome.", "Define the smallest responsible product scope.", "Design and validate critical workflows.", "Build in reviewable stages with quality checks.", "Prepare the release, documentation, and support path."],
    benefits: ["Software aligned to approved requirements", "A clearer foundation for future change", "Reduced dependence on fragmented workflows", "Improved maintainability and operational visibility"],
    related: ["web-application-development", "enterprise-digital-solutions", "ui-ux-design"],
    icon: Blocks,
  },
  {
    slug: "web-application-development",
    number: "02",
    title: "Web Application Development",
    shortTitle: "Web applications",
    summary: "Responsive web platforms designed for clarity, dependable operation, and progressive improvement.",
    overview: "This proposed service covers browser-based products and platforms that support customer, partner, or internal workflows. Delivery balances accessible experience design with sound engineering and practical operational needs.",
    challenges: ["Complex services that need a clear digital interface", "Internal workflows spread across unsuitable tools", "Customer journeys with avoidable friction", "Platforms that need a maintainable modern foundation"],
    capabilities: ["Product discovery", "Responsive interface development", "Frontend and backend engineering", "API integration", "Accessibility implementation", "Performance and release preparation"],
    approach: ["Map users, tasks, and service constraints.", "Structure information and core journeys.", "Prototype and validate important interactions.", "Engineer the application in testable increments.", "Review accessibility, performance, and release readiness."],
    benefits: ["Consistent access across modern devices", "Clearer digital workflows", "A foundation designed for iteration", "Improved usability and maintainability"],
    related: ["custom-software-development", "ui-ux-design", "enterprise-digital-solutions"],
    icon: PanelsTopLeft,
  },
  {
    slug: "mobile-application-development",
    number: "03",
    title: "Mobile Application Development",
    shortTitle: "Mobile applications",
    summary: "Focused mobile experiences designed around real usage conditions, clear journeys, and reliable delivery.",
    overview: "Tarispace proposes mobile application development for organizations with a defined need for a dedicated mobile experience. Product decisions are grounded in user context, platform expectations, and long-term operational responsibility.",
    challenges: ["Services that need convenient mobile access", "Field or distributed workflows", "Inconsistent experiences across devices", "Mobile concepts without a validated product scope"],
    capabilities: ["Mobile product strategy", "Cross-platform application development", "Mobile UI systems", "API and service integration", "Testing across target devices", "Store-release preparation"],
    approach: ["Validate why a mobile application is the right channel.", "Prioritize the essential mobile journeys.", "Prototype interactions for target devices.", "Develop and test against approved requirements.", "Prepare release assets and an iteration plan."],
    benefits: ["Purposeful access for mobile users", "Consistent interaction patterns", "A focused initial release", "A clearer path for measured improvement"],
    related: ["ui-ux-design", "web-application-development", "custom-software-development"],
    icon: Smartphone,
  },
  {
    slug: "artificial-intelligence-automation",
    number: "04",
    title: "Artificial Intelligence & Automation",
    shortTitle: "AI & automation",
    summary: "Practical automation and AI-assisted workflows evaluated against a defined business need and responsible controls.",
    overview: "The proposed AI and automation service focuses on useful, bounded applications rather than technology for its own sake. Tarispace would assess the workflow, data readiness, oversight requirements, and operational value before recommending an approach.",
    challenges: ["Repetitive knowledge or operational tasks", "Slow movement of information between systems", "Unstructured information that is difficult to use", "AI ideas without clear controls or success criteria"],
    capabilities: ["Automation opportunity assessment", "Workflow design", "AI service integration", "Human-in-the-loop controls", "Data and system integration", "Monitoring and iteration planning"],
    approach: ["Identify a specific, measurable workflow problem.", "Assess data, risk, and oversight requirements.", "Prototype the smallest useful automation.", "Test outputs and failure paths with users.", "Introduce monitoring and responsible operational controls."],
    benefits: ["Less friction in suitable repeatable work", "More consistent information flow", "Clearer human oversight", "Evidence for responsible future investment"],
    related: ["enterprise-digital-solutions", "custom-software-development", "web-application-development"],
    icon: Bot,
  },
  {
    slug: "ui-ux-design",
    number: "05",
    title: "UI/UX Design",
    shortTitle: "UI/UX design",
    summary: "Research-led product experiences that make important tasks easier to understand and complete.",
    overview: "Tarispace proposes UI/UX design as a structured process for understanding users, organizing complex information, and creating coherent digital experiences. Design decisions remain connected to business context and technical reality.",
    challenges: ["Digital journeys that confuse or delay users", "Inconsistent interface patterns", "Product ideas that need validation before engineering", "Complex information that needs a clearer structure"],
    capabilities: ["Discovery and stakeholder workshops", "User-flow and information architecture", "Wireframes and interactive prototypes", "Visual interface design", "Design systems", "Accessibility review"],
    approach: ["Understand users, tasks, and constraints.", "Map journeys and information structure.", "Explore and test interface directions.", "Refine a coherent visual and interaction system.", "Document decisions for implementation."],
    benefits: ["Clearer product decisions before development", "More coherent user journeys", "Reusable interface patterns", "Reduced ambiguity between design and engineering"],
    related: ["web-application-development", "mobile-application-development", "custom-software-development"],
    icon: LayoutTemplate,
  },
  {
    slug: "enterprise-digital-solutions",
    number: "06",
    title: "Enterprise Digital Solutions",
    shortTitle: "Enterprise solutions",
    summary: "Structured digital foundations for organizations modernizing services, processes, and internal operations.",
    overview: "This proposed service addresses broader transformation needs that may span systems, integrations, teams, and delivery stages. Tarispace would begin with the operating context and create a phased technology path rather than forcing unnecessary change.",
    challenges: ["Critical processes distributed across disconnected systems", "Limited visibility across business operations", "Modernization programmes with unclear priorities", "Technology choices that need stronger governance"],
    capabilities: ["Digital capability assessment", "Solution and integration architecture", "Internal platforms and portals", "Process digitization", "Phased modernization planning", "Technical documentation and handover"],
    approach: ["Assess the current operating and system landscape.", "Prioritize needs by value, risk, and dependency.", "Define a phased target architecture.", "Deliver and validate capabilities incrementally.", "Support adoption, documentation, and responsible evolution."],
    benefits: ["A clearer modernization roadmap", "Better alignment between systems and operations", "Reduced fragmentation over time", "Foundations designed for responsible scale"],
    related: ["custom-software-development", "artificial-intelligence-automation", "web-application-development"],
    icon: Building2,
  },
];

export const industryFocus = [
  { number: "01", title: "Financial Technology", description: "Digital financial experiences, workflow tools, and operational platforms designed with security, clarity, and regulatory context in mind.", icon: WalletCards },
  { number: "02", title: "Education Technology", description: "Platforms that can support learning delivery, administration, communication, and access to educational services.", icon: GraduationCap },
  { number: "03", title: "Healthcare Technology", description: "Carefully scoped digital tools that can support service coordination, information access, and health-related operations.", icon: HeartPulse },
  { number: "04", title: "Retail & E-Commerce", description: "Customer-facing and operational systems that can support product discovery, transactions, fulfillment, and service management.", icon: ShoppingBag },
  { number: "05", title: "Professional Services", description: "Client portals, workflow systems, and knowledge tools that can make specialist service delivery clearer and more efficient.", icon: BriefcaseBusiness },
  { number: "06", title: "Business Operations", description: "Purpose-built internal systems and automations that can connect information, teams, and repeatable processes.", icon: MonitorSmartphone },
] as const;

export function getService(slug: string) {
  return serviceDetails.find((service) => service.slug === slug);
}
