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
    summary: "Business software designed around your processes, with clear requirements, integrations and a maintainable foundation.",
    overview: "When standard software cannot support the way your business works, a custom system can be the better fit. We map the process, agree on the essential requirements and build software your team can maintain as its needs change.",
    challenges: ["Work spread across disconnected tools", "Manual tasks that are difficult to monitor", "Legacy systems that are difficult to extend", "Requirements that do not fit off-the-shelf software"],
    capabilities: ["Business and technical discovery", "Solution architecture", "Web-based business systems", "API and systems integration", "Quality assurance and release planning", "Maintenance planning"],
    approach: ["Frame the operational problem and desired outcome.", "Agree on the essential features for the first release.", "Design and validate critical workflows.", "Build in reviewable stages with quality checks.", "Prepare the release, documentation, and support path."],
    benefits: ["Software aligned to approved requirements", "A clearer foundation for future change", "Less reliance on fragmented workflows", "Improved maintainability and operational visibility"],
    related: ["web-application-development", "enterprise-digital-solutions", "ui-ux-design"],
    icon: Blocks,
  },
  {
    slug: "web-application-development",
    number: "02",
    title: "Web Applications",
    shortTitle: "Web applications",
    summary: "Responsive web applications and portals built for clear user journeys, accessible interfaces and reliable operation.",
    overview: "We design and develop browser-based products for customers, partners and internal teams. The work covers frontend interfaces, backend services and integrations, with attention to accessibility, performance and how the application will be operated.",
    challenges: ["Services that need an easier online customer journey", "Internal workflows spread across unsuitable tools", "Customer journeys with avoidable friction", "Platforms that need a maintainable modern foundation"],
    capabilities: ["Product discovery", "Responsive interface development", "Frontend and backend engineering", "API integration", "Accessibility implementation", "Performance and release preparation"],
    approach: ["Map users, tasks, and service constraints.", "Organise information and map the main user journeys.", "Prototype and validate important interactions.", "Build the application in stages that can be tested.", "Review accessibility, performance, and release readiness."],
    benefits: ["Consistent access across modern devices", "Clearer digital workflows", "A foundation designed for iteration", "Improved usability and maintainability"],
    related: ["custom-software-development", "ui-ux-design", "enterprise-digital-solutions"],
    icon: PanelsTopLeft,
  },
  {
    slug: "mobile-application-development",
    number: "03",
    title: "Mobile Application Development",
    shortTitle: "Mobile applications",
    summary: "Mobile applications built around the tasks people need to complete, the devices they use and the services they rely on.",
    overview: "We help organisations decide whether a dedicated mobile app is the right channel, then design and develop the essential experience. We consider device support, connectivity, backend integrations, testing and app-store release requirements from the start.",
    challenges: ["Services that need convenient mobile access", "Field or distributed workflows", "Inconsistent experiences across devices", "Mobile concepts without a validated product scope"],
    capabilities: ["Mobile product strategy", "Cross-platform application development", "Mobile UI systems", "API and service integration", "Testing across target devices", "Store-release preparation"],
    approach: ["Validate why a mobile application is the right channel.", "Prioritize the essential mobile journeys.", "Prototype interactions for target devices.", "Develop and test against approved requirements.", "Prepare release assets and an iteration plan."],
    benefits: ["Convenient access to services on mobile devices", "Consistent interaction patterns", "A focused initial release", "A clear plan for improving the app after release"],
    related: ["ui-ux-design", "web-application-development", "custom-software-development"],
    icon: Smartphone,
  },
  {
    slug: "artificial-intelligence-automation",
    number: "04",
    title: "Artificial Intelligence and Automation",
    shortTitle: "AI & automation",
    summary: "AI integrations and automated workflows for well-defined, repeatable tasks, with appropriate human oversight.",
    overview: "We help teams identify tasks where automation or AI could make a practical difference, then assess the available data, integrations and risks. We design the workflow, test the output and define where a person should review or approve a decision.",
    challenges: ["Repetitive knowledge or operational tasks", "Slow movement of information between systems", "Unstructured information that is difficult to use", "AI ideas without clear controls or success criteria"],
    capabilities: ["Automation opportunity assessment", "Workflow design", "AI service integration", "Human-in-the-loop controls", "Data and system integration", "Monitoring and iteration planning"],
    approach: ["Identify a specific, measurable workflow problem.", "Assess data, risk, and oversight requirements.", "Prototype a focused workflow before expanding it.", "Test outputs and failure paths with users.", "Define monitoring, failure handling and human review."],
    benefits: ["Less friction in suitable repeatable work", "More consistent information flow", "Clearer human oversight", "Evidence for deciding whether to expand automation"],
    related: ["enterprise-digital-solutions", "custom-software-development", "web-application-development"],
    icon: Bot,
  },
  {
    slug: "ui-ux-design",
    number: "05",
    title: "UI/UX Design",
    shortTitle: "UI/UX design",
    summary: "User-centred product design that makes complex software easier to navigate, understand and use.",
    overview: "We translate business requirements and user needs into clear interfaces. From research and wireframes to interactive prototypes and design systems, the goal is to make key tasks easier and give developers a coherent design to implement.",
    challenges: ["Digital journeys that confuse or delay users", "Inconsistent interface patterns", "Product ideas that need validation before engineering", "Complex information that needs a clearer structure"],
    capabilities: ["Discovery and stakeholder workshops", "User-flow and information architecture", "Wireframes and interactive prototypes", "Visual interface design", "Design systems", "Accessibility review"],
    approach: ["Understand users, tasks, and constraints.", "Map journeys and information structure.", "Explore interface options and test important interactions.", "Refine a coherent visual and interaction system.", "Document decisions for implementation."],
    benefits: ["Clearer product decisions before development", "More coherent user journeys", "Reusable interface patterns", "Reduced ambiguity between design and engineering"],
    related: ["web-application-development", "mobile-application-development", "custom-software-development"],
    icon: LayoutTemplate,
  },
  {
    slug: "enterprise-digital-solutions",
    number: "06",
    title: "Enterprise Digital Solutions",
    shortTitle: "Enterprise solutions",
    summary: "Connected systems, internal platforms and integrations for organisations modernising their operations.",
    overview: "We help organisations plan and implement improvements across multiple systems, processes and teams. We identify what already works, prioritise the changes that matter, and establish a phased plan for integration, adoption and support.",
    challenges: ["Critical processes distributed across disconnected systems", "Limited visibility across business operations", "Modernization programmes with unclear priorities", "Technology choices that need stronger governance"],
    capabilities: ["Digital capability assessment", "Solution and integration architecture", "Internal platforms and portals", "Process digitization", "Phased modernization planning", "Technical documentation and handover"],
    approach: ["Assess the current operating and system landscape.", "Prioritize needs by value, risk, and dependency.", "Define the target architecture and a phased delivery plan.", "Deliver and validate capabilities incrementally.", "Support adoption, documentation, and responsible evolution."],
    benefits: ["A clearer modernization roadmap", "Better alignment between systems and operations", "Reduced fragmentation over time", "Systems designed to support changing requirements"],
    related: ["custom-software-development", "artificial-intelligence-automation", "web-application-development"],
    icon: Building2,
  },
];

export const industryFocus = [
  { number: "01", title: "Financial Technology", description: "Customer-facing financial platforms, internal workflow tools and integrations, designed with attention to security, auditability and applicable regulatory requirements.", icon: WalletCards },
  { number: "02", title: "Education Technology", description: "Learning portals, administrative workflows and communications systems that help institutions manage and deliver educational services.", icon: GraduationCap },
  { number: "03", title: "Healthcare Technology", description: "Service coordination, appointment workflows and information tools, designed with attention to privacy and access requirements.", icon: HeartPulse },
  { number: "04", title: "Retail & E-Commerce", description: "E-commerce experiences, catalogues, order workflows and operational integrations that support the customer journey.", icon: ShoppingBag },
  { number: "05", title: "Professional Services", description: "Client portals, internal workflows and knowledge tools for organisations delivering professional or specialist services.", icon: BriefcaseBusiness },
  { number: "06", title: "Business Operations", description: "Internal platforms, reporting and workflow automation that connect people, records and repeatable processes.", icon: MonitorSmartphone },
] as const;

export function getService(slug: string) {
  return serviceDetails.find((service) => service.slug === slug);
}
