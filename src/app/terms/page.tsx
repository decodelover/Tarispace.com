import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/metadata";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = createPageMetadata({ title: "Terms of Service — Draft", description: "Draft Tarispace website terms requiring legal review before publication.", path: "/terms", noIndex: true });

export default function TermsPage() {
  return <LegalPage title="Terms of service" description="These draft website terms are provided for structure only and require legal review before production publication." sections={[
    { title: "Draft status", body: ["These terms are not a final or legally approved agreement. They must not be relied on as legal advice or represented as the production terms of Tarispace Digital Solutions Ltd."] },
    { title: "Website information", body: ["The website provides general corporate information about Tarispace Digital Solutions Ltd, a Nigerian Private Company Limited by Shares, and its service areas. Service descriptions are informational and do not constitute a binding offer, guarantee, or professional advice."] },
    { title: "Acceptable use", body: ["The final terms are expected to prohibit misuse of the website, attempts to disrupt its operation, unauthorized access, unlawful activity, and infringement of rights. Exact provisions require legal approval."] },
    { title: "Intellectual property", body: ["Company names, branding, website content, and future product materials may be protected by applicable rights. Ownership, permitted use, and third-party material must be verified before final wording is published."] },
    { title: "External services and availability", body: ["Future versions of the site may rely on approved service providers. Availability, warranties, liability limitations, and external-link terms require legal and operational confirmation."] },
    { title: "Review required", body: ["TODO: confirm governing law, dispute process, liability language, intellectual-property ownership, approved contact details, and effective date with qualified legal counsel."] },
  ]} />;
}
