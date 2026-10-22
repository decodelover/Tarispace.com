# Corporate launch content and identity handoff

Phase 3B status: implementation complete, with the approval gates below still open.

This document records the corporate facts used on the website, the copy decisions made in Phase 3B, and the items that must be supplied or approved before launch. It does not replace legal, brand, or executive approval.

## 1. Verified company identity

| Field | Website value | Status |
| --- | --- | --- |
| Public brand | Tarispace | Verified for use |
| Legal name | Tarispace Digital Solutions Ltd | Verified for use |
| Jurisdiction | Nigeria | Verified for use |
| Company type | Private Company Limited by Shares | Verified for use |
| Incorporation date | October 15, 2025 | Verified for use |
| Industry | Information Technology and Digital Solutions | Verified for use |

The website does not publish a registration number, office address, telephone number, email address, domain, social profile, client name, testimonial, award, project result, milestone, or leadership biography unless an approved value is supplied.

## 2. Brand naming rules

- Use **Tarispace** as the public brand name in navigation, headings, and ordinary marketing copy.
- Use **Tarispace Digital Solutions Ltd** in the footer, About page, legal copy, structured organization data, and other formal contexts.
- The logo lockup must contain a sculpted gold letter **T** with the exact inscription **DIGITAL SOLUTION** directly below it.
- Do not place **TARISPACE** inside the logo lockup.
- The primary palette is gold `#D4AF37`, white `#FFFFFF`, milk `#F8F6F0`, and text `#1A1A1A`.
- Do not introduce dark-background or blue-accent logo variants as primary brand treatments.

## 3. Logo and derived asset status

No approved source logo artwork was present in the repository during Phase 3B. The header and footer therefore retain a clearly marked temporary, code-rendered treatment. It follows the required wording but is not a final logo asset.

The existing `src/app/favicon.ico` also has no recorded brand approval. It must not be treated as the approved Tarispace favicon merely because the file exists.

### Required approved source package

Supply an original vector master before final asset production:

- Editable SVG or equivalent vector source with the sculpted gold T and exact `DIGITAL SOLUTION` inscription.
- Outlined master and an editable-text master with the font licence or type specification.
- Full-colour version for white and milk backgrounds.
- Single-colour dark and single-colour white versions for exceptional reproduction needs.
- Clear-space rule, minimum size, colour values, and misuse examples approved by the company.

### Required website exports

| Asset | Required output |
| --- | --- |
| Main lockup | SVG, transparent background, symbol plus `DIGITAL SOLUTION` |
| Compact mark | SVG, transparent background, sculpted T only |
| Browser favicon | Multi-size ICO including 16, 32, and 48 pixel representations |
| Standard icons | PNG at 32x32 and 192x192 |
| Apple touch icon | PNG at 180x180, with tested safe area |
| Web app icon | PNG at 512x512 |
| Default Open Graph image | 1200x630 PNG or JPG using approved brand artwork |
| Default social square | 1200x1200 PNG or JPG |
| Article social image | Approved public image, ideally 1200x630, assigned per article |

Do not make final favicon, Apple icon, or social images by tracing the temporary CSS treatment. Derive them from the approved source artwork.

## 4. Copy decisions

### Current positioning

Tarispace Digital Solutions Ltd is presented as a Nigerian information technology and digital solutions company. The website avoids claims about scale, market position, performance, customers, or delivery history that are not supported by approved evidence.

### Proposed mission

> To design and develop dependable technology that helps organizations improve how they work, serve people, and grow.

Short form: **Build useful digital solutions around real needs.**

Status: proposed for executive approval. The About page labels it as proposed.

### Proposed vision

> To be known for clear thinking, dependable delivery, and digital products that create practical value.

Short form: **A trusted African technology company with lasting relevance.**

Status: proposed for executive approval. The About page labels it as proposed.

### Proposed core values

- Purpose before technology
- Quality with discipline
- Integrity in practice
- Responsible progress

Status: proposed for executive approval. The About page labels the values as proposed.

### Proposed service categories

- Custom Software Development
- Web Applications
- Mobile Application Development
- Artificial Intelligence and Automation
- UI/UX Design
- Enterprise Digital Solutions

These categories are visible as proposed homepage capabilities. The Services directory itself remains controlled by approved, published CMS records. Phase 3B did not edit or publish CMS service records.

### Editorial changes applied

