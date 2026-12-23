import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { load } from "cheerio"

/**
 * Kiểm thử trang chủ redesign 12/2026 (brief: hero → 3 dịch vụ → Vietnam
 * Sourcing → cách làm việc → giới thiệu → liên hệ → footer) và trang
 * /vietnam-sourcing song ngữ.
 * Chạy với server đang mở: `HOME_TEST_BASE_URL=http://127.0.0.1:3000 node scripts/verify-homepage.mjs`
 *
 * Phạm vi: SEO/canonical/hreflang giữ nguyên như trước, bố cục mới, liên kết
 * neo cũ vẫn resolves, biểu mẫu giữ nguyên hợp đồng POST và các quy tắc thiết
 * kế (ảnh nội bộ, không trang trí AI, tôn trọng reduced-motion).
 */

const base = (process.env.HOME_TEST_BASE_URL || "http://127.0.0.1:3000").replace(/\/$/, "")
async function get(url, language) {
  const response = await fetch(`${base}${url}`, { headers: { "accept-language": language } })
  assert.equal(response.status, 200, `${url} should render`)
  return load(await response.text())
}

const vi = await get("/", "vi-VN,vi;q=0.9")
const en = await get("/en", "en-US,en;q=0.9")
const viPrivacy = await get("/privacy", "vi-VN,vi;q=0.9")
const enPrivacy = await get("/en/privacy", "en-US,en;q=0.9")
const viSourcing = await get("/vietnam-sourcing", "vi-VN,vi;q=0.9")
const enSourcing = await get("/en/vietnam-sourcing", "en-US,en;q=0.9")
const fda = await get("/services/fda", "vi-VN,vi;q=0.9")
const site = "https://www.veximglobal.com"

// Keep Vexim's routes and search/social metadata intact.
for (const [page, canonical, locale, htmlLang, image] of [
  [vi, site, "vi_VN", "vi", `${site}/og-image-vi.jpg`],
  [en, `${site}/en`, "en_US", "en", `${site}/og-image.jpg`],
]) {
  assert.equal(page("html").attr("lang"), htmlLang)
  assert.equal(page('link[rel="canonical"]').attr("href"), canonical)
  assert.equal(page('meta[property="og:url"]').attr("content"), canonical)
  assert.equal(page('meta[property="og:locale"]').attr("content"), locale)
  assert.ok(page('head meta[name="description"]').attr("content"))
  assert.equal(page('meta[property="og:image"]').attr("content"), image)
  assert.equal(page('link[rel="manifest"]').length, 0)
  assert.equal(page('script#home-page-schema[type="application/ld+json"]').length, 1)
  assert.equal(page("main").length, 1)
  assert.equal(page('link[rel="alternate"][hreflang="vi"]').attr("href"), site)
  assert.equal(page('link[rel="alternate"][hreflang="en"]').attr("href"), `${site}/en`)
  assert.equal(page('link[rel="alternate"][hreflang="x-default"]').attr("href"), site)
}
assert.equal(viPrivacy("h1").text(), "Quyền riêng tư & yêu cầu liên hệ")
assert.equal(enPrivacy("title").text(), "Privacy & Data Requests | Vexim Global")
assert.equal(viPrivacy('link[rel="canonical"]').attr("href"), `${site}/privacy`)
assert.equal(enPrivacy('link[rel="canonical"]').attr("href"), `${site}/en/privacy`)
assert.equal(fda("html").attr("lang"), "vi")
assert.equal(fda('head meta[name="description"]').length, 1)

