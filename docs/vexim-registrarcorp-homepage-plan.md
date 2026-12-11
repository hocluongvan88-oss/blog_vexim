> **Document status: `HISTORICAL` + `REFERENCE` — earlier implementation plan, not an approved design artifact for future work.** Its content may describe a different homepage state. See `docs/design/archive/README.md`; only an artifact marked `APPROVED` under `docs/design/` authorizes implementation.

# Informational Vexim homepage — Consulo index-3 layout

Date: 2026-12-09
Visual reference: <https://consulo-tw.vercel.app/html/index-3.html>
Scope: homepage only (`/` and `/en`); no production deployment.

## Direction

Use the Consulo index-3 visual rhythm for a company/service information page about Vexim: logo strip, company introduction, service gallery, trade feature, working approach, knowledge cards and contact form. Keep Vexim's published copy, local assets, client logos, navigation, SEO and working enquiry form. Do not show the Consulo demo's projects or the Libra case on this homepage; the existing case remains available on its service page.

## Current homepage order

1. Vexim site navigation and client-logo ticker.
2. Full-width photographic hero section with Vexim positioning and local image, followed by the client-logo ticker.
3. Six service cards: FDA, GACC, MFDS, MoCRA, export website/SEO and Vexim Trade.
4. Dark Vexim Trade feature band.
5. Verified 500+ business proof, working process and scope of service (not a testimonial section with fabricated quotes).
6. Three real blog-category cards.
7. Contact band with business details and the existing lead form.
8. Vexim footer.

The navigation item in the former projects position now links to `#approach` and is labelled “Cách làm việc” / “How we work.” There is no `#projects` section or Libra-case content on the homepage.

## Implementation files

- `components/home/vexim-compliance-home.tsx` — Vexim-owned VI/EN information content.
- `components/home/vexim-compliance-home.css` — scoped index-3-inspired structure, image cards and responsive rules.
- `components/home/vexim-home-service-gallery.tsx` — scrollable service gallery and working pagination.
- `components/site-header.tsx` — homepage nav target updated; shared navigation behavior retained.
- `components/home/localized-home.tsx` — locale-specific JSON-LD and homepage component.
- `scripts/verify-homepage.mjs` — checks content, removed project section, local assets, routes/SEO, contact form and responsive rules.

## Review

- Check desktop and mobile in the live preview.
- Keep all images local to Vexim and ensure anchors resolve.
- Preserve service/blog/privacy pages and `/api/digital-audit` handling.
- Do not deploy production.
