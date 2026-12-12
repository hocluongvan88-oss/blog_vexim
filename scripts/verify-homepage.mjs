import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { load } from "cheerio";

/**
 * Kiểm thử trang chủ sau redesign (Multi-business Corporate homepage).
 * Chạy với server đang mở: `HOME_TEST_BASE_URL=http://127.0.0.1:3000 node scripts/verify-homepage.mjs`
 *
 * Phạm vi: SEO/canonical/hreflang giữ nguyên như trước, bố cục mới
 * (hero → khách hàng → ba lĩnh vực → cách làm việc → kiến thức → liên hệ →
 * footer), liên kết neo cũ vẫn resolves và các quy tắc thiết kế (ảnh nội bộ,
 * không trang trí AI, tôn trọng reduced-motion).
 */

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
  const root = page("[data-vexim-homepage]");
  assert.equal(root.length, 1, `${locale}: homepage wrapper`);
  assert.equal(page("main#main-content").length, 1);
  assert.equal(page("main h1").length, 1);
  assert.equal(page("main h1").text(), expectedHeading);
  assert.doesNotMatch(page("[data-vexim-homepage]").text(), /[—–]/, `${locale}: homepage copy has no long dashes`);

  // Header: dùng chung SiteHeader, không dải utility trên trang chủ.
  assert.equal(page("[data-home-header]").length, 1);
  assert.equal(page("[data-home-utility]").length, 0, "homepage omits the utility strip");
  assert.equal(page("[data-home-main-nav] [data-home-language-switcher]").length, 1, "language switcher sits in the desktop menu");
  assert.equal(page("#home-mobile-nav [data-language-switcher]").length, 1, "language switcher is available in the mobile menu");

  // Hero: ảnh tràn chiều rộng, chữ dưới bên trái, dải ba lĩnh vực ở đáy.
  assert.equal(page("#company .vg-hero-image").attr("src"), "/home/hero-terminal-bluehour.jpg");
  assert.equal(page("#company .vg-hero-image").attr("alt"), "");
  assert.equal(page("#company .vg-hero-index a").length, 3, "hero indexes the three business areas");
  assert.equal(page("#company .vg-hero-actions a").length >= 2, true, "hero has a primary CTA and a consultation link");

  // Dải khách hàng: nhãn + logo, không heading H2.
  assert.ok(page("#clients .vg-clients-label").text().trim().length > 0);
  assert.ok(page("#clients .vg-clients-list li").length >= 3, "at least three client logos render");
  assert.equal(page("#clients h2").length, 0);

  // Ba lĩnh vực: ba dải editorial với id neo quen thuộc.
  assert.equal(page("#services .vg-band").length, 3, "three business-area bands");
  for (const id of ["area-compliance", "trade", "area-digital"]) {
    assert.equal(page(`#${id}`).length, 1, `${id} resolves`);
  }
  assert.equal(page("#area-digital #website").length, 1, "legacy /#website anchor resolves");
  assert.equal(page("#area-digital #seo").length, 1, "legacy /#seo anchor resolves");
  assert.equal(page("#services .vg-band-links a").length >= 6, true, "compliance and trade bands list real service links");
  assert.equal(page("#services .vg-band img").length, 3);
  assert.equal(page("#services h3").length, 3);

  // Khối cách làm việc.
  assert.equal(page("#approach .vg-proof strong").text(), "500+");
  assert.equal(page("#approach .vg-steps li").length, 4, "four working steps");
  assert.equal(page("#approach .vg-scope li").length >= 5, true, "scope list renders");

  // Thứ tự hành trình: hero → khách hàng → lĩnh vực → cách làm việc → kiến thức → liên hệ.
  assert.ok(page("#company").index() < page("#clients").index(), "hero before client strip");
  assert.ok(page("#clients").index() < page("#services").index(), "client strip before business areas");
  assert.ok(page("#services").index() < page("#approach").index(), "business areas before approach");
  assert.ok(page("#approach").index() < page("#insights").index(), "approach before insights");
  assert.ok(page("#insights").index() < page("#contact").index(), "insights before contact");

  // Kiến thức: bài thật từ blog, không phải link danh mục.
  assert.ok(page("#insights .vg-insights-grid li").length <= 4, "homepage loads up to four recent published articles");
  assert.equal(page("#insights a[href^='/blog/category/']").length, 0, "homepage cards link to articles, not categories");
  for (const item of page("#insights .vg-insights-grid li").toArray()) {
    assert.match(page(item).find("h3 a").first().attr("href") || "", /^\/blog\/[^/]+$/);
    assert.ok(page(item).find("h3").text().trim(), "article has a real title");
  }
  assert.equal(page("#insights .vg-insights-head > *").length, 2, "insights title block and blog link");
  assert.equal(page("#insights .vg-text-cta").attr("href"), "/blog");

  // Liên hệ: thông tin thật + biểu mẫu tư vấn giữ nguyên hợp đồng.
  assert.equal(page("#contact .vg-contact-grid > *").length, 2, "contact details and form stay in two columns");
  assert.equal(page("#contact form").length, 1);
  assert.ok(page('#contact input[name="company"][required]').length);
  assert.ok(page('#contact input[name="email"][type="email"][required]').length);
  assert.ok(page('#contact select[name="scope"]').length);
  assert.ok(page('#contact textarea[name="markets"][required]').length);

  // Footer riêng của trang chủ.
  assert.equal(page("footer.vg-footer").length, 1);
  assert.ok(page("footer.vg-footer nav").length >= 3, "footer has navigation columns");

  // Mọi neo cũ của trang chủ vẫn resolves.
  for (const id of ["clients", "company", "services", "trade", "approach", "insights", "contact", "website", "seo"]) {
    assert.equal(page(`#${id}`).length, 1, `${locale}: #${id} resolves`);
  }

  // Ảnh phải là tài nguyên nội bộ của Vexim.
  for (const image of page("main img").toArray()) {
    const src = page(image).attr("src") || "";
    assert.ok(src.startsWith("/"), `${locale}: image uses a local Vexim asset (${src})`);
  }

  // Không nội dung mẫu, không trang trí kiểu AI.
  assert.doesNotMatch(page("[data-vexim-homepage]").text(), /Consulo|Recurring Earnings|Teba|Marvin Kinney|350\+ Projects Done|Business Consulting/i);
  assert.doesNotMatch(page("[data-vexim-homepage]").text(), /[\u{1F300}-\u{1FAFF}]/u, "no emoji in homepage copy");
}

