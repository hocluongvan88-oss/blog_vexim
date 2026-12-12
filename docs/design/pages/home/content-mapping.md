# Homepage content mapping: Rovix Home 3 → Vexim Global

**Status: IMPLEMENTED IN REPOSITORY — live Supabase content was not queried; browser visual QA remains pending.**  
**Date:** 2026-12-12 (UTC)

This mapping records the implemented Vexim content model and existing repository data sources. It is not a claim that production CRM data has been read, that customer/image permissions are cleared, or that the Rovix layout has been visually inspected. Current defaults were inspected in source; production Supabase was not queried.

## Existing homepage content path

- `/` and `/en` render `components/home/localized-home.tsx` and `components/home/vexim-compliance-home.tsx`.
- Copy is loaded through `lib/homepage-content-cms.ts` from `homepage_content`, keyed by `locale`, with code defaults in `lib/homepage-content-defaults.ts` if CMS is absent/unavailable.
- The authenticated editor is `/admin/homepage` (`app/(site)/admin/(dashboard)/homepage/page.tsx`); its API is `app/api/admin/homepage-content/route.ts`.
- The table/editor originally covered ten plain-text fields per locale. It now preserves those ten keys and adds typed section data inside the existing JSONB `content` object: visibility, localized titles/descriptions, image URL/alt, CTA labels/URLs, ordered lists, customer logos, projects, testimonials, process, footer contacts and SEO keywords. The editor exposes form controls and add/remove/reorder actions; no JSON/HTML/CSS editing is required.
- Homepage articles remain actual published `posts` rows read by `lib/homepage-articles.ts`; only entries with a published cover are shown, and the section stays hidden if none are available.
- Service directory, service groups, hero defaults, logos, proof claim, process and contact/footer values come from code (`lib/home-page-content.ts`, `components/home/vexim-compliance-home.tsx`, `components/home/home-sections.tsx`, locale/contact/profile modules).
- Existing table migration: `scripts/042_create_homepage_content.sql`. Do not drop or rewrite existing locale rows; any future schema expansion needs additive, backwards-compatible migration and a data-preservation plan.

## Section-to-source mapping

“Current source” describes code, not necessarily live CMS values. “Needed” records the data capability required for the approved redesign. New CMS schema/editor is not implemented in this mapping-only pass.

