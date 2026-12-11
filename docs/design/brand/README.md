# Brand & asset inventory

**Status: `REFERENCE` — repository inventory only, not a brand approval or license clearance.** This audit identifies files and evidence present in source code. Production CMS, original design files, supplier invoices, image licenses, and the brand owner's source-of-truth were not queried.

## Vexim logo

| Candidate | File facts | Finding |
|---|---|---|
| `public/logo.png` | PNG, 824×543, RGBA/alpha | Main candidate referenced in older design notes and used to derive current token values. It is not independently authenticated as the current official master. |
| `public/brand/logo.png` | PNG, 765×491, RGBA/alpha | Visually appears to be the same wordmark/artwork; official status and original provenance unknown. |
| `public/brand/logo-320.webp` | WebP, 320×205, alpha | Raster derivative; not a vector master. |
| `public/icon.svg`, `public/trade/logo.svg` | SVG wrappers containing embedded raster imagery, not native vector artwork | Do not label these as the official vector logo. |

**Not found/verified:** an authenticated original vector logo (e.g. source SVG/AI/EPS), transparent PNG from the brand owner, official usage/clear-space rules, or a signed-off brand guide. The existing SVG files do not meet that claim. `docs/homepage-redesign-proposal.md` says to use `public/logo.png`, but that proposal is `HISTORICAL/REFERENCE`, not proof of official status or present approval.

## Colors and design tokens (observed, not selected)

Current central token inventory is in `app/design-system.css`. Values below are copied from the source file, not proposed or newly chosen. CSS comments say colors were sampled from `public/logo.png`; this records the code's declared provenance, not independent verification of the sampling method or owner approval.

| Existing token/value | Declared role/source in code |
|---|---|
| `--ds-ink: #17202b` | Main text; shared neutral |
| `--ds-ink-muted: #3b4450` | Secondary text |
| `--ds-ink-faint: #5a6472` | Tertiary text |
| `--ds-paper: #ffffff`; `--ds-paper-soft: #f5f6f8` | Base and soft backgrounds |
| `--ds-line: #e2e6ed`; `--ds-line-strong: #c9d3e2` | Rules/borders |
| `--ds-navy-900: #0f254e`; `--ds-navy-800: #132750`; `--ds-navy-700: #25487c` | Dark brand/heading palette |
| `--ds-blue-600: #2f5a96`; `--ds-blue-400: #5582b7`; `--ds-blue-300: #608ec2` | Blue palette; code comments restrict lighter blue use |
| `--ds-on-navy: #ffffff`; `--ds-on-navy-muted: #c9d6e8` | Text on navy |
| Warning: `#7a4e00`, `#fbf4e6`, `#e6cfa4`; danger: `#882a20`, `#fbeeec`, `#e9c4bf` | Status colors, not decorative choices |

Other current homepage CSS defines a route-local palette in `components/home/vexim-compliance-home.css` (`--vc-*`) and fixed values. Older CSS includes yet another palette. This inventory does **not** reconcile or replace them; see [design system inventory](../design-system/README.md). Do not apply the token table as a future homepage prescription without approved design.

## Typefaces

| Typeface/source | Present files / weights | Use noted in source |
|---|---|---|
| Be Vietnam Pro | `app/fonts/BeVietnamPro-{Light,Regular,Medium,SemiBold,Bold}.woff2`; 300, 400, 500, 600, 700. OFL text at `app/fonts/OFL.txt`. | `app/layout.tsx` registers all five as `--font-be-vietnam-pro`; `components/home/vietnamese-font.tsx` registers 400/600/700 for Vietnamese landing routes. |
| Inter (homepage legacy face) | `public/fonts/inter-home-latin.woff2`; variable weight range declared 100–900 | `components/home/home.module.css` declares “Vexim Home Inter”. Current home component has a different stylesheet; this file is not evidence it currently renders the homepage. |
| Inter (Trade) | Trade-specific Inter variable WOFF2 under `public/trade/fonts/`, with declaration in `lib/vexim-trade-assets.ts` | Dedicated Trade assets; keep Vexim Trade out of the redesign scope. |

Be Vietnam Pro is the shared Vietnamese-capable site face. Font availability in source does not prescribe a future hierarchy or weight; use only approved design decisions.

## Customer marks

The homepage logo array in `lib/home-page-content.ts` names Libra, Green Foods, BimiFoods, Dann Food and Pham Gia, with files under `public/home/clients/`. Related source images are also under `public/home/export/` and `public/images/fda/`.

- **Code/source status:** these five marks are explicitly used by the homepage data and described in repository notes as materials reused from the public Libra/FDA case page.
- **Identity/relationship/permission status:** not independently validated in this preparation. No written permission, customer attestation, or original logo source record was inspected. “Present in the repo” is not the same as current client relationship or permission to publish.
- Do not invent a customer, alter a mark, label an unverified party as a customer, or use a logo as a visual stand-in for other customer work. Ask the owner to confirm identities and permission before a newly designed customer-proof section is approved.