// ------------------------------------------------------------------ */
/* Nguồn: biểu mẫu, bài viết, CSS thiết kế                            */
/* ------------------------------------------------------------------ */

const css = readFileSync("components/home/homepage/homepage.css", "utf8");
const formSource = readFileSync("components/home/consultation-form.tsx", "utf8");
const homepageArticlesSource = readFileSync("lib/homepage-articles.ts", "utf8");
const defaultsSource = readFileSync("lib/homepage-content-defaults.ts", "utf8");
assert.match(formSource, /fetch\("\/api\/digital-audit"/);
assert.match(homepageArticlesSource, /\.limit\(4\)/);

// CSS: responsive, reduced-motion, không kính mờ, không bóng đổ trang trí.
assert.match(css, /@media \(max-width: 767px\)/);
assert.match(css, /prefers-reduced-motion/);
assert.doesNotMatch(css, /backdrop-filter/, "no glassmorphism");
assert.doesNotMatch(css, /box-shadow:\s*0/, "no decorative shadows");
assert.doesNotMatch(css, /border-radius:\s*(1[0-9]|[2-9][0-9])px/, "no oversized rounding");
assert.match(css, /\.vg-hero-index/, "hero indexes the three areas");
assert.match(css, /\.vg-band/, "business-area bands exist");

// Nội dung thương mại tập trung một nguồn (fallback được quản lý tập trung).
assert.match(defaultsSource, /DEFAULT_HOME_CONTENT/);
assert.match(defaultsSource, /sanitizeHomeContent/);
assert.match(defaultsSource, /sectionOrder/);
assert.match(defaultsSource, /LEGACY_FIELD_ALIASES|areasTitle", \["areasTitle", "serviceTitle"\]/);

// Component trang chủ mới thay thế hoàn toàn composition cũ.
const homepageSource = readFileSync("components/home/homepage/index.tsx", "utf8");
assert.match(homepageSource, /HomepageFooter/);
assert.doesNotMatch(homepageSource, /VeximComplianceHome/);

console.log("Homepage verification passed: new multi-business homepage, preserved SEO/anchors/form, local imagery and design-system rules.");
