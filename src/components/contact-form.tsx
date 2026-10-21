"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, LockKeyhole } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { inquirySchema, type InquiryInput, type ValidatedInquiry } from "@/lib/validation/inquiry";

const fieldClass = "mt-2 w-full rounded-md border border-input bg-white px-3.5 py-3 text-sm text-foreground shadow-xs transition-[border-color,box-shadow] placeholder:text-muted-foreground/70 hover:border-gold-dark/55 focus-visible:border-gold-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-dark";

export function ContactForm() {
  const [status, setStatus] = useState<{ kind: "idle" | "success" | "error"; message?: string }>({ kind: "idle" });
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<InquiryInput, unknown, ValidatedInquiry>({ resolver: zodResolver(inquirySchema), defaultValues: { fullName: "", company: "", email: "", phone: "", service: "", description: "", consent: false, website: "" } });

  const submitInquiry = async (values: ValidatedInquiry) => {
    setStatus({ kind: "idle" });
    try {
      const response = await fetch("/api/inquiries", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
      const result = await response.json() as { ok?: boolean; message?: string };
      if (!response.ok || !result.ok) {
        setStatus({ kind: "error", message: result.message ?? "The inquiry could not be submitted. No delivery was confirmed." });
        return;
      }
      reset();
      setStatus({ kind: "success", message: result.message ?? "Your inquiry was submitted securely." });
    } catch {
      setStatus({ kind: "error", message: "The inquiry service could not be reached. No delivery was confirmed." });
    }
  };
  const errorProps = (name: keyof InquiryInput) => errors[name] ? { "aria-invalid": true as const, "aria-describedby": `${name}-error` } : {};

  return (
    <form noValidate onSubmit={handleSubmit(submitInquiry)} className="space-y-6">
      <div className="rounded-md border border-gold/35 bg-gold/10 p-4 text-sm leading-6 text-foreground"><div className="flex gap-3"><LockKeyhole className="mt-0.5 size-4 shrink-0 text-gold-dark" aria-hidden="true" /><p><strong>Secure delivery requires the configured backend.</strong> The form confirms success only after Supabase stores the inquiry. If setup is incomplete, you will receive an accurate error and nothing will be claimed as delivered.</p></div></div>
      <div className="absolute left-[-10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true"><label htmlFor="website">Website</label><input id="website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} /></div>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Full name" required error={errors.fullName?.message} id="fullName"><input id="fullName" autoComplete="name" placeholder="Your full name" className={fieldClass} {...register("fullName")} {...errorProps("fullName")} /></Field>
        <Field label="Business / company name" error={errors.company?.message} id="company"><input id="company" autoComplete="organization" placeholder="Optional" className={fieldClass} {...register("company")} {...errorProps("company")} /></Field>
        <Field label="Email address" required error={errors.email?.message} id="email"><input id="email" type="email" autoComplete="email" inputMode="email" placeholder="name@example.com" className={fieldClass} {...register("email")} {...errorProps("email")} /></Field>
        <Field label="Phone number" error={errors.phone?.message} id="phone"><input id="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="Optional" className={fieldClass} {...register("phone")} {...errorProps("phone")} /></Field>
      </div>
      <Field label="Service interest" required error={errors.service?.message} id="service"><select id="service" className={fieldClass} defaultValue="" {...register("service")} {...errorProps("service")}><option value="" disabled>Select an area</option><option>Custom Software Development</option><option>Web Application Development</option><option>Mobile Application Development</option><option>Artificial Intelligence & Automation</option><option>UI/UX Design</option><option>Enterprise Digital Solutions</option><option>Not sure yet</option></select></Field>
      <Field label="Project description" required error={errors.description?.message} id="description"><textarea id="description" rows={7} placeholder="Describe the business need, users, current process, and outcome you want to explore." className={`${fieldClass} resize-y`} {...register("description")} {...errorProps("description")} /><p className="mt-2 text-xs leading-5 text-muted-foreground">Do not include passwords, financial account information, health records, or other sensitive personal data.</p></Field>
      <div><label className="flex cursor-pointer items-start gap-3 text-sm leading-6"><input type="checkbox" className="mt-1 size-4 rounded border-input accent-gold-dark" {...register("consent")} {...errorProps("consent")} /><span>I consent to Tarispace processing this information for a future business inquiry, subject to the draft privacy notice. <span className="text-gold-dark" aria-hidden="true">*</span></span></label>{errors.consent ? <p id="consent-error" role="alert" className="mt-2 flex items-center gap-2 text-xs font-medium text-red-700"><AlertCircle className="size-3.5" aria-hidden="true" />{errors.consent.message}</p> : null}</div>
      <div className="flex flex-col gap-4 border-t border-foreground/12 pt-6 sm:flex-row sm:items-center sm:justify-between"><Button type="submit" size="lg" disabled={isSubmitting}>{isSubmitting ? "Submitting securely…" : "Submit inquiry"}</Button><p className="max-w-sm text-xs leading-5 text-muted-foreground">Protected by server validation, request throttling, and private database access.</p></div>
      {status.kind !== "idle" ? <div role={status.kind === "error" ? "alert" : "status"} className={`rounded-md border p-4 text-sm leading-6 ${status.kind === "success" ? "border-green-200 bg-green-50 text-green-900" : "border-red-200 bg-red-50 text-red-800"}`}><strong>{status.kind === "success" ? "Inquiry received." : "Inquiry not submitted."}</strong> {status.message}</div> : null}
    </form>
  );
}

function Field({ label, id, required, error, children }: { label: string; id: string; required?: boolean; error?: string; children: React.ReactNode }) {
  return <div><label htmlFor={id} className="text-sm font-semibold">{label}{required ? <span className="ml-1 text-gold-dark" aria-hidden="true">*</span> : null}</label>{children}{error ? <p id={`${id}-error`} role="alert" className="mt-2 flex items-center gap-2 text-xs font-medium text-red-700"><AlertCircle className="size-3.5" aria-hidden="true" />{error}</p> : null}</div>;
}
