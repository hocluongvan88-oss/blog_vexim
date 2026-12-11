# Repository agent guidance

## Design-first governance

- Treat `docs/design/README.md` as the design-document index and the authority for design approval status.
- A design, mockup, token change, layout, visual asset substitution, or implementation instruction is valid **only** when the exact artifact is explicitly marked `APPROVED` and its approval record identifies the approver and date. `DRAFT`, `REFERENCE`, `HISTORICAL`, `SUPERSEDED`, or unlabelled materials are not implementation authorization.
- Current code and screenshots are evidence of the existing state, not approval of a future redesign. Do not infer approval from a prior implementation, a design proposal, a merged PR, or the presence of assets in the repository.
- If approval is absent, do not make visual redesign changes. Ask for a decision rather than choosing colors, type scales, spacing, dimensions, composition, imagery, or tokens.
- Keep Next.js, React, Tailwind, current routing, CMS, API, SEO, forms and working behavior intact unless an approved, scoped specification explicitly says otherwise. Avoid broad CSS refactors.
- The current preparation scope is documentation and asset inventory only. Do not alter product UI, customer portal, admin, or Vexim Trade. Do not deploy or merge without acceptance.

## Asset and content integrity

- Distinguish verified real Vexim/customer material, stock, AI-generated imagery, and unknown provenance. Never use illustrative imagery to represent a customer, facility, certificate, shipment, or real Vexim activity.
- Do not describe a logo as official/vector or a customer relationship as verified unless repository evidence or written owner confirmation supports that claim. Record uncertainty explicitly.
- Treat repository defaults as source-code copy, not necessarily the live CMS copy. Do not claim production CMS state was checked unless it was actually queried and confirmed.

## Verification

- For homepage visual work, use the accepted design and run the Design QA workflow in `docs/design/pages/home/acceptance/design-qa.md`, including VI/EN at 1440, 1280, 768 and 390px, full-page and section screenshots.
- Keep screenshots and generated review artifacts in the documented preview area; do not commit browser caches, profiles, build output or unrelated large generated data.
- Run applicable project checks after any code changes and report what was and was not checked.