- Corrected the incorporation date from October 15, 2026 to October 15, 2025.
- Added the verified company type and industry to the About page.
- Removed repeated defensive phrases and reduced vague uses of “thoughtful,” “responsible,” and “verified.”
- Reworked homepage, About, Solutions, Insights, Contact, footer, metadata, and legal-draft copy for a more direct corporate voice.
- Preserved the existing page structure, design system, routes, CMS records, and backend behavior.

## 5. Approved contact and social publishing workflow

The admin settings page accepts these public fields:

- `contact.email`
- `contact.phone`
- `contact.address`
- `contact.website`
- `social.linkedin`
- `social.instagram`
- `social.facebook`
- `social.x`

The Contact page reads approved public values and hides fields that are empty or invalid. The footer displays the approved email and telephone number when available. Until then, both areas direct visitors to the inquiry form without inventing contact information.

Email, telephone, and HTTPS URL formats are validated on the server when settings are saved. Public settings read from the database are validated again before rendering. The website never exposes privileged Supabase credentials to support this workflow.

Before entering any value, confirm that the company controls the address, account, number, domain, or profile and has approved it for public use.

## 6. Metadata and social sharing

- Page titles and descriptions use the public brand Tarispace and verified legal identity where appropriate.
- Canonical URLs and indexing remain disabled until an official HTTPS site URL is configured in `NEXT_PUBLIC_SITE_URL` and the production environment is confirmed.
- Open Graph and Twitter metadata are present on public pages.
- Article metadata uses its approved `cover_image` only when that value is a site-relative public path or an absolute HTTPS URL.
- Private storage paths such as `images/example.jpg` are not emitted as social images.
- There is no generic default Open Graph image yet because approved brand artwork has not been supplied.

After the approved asset package arrives, replace the unapproved favicon, add the required app icons and default social images through the Next.js metadata file conventions, then verify the rendered tags and social previews.

## 7. Legal review checklist

The Privacy Policy and Terms of Service remain draft, non-indexed pages. They are not approved production legal documents.

Privacy review must confirm:

- The data controller identity and an approved privacy contact channel.
- Every category of personal data collected by inquiry, analytics, cookies, logs, recruitment, or future services.
- Purpose and lawful basis for each processing activity.
- Consent language and records where consent is used.
- Retention periods and deletion procedures.
- Data-subject request intake, identity checks, response procedure, and record keeping.
- Processors, sub-processors, hosting locations, and contractual safeguards.
- International transfer mechanisms, if applicable.
- Technical and organizational security measures and breach response.
- Cookie and analytics behavior based on the actual production configuration.
- Complaint routes and the role of the Nigeria Data Protection Commission.
- Whether registration, compliance audit returns, a data protection officer, or a data protection impact assessment applies.
- Review against the Nigeria Data Protection Act 2023, the Nigeria Data Protection Act General Application and Implementation Directive 2025, and current NDPC guidance.
- Effective date, version control, approval owner, and review cycle.

Terms review must confirm:

- Contracting entity and approved contact details.
- Governing law, jurisdiction, and dispute process.
- Permitted and prohibited website use.
- Intellectual-property ownership and third-party licences.
- Accuracy, availability, external-link, warranty, and liability language.
- Whether any online service-specific terms are needed.
- Effective date, version control, approval owner, and review cycle.

Qualified Nigerian counsel should approve both documents before their draft labels and `noindex` directives are removed.

Official review sources:

- [Nigeria Data Protection Act 2023, Nigeria Data Protection Commission](https://ndpc.gov.ng/download/nigeria-data-protection-act-2023)
- [Nigeria Data Protection Act General Application and Implementation Directive 2025, Nigeria Data Protection Commission](https://ndpc.gov.ng/wp-content/uploads/2025/07/NDP-ACT-GAID-2025-MARCH-20TH.pdf)
- [Nigeria Data Protection Commission resources](https://ndpc.gov.ng/resources/)

## 8. Launch approvals still required

- Approved vector logo source and complete derived asset package.
- Executive approval of mission, vision, values, and service category wording.
- Official domain and production `NEXT_PUBLIC_SITE_URL`.
- Approved company email, telephone, business address, website URL, and social profiles.
- Approved leadership names, roles, biographies, and photography, if leadership will be published.
- Approved product, article, case-study, career, and service CMS records.
- Legal approval of the Privacy Policy and Terms of Service.
- Confirmation of inquiry ownership, service hours, and response commitments.

## 9. Phase boundary

Phase 3B stops at identity, copy, metadata, settings preparation, and documentation. It does not deploy the site, migrate live data, publish CMS records, approve legal text, create an unapproved logo, or begin Phase 3C.
