# Vexim Global homepage

**Status: IMPLEMENTED ON ACTIVE FEATURE BRANCH — preview is open for owner review. No production deployment or merge has been performed.**

## Scope

Homepage routes `/` (Vietnamese) and `/en` (English). The redesign replaces the old homepage composition without changing the application architecture, service/blog URLs, client portal, Admin authentication, standalone Vexim Trade, or enquiry API contract.

The visual direction follows the accessible Rovix Home 3 page-content reference and the owner's written adaptation, with additional Apple-inspired restraint: a sharp typographic hierarchy using Vexim's Be Vietnam Pro, generous whitespace, concise labels, large relevant photography, quiet neutral surfaces, direct navigation and minimal interaction chrome. A follow-up polish adds a warmer near-white canvas, subtle blue atmospheric highlights, softly rounded imagery and service cards, translucent navigation, and restrained elevation—welcoming and composed while retaining Vexim's professional tone. This borrows general UX principles, not Apple's logo, copy, assets, or exact page composition. Browser screenshots/computed CSS have not been captured in this environment; measurements are implementation approximations, not pixel-exact visual QA. See [`rovix-analysis.md`](rovix-analysis.md).

## Implemented page structure

`components/home/vexim-compliance-home.tsx` renders the new homepage components:

1. Vexim header with the six approved navigation links, VI/EN, mobile disclosure and the existing Consultation Dialog.
2. Hero with the approved positioning, local export/logistics photo and editable primary/secondary CTA.
3. Three capability statements without demo metrics.
4. Vexim introduction with editable image/copy/CTA.
5. Three peer business pillars in order: export compliance, Vexim Trade B2B and business websites.
6. Existing Vexim customer-logo assets, editable as a repeatable list.
7. Expertise statements and relevant imagery without decorative skill percentages.
8. Projects, only when real content is entered; default hidden.
9. Four-step work process.
10. Testimonials, only when real content is entered; default hidden.
11. Consultation CTA and the existing digital-audit enquiry form/API.
12. Latest published blog cards with real cover images; hidden when no eligible articles exist.
13. Reorganized Vexim footer using existing official profile/contact sources and editable footer values.

React components are in `components/home/vexim-compliance-home.tsx`; the scoped responsive stylesheet is `components/home/vexim-compliance-home.css`. Header and footer are homepage-scoped; shared service/blog/portal/admin layout is not refactored.

## CRM and metadata

- Existing table: `homepage_content`, keyed by `vi` and `en`, existing JSONB column. No new CMS/table or migration was introduced.
- Original ten text keys are retained, adapted for older rows, and synchronized on save.
- Typed section content adds text, localized media URL/alt, CTA/link, visibility, repeatable ordered items, logos, projects, testimonials, process, footer contacts and SEO fields. Admin form: `/admin/homepage`.
- Existing authenticated API stays at `/api/admin/homepage-content`. It merges current JSON keys, saves through service role only after Admin authorization and revalidates `/` and `/en`.
- Blog cards continue to query published rows in the existing `posts` table. No mock articles are generated.
- Production Supabase rows were not queried or written in this session; real CMS/admin behavior needs an environment with Supabase configuration and an authenticated Admin.
- Metadata is now read from localized homepage SEO fields. Canonical, hreflang, OG imagery, JSON-LD and language routes remain in place.

Field-level mapping: [`content-mapping.md`](content-mapping.md).

## Technical checks

- `npm run build` — passed using explicitly non-production placeholder Supabase values. CMS/article read attempts against the placeholder fail closed; no production data was queried.
- `npm run test:homepage` — passed against the running local preview for `/`, `/en`, privacy routes and an existing FDA route. Checks cover section hierarchy, three pillars, optional real-only projects/testimonials, form fields, SEO/hreflang, responsive CSS breakpoints, reduced motion and CMS controls.
- `npx tsc --noEmit` — still reports unrelated repository diagnostics (Admin dashboard Supabase nullability, portal tab types, dependency typings and other existing files). No diagnostics reference the changed homepage/CMS files.
- `npm run lint` — could not run: ESLint is not installed in the repository and no ESLint config is present.
- `git diff --check` — passed.
- Not completed: browser screenshot/cross-viewport visual QA, authenticated CMS save/publish test, live form submission, or visual review of Admin. No visual-QA completion is claimed.

## Preview

The dev server is launched on `0.0.0.0:3000` for Arena's live preview. Visit `/` and `/en`. `/admin/homepage` remains protected; this sandbox does not have working Supabase credentials, so it cannot be visually opened or used to save CMS content here.

## Outstanding review items

- Owner visual review at desktop and mobile viewports; supply screenshots/feedback for refinements.
- Confirm publication permission/provenance for customer marks and current homepage images.
- Use real production Supabase configuration to verify existing locale rows, Admin form load/save/revalidation, and live published blog covers. No migration is required for the JSONB expansion.
- Confirm consultation modal and contact form delivery against the configured intake backend in an authorized preview environment.
