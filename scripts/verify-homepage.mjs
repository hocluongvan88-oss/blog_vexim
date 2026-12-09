import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { load } from "cheerio";

const base = (process.env.HOME_TEST_BASE_URL || "http://127.0.0.1:3000").replace(/\/$/, "");
async function get(url, language) {
  const response = await fetch(`${base}${url}`, { headers: { "accept-language": language } });
  assert.equal(response.status, 200, `${url} should render`);
  return load(await response.text());
}

const vi = await get("/", "vi-VN,vi;q=0.9");
const en = await get("/en", "en-US,en;q=0.9");
const viPrivacy = await get("/privacy", "vi-VN,vi;q=0.9");
const enPrivacy = await get("/en/privacy", "en-US,en;q=0.9");
const fda = await get("/services/fda", "vi-VN,vi;q=0.9");
const site = "https://www.veximglobal.com";

// Keep Vexim's routes and search/social metadata intact.
for (const [page, canonical, locale, htmlLang, image] of [
  [vi, site, "vi_VN", "vi", `${site}/og-image-vi.jpg`],
  [en, `${site}/en`, "en_US", "en", `${site}/og-image.jpg`],
]) {
  assert.equal(page("html").attr("lang"), htmlLang);
  assert.equal(page('link[rel="canonical"]').attr("href"), canonical);
  assert.equal(page('meta[property="og:url"]').attr("content"), canonical);
  assert.equal(page('meta[property="og:locale"]').attr("content"), locale);
  assert.ok(page('head meta[name="description"]').attr("content"));
  assert.equal(page('meta[property="og:image"]').attr("content"), image);
  assert.equal(page('link[rel="manifest"]').length, 0);
  assert.equal(page('script#home-page-schema[type="application/ld+json"]').length, 1);
  assert.equal(page("main").length, 1);
  assert.equal(page('link[rel="alternate"][hreflang="vi"]').attr("href"), site);
  assert.equal(page('link[rel="alternate"][hreflang="en"]').attr("href"), `${site}/en`);
  assert.equal(page('link[rel="alternate"][hreflang="x-default"]').attr("href"), site);
}
assert.equal(viPrivacy("h1").text(), "Quyền riêng tư & yêu cầu liên hệ");
assert.equal(enPrivacy("title").text(), "Privacy & Data Requests | Vexim Global");
assert.equal(viPrivacy('link[rel="canonical"]').attr("href"), `${site}/privacy`);
assert.equal(enPrivacy('link[rel="canonical"]').attr("href"), `${site}/en/privacy`);
assert.equal(fda("html").attr("lang"), "vi");
assert.equal(fda('head meta[name="description"]').length, 1);

