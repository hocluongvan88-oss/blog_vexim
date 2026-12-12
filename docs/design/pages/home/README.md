# Vexim Global homepage

**Status: IMPLEMENTED ON ACTIVE FEATURE BRANCH — preview is open for owner review. No production deployment or merge has been performed.**

## Scope

Homepage routes `/` (Vietnamese) and `/en` (English). The redesign replaces the old homepage composition without changing the application architecture, service/blog URLs, client portal, Admin authentication, standalone Vexim Trade, or enquiry API contract.

The homepage has been re-conceived as a fresh bilingual editorial experience rather than another polish pass: warm paper tones, deep coastal teal, restrained terracotta accents, local Vietnamese typography, human-scale photography and asymmetrical image frames. The narrative moves from a clear export promise to three practical pathways, a listening-first approach, an understandable first-contact journey and the existing consultation form. No customer proof, demo metrics or placeholder testimonials are shown. The visual direction borrows broad modern-product UX principles without copying another brand. Screenshot-based visual QA is still pending. See [`rovix-analysis.md`](rovix-analysis.md).

## Implemented page structure

`components/home/vexim-compliance-home.tsx` renders the new homepage components:

1. A fine brand sign-off and compact sticky navigation with responsive mobile disclosure and VI/EN routes.
2. A new hero with a clear export-market promise, actual Vexim asset, direct next steps and factual market/service cues.
3. A short promise strip that frames three customer needs without inflated claims or performance numbers.
4. Three distinct pathways: export compliance, Vexim Trade and digital presence; regulatory links remain nested under compliance.
5. A listening-first company story and a practical three-step first-contact journey.
6. A bilingual consultation section wired to the existing digital-audit form/API, plus official contact details.
7. A quieter, reorganized footer using the verified company profile. No draft client logos, testimonials, sample projects or article cards are shown.

The new UI lives in `components/home/vexim-home-redesign.tsx` and `components/home/vexim-home-redesign.css`. Existing service, blog, privacy, portal and Admin routes remain untouched.

## CRM and metadata

- Existing table: `homepage_content`, keyed by `vi` and `en`, existing JSONB column. No new CMS/table or migration was introduced.
- The fresh homepage uses content revision 2. Legacy draft rows without that marker are ignored by public rendering and Admin GET returns the new authored defaults; those stored rows are not deleted or mutated by a read. An authenticated Admin save marks the row as revision 2.
- Original ten text keys are retained and synchronized on save for compatibility.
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
