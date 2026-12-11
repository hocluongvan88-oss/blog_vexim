# Design documentation & approval register

**Governance status: ACTIVE.** This directory records the design process; its existence does not approve a redesign. As of this inventory, **there are no approved homepage mockups or specifications in the repository**.

## Binding rule

Only an artifact carrying the exact status `APPROVED`, with an approval record naming the approver and approval date, authorizes implementation—and only within its stated page, locale, and scope. Approval does not automatically extend to another page or to a later revision. A file in `references/`, an item in `archive/`, a screenshot, a current implementation, or a `DRAFT` is not implementation authorization. If status or approval evidence is missing or ambiguous, stop and ask the owner.

Keep these labels visible in the artifact itself:

- `APPROVED` — explicit, scoped owner approval; implementation may follow the approved acceptance criteria.
- `DRAFT` — under discussion; no implementation authority.
- `REFERENCE` — inspiration, existing-state evidence, or research only; never copy as a specification.
- `HISTORICAL` — describes a past state or proposal; not current authority.
- `SUPERSEDED` — replaced by a newer artifact; retained for audit/history only.

An approval record must include: artifact path and revision/hash, scope (routes/locales), approver, date, and any conditions. Do not silently change an approved artifact; create a revision and obtain approval again.

## Project scope

1. Prepare the bilingual homepage (`/` VI and `/en` EN) first, after a design is approved.
2. Later phases may cover About, Services, Blog, and Contact pages with their own approved specs.
3. Do not restructure the client portal, admin, or Vexim Trade as part of homepage work. Do not change routes, SEO, CMS, APIs, enquiry form behavior, or production deployment without explicit separate scope and acceptance.

## Documents

- [Brand inventory](brand/README.md) — logo candidates, tokens/colors and provenance notes, fonts, customer marks and image/contact-sheet inventory.
- [Design system inventory](design-system/README.md) — current repository sources and known divergence; not a new design system or permission to edit tokens.
- [Homepage design brief](pages/home/README.md) — current behavior, copy sources, page scope and route inventory.
- [Homepage spec status](pages/home/spec.md) — `DRAFT`, baseline only, explicitly not a visual design specification.
- [Acceptance & Design QA](pages/home/acceptance/design-qa.md) — screenshot and behavior regression workflow.
- [Decisions register](decisions/README.md) — decisions and unresolved verification items.
- [Historical/reference index](archive/README.md) — older docs kept in place and classified so they cannot be mistaken for approved design.

## Asset preview

- [Homepage and service image contact sheet](brand/previews/home-and-service-images.jpg)
- [Logo and customer-mark contact sheet](brand/previews/logos.jpg)

These are review aids, not an asset approval. Each depicted file needs its own provenance, rights, and intended-use confirmation before it is represented as real evidence in a design.
