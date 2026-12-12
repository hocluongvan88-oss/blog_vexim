# Rovix Home 3 — visual reference analysis

**Status: TEXT-ONLY REFERENCE NOTES — implementation proceeds under the owner's revised authorization; visual inspection remains pending.**  
**Reference:** <https://html.pixeniumagency.com/rovix/demo/index-3.html>  
**Date checked:** 2026-12-12 (UTC)

## Access and method

The reference URL is reachable through the page-content retrieval tool, which returned the page title and textual page content in two chunks. This is sufficient to inventory its apparent content sequence and identify the reference's named content areas, but it is **not** a browser inspection and does not expose the rendered layout or reliable computed CSS.

This workspace has no browser-automation tool exposed, no installed Chromium/Chrome/Firefox executable, and no installed Playwright Python package or project `node_modules`. Therefore this pass could not satisfy the required Playwright/browser work: no live desktop or mobile viewport inspection, full-page or per-section screenshots, computed-style reads, interaction/animation tests, or visual comparison. The reference assets are commercial template assets and have not been downloaded or copied.

**Do not treat the inferred notes below as pixel-accurate design measurements. The owner has authorized implementation using the accessible page content and supplied specification while unavailable visual measurements remain explicitly unverified.**

## Screenshot evidence

The requested directory is `docs/design/pages/home/references/rovix-home-3/`.

| Evidence | Status |
|---|---|
| Full-page desktop screenshot | Not captured: browser automation unavailable |
| Individual section screenshots | Not captured: browser automation unavailable |
| Mobile screenshot(s) | Not captured: browser automation unavailable |
| 1440 / 1280 / 1024 / 768 / 390 / 360 viewport captures | Not captured |
| Computed CSS snapshots | Not captured |

See `references/rovix-home-3/README.md` for the evidence handoff and capture checklist. No placeholder or synthetic screenshot is being presented as reference evidence.

## Reference section inventory from retrieved page content (text-only)

The following order is inferred from the returned page content, not confirmed by visual inspection. The user's approved Vexim section plan governs the final content and which demo elements must be omitted.

| Ref. area | Text extraction indicates | Visual/layout findings |
|---|---|---|
| Header / navigation and search overlay | Secondary logo, close/search UI, location and contact details are present in extracted content. | Unknown: header height, sticky behavior, menu arrangement, overlay states, type, spacing, responsive behavior. |
| Hero | “Business Consulting”; spaced display heading; supporting copy; CTA; four user avatars; large hero photograph and decorative shape. | Unknown: grid proportions, image crop/overlap, alignment, colors, type sizes, animation, breakpoint behavior. Never reuse demo avatars, copy, photo or commercial assets. |
| Statistics & features | A “Statics” label, `22+`, and three numbered strategy feature descriptions. | Unknown: column widths, number scale, divider treatment, actual animation. Demo count is prohibited for Vexim. |
| About | About photograph, “1+ Years Experience”, headline, explanatory copy, quote/image, benefits and CTA. | Unknown: image/text ratio, composition, typography, section background, responsive order. Demo claim and imagery are prohibited. |
| What We Offer | Intro heading, three named service descriptions, short step labels and service photos. | Unknown: whether the cards are rows, list, image-text alternation or another structure; spacing and image ratios unknown. User requires three equal business pillars, with compliance first. |
| Meet the Team | Four staff portraits and names/roles. | Unknown visually. Omit unless Vexim supplies approved real team content; no demo identities/photos. |
| Statistics / Skills & Expertise | Four statistical callouts, skills heading, explanatory text and percentage bars. | Unknown visually. Do not import demo statistics or decorative percentage bars. |
| Clients Feedback | Rating copy, avatars, testimonial image, review quotes and author details. | Unknown visual composition and slider behavior. Omit by default unless authentic, permission-cleared testimonials exist. |
| Latest Project | Three portfolio images, categories and project titles. | Unknown project grid, image ratios, hover behavior, responsive layout. Omit unless actual eligible Vexim projects are available. |
| Our Work Process | Three numbered process items with headings and short descriptions. | Unknown timeline/column treatment, iconography, animation and mobile layout. User-provided four-step process replaces the demo copy. |
| CTA | CTA image, display heading, explanatory copy, contact link and phone. | Unknown layout, image scale/crop, contrast and responsive behavior. Replace all demo details with Vexim consultation copy/form. |
| Latest Blog Post | Two article images/cards with category, date, title and links. | Unknown grid ratio and responsive behavior. Use published CMS posts only. |
| Marquee and footer | Repeating service phrases and footer content continue after blog. | Footer structure, colors, typography, links and mobile grouping unknown. Do not retain Rovix phrases/contact/legal data. |

## Measurements still required in browser

Capture the actual rendered desktop and mobile UI before coding. For each viewport, inspect and record:

- Header height, content max-width, horizontal gutters, menu gaps, sticky/overlay states and language/CTA placement.
- Hero text/image column ratio, hero min-height, image aspect ratio/crop/position, heading width, typeface/weight/size/line-height/letter-spacing, CTA dimensions and spacing.
- Each section's outer background, section padding, container/grid columns, column gaps, borders/dividers, image aspect ratio and content density.
- Footer column widths, mobile stacking, contact block treatment and legal/social links.
- Breakpoints, mobile nav interactions, sliders, hover/focus/active states, entrance effects, reduced-motion behavior and any meaningful animation.
- Computed CSS for representative headings, body text, buttons, section containers, hero media and feature/service rows.

## Vexim conversion guardrails

- Match the observed Rovix Home 3 layout and visual rhythm only after direct inspection; do not use this text inventory as a substitute mockup.
- Keep Be Vietnam Pro and the repository's existing Vexim logo/color resources. Brand evidence is inventoried in `docs/design/brand/README.md`; it also records provenance/permission caveats.
- Use Vexim-owned copy and local eligible imagery only. Do not download/reuse Rovix template code, imagery, fonts or data without appropriate permission.
- Respect the user's 13-section plan; hide projects and testimonials if there is no real authorized content. Do not fabricate proof, client logos or counts.
- Keep all site routes, CMS-backed content, form behavior, metadata and analytics intact.

## Follow-up visual review

The homepage implementation now uses the section sequence and textual content available from Rovix Home 3, plus the owner's approved content/design requirements. When browser automation or owner screenshots are available, replace the unverified measurements above with real captures and compare the running preview. This is follow-up visual refinement, not a blocker to the current preview build.
