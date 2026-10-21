import { z } from "zod";

const optionalTrimmed = (max: number) => z.string().trim().max(max).transform((value) => value || null);

export const inquirySchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name.").max(100, "Keep your name under 100 characters."),
  company: optionalTrimmed(120),
  email: z.string().trim().toLowerCase().email("Enter a valid email address.").max(254),
  phone: optionalTrimmed(30).refine((value) => value === null || /^[+()\d\s.-]{7,30}$/.test(value), "Enter a valid phone number."),
  service: z.string().trim().min(2, "Select an area of interest.").max(160),
  description: z.string().trim().min(30, "Provide at least 30 characters about the project.").max(2000, "Keep the description under 2,000 characters."),
  consent: z.boolean().refine((value) => value, "Consent is required before an inquiry can be submitted."),
  website: z.string().max(0).optional().default(""),
});

export type InquiryInput = z.input<typeof inquirySchema>;
export type ValidatedInquiry = z.output<typeof inquirySchema>;
