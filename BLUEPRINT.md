# Tarispace Digital Solutions Ltd — Corporate Website Blueprint

## Company positioning
Tarispace Digital Solutions Ltd is a Nigerian technology and digital solutions company. This is its official corporate website, never a founder portfolio or freelancer site.
Registered company name: Tarispace Digital Solutions Ltd
Brand: Tarispace
Logo lockup: sculpted gold T + exact inscription "DIGITAL SOLUTION". Use the full legal name elsewhere as needed.
Do not claim unverified awards, partnerships, client results, staff counts, or certifications.

## Brand design system
- Main background: pure white #FFFFFF and warm milk #F8F6F0
- Signature metallic-inspired flat gold: #D4AF37 (darker accessible gold: #9A7414 where needed)
- Text: #1A1A1A; muted text: #595959
- Minimal charcoal for text, icons and fine details only; no dark-themed sections
- Plenty of whitespace; 12-column layout, subtle borders, editorial typography
- Use gold for restrained accents; never use low-contrast gold body text
- Adapt supplied gold T artwork when available; do not invent an official approved vector asset
- Consistent hover, keyboard focus and reduced-motion behavior

## Information architecture
Public routes:
- / — Home
- /about — About us: company story, vision, mission, values and optionally leadership
- /services — Services index
- /services/[slug] — Service details
- /solutions — Company products / software solutions
- /solutions/[slug] — Solution details
- /industries — Sectors served (avoid suggesting past client experience without evidence)
- /case-studies — Real verified work only, or honest 'coming soon' empty state
- /insights — Articles / news
- /insights/[slug] — Article details
- /careers — Openings or honest no-current-openings message
- /contact — Business contact and inquiry form
- /privacy and /terms — Legal pages, review before publication

Private planned routes:
- /admin/sign-in
- /admin — metrics and incoming inquiries
- /admin/services, /admin/solutions, /admin/insights, /admin/case-studies, /admin/inquiries, /admin/settings

## Main navigation
Gold T logo | About | Services | Solutions | Industries | Insights | Contact | "Start a Project"
Mobile navigation must be accessible and fully operable with keyboard/screen reader.

## Home page sections, in order
1. Header/navigation
2. Hero: 'Technology built for real-world impact.' Supporting copy: 'Tarispace designs and develops thoughtful digital solutions for businesses and organizations.' CTAs: 'Explore Our Services' and 'Contact Us'
3. Capabilities: software engineering, web platforms, mobile solutions, AI integrations & automation, product/UI design (verify offering prior to launch)
4. Why Tarispace: clear processes, thoughtful engineering, scalable foundations — do not imply unproven metrics
5. Solutions: products owned by the company, only when real/approved
6. Industries: aspirational focus described carefully
7. How we work: Discover → Design → Build → Launch & Support
8. Insights: approved articles or graceful empty state
9. Consultation CTA
10. Corporate footer: registered company name, contact, legal links, copyright

## Technical architecture
- Next.js App Router, TypeScript strict mode
- Tailwind CSS, shadcn/ui, Motion, Lucide icons
- Supabase PostgreSQL, Auth, Storage; @supabase/ssr for cookie-based server-side session handling
- React Hook Form + Zod for inquiries
- Vercel deployment; GitHub repository; Vercel Analytics and Search Console
- Keep marketing pages server-rendered / static where appropriate
- Server-only secrets and admin operations
- Postgres RLS and explicit authorization for every protected action

## Core data model (phase 2)
- profiles (user id, role)
- services
- solutions
- case_studies
- posts
- inquiries
- site_settings
- media_assets
Store created_at / updated_at and publication states on content tables. Make migrations reviewable.

## Phases
Phase 1: public shell, brand system, accessible navigation/footer, homepage, core static corporate pages, responsive quality.
Phase 2: Supabase schema, secure admin auth/RBAC, content editor, storage, draft/publish states, inquiries.
Phase 3: notifications, analytics, content SEO, sitemap/robots, performance and accessibility checks.
Phase 4: production QA, DNS/domain/email setup, legal copy review, real content and launch checklist.

## Acceptance criteria for Phase 1
- Home, About, Services, Solutions, Industries, Insights, Careers, Contact work
- No dead links, broken mobile navigation, or horizontal overflow at 320px
- Consistent gold/white/milk/charcoal brand system
- No fabricated claims, fake testimonials, or placeholder client logos
- Valid page metadata, semantic heading structure, alt text, good focus states
- Forms are either functional with secure server validation or clearly disabled/not represented as working
- npm run lint, npm run typecheck and npm run build pass
