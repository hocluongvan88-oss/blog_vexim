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
  assert.equal(page("#company .vc-hero-image").attr("src"), "/home/vexim-home-hero.jpg");
  assert.ok(page("#company").index() < page("#clients").index(), "the full-width photo hero appears before the client ticker");
  assert.equal(page("#clients img").length, 10, "five genuine client logos loop in the ticker");
  assert.equal(page("#clients").text().trim(), "", "the client ticker contains logos only, without a heading");
  assert.doesNotMatch(page("#clients").text(), /Doanh nghiệp đã làm việc cùng Vexim Global|Businesses that have worked with Vexim Global/);
  assert.equal(page("#services .vc-service-card").length, 6);
  assert.equal(page("#services .vc-service-dots button").length, 6);
  assert.equal(page("#trade .vc-trade-image img").length, 1);
  assert.equal(page("#projects").length, 0, "homepage project section is intentionally removed");
  assert.doesNotMatch(page(".vexim-consulo-home").text(), /Dự án tiêu biểu|A completed case|Libra Việt Nam|Libra Vietnam/i);
  const approachHref = locale === "en" ? "/en#approach" : "/#approach";
  assert.ok(page(`a[href="${approachHref}"]`).text().includes(locale === "en" ? "How we work" : "Cách làm việc"));
  assert.equal(page(".vc-proof-stat strong").text(), "500+");
  assert.equal(page(".vc-proof-copy > ol > li").length, 4);
  assert.equal(page("#insights .vc-blog-card").length, 3);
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
assert.match(formSource, /fetch\("\/api\/digital-audit"/);
assert.match(css, /@media \(max-width: 767px\)/);
assert.match(css, /prefers-reduced-motion/);
assert.match(css, /\.vc-service-card/);
assert.match(css, /backdrop-filter: blur/);
console.log("Homepage verification passed: Consulo index-3 composition with Vexim content/assets, preserved SEO and the existing enquiry form.");