## Photo/visual inventory and evidence classes

The contact sheet covers selected homepage/service photos, not every responsive derivative. The [asset manifest](asset-manifest.csv) records dimensions, format, alpha/channel info and an evidence classification for relevant images under `public/home/`, FDA case/service image paths, Trade image paths and root-level image files. Dimensions/format come from `identify`; appearance alone cannot establish whether a photo is stock or AI-generated. Non-photo icons and application artwork in the manifest are included for inventory completeness, not visual shortlisting.

| Asset/group | Evidence recorded in repository | Classification for design review |
|---|---|---|
| `public/home/vexim-home-hero.jpg` (1568×672) | Current hero background selected in `HOME_HERO`; source/provenance not recorded. | `UNKNOWN` — do not claim real Vexim activity. |
| `public/home/{vietnam-factory-exterior,factory-floor,global-buyer,buyer-meeting,port-logistics,quality-lab,warehouse-loading,trucking,hanoi-harbor,origin-ingredients,catalog-device,content-operations,export-documentation}.webp` and responsive variants | Local files; most have 1200px source and/or 800px responsive derivatives. The contact sheet shows primary variants. No complete source/rights record was located. | `UNKNOWN` (may be stock, AI, or other illustration). Do not represent as a named customer/site/activity. |
| `public/home/case/*` and `public/images/fda/libra-*`, `xac-nhan-dang-ky.webp` | Case-related paths/alt text identify Libra in code. Visuals include facility and registration/shipment document images. Repository source notes assert case material, but original files/consent/authenticity were not audited here. | `CLAIMED REAL / NEEDS OWNER CONFIRMATION` before reuse as proof. Registration imagery must not imply FDA product approval or guaranteed clearance. |
| `public/home/export/veximtrade-marketplace.webp` | `docs/homepage-b2b-refactor.md` records it as a browser capture of the real Vexim Trade public homepage, checked 18 Nov 2026. | `REAL SCREEN CAPTURE (repository note)`; not a customer photo. Confirm it is still current before publication. Trade itself is out of scope. |
| `public/home/export/food-processing-team.webp` | `docs/homepage-b2b-refactor.md` traces source to a public Vexim Trade repository image and explicitly says usage rights have not been confirmed in writing. | `SOURCE TRACED / RIGHTS UNCONFIRMED`; no use as Vexim/client proof. |
| `public/home/export/{dossier-detail,registration-detail}.webp` | Derived dossier/registration visuals; no independent provenance audit performed here. | `UNKNOWN / DOCUMENT IMAGE`; do not depict as an actual client's record until owner confirms. |
| `public/trade/images/{cashew,pepper,spices,hero,service}-*.webp` | `docs/vexim-trade.md` explicitly calls the three agricultural product visuals AI-generated illustrations. | `AI-GENERATED ILLUSTRATION` (documented); not actual supplier/product/verification evidence. Trade scope is separate. |
| Current service-gallery candidates under `public/` | `fda-food-safety-inspection-laboratory-professional.jpg`; `china-customs-port-container-shipping-trade.jpg`; `korean-cosmetics-health-products-laboratory-qualit.jpg`; `mocra-cosmetics-fda-registration.jpg`; `home/catalog-device-800.webp`; `home/export/veximtrade-marketplace.webp`. These paths are referenced by `components/home/vexim-compliance-home.tsx`. | `UNKNOWN` except the Trade screenshot, documented as a real screenshot in `docs/homepage-b2b-refactor.md`. No independent stock/AI/licensing review was done. Do not claim a depicted person/site is Vexim or a client. |
| Additional service/illustration files included in the preview | `ai-fda-label-compliance-check-scanner.jpg`; `ai-technology-blockchain-supply-chain-digital-trac.jpg`; `international-trade-export-logistics-cargo-shippin.jpg`; `fsvp-compliance-food-import.jpg`; `llc-formation-usa-business.jpg`; `us-customs-broker-agent-import-export-documentatio.jpg`; plus duplicate `korean-cosmetics-health-products-laboratory-qualit.jpg`. | `UNKNOWN`; the `ai-` filenames are not enough evidence to label them AI-generated. Do not use as real customer/facility proof. |

**Rule:** unknown stays unknown. Do not relabel it stock or AI based on aesthetics. Before use, add an owner-confirmed source, license/permission, subject and permitted use to an asset record. If that cannot be established, exclude it from proof-oriented UI or label it neutrally as an illustration only when an approved design calls for it.

### Contact sheets

- [Homepage and service image preview](previews/home-and-service-images.jpg) — manually grouped, with source filenames shown below each thumbnail.
- [Logo/candidate/customer mark preview](previews/logos.jpg) — includes duplicate candidates from different paths; it is not a comparison of authenticated masters.

These are generated review files, not production artwork. The composition/quality of a thumbnail does not authorize use.