for (const [locale, page, expectedHeading] of [
  ["vi", vi, "Tuân thủ xuất khẩu và tìm nguồn cung ứng tại Việt Nam"],
  ["en", en, "Export Compliance & Sourcing Support in Vietnam"],
]) {
  const root = page("[data-vexim-homepage]")
  assert.equal(root.length, 1, `${locale}: homepage wrapper`)
  assert.equal(page("main#main-content").length, 1)
  assert.equal(page("main h1").length, 1)
  assert.equal(page("main h1").text(), expectedHeading)
  assert.doesNotMatch(page("[data-vexim-homepage]").text(), /[—–]/, `${locale}: homepage copy has no long dashes`)

  // Header: dùng chung SiteHeader, không dải utility trên trang chủ.
  assert.equal(page("[data-home-header]").length, 1)
  assert.equal(page("[data-home-utility]").length, 0, "homepage omits the utility strip")
  assert.equal(page("[data-home-main-nav] [data-home-language-switcher]").length, 1, "language switcher sits in the desktop menu")
  assert.equal(page("#home-mobile-nav [data-language-switcher]").length, 1, "language switcher is available in the mobile menu")
  assert.equal(page(`[data-home-main-nav] a[href$="/vietnam-sourcing"]`).length, 1, "nav links to the sourcing page")

  // Hero: ảnh nội dung sản xuất/thực phẩm, chữ dưới bên trái, dải ba dịch vụ.
  assert.equal(page("#hero .vg-hero-image").attr("src"), "/home/hero-food-factory.jpg")
  assert.equal(page("#hero .vg-hero-image").attr("alt"), "")
  assert.equal(page("#hero .vg-hero-index a").length, 3, "hero indexes the three core services")
  assert.deepEqual(
    page("#hero .vg-hero-index a").map((_, el) => page(el).attr("href")).get(),
    ["#service-fda", "#service-gacc", "#service-sourcing"],
  )
  assert.equal(page("#hero .vg-hero-actions a").length, 2, "hero has two CTAs")
  assert.match(page("#hero .vg-hero-actions a").last().attr("href") || "", /\/vietnam-sourcing#sourcing-request$/)

  // Ba dịch vụ: ba dải editorial, có danh mục công việc và CTA riêng.
  assert.equal(page("#services .vg-band").length, 3, "three service bands")
  for (const id of ["service-fda", "service-gacc", "service-sourcing"]) {
    assert.equal(page(`#${id}`).length, 1, `${id} resolves`)
    assert.ok(page(`#${id} .vg-band-items li`).length >= 4, `${id} lists its scope items`)
    assert.ok(page(`#${id} .vg-band-cta`).attr("href"), `${id} has a CTA`)
  }
  assert.equal(page("#services .vg-band img").length, 3)
  assert.equal(page("#services h3").length, 3)
  assert.ok(page("#services .vg-services-more a").length >= 3, "other services remain linked")

  // Vietnam Sourcing: quy trình 4 bước, CTA sang trang chuyên biệt.
  assert.equal(page("#sourcing .vg-steps--grid li").length, 4, "four sourcing workflow steps")
  assert.equal(page("#sourcing .vg-text-cta").attr("href"), `${locale === "en" ? "/en" : ""}/vietnam-sourcing#sourcing-request`)

  // Cách làm việc: bốn bước, không số liệu thống kê trang trí.
  assert.equal(page("#approach .vg-steps li").length, 4, "four working steps")
  assert.equal(page("#approach .vg-proof").length, 0, "no decorative statistics")

  // Giới thiệu: ảnh thật + logo khách hàng thật.
  assert.ok(page("#about .vg-about-statement").text().trim().length > 0)
  assert.equal(page("#about .vg-text-cta").attr("href"), "/gioi-thieu")
  assert.ok(page("#clients .vg-clients-label").text().trim().length > 0)
  assert.ok(page("#clients .vg-clients-list li").length >= 3, "at least three client logos render")

  // Liên hệ: hai luồng khách hàng + biểu mẫu giữ nguyên hợp đồng.
  assert.equal(page("#contact .vg-path").length, 2, "two customer pathways")
  assert.equal(page("#contact form").length, 1)
  assert.ok(page('#contact input[name="company"][required]').length)
  assert.ok(page('#contact input[name="email"][type="email"][required]').length)
  assert.ok(page('#contact select[name="scope"]').length)
  assert.ok(page('#contact textarea[name="markets"][required]').length)
  assert.equal(page("#contact .vg-contact-grid > *").length, 2, "contact details and form stay in two columns")

  // Footer riêng của trang chủ.
  assert.equal(page("footer.vg-footer").length, 1)
  assert.ok(page("footer.vg-footer nav").length >= 3, "footer has navigation columns")

  // Thứ tự hành trình theo brief §5.
  for (const [before, after] of [
    ["#hero", "#services"],
    ["#services", "#sourcing"],
    ["#sourcing", "#approach"],
    ["#approach", "#about"],
    ["#about", "#contact"],
  ]) {
    assert.ok(page(before).index() < page(after).index(), `${before} before ${after}`)
  }

  // Mọi neo cũ và neo mới đều resolves (không có liên kết chết).
  for (const id of [
    "hero", "services", "sourcing", "approach", "about", "contact", "contact-form",
    "clients", "company", "trade", "area-compliance", "area-digital", "website", "seo",
    "service-fda", "service-gacc", "service-sourcing",
  ]) {
    assert.equal(page(`#${id}`).length, 1, `${locale}: #${id} resolves`)
  }

  // Ảnh phải là tài nguyên nội bộ của Vexim.
  for (const image of page("main img").toArray()) {
    const src = page(image).attr("src") || ""
    assert.ok(src.startsWith("/"), `${locale}: image uses a local Vexim asset (${src})`)
  }

  // Không nội dung mẫu, không trang trí kiểu AI.
  assert.doesNotMatch(page("[data-vexim-homepage]").text(), /Consulo|Recurring Earnings|Teba|Marvin Kinney|350\+ Projects Done|Business Consulting/i)
  assert.doesNotMatch(page("[data-vexim-homepage]").text(), /[\u{1F300}-\u{1FAFF}]/u, "no emoji in homepage copy")
}

/* ------------------------------------------------------------------ */
/* Trang Vietnam Sourcing (brief §6)                                   */
/* ------------------------------------------------------------------ */

for (const [locale, page, canonical, h1] of [
  ["vi", viSourcing, `${site}/vietnam-sourcing`, "Tìm nguồn sản phẩm từ Việt Nam với độ tin cậy cao hơn"],
  ["en", enSourcing, `${site}/en/vietnam-sourcing`, "Source Products from Vietnam with Greater Confidence"],
]) {
  assert.equal(page("html").attr("lang"), locale)
  assert.equal(page('link[rel="canonical"]').attr("href"), canonical)
  assert.equal(page('link[rel="alternate"][hreflang="vi"]').attr("href"), `${site}/vietnam-sourcing`)
  assert.equal(page('link[rel="alternate"][hreflang="en"]').attr("href"), `${site}/en/vietnam-sourcing`)
  assert.equal(page('link[rel="alternate"][hreflang="x-default"]').attr("href"), `${site}/vietnam-sourcing`)
  assert.equal(page("main h1").text(), h1)
  assert.equal(page("#sourcing-request").length, 1, `${locale}: request section resolves`)
  const form = page('form[data-testid="sourcing-request-form"]')
  assert.equal(form.length, 1, `${locale}: sourcing form renders`)
  for (const name of ["name", "company", "email", "country", "product"]) {
    assert.ok(form.find(`[name="${name}"]`).is("[required]"), `${locale}: ${name} required`)
  }
  assert.equal(form.find('button[type="submit"]').length, 1)
  assert.equal(page("#faq details").length, 6, `${locale}: six FAQs`)
  assert.equal(page("#categories li").length, 6, `${locale}: six product categories`)
  assert.equal(page("#process .vs-steps li").length, 4, `${locale}: four process steps`)
  assert.doesNotMatch(page("main").text(), /[\u{1F300}-\u{1FAFF}]/u, `${locale}: no emoji`)
  for (const image of page("main img").toArray()) {
    const src = page(image).attr("src") || ""
    assert.ok(src.startsWith("/"), `${locale}: sourcing page uses local assets (${src})`)
  }
}

/* ------------------------------------------------------------------ */
/* Nguồn: biểu mẫu, API thật, CSS thiết kế                            */
/* ------------------------------------------------------------------ */

const css = readFileSync("components/home/homepage/homepage.css", "utf8")
const sourcingCss = readFileSync("components/home/sourcing/vietnam-sourcing.css", "utf8")
const formSource = readFileSync("components/home/consultation-form.tsx", "utf8")
const sourcingFormSource = readFileSync("components/home/sourcing/sourcing-request-form.tsx", "utf8")
const sourcingApiSource = readFileSync("app/api/sourcing-request/route.ts", "utf8")
const defaultsSource = readFileSync("lib/homepage-content-defaults.ts", "utf8")
assert.match(formSource, /fetch\("\/api\/digital-audit"/)
assert.match(sourcingFormSource, /fetch\("\/api\/sourcing-request"/)
assert.match(sourcingApiSource, /getConsultationAdminHTML/, "sourcing requests use the real email pipeline")

// CSS: responsive, reduced-motion, không kính mờ, không bóng đổ trang trí.
for (const sheet of [css, sourcingCss]) {
  assert.match(sheet, /@media \(max-width/);
  assert.doesNotMatch(sheet, /backdrop-filter/, "no glassmorphism");
  assert.doesNotMatch(sheet, /box-shadow:\s*0/, "no decorative shadows");
  assert.doesNotMatch(sheet, /border-radius:\s*(1[0-9]|[2-9][0-9])px/, "no oversized rounding");
}
assert.match(css, /prefers-reduced-motion/)
assert.match(css, /\.vg-hero-index/, "hero indexes the services")
assert.match(css, /\.vg-band/, "service bands exist")

// Nội dung thương mại tập trung một nguồn (fallback được quản lý tập trung).
assert.match(defaultsSource, /DEFAULT_HOME_CONTENT/)
assert.match(defaultsSource, /sanitizeHomeContent/)
assert.match(defaultsSource, /sectionOrder/)
assert.match(defaultsSource, /LEGACY_FIELD_ALIASES|areasTitle", \["areasTitle", "serviceTitle"\]/)

// Component trang chủ mới thay thế hoàn toàn composition cũ.
const homepageSource = readFileSync("components/home/homepage/index.tsx", "utf8")
assert.match(homepageSource, /HomepageFooter/)
assert.doesNotMatch(homepageSource, /VeximComplianceHome/)

console.log(
  "Homepage verification passed: brief IA homepage (services, sourcing, approach, about, contact), bilingual /vietnam-sourcing with real form endpoint, preserved SEO/anchors and design-system rules.",
)
