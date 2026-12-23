"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, ArrowRight, LockKeyhole } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { inquirySchema, type InquiryInput, type ValidatedInquiry } from "@/lib/validation/inquiry";

const fieldClass = "mt-2 w-full rounded-md border border-input bg-white px-3.5 py-3 text-base sm:text-sm text-foreground shadow-xs transition-[border-color,box-shadow] placeholder:text-muted-foreground/70 hover:border-gold-dark/55 focus-visible:border-gold-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-dark";

export function ContactForm({copy,services}:{copy?:{kicker:string;title:string;description:string};services?:string[]}) {
  const [status, setStatus] = useState<{ kind: "idle" | "success" | "error"; message?: string }>({ kind: "idle" });
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<InquiryInput, unknown, ValidatedInquiry>({ resolver: zodResolver(inquirySchema), defaultValues: { fullName: "", company: "", email: "", phone: "", service: "", description: "", consent: false, website: "" } });

  const submitInquiry = async (values: ValidatedInquiry) => {
    setStatus({ kind: "idle" });
    try {
      const response = await fetch("/api/inquiries", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
      const result = await response.json() as { ok?: boolean; message?: string };
      if (!response.ok || !result.ok) {
        setStatus({ kind: "error", message: response.status === 503 ? "The inquiry service is temporarily unavailable. Please try again later. Nothing was submitted." : result.message ?? "We couldn’t submit your inquiry. Please try again." });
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
      <div className="border-b border-foreground/10 pb-6">
        <p className="eyebrow">{copy?.kicker??"Project inquiry"}</p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">{copy?.title??"Tell us what you need."}</h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">{copy?.description??"Start with a few details about your business and the project you have in mind. Required fields are marked with an asterisk."}</p>
      </div>
      <div className="absolute left-[-10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true"><label htmlFor="website">Website</label><input id="website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} /></div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" required error={errors.fullName?.message} id="fullName"><input id="fullName" autoComplete="name" placeholder="Your full name" className={fieldClass} {...register("fullName")} {...errorProps("fullName")} /></Field>
        <Field label="Business / company name" error={errors.company?.message} id="company"><input id="company" autoComplete="organization" placeholder="Optional" className={fieldClass} {...register("company")} {...errorProps("company")} /></Field>
        <Field label="Email address" required error={errors.email?.message} id="email"><input id="email" type="email" autoComplete="email" inputMode="email" placeholder="name@example.com" className={fieldClass} {...register("email")} {...errorProps("email")} /></Field>
        <Field label="Phone number" error={errors.phone?.message} id="phone"><input id="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="Optional" className={fieldClass} {...register("phone")} {...errorProps("phone")} /></Field>
      </div>
      <Field label="Service interest" required error={errors.service?.message} id="service"><select id="service" className={fieldClass} defaultValue="" {...register("service")} {...errorProps("service")}><option value="" disabled>Select an area</option>{(services??["Custom Software Development","Web Applications","Mobile Application Development","Artificial Intelligence and Automation","UI/UX Design","Enterprise Digital Solutions"]).map(service=><option key={service}>{service}</option>)}<option>Not sure yet</option></select></Field>
      <Field label="Project description" required error={errors.description?.message} id="description"><textarea id="description" rows={7} placeholder="What are you building or trying to improve? Tell us the problem, your goals, and any timeline you have in mind." className={`${fieldClass} resize-y`} {...register("description")} {...errorProps("description")} /><p className="mt-2 text-xs leading-5 text-muted-foreground">Do not include passwords, financial account information, health records, or other sensitive personal data.</p></Field>
      <div><label className="flex cursor-pointer items-start gap-3 text-sm leading-6"><input type="checkbox" className="mt-1 size-4 rounded border-input accent-gold-dark" {...register("consent")} {...errorProps("consent")} /><span>I consent to Tarispace processing my information to review this business inquiry, subject to the draft privacy notice. <span className="text-gold-dark" aria-hidden="true">*</span></span></label>{errors.consent ? <p id="consent-error" role="alert" className="mt-2 flex items-center gap-2 text-xs font-medium text-red-700"><AlertCircle className="size-3.5" aria-hidden="true" />{errors.consent.message}</p> : null}</div>
      <div className="flex flex-col gap-4 border-t border-foreground/12 pt-6"><Button type="submit" size="lg" className="w-full sm:w-fit" disabled={isSubmitting}>{isSubmitting ? "Submitting securely…" : "Send project inquiry"}<ArrowRight aria-hidden="true" /></Button><p className="max-w-sm text-xs leading-5 text-muted-foreground">Your details are submitted through our secure inquiry form. See our draft privacy notice below.</p></div>
      <div className="flex items-center gap-2 text-xs leading-5 text-muted-foreground"><LockKeyhole className="size-3.5 shrink-0 text-gold-dark" aria-hidden="true" /><Link href="/privacy" className="underline underline-offset-4 hover:text-gold-dark">Read the draft privacy notice</Link></div>
      {status.kind !== "idle" ? <div role={status.kind === "error" ? "alert" : "status"} className={`rounded-md border p-4 text-sm leading-6 ${status.kind === "success" ? "border-green-200 bg-green-50 text-green-900" : "border-red-200 bg-red-50 text-red-800"}`}><strong>{status.kind === "success" ? "Inquiry received." : "Inquiry not submitted."}</strong> {status.message}</div> : null}
    </form>
  );
}

function Field({ label, id, required, error, children }: { label: string; id: string; required?: boolean; error?: string; children: React.ReactNode }) {
  return <div className="min-w-0"><label htmlFor={id} className="text-sm font-semibold">{label}{required ? <span className="ml-1 text-gold-dark" aria-hidden="true">*</span> : null}</label>{children}{error ? <p id={`${id}-error`} role="alert" className="mt-2 flex items-center gap-2 text-xs font-medium text-red-700"><AlertCircle className="size-3.5" aria-hidden="true" />{error}</p> : null}</div>;
}
