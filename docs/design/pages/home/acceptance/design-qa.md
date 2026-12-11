# Homepage Design QA & screenshot workflow

**Status: `REFERENCE` — proposed verification procedure.** This does not approve any visual design. Run only after the exact `/` + `/en` design artifact is `APPROVED`. Compare to approved mockups, not to this site's current appearance.

## Required capture matrix

For each locale (`/`, `/en`) and viewport width:

| Class | CSS viewport width | Typical height (suggested, not a design token) |
|---|---:|---:|
| Desktop | 1440px | 1000px |
| Desktop | 1280px | 900px |
| Tablet | 768px | 1024px |
| Mobile | 390px | 844px |

Capture **one full-page screenshot and one screenshot of every visible homepage section** at each width. Current sections to capture individually: header, hero (`#company`), client marks (`#clients`), services (`#services`), Vexim Trade feature (`#trade`), approach/proof (`#approach`), published insights (`#insights`), contact/form (`#contact`), footer. Also capture expanded/open states for mobile navigation, desktop service navigation if applicable, service gallery active states/dots, and form loading/success/error states (mock API in local test only). Keep section IDs synced with approved design and current DOM; do not restore a historical `#projects` block just because an old proposal describes it.

Full-page captures at mobile can be very tall; preserve original scale and do not resize/crop before review. Full-page and section-only screenshots answer different questions and both are mandatory.

## Safe local setup

1. Use a local build/preview with appropriate non-production test configuration and dummy form endpoint behavior. Do not submit test data to a live inbox or production CMS.
2. Start with project checks: `npm run build`, then the locally hosted app and `npm run test:homepage` (with `HOME_TEST_BASE_URL` set to the local origin). See package/project scripts for exact start requirements.
3. `puppeteer-core` is already used by repository browser checks; the browser executable is supplied as `BROWSER_EXECUTABLE_PATH` in this environment. `scripts/verify-homepage.mjs` checks HTML/behavior but is not itself a screenshot-matrix runner. There is currently no dedicated homepage capture script.
4. If implementing a capture runner, reuse `puppeteer-core`, accept a local base URL and output directory, set `viewport` to each width/height above, and write PNGs to `artifacts/design-qa/home/{locale}/{width}/`. Do not add a new browser dependency without need/approval.
5. Before capture wait for `document.fonts.ready`, network idle (with a bounded timeout for analytics), local images to finish, and any carousel/menu to settle. Disable or freeze only non-essential animation in the QA harness; record any intervention. Do not inject CSS that hides overflows or “fixes” the visual output.

Example browser automation shape (illustrative, not yet a checked-in script):

```js
const widths = [
  { width: 1440, height: 1000 },
  { width: 1280, height: 900 },
  { width: 768, height: 1024 },
  { width: 390, height: 844 },
];
for (const locale of ["vi", "en"]) {
  const route = locale === "vi" ? "/" : "/en";
  for (const viewport of widths) {
    await page.setViewport(viewport);
    await page.goto(`${baseUrl}${route}`, { waitUntil: "networkidle2" });
    await page.evaluate(() => document.fonts.ready);
    // Capture fullPage: true, then each approved/current section element.
  }
}
```

The example omits output naming, browser lifecycle and error handling; it is a recipe, not an existing executable test. Use existing `puppeteer-core` conventions and avoid committing captures unless the owner wants them in Git.

## Screenshot naming / evidence

Suggested stable names:

```text
artifacts/design-qa/home/vi/1440/full.png
artifacts/design-qa/home/vi/1440/01-header.png
artifacts/design-qa/home/vi/1440/02-hero.png
...
artifacts/design-qa/home/en/390/full.png
artifacts/design-qa/home/en/390/01-header.png
...
```

Store review-only captures outside public assets and mark them by commit, spec revision, capture time, locale and viewport. Use a protected/private review channel for production screenshots. Do not store customer form submissions or personal information in screenshots/artifacts. Do not put browser profiles, cookies, secrets or generated build output into Git.

## Review checklist for every run

- [ ] Correct approved artifact revision and exact route/locale scope recorded.
- [ ] Both VI and EN capture sets exist: 1440, 1280, 768 and 390; full page + each section.
- [ ] No horizontal overflow, clipped text, overlap, broken image, missing font, unexpected layout shift or sticky obstruction at any target size.
- [ ] Header, mobile navigation, language switch, keyboard focus and skip link work; focus is visible.
- [ ] Every CTA/link leads to the existing intended route or external destination; anchors still resolve.
- [ ] Service gallery touch/keyboard controls and active indication work; reduced-motion preference is respected.
- [ ] Form required/optional fields, validation, busy, success, error and fallback are checked against an isolated local mock; no request was sent to production.
- [ ] Published article links are real; no placeholder customer/case claims or unverified image shown as real evidence.
- [ ] Contrast, reading order, labels, alt text, keyboard use, zoom and screen-reader semantics are checked against requirements.
- [ ] `npm run test:homepage` and relevant project checks pass; exceptions are recorded with evidence.
- [ ] Side-by-side review performed against the approved design at the same CSS viewport, scale and content state.
- [ ] Owner records accepted/rejected findings; unresolved findings block acceptance and production deployment.

## Result record template

For each run record: date/time and reviewer; branch + commit; approved artifact path/revision; runtime URL/config (without secrets); browser/version; exact locale and CSS viewport; screenshot output paths; test commands/results; deviations and issue IDs; decision (`PASS`, `FAIL`, or `BLOCKED`); owner acceptance. `PASS` means criteria met; it does not itself authorize production deployment. Merge/deploy remains blocked until owner acceptance.
