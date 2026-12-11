# Existing design-system inventory

**Status: `REFERENCE` — code survey only. Do not treat this file as an approved visual specification or permission to refactor styles.** No production CSS was modified for this inventory.

## Current sources

- `app/design-system.css` defines `--ds-*` foundation tokens and shared `.ds-*` primitives. Its own header claims a single source, and says colors were sampled from `public/logo.png`.
- `app/landing.css` and `app/globals.css` import/consume shared styles in their respective route trees; Next font setup is in `app/layout.tsx` and `components/home/vietnamese-font.tsx`.
- Current homepage structure is in `components/home/vexim-compliance-home.tsx` and styles in `components/home/vexim-compliance-home.css`. The homepage stylesheet declares its own `--vc-*` variables, colors, sizes, and responsive overrides. Homepage does not presently demonstrate exclusive use of the central design-system tokens.
- `components/home/home.module.css` declares an older `.home` style system (including green/gold variables and Inter). The current homepage verification expects the `.vexim-consulo-home` implementation, so this is not evidence that `.home` is the live homepage style.
- Trade styles/assets use dedicated sources (`lib/vexim-trade-styles.ts`, `lib/vexim-trade-assets.ts`, `public/trade/`). Trade is explicitly out of scope.
- Legacy route CSS and component styles include additional local values. A central token file does not mean every rendered page consumes those tokens consistently.

## Observed baseline values

See [`brand/README.md`](../brand/README.md) for exact existing token names and values. Current foundation values in `app/design-system.css` also include max width 1200px, gutter 24px (40px from 768px; 64px from 1200px), section spacing 72px (88px from 768px; 104px from 1200px), and 2px radius. These are **existing code facts only**, not future design decisions.

## Governance for later design work

- First compare an approved mockup/spec with the existing tokens and identify gaps; ask the owner about missing values. Do not silently create, rename, harmonize, or replace tokens.
- Use approved system decisions and existing primitives where they meet the approved design. Keep any scoped additions local until separately approved; no broad CSS rewrite.
- Preserve page-specific scope. Homepage approval does not approve site-wide theme changes, and it does not authorize portal/admin/Trade changes.
- During acceptance, check keyboard/focus, contrast requirements and reduced motion against the approved design and existing behavior. A visual mismatch is not permission to reinterpret the spec.

## Known unresolved items

1. Which design-system file is the owner-approved source of truth for future visual changes? `app/design-system.css` claims centrality, but current homepage CSS declares a local palette.
2. Are existing homepage local styles and their differences intentional or legacy?
3. Which values are approved brand standards versus implementation values from past iterations?

No answer is inferred in this document.
