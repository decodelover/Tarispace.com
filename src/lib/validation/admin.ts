import { z } from "zod";

const slug = z.string().trim().min(2).max(160).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const optionalText = (max: number) => z.string().trim().max(max).transform((value) => value || null);
const contentStatus = z.enum(["draft", "published", "archived"]);

export const serviceSchema = z.object({
  id: optionalText(36),
  title: z.string().trim().min(2).max(160),
  slug,
  summary: z.string().trim().min(20).max(500),
  description: z.string().trim().min(20).max(20000),
  icon: optionalText(100),
  imagePath: optionalText(500),
  capabilities: z.string().max(5000).transform((value) => value.split(/\r?\n/).map((item) => item.trim()).filter(Boolean)),
  status: contentStatus,
  sortOrder: z.coerce.number().int().min(0).max(10000),
});

export const solutionSchema = z.object({
  id: optionalText(36), title: z.string().trim().min(2).max(160), slug,
  summary: z.string().trim().min(20).max(500), description: z.string().trim().min(20).max(30000),
  thumbnail: optionalText(500), productUrl: z.union([z.literal(""), z.string().url().max(500)]).transform((value) => value || null),
  status: contentStatus,
});

export const postSchema = z.object({
  id: optionalText(36), title: z.string().trim().min(2).max(180), slug,
  excerpt: z.string().trim().min(20).max(500), content: z.string().trim().min(50).max(100000),
  coverImage: optionalText(500), category: z.string().trim().min(2).max(80), status: contentStatus,
  publishedAt: optionalText(40), seoTitle: optionalText(160),
  metaDescription: z.union([z.literal(""), z.string().trim().min(20).max(320)]).transform((value) => value || null),
});

export const caseStudySchema = z.object({
  id: optionalText(36), title: z.string().trim().min(2).max(180), slug,
  summary: z.string().trim().min(20).max(500), content: z.string().trim().min(50).max(50000),
  coverImage: optionalText(500), businessChallenge: optionalText(20000),
  solutionDelivered: optionalText(30000), verifiedResults: optionalText(20000), status: contentStatus,
});

export const careerSchema = z.object({
  id: optionalText(36), title: z.string().trim().min(2).max(160),
  department: z.string().trim().min(2).max(100), location: z.string().trim().min(2).max(160),
  employmentType: z.enum(["full_time", "part_time", "contract", "internship", "temporary"]),
  description: z.string().trim().min(50).max(30000), status: z.enum(["draft", "active", "closed"]),
});

export const inquiryUpdateSchema = z.object({
  id: z.string().uuid(), status: z.enum(["new", "in_review", "resolved", "spam"]),
  internalNotes: optionalText(5000),
});

export const settingSchema = z.object({
  key: z.string().trim().regex(/^[a-z][a-z0-9_.-]{1,99}$/),
  value: z.string().trim().max(10000), isPublic: z.enum(["true", "false"]).transform((value) => value === "true"),
});

export const mediaMetaSchema = z.object({
  altText: optionalText(300),
});
