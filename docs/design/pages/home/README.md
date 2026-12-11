# Homepage design preparation

**Status: `REFERENCE` — baseline and source map. No homepage redesign is approved.**

## Scope

Prepare only the corporate homepage routes `/` (Vietnamese) and `/en` (English). The user-set later phases are About, Services, Blog and Contact. Do not refactor the client portal, administration or Vexim Trade. Do not change URLs, SEO, CMS, APIs, forms, or other live behavior under the guise of visual work. Current working scope is documentation and resource preparation, not implementation.

The architecture information requirement remains: Vexim Global covers (1) export compliance, (2) B2B marketplace Vexim Trade, and (3) export websites/international SEO. FDA, GACC, MFDS, FSVP, US Agent and MoCRA belong to export compliance. This is an information-architecture constraint, not UI approval.

## Current page structure (observed in code)

`components/home/vexim-compliance-home.tsx` currently renders header, hero, customer-logo strip, service gallery (six cards), Vexim Trade feature with flow diagram, approach/proof section, published-article cards and contact details/form, followed by footer. The current markup/test IDs include `#company`, `#clients`, `#services`, `#trade`, `#approach`, `#insights`, `#contact`, plus `#website`/`#seo` anchors.

The current visual style is not a design to copy into a redesign automatically. It includes homepage-local CSS (`components/home/vexim-compliance-home.css`) and a dedicated CSS entry; the legacy `.home` stylesheet and older documents describe other states. Do not assume their layouts are current.

## Copy and CMS source of truth

- Editable default page copy (10 fields per locale): `lib/homepage-content-defaults.ts`.
- CMS read/validation/fallback: `lib/homepage-content-cms.ts`, table `homepage_content`, keyed by locale. **Live production CMS content was not queried.** Repository defaults may not match the current public page if CMS data overrides them.
- Hero, service navigation/data, trade and capability copy: `lib/home-page-content.ts`.
- Additional visible headings/labels/form strings: `components/home/vexim-compliance-home.tsx`, `lib/home-client-i18n.ts`, and footer in `components/home/home-sections.tsx`.
- Article cards are fetched from published blog data by `lib/homepage-articles.ts` / relevant page loader, not a fixed sample list.

Repository default copy highlights (not certified live copy):

| Placement | Vietnamese default | English default |
|---|---|---|
| H1 | Tuân thủ xuất khẩu và phát triển thị trường quốc tế | Export compliance and international market development |
| Hero lead | Vexim Global hỗ trợ doanh nghiệp thực phẩm Việt Nam đáp ứng các yêu cầu pháp lý tại thị trường nhập khẩu, xây dựng website và tiếp cận khách hàng quốc tế. | Vexim Global helps Vietnamese food businesses meet the legal requirements of destination markets, build websites and reach international customers. |
| Services heading (CMS default) | Giải pháp theo thị trường và nhu cầu xuất khẩu | Support by destination market and export need |
| Trade heading | Kênh bán hàng sau khi hàng đã vào được thị trường | A sales channel once a product can enter the market |
| Approach heading (CMS default) | Từng bước từ yêu cầu đến bàn giao | From requirements to handover, step by step |
| Knowledge heading | Tài liệu và ghi chú về tuân thủ xuất khẩu | Notes on export compliance |
| Contact section heading | Liên hệ | Contact |

Displayed headings/strings also include six service names and descriptions, four process steps, the `500+` claim, scope list, article content, consultation form labels/statuses, and footer. Full locale data is in the files above; avoid duplicating a stale full text dump here. Before content review, export/read the current CMS values for both locales in a secure, approved workflow and compare with defaults. Do not put credentials or customer data in this repo.

Copy claim note: comments in source say the `500+` figure means businesses (not filings), and document owner confirmation dated 18 Nov 2026; that owner attestation is a repository note, not an independently audited count. Preserve the claim's stated unit and do not inflate or imply a guarantee.

## Current functionality to protect

The existing behavioral baseline is encoded partly in `scripts/verify-homepage.mjs`; update tests only with explicit approval when requirements change.

- VI/EN routing, language switchers, canonical/hreflang, metadata and homepage JSON-LD.
- Accessible skip link, desktop/mobile navigation, menu, language selection, footer navigation and contact details.
- Hero CTA to services and consultation; service gallery with six cards, working dots/scroll selection, scroll/resize active-state handling and reduced-motion support.
- Vexim Trade feature links (including supplier registration external link) and flow diagram.
- Approach section/process and published `500+` proof claim.
- Up to four actual published blog cards; cards link to real article routes, not fabricated examples.
- Contact form required company/email/markets and optional phone/website/service; POST to relative `/api/digital-audit`; validation, loading/success/error; email-draft/copy fallback on failure.
- Local asset paths, responsive layout, reduced motion, anchor IDs, and no fake case-study/customer claims.

Inspect current component/tests before modifying: the visible homepage has been iterated and older prose/docs do not always describe current implementation.

## Sitemap and commercial/public URL inventory

Static routes come from `lib/site-routes.ts`; `app/sitemap.ts` adds published blog articles and blog categories from CMS. This list is a code inventory, not a guarantee every destination currently returns a production 200. Static public commercial routes:

- Home: `/`, `/en`.
- Blog index: `/blog`; dynamic: `/blog/category/{category-slug}`, `/blog/{published-post-slug}`.
- Main service landings: `/services/fda`, `/services/gacc`, `/services/mfds`, `/services/us-agent`, `/services/ai-traceability`, `/services/export-delegation`, `/services/fsvp`, `/services/export-sales`, `/services/llc-ein`.
- Food/FDA services: `/services/food/fda-registration`, `/services/food/fda-renewal`, `/services/food/us-agent`, `/services/food/fsvp-importer`, `/services/food/fsvp-plan`, `/services/food/prior-notice`, `/services/food/ingredient-review`, `/services/food/label-compliance`.
- Cosmetics/MoCRA services: `/services/cosmetics/mocra-registration`, `/services/cosmetics/mocra-renewal`, `/services/cosmetics/product-listing`, `/services/cosmetics/responsible-person`, `/services/cosmetics/ingredient-review`, `/services/cosmetics/label-compliance`.
- Legal utility routes in sitemap, not commercial sales pages: `/privacy`, `/en/privacy`.

`/services/export-sales` is the Vexim Trade introduction page on the Vexim Global site; do not confuse it with the standalone marketplace or redesign that marketplace here. `/client-portal`, `/admin/*`, `/api/*` are internal/non-sitemap. Check `lib/site-routes.ts` and `app/sitemap.ts` for future route changes; do not treat this manually written inventory as the runtime sitemap.

## Known mismatches / not verified

- `app/design-system.css` describes shared design tokens, while current homepage CSS declares route-local variables and values. See design-system inventory; no reconciliation or token change is approved.
- Customer logo identities/permission and provenance of most local images remain unverified. See brand inventory and image contact sheets.
- Production CMS content, production page screenshots, current article list, and live URL responses have not been checked.
- Old proposals disagree on page sections and copy. They are not a specification; archive index explicitly marks them as reference/history.