for (const [locale, page, expectedHeading] of [
  ["vi", vi, "Tuân thủ xuất khẩu và phát triển thị trường quốc tế"],
  ["en", en, "Export compliance and international market development"],
]) {
  const root = page(".vexim-consulo-home");
  assert.equal(root.length, 1, `${locale}: homepage wrapper`);
  assert.equal(page("main#main-content").length, 1);
  assert.equal(page("main h1").length, 1);
  assert.equal(page("main h1").text(), expectedHeading);
  assert.doesNotMatch(page(".vexim-consulo-home").text(), /[—–]/, `${locale}: homepage copy has no long dashes`);
  assert.equal(page("[data-home-header]").length, 1);
  assert.equal(page("[data-home-utility]").length, 0, "homepage omits the utility strip");
  assert.equal(page("[data-home-main-nav] [data-home-language-switcher]").length, 1, "language switcher sits in the desktop menu");
  assert.equal(page("#home-mobile-nav [data-language-switcher]").length, 1, "language switcher is available in the mobile menu");
  assert.equal(page("#company .vc-hero-eyebrow").length, 0, "hero has no eyebrow label");
  assert.doesNotMatch(page("#company").text(), /Về Vexim Global|About Vexim Global/);
  assert.equal(page("#company .vc-hero-image").attr("src"), "/home/vexim-home-hero.jpg");
  assert.ok(page("#company").index() < page("#clients").index(), "the full-width photo hero appears before the client ticker");
  assert.equal(page("#clients img").length, 10, "five genuine client logos loop in the ticker");
  assert.equal(page("#clients").text().trim(), "", "the client ticker contains logos only, without a heading");
  assert.doesNotMatch(page("#clients").text(), /Doanh nghiệp đã làm việc cùng Vexim Global|Businesses that have worked with Vexim Global/);
  assert.equal(page("#services .vc-service-card").length, 6);
  assert.equal(page("#services .vc-service-dots button").length, 6);
  assert.equal(page("#trade .vc-trade-node").length, 3, "trade section visualizes the supplier to buyer flow");
  assert.equal(page("#trade .vc-trade-flow-arrow").length, 2);
  assert.equal(page("#trade .vc-trade-image").length, 0, "trade section uses a diagram instead of the marketplace screenshot");
  assert.equal(page("#projects").length, 0, "homepage project section is intentionally removed");
  assert.doesNotMatch(page(".vexim-consulo-home").text(), /Dự án tiêu biểu|A completed case|Libra Việt Nam|Libra Vietnam/i);
  const approachHref = locale === "en" ? "/en#approach" : "/#approach";
  assert.ok(page(`a[href="${approachHref}"]`).text().includes(locale === "en" ? "How we work" : "Cách làm việc"));
  assert.equal(page(".vc-proof-stat strong").text(), "500+");
  assert.equal(page(".vc-proof-copy > ol > li").length, 4);
  assert.ok(page("#insights .vc-blog-card").length <= 4, "homepage loads up to four recent published articles");
  assert.equal(page("#insights a[href^='/blog/category/']").length, 0, "homepage cards link to articles, not categories");
  for (const card of page("#insights .vc-blog-card").toArray()) {
    assert.match(page(card).find("a").first().attr("href") || "", /^\/blog\/[^/]+$/);
    assert.ok(page(card).find("h3").text().trim(), "article card has a real title");
  }
  assert.equal(page("#insights .vc-insights-heading > *").length, 3, "insights title, description and blog link have separate layout slots");
  assert.equal(page("#insights .vc-insights-cta").attr("href"), "/blog");
  assert.equal(page("#services .vc-services-heading > *").length, 2, "services heading stacks title and description flush in one column");
  assert.equal(page("#services .vc-services-cta").length, 0, "services section omits the extra all-services CTA");
  assert.equal(page("#approach .vc-proof-grid > .vc-proof-stat").length, 1, "approach proof image stays in the first column");
  assert.equal(page("#approach .vc-proof-grid > .vc-proof-copy > .vc-approach-heading").length, 1, "approach heading stays in the second column with the process");
  assert.equal(page("#approach .vc-approach-heading > *").length, 3, "approach eyebrow, title and description stack above the process");
  assert.equal(page("#trade .vc-trade-grid > *").length, 2, "trade section retains its two-column text and diagram layout");
  assert.equal(page("#trade .vc-trade-heading > *").length, 4, "trade title, description and actions stay grouped in the text column");
  assert.equal(page("#contact .vc-contact-grid > *").length, 2, "contact details and form return to a two-column layout");
  assert.equal(page("#contact .vc-contact-details > .vc-contact-heading").length, 1, "contact heading stays with contact details in the left column");
  assert.equal(page("#contact .vc-contact-details > dl").length, 1, "contact details stay below the heading in the left column");
  assert.equal(page("#contact form").length, 1);
  assert.ok(page('#contact input[name="company"][required]').length);
  assert.ok(page('#contact input[name="email"][type="email"][required]').length);
  assert.ok(page('#contact select[name="scope"]').length);
  assert.ok(page('#contact textarea[name="markets"][required]').length);
  assert.doesNotMatch(page(".vexim-consulo-home").text(), /Consulo|Recurring Earnings|Teba|Marvin Kinney|Charlize Theron|350\+ Projects Done|Business Consulting/i);
  for (const id of ["clients", "company", "services", "trade", "approach", "insights", "contact", "website", "seo"]) {
    assert.equal(page(`#${id}`).length, 1, `${locale}: #${id} resolves`);
  }
  for (const image of page("main img").toArray()) {
    const src = page(image).attr("src") || "";
    assert.ok(src.startsWith("/"), `${locale}: image uses a local Vexim asset (${src})`);
  }
}

const css = readFileSync("components/home/vexim-compliance-home.css", "utf8");
const formSource = readFileSync("components/home/consultation-form.tsx", "utf8");
const homepageArticlesSource = readFileSync("lib/homepage-articles.ts", "utf8");
assert.match(formSource, /fetch\("\/api\/digital-audit"/);
assert.match(css, /@media \(max-width: 767px\)/);
assert.match(css, /prefers-reduced-motion/);
assert.match(css, /\.vc-service-card/);
assert.match(homepageArticlesSource, /\.limit\(4\)/);
assert.match(css, /\.vc-blog-card:nth-child\(n\+4\) \{ display: none; \}/);
assert.match(css, /\.vc-blog-card:nth-child\(4\) \{ display: block; \}/);
assert.match(css, /\.vc-services-heading \{ display: flex; flex-direction: column;/);
assert.match(css, /\.vc-approach-heading \{ display: flex; flex-direction: column;/);
assert.match(css, /\.vc-insights-heading \{ display: flex; flex-direction: column;/);
assert.match(css, /\.vc-insights-heading h2 \{ max-width: none; width: 100%;/);
assert.match(css, /\.vc-services-heading h2 \{ width: 100%;/);
assert.match(css, /\.vc-services-lead \{ width: 100%; max-width: none;/);
assert.match(css, /\.vc-approach-heading h2 \{ max-width: none; width: 100%;.*text-wrap: initial;/);
assert.match(css, /\.vc-trade-visual \{ min-width: 0; margin: 0; padding: 0; \}/);
assert.match(css, /\.vc-trade-node-featured \.vc-trade-node-icon/);
assert.doesNotMatch(css, /\.vc-trade-node \{[^}]*border:/);
assert.match(css, /--vc-accent: #55718d;/);
assert.match(css, /--vc-soft: #ffffff;/);
assert.match(css, /\.vc-trade \{ color: var\(--vc-ink\); background: #fff; \}/);
assert.match(css, /\.vc-contact \{ color: var\(--vc-ink\); background: var\(--vc-soft\); \}/);
assert.match(css, /\.vc-trade-grid \{ display: grid; grid-template-columns: minmax\(0,\.9fr\) minmax\(0,1\.1fr\);/);
assert.match(css, /\.vc-trade h2 \{ width: 100%;/);
assert.match(css, /\.vc-hero h1 \{ width: 100%;/);
assert.match(css, /backdrop-filter: blur/);
console.log("Homepage verification passed: Consulo index-3 composition with Vexim content/assets, preserved SEO and the existing enquiry form.");
