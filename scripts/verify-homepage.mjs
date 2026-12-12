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

for (const [locale, page, heading] of [
  ["vi", vi, "Tuân thủ xuất khẩu và phát triển thị trường quốc tế"],
  ["en", en, "Export compliance and international market development"],
]) {
  assert.equal(page(".rv-home").length, 1, `${locale}: new homepage root`);
  assert.equal(page("main#main-content").length, 1);
  assert.equal(page("main h1").length, 1);
  assert.equal(page("main h1").text(), heading);
  assert.equal(page("header.rv-header").length, 1);
  assert.equal(page(".rv-nav a").length, 6, "header contains only the six approved navigation destinations");
  assert.equal(page(".rv-mobile-menu").length, 1, "mobile navigation remains available");
  assert.equal(page(".rv-locale a").length, 2, "header exposes VI and EN routes");
  assert.equal(page("#services .rv-pillar").length, 3, "three commercial pillars are peers");
  assert.equal(page("#services .rv-pillar").eq(0).find("h3").text(), locale === "en" ? "Export compliance" : "Tuân thủ xuất khẩu");
  assert.equal(page("#services .rv-pillar").eq(1).find("h3").text(), locale === "en" ? "B2B trade marketplace" : "Sàn giao thương B2B");
  assert.equal(page("#services .rv-pillar").eq(2).find("h3").text(), locale === "en" ? "Business websites" : "Website doanh nghiệp");
  assert.equal(page("#services .rv-pillar").eq(0).find(".rv-pillar-links li").length, 7, "regulatory service links stay nested under the export compliance pillar");
  assert.equal(page("#services .rv-pillar").eq(2).find(".rv-pillar-features li").length, 5, "website solutions stay nested under the website pillar");
  assert.equal(page("#clients .rv-client-logos img").length, 5, "client logo list comes from the existing repository assets");
  assert.equal(page("#expertise .rv-expertise-copy li").length, 3);
  assert.equal(page("#process .rv-process-list li").length, 4);
  assert.equal(page("#projects").length, 0, "unpopulated projects section is hidden");
  assert.equal(page("#testimonials").length, 0, "unpopulated testimonials section is hidden");
  assert.equal(page("#contact form").length, 1, "existing consultation intake remains present");
  assert.ok(page('#contact input[name="company"][required]').length);
  assert.ok(page('#contact input[name="email"][type="email"][required]').length);
  assert.ok(page('#contact select[name="scope"]').length);
  assert.ok(page('#contact textarea[name="markets"][required]').length);
  assert.ok(page("footer.rv-footer").length, "homepage footer is rendered");
  assert.ok(page(".rv-footer a[href='/privacy'], .rv-footer a[href='/en/privacy']").length);
  assert.doesNotMatch(page(".rv-home").text(), /Rovix|Consulo|Business Consulting|Recurring Earnings|Marvin Kinney|Jonathan William|95%|100%|Google Rating/i);
  assert.doesNotMatch(page(".rv-home").text(), /[—–✨⭐]/, "homepage does not contain long-dash or decorative emoji copy");
  for (const href of ["#contact", "#services", "#website-pillar"]) assert.ok(page(`a[href="${href}"]`).length > 0, `${locale}: ${href} anchor has a target`);
  for (const image of page(".rv-home img").toArray()) {
    const src = page(image).attr("src") || "";
    assert.ok(src.startsWith("/") || src.startsWith("https://"), `${locale}: image URL is safe and explicit (${src})`);
    assert.ok(page(image).attr("alt") !== undefined, `${locale}: image includes an alt attribute (${src})`);
  }
}

const css = readFileSync("components/home/vexim-compliance-home.css", "utf8");
assert.match(css, /@media \(max-width: 1120px\)/);
assert.match(css, /@media \(max-width: 920px\)/);
assert.match(css, /@media \(max-width: 680px\)/);
assert.match(css, /@media \(max-width: 380px\)/);
assert.match(css, /prefers-reduced-motion/);
assert.doesNotMatch(css, /backdrop-filter:\s*blur/);

const cmsDefaults = readFileSync("lib/homepage-content-defaults.ts", "utf8");
const cmsApi = readFileSync("app/api/admin/homepage-content/route.ts", "utf8");
const admin = readFileSync("app/(site)/admin/(dashboard)/homepage/page.tsx", "utf8");
const homepageComponent = readFileSync("components/home/vexim-compliance-home.tsx", "utf8");
assert.match(cmsDefaults, /HOME_CONTENT_FIELDS:[\s\S]*?heroTitle[\s\S]*?knowledgeLead/);
assert.match(cmsDefaults, /normalizeHomepageContent/);
assert.match(cmsApi, /sections:\s*\{\s*\.\.\.oldSections,\s*\.\.\.submittedSections\s*\}/);
assert.match(cmsApi, /revalidatePath\("\/", "page"\)/);
assert.match(cmsApi, /revalidatePath\("\/en", "page"\)/);
assert.match(admin, /Hiển thị section/);
assert.match(admin, /Đường dẫn hình ảnh/);
assert.match(admin, /Thêm dự án thực tế/);
assert.match(admin, /Thêm phản hồi được phép sử dụng/);
assert.match(admin, /Liên kết dịch vụ con/);
assert.match(admin, /Thêm liên kết dịch vụ/);
assert.match(homepageComponent, /ConsultationDialog defaultService/);
assert.match(homepageComponent, /rv-pillar-links/);
assert.match(admin, /SEO title/);

console.log("Homepage verification passed: bilingual Vexim homepage structure, three pillars, real-only optional data, preserved SEO/routes/form and CMS controls.");
