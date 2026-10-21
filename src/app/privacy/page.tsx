import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = { title: "Privacy Policy — Draft", description: "Draft Tarispace website privacy notice requiring legal and operational review before publication.", robots: { index: false, follow: true } };

export default function PrivacyPage() {
  return <LegalPage title="Privacy policy" description="This draft describes the intended approach to website and inquiry data. It requires legal and operational review before production publication." sections={[
    { title: "Status of this notice", body: ["This document is a working draft, not an approved legal policy. Tarispace Digital Solutions Ltd must confirm its data handling practices, lawful bases, retention periods, processors, and contact channel before publication."] },
    { title: "Information the website may collect", body: ["When the approved Supabase environment is connected, the inquiry service may collect information a visitor chooses to provide, such as name, business name, email address, phone number, service interest, project description, and consent time.", "Inquiry delivery remains unavailable in environments without the required server configuration. The interface confirms success only after persistence succeeds."] },
    { title: "Intended uses", body: ["Future inquiry information is expected to be used to review and respond to business requests, maintain appropriate records, protect the service, and meet applicable obligations. These purposes require confirmation before the form becomes operational."] },
    { title: "Sharing and retention", body: ["No final list of service providers, sharing arrangements, or retention periods has been approved. These details must be documented accurately after the operational systems and vendors are selected."] },
    { title: "Your choices and rights", body: ["The final notice will explain applicable rights, how to exercise them, and the verified company contact channel for privacy matters. Visitors should not use the current form to send sensitive personal information."] },
    { title: "Review required", body: ["TODO: obtain legal review, confirm Nigerian data protection requirements and any other applicable jurisdictions, document cookies and analytics, identify processors, and publish an official privacy contact channel."] },
  ]} />;
}
