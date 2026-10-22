import { z } from "zod";

export const siteSettingKeys = [
  "contact.email",
  "contact.phone",
  "contact.address",
  "contact.website",
  "social.linkedin",
  "social.instagram",
  "social.facebook",
  "social.x",
  "company.description",
  "seo.default_title",
  "seo.default_description",
  "brand.logo_path",
  "footer.text",
] as const;

export type SiteSettingKey = (typeof siteSettingKeys)[number];

const optionalEmail = z.union([z.literal(""), z.string().trim().email().max(254)]);
const optionalPhone = z.union([
  z.literal(""),
  z.string().trim().min(7).max(32).regex(/^\+?[0-9()\-.\s]+$/, "Enter a valid telephone number."),
]);
const optionalHttpsUrl = z.union([
  z.literal(""),
  z.string().trim().url().max(500).refine((value) => new URL(value).protocol === "https:", "Use an HTTPS URL."),
]);

const valueSchemas: Record<SiteSettingKey, z.ZodType<string>> = {
  "contact.email": optionalEmail,
  "contact.phone": optionalPhone,
  "contact.address": z.string().trim().max(500),
  "contact.website": optionalHttpsUrl,
  "social.linkedin": optionalHttpsUrl,
  "social.instagram": optionalHttpsUrl,
  "social.facebook": optionalHttpsUrl,
  "social.x": optionalHttpsUrl,
  "company.description": z.string().trim().max(500),
  "seo.default_title": z.string().trim().max(120),
  "seo.default_description": z.string().trim().max(320),
  "brand.logo_path": z.string().trim().max(500),
  "footer.text": z.string().trim().max(500),
};

export const siteSettingInputSchema = z
  .object({
    key: z.enum(siteSettingKeys),
    value: z.string().trim().max(10000),
    isPublic: z.enum(["true", "false"]).transform((value) => value === "true"),
  })
  .superRefine((input, context) => {
    const result = valueSchemas[input.key].safeParse(input.value);
    if (!result.success) {
      for (const issue of result.error.issues) {
        context.addIssue({ code: "custom", message: issue.message, path: ["value"] });
      }
    }
  });

export type ApprovedPublicSettings = {
  email: string | null;
  phone: string | null;
  address: string | null;
  website: string | null;
  linkedin: string | null;
  instagram: string | null;
  facebook: string | null;
  x: string | null;
};

const publicKeyMap = {
  "contact.email": "email",
  "contact.phone": "phone",
  "contact.address": "address",
  "contact.website": "website",
  "social.linkedin": "linkedin",
  "social.instagram": "instagram",
  "social.facebook": "facebook",
  "social.x": "x",
} as const;

const publicSettingRowSchema = z.object({
  key: z.enum(siteSettingKeys),
  value: z.object({ text: z.string() }),
});

export function parseApprovedPublicSettings(rows: unknown[]): ApprovedPublicSettings {
  const settings: ApprovedPublicSettings = {
    email: null,
    phone: null,
    address: null,
    website: null,
    linkedin: null,
    instagram: null,
    facebook: null,
    x: null,
  };

  for (const row of rows) {
    const parsedRow = publicSettingRowSchema.safeParse(row);
    if (!parsedRow.success || !(parsedRow.data.key in publicKeyMap)) continue;

    const key = parsedRow.data.key as keyof typeof publicKeyMap;
    const value = valueSchemas[key].safeParse(parsedRow.data.value.text);
    if (!value.success || !value.data) continue;
    settings[publicKeyMap[key]] = value.data;
  }

  return settings;
}

export function telephoneHref(phone: string) {
  return `tel:${phone.replace(/[^+\d]/g, "")}`;
}
