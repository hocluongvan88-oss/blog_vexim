# Decisions & verification register

**Status: `REFERENCE` — record of constraints and open questions, not design approval.** Do not fill an unresolved item by inference.

## Confirmed scope constraints

- Design-first: only specifically approved artifacts authorize implementation.
- Homepage VI/EN first; About/Services/Blog/Contact later under separate scoped approval.
- No broad CSS refactor or arbitrary token, type, size, color, spacing, layout or imagery choices.
- Preserve existing stack, architecture, routes, SEO, CMS, APIs and enquiry behavior absent separate approval.
- No redesign of client portal, admin or Vexim Trade; no merge/deploy without acceptance.
- Customer/activity evidence must be genuine and accurately classified; AI/stock/unknown imagery cannot impersonate real customers or operations.
- Screenshot QA at 1440/1280/768/390, full page and individual sections, for both locales.

## Open evidence / decisions

| Item | Current evidence | Needed to resolve |
|---|---|---|
| Official Vexim logo master | PNG candidates in `public/`; repo SVG candidates embed raster | Owner confirms master and supplies/identifies official vector + transparent PNG and usage rules. |
| Color authority | `app/design-system.css` values/comments; homepage also has local `--vc-*` values | Owner identifies approved design-system source/status; no values changed here. |
| Font policy | Local Be Vietnam Pro 300–700, additional Inter files | Confirm the specific approved font/weights per route only if future mockup requires it. |
| Homepage image sources/rights | Mixed local files; a few sources documented, many unknown | Owner/source record and permitted use for every image intended for proof/design. |
| Client logos and names | Five marks referenced in homepage source and FDA-related docs | Owner confirms current relationship, correct identity, publication permission. |
| Live copy | Code default + optional locale CMS overrides | Read and approve current production values before content freeze; production CMS was not accessed here. |
| Old redesign docs | Multiple proposals and implementation reports differ | Archive index labels them; no old proposal is promoted as current design. |
| Screenshot runner | Existing Puppeteer-core browser checks, no dedicated homepage capture matrix | Add a runner only when needed for approved implementation; not part of this documentation prep. |
