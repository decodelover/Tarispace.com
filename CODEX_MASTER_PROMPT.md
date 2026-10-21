# Codex Master Prompt — Tarispace Corporate Website (Phase 1)

Build the first production-quality phase of the official corporate website for Tarispace Digital Solutions Ltd.

Read AGENTS.md and BLUEPRINT.md first. Follow these as authoritative project requirements.

This is NOT a personal portfolio. No personal hero section, CV, individual skills bars, client testimonials invented by AI, fake experience metrics, fake company teams, or fabricated projects.

## Framework
Use the latest stable compatible Next.js App Router + TypeScript, Tailwind CSS, shadcn/ui and Motion. Use strict typing, accessible components, clean separation and sensible defaults. Prepare the codebase to integrate Supabase later, but do not require working database credentials for the Phase 1 public pages.

## Brand
- Premium gold custom-designed T emblem, with exact caption DIGITAL SOLUTION; do not add TARISPACE inside the logo lockup.
- An existing approved image is a *visual reference* for the gold T, not a usable vector unless supplied in this repo. If the asset is not yet supplied, create an honest clearly marked temporary logo treatment using typography/CSS; do NOT imply an approximation is the approved final logo.
- White #FFFFFF and milk #F8F6F0 for backgrounds
- Gold #D4AF37 for premium accents; dark gold #9A7414 for accessible small details
- Black #1A1A1A for text, minimal borders and icons
- No dark theme, blue tech gradients, gold-on-white text with insufficient contrast, or excessive glass effects
- Premium spacing and disciplined typography

## Public site scope
Implement all routes in BLUEPRINT.md with polished, coherent layouts. For dynamic details, use data-driven local typed content initially, with honest status and no fabricated company achievements.
Home page must follow the section order in BLUEPRINT.md.
Create reusable: SiteHeader, MobileNav, SiteFooter, Logo, Container, SectionHeading, CTA, ServiceCard, SolutionCard, ArticleCard, ContactForm.
Use a clean mobile-first design; support touch, keyboard and reduced-motion preferences.

## Contact behavior
Phase 1 may implement real submission only if configured securely. Otherwise show a transparent 'contact details being finalized' message and do not pretend the message was delivered. Do not invent a company's official email address or phone number.

## Implementation
1. Check existing files. If repo is empty, initialize a Next.js App Router project with dependencies.
2. Create theme/tokens and reusable components.
3. Build website shell and pages.
4. Add metadata, sensible defaults and accessible interactions.
5. Add a short README with local setup and environment variable placeholders.
6. Run lint, typecheck and build. Fix errors; report outcomes.
7. Summarize changed files and ask for review of the first screen before Phase 2.

## Do NOT build yet
- Do not simulate an admin dashboard without backend authorization.
- Do not add payment systems, account signups, made-up chatbots or random CMS packages.
- Do not deploy or connect a production database without approval.
- Do not invent CAC registration number, registered address, phone, or email.

Success criterion: a real company-grade, visually consistent responsive corporate website ready for content review, with no fake claims.