| # / planned Vexim section | Vexim content / data | Current source and status | CMS fields / work needed |
|---|---|---|---|
| 01 Header | Navigation: Giới thiệu, Tuân thủ, Sàn B2B, Website, Kiến thức, Liên hệ; locale switch; consultation CTA. | Shared `components/site-header.tsx`; navigation and labels are code/i18n-managed. | Keep existing route behavior. Confirm/set header destinations and editable labels only if current CMS architecture supports safe navigation editing. No full menu or routes copied from template. |
| 02 Hero | Approved title/description, editable media/alt and both CTAs. | `sections.hero` in the expanded JSONB content; code defaults align to the approved copy. | Editable now in `/admin/homepage`; images accept approved local/media or HTTPS URL. |
| 03 Capability / values | Three statements: export compliance expertise; understanding destination-market requirements; international presence development. No unverified metrics. | `sections.values.items`; no numbers or scoreboards are rendered. | Editable and reorderable as localized title/description items in Admin. |
| 04 About Vexim | Approved title and two-paragraph copy; “Tìm hiểu về Vexim”; suitable image. | `sections.about`; profile route `/gioi-thieu`. | Text, media/alt, CTA/destination and visibility are editable in Admin. Local photo provenance caveats remain. |
| 05 Three business pillars | Three peer groups only, order: compliance; Vexim Trade B2B; business websites. FDA/GACC/MFDS/MoCRA etc. stay within compliance. | `sections.pillars.items` contains exactly those three groups by default. | Each item has editable title, description, CTA, link, image/alt, ordered sub-service links and feature notes. The component caps visible top-level pillars at three. |
| 06 Businesses accompanied / client marks | Actual authorized customer logos from CRM/CMS, if available. | `HOME_CLIENT_LOGOS` contains five repository logos, but brand inventory says identity, current relationship and publication permission have not been independently verified. Current markup creates an animated duplicated logo marquee. | Query approved CRM/source and confirm permission before display. CMS repeatable logo record: name, image URL, alt, ordering, locale-independent visibility, permission/evidence reference. Hide section when no eligible logos. |
| 07 Expertise | Verified capability statements with appropriate evidence; no ornamental percentages. | Current `HOME_CAPABILITY` includes a process/scope and `500+`; no percent bars in this homepage component. A food-team image exists with rights/provenance uncertainty noted in brand inventory. | Editable localized heading/body/list/image/alt and section visibility. Any metric needs value, unit, verification/source, approval date and display status. Exclude unverified media and claim. |
| 08 Projects / real work | Only projects backed by real, approved records; categories: compliance, trade connections, business websites. Hide if none. | No project section in the current homepage component. Existing case imagery is described as claimed real/needs owner confirmation in asset inventory. | Reuse a verified project/case record source if one exists; otherwise no section. If new records are needed, fields include localized title/summary, category, image/alt, route, ordering, publish state and permission/evidence. Never seed demo projects. |
| 09 Work process | Four approved steps: intake; assess/propose; delivery; handover/support, with exact supplied descriptions. | `HOME_CAPABILITY.steps` is code data; existing `approachTitle/approachLead` are CMS text. Current process language is not the four approved copy blocks. | Add localized repeatable steps (title/body/order) and section visibility. Retain `approachTitle/approachLead` mapping or migrate values without deleting existing rows. |
| 10 Customer feedback | Real, permission-cleared statements only; hidden by default if absent. | No testimonials rendered by current homepage component. No authorized Vexim testimonial data was confirmed in this repository scan. | Use existing CRM feedback records only if available and permitted. Otherwise section disabled; never create seeded demo reviewers, avatars, stars or rating. |
| 11 Consultation CTA + contact | Exact supplied title/description; “Liên hệ tư vấn”; preserve current lead form and intake handling. | Contact form in current component uses `ConsultationForm` and `POST /api/digital-audit`; phone/email/address/hours are imported from existing profile/contact modules. No change to form contract is needed for the visual work. | Editable localized CTA title/body/label/link or dialog mode; preserve existing POST/API fields. Contact data should reference official settings/source; avoid duplicating/seeding stale values. Do not alter intake routing without explicit need. |
| 12 Knowledge / market updates | Actual posts with cover, category, publish date, title and route. | `getHomepageArticles()` reads published rows from `posts`; the component displays up to three real records with covers and hides the section when none qualify. | Section title/description/CTA/visibility are editable; article data remains controlled by the current blog CMS. |
| 13 Footer | Official Vexim identity, approved contact, navigation/legal links, localized content. | `HomeFooter` in `components/home/home-sections.tsx` and `lib/home-client-i18n.ts`; details use business profile/contact modules. | Keep routes and existing legal destinations. Establish official settings source before making footer fields editable. Do not import Rovix details or terms. |
| SEO / route-level | Existing `/`, `/en`, metadata, canonical, hreflang, JSON-LD, analytics. | Route metadata in `app/page.tsx`, `app/(landing)/en/page.tsx`; schema through `components/home/localized-home.tsx` and `lib/schema.ts`. | Preserve route-level metadata logic. Any editable SEO must integrate with existing metadata/schema and validation, not replace it with section content or arbitrary JSON. |

## Backwards-compatible CMS notes

- Expanded homepage data is stored in the existing per-locale `homepage_content.content` JSONB field. No new CMS, table or migration is needed.
- `normalizeHomepageContent` adapts old rows containing only the original ten fields into section defaults. Those ten top-level fields remain in the type and are synchronized from the corresponding edited sections on save.
- API writes merge the existing row and section object before upsert so unrelated/legacy JSON keys are retained. Writes continue through the authenticated Admin API, followed by `revalidatePath` for `/` and `/en`.
- Article cards still read real published blog entries from the existing `posts` table. Logo assets currently seed from the repository's existing `HOME_CLIENT_LOGOS`; identity/permission confirmation is still an owner task. Project and testimonial lists are empty and their sections are off by default.
- No production migration or write was run in this implementation session. Production Supabase rows were not read; use `/admin/homepage` in an authenticated connected environment to review current data before publishing.

## Open data issues

- Production CRM/CMS has not been queried, so live customer/project/testimonial records and any production overrides remain unknown.
- Logo and image permissions/provenance have caveats in `docs/design/brand/README.md`.
- The Rovix browser-reference analysis is text-only; the visual measurements and screenshots remain to be reviewed. See `rovix-analysis.md`.
