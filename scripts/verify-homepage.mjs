import assert from "node:assert/strict";
import { readFileSync, mkdirSync } from "node:fs";
import path from "node:path";
import { load } from "cheerio";

const base = (
  process.env.HOME_TEST_BASE_URL || "http://127.0.0.1:3000"
).replace(/\/$/, "");
const get = async (url, language = "vi-VN,vi;q=0.9") => {
  const response = await fetch(`${base}${url}`, {
    headers: { "accept-language": language },
  });
  assert.equal(response.status, 200, url);
  return load(await response.text());
};

const viHome = await get("/");
const home = await get("/en", "en-US,en;q=0.9");
const viPrivacy = await get("/privacy");
const privacy = await get("/en/privacy", "en-US,en;q=0.9");
const fda = await get("/services/fda");
const heading = "Export compliance and international market development";
const viHeading = "Tuân thủ xuất khẩu và phát triển thị trường quốc tế";
const siteUrl = "https://www.veximglobal.com";
assert.equal(home("html").attr("lang"), "en");
assert.equal(home("main").first().attr("lang"), "en");
assert.equal(home("h1").text(), heading);
assert.equal(home("h1").length, 1);
assert.equal(
  home("main header, main footer").length,
  0,
  "Global landmarks should sit outside <main>",
);
assert.equal(
  home('head link[rel="canonical"]').attr("href"),
  "https://www.veximglobal.com/en",
);
assert.ok(
  home('head meta[name="description"]')
    .attr("content")
    ?.includes("FDA"),
  "EN description states the compliance work first",
);
assert.equal(home('body meta[name="description"]').length, 0);
assert.ok(
  home('head link[rel="preload"][as="font"]').length <= 4,
  "Only the self-hosted body face is preloaded; no optional display face",
);
assert.equal(
  home('head link[rel="manifest"]').length,
  0,
  "The public homepage is not the admin PWA",
);
assert.equal(
  home('meta[property="og:url"]').attr("content"),
  "https://www.veximglobal.com/en",
);
assert.equal(home('meta[property="og:locale"]').attr("content"), "en_US");
assert.equal(
  home('meta[property="og:image"]').attr("content"),
  "https://www.veximglobal.com/og-image.jpg",
);
assert.equal(privacy("html").attr("lang"), "en");
assert.equal(privacy('head link[rel="manifest"]').length, 0);
assert.equal(viHome("html").attr("lang"), "vi");
assert.equal(viHome("main").first().attr("lang"), "vi");
assert.equal(viHome("h1").text(), viHeading);
assert.equal(viHome("h1").length, 1);
assert.equal(viHome('head link[rel="canonical"]').attr("href"), siteUrl);
assert.equal(viHome('meta[property="og:locale"]').attr("content"), "vi_VN");
assert.equal(
  viHome('meta[property="og:image"]').attr("content"),
  `${siteUrl}/og-image-vi.jpg`,
);
assert.equal(viHome('head link[rel="manifest"]').length, 0);
assert.equal(viPrivacy("html").attr("lang"), "vi");
assert.equal(viPrivacy("main").attr("lang"), "vi");
assert.equal(viPrivacy("h1").text(), "Quyền riêng tư & yêu cầu liên hệ");
assert.equal(
  viPrivacy('head link[rel="canonical"]').attr("href"),
  `${siteUrl}/privacy`,
);
assert.equal(
  privacy('head link[rel="canonical"]').attr("href"),
  `${siteUrl}/en/privacy`,
);
assert.equal(privacy("title").text(), "Privacy & Data Requests | Vexim Global");
assert.equal(
  viPrivacy("title").text(),
  "Quyền riêng tư & Yêu cầu dữ liệu | Vexim Global",
);
// Tiếng Việt là mặc định ở URL gốc; /en là bản tiếng Anh. x-default trỏ về
// bản tiếng Việt vì đó là ngôn ngữ mặc định của site.
for (const [english, vietnamese, path] of [
  [home, viHome, ""],
  [privacy, viPrivacy, "/privacy"],
]) {
  for (const document of [english, vietnamese]) {
    assert.equal(
      document('link[rel="alternate"][hreflang="en"]').attr("href"),
      `${siteUrl}/en${path}`,
    );
    assert.equal(
      document('link[rel="alternate"][hreflang="vi"]').attr("href"),
      `${siteUrl}${path}`,
    );
    assert.equal(
      document('link[rel="alternate"][hreflang="x-default"]').attr("href"),
      `${siteUrl}${path}`,
    );
  }
}
assert.equal(fda("html").attr("lang"), "vi");
assert.equal(home("body").hasClass("font-sans"), false);
assert.equal(viHome("body").hasClass("font-sans"), false);
assert.equal(
  fda("body").hasClass("font-sans"),
  true,
  "Existing Vietnamese service font stays unchanged",
);
assert.equal(
  fda('link[rel="alternate"][hreflang="en"]').length,
  0,
  "Untranslated legal pages must not advertise an English counterpart",
);
const fdaSwitcher = fda(
  "footer [data-language-switcher], main [data-language-switcher]",
).length;
assert.equal(fdaSwitcher, 0);
assert.equal(fda('head meta[name="description"]').length, 1);
/*
 * Neo cũ vẫn phải có đích: `#solutions` và `#the-gap` từng là mục riêng, nay
 * nội dung tương ứng nằm trong khối dịch vụ, nên giữ một phần tử mang id cũ.
 * `#website` và `#seo` (liên kết từ header cũ, blog, bài viết cũ) cũng vậy.
 */
for (const id of [
  "solutions",
  "the-gap",
  "services",
  "contact",
  "trade",
  "seo",
  "website",
  "projects",
  "insights",
]) {
  assert.equal(home(`#${id}`).length, 1, `EN #${id}`);
  assert.equal(viHome(`#${id}`).length, 1, `VI #${id}`);
}
/*
 * FAQ đã được bỏ khỏi trang chủ theo yêu cầu của chủ website: câu hỏi chuyên
 * môn thuộc về landing page dịch vụ. Assertion dưới đây giữ đúng quyết định
 * đó, để một khối FAQ không quay lại trang chủ mà không ai hay.
 */
assert.equal(home("main #faq").length, 0, "FAQ stays off the homepage");
assert.equal(viHome("main #faq").length, 0, "VI FAQ stays off the homepage");
for (const [label, page, title, prefix] of [
  ["VI", viHome, viHeading, ""],
  ["EN", home, heading, "/en"],
]) {
  const copy = page("main").text();
  assert.equal(page("#contact form").length, 1);
  assert.ok(
    page("#contact select option").length >= 8,
    "Six+ service options plus the empty choice",
  );
  assert.equal(
    page('#contact input[name="website"][required]').length,
    0,
    "Exporters without a site can enquire",
  );
  /*
   * Thứ bậc định vị: tuân thủ xuất khẩu phải xuất hiện trước phần phát triển
   * thị trường / Vexim Trade trong HTML, không chỉ trong ý định của người viết.
   */
  const mainHtml = page("main").html() || "";
  const complianceAt = mainHtml.indexOf(
    label === "EN" ? "Export compliance" : "Tuân thủ xuất khẩu",
  );
  const tradeAt = mainHtml.indexOf("Vexim Trade");
  assert.ok(
    complianceAt >= 0 && complianceAt < tradeAt,
    `${label} compliance comes before trade inside <main>`,
  );
  assert.equal(
    page("#services details").length,
    0,
    `${label} services are a plain list, not a card grid`,
  );
  assert.ok(
    !/Cashew|Robusta|Black Pepper|Star Anise|W320|hạt điều|hồ tiêu|cà phê|Global Growth Engine|B2B Launchpad|Enterprise Dominance|\[LOGO|\[Tên doanh nghiệp\]|\[X\]/i.test(
      copy,
    ),
    `${label} no product listings, legacy packages or placeholder results`,
  );
  assert.ok(
    !/Top [1-9]|Alibaba|Global Sources/i.test(copy),
    `${label} no unsubstantiated rankings`,
  );
  /*
   * Không còn biểu đồ, "dashboard" hay số liệu minh họa nào trên trang chủ,
   * nên không cần nhãn "dữ liệu minh họa" nữa. Thay bằng phép kiểm tra đúng
   * điều đó: không có biểu đồ SVG tự dựng, không ảnh chụp bảng điều khiển.
   */
  assert.equal(
    page('main svg[role="img"], main img[src*="chart"], main img[src*="dashboard"]').length,
    0,
    `${label} no charts or dashboard imagery`,
  );
  for (const href of [
    "/services/fda",
    "/services/gacc",
    "/services/us-agent",
    "/services/cosmetics/mocra-registration",
    "/blog",
    `${prefix}/privacy`,
    "https://veximtrade.com",
    "https://veximtrade.com/supplier/register",
  ])
    assert.ok(page(`a[href="${href}"]`).length, href);
  for (const lang of ["vi", "en"])
    assert.ok(
      page(`[data-language-switcher] a[lang="${lang}"][href$="?lang=${lang}"]`)
        .length,
    );
  /*
   * Bản thiết kế không đưa "Cổng khách hàng" vào header hay footer trang chủ,
   * nên phép kiểm tra đổi từ "có liên kết trên trang chủ" thành "đích vẫn
   * sống": đường vào cổng là liên kết trên footer dùng chung của các trang
   * dịch vụ và blog.
   */
  {
    const portal = await fetch(`${base}/client-portal`, { redirect: "manual" });
    assert.ok(
      [200, 307, 308].includes(portal.status),
      "The client portal stays reachable from the site footer",
    );
  }
  for (const el of page("a[href]").toArray()) {
    const url = new URL(page(el).attr("href"), `${siteUrl}${prefix}/`);
    if (
      url.origin === siteUrl &&
      ["/", "/en"].includes(url.pathname) &&
      url.hash
    )
      assert.equal(page(url.hash).length, 1, `Unresolved fragment: ${url}`);
  }
  /*
   * Bằng chứng thật vẫn phải là bằng chứng thật: ảnh chụp Vexim Trade dẫn
   * thẳng ra sàn, ảnh nhà máy/phòng kiểm tra là ảnh có sẵn trong repo, logo
   * khách hàng lấy từ tư liệu đã công bố ở /services/fda. Không ảnh chụp SERP,
   * không mockup thiết bị, không ảnh stock đóng vai nhà máy của khách.
   */
  const tradeImage = page(
    '#trade img[src="/home/export/veximtrade-marketplace.webp"]',
  );
  assert.equal(tradeImage.length, 1);
  assert.ok(tradeImage.attr("alt"));
  assert.equal(tradeImage.attr("width"), "760");
  assert.equal(tradeImage.attr("height"), "312");
  assert.ok(
    page('#trade a[href="https://www.veximtrade.com/"]').length,
    "The genuine marketplace capture links to its source",
  );
  assert.ok(
    readFileSync("public/home/export/veximtrade-marketplace.webp").length <
      120000,
  );
  assert.equal(
    page("#projects img").length,
    3,
    "The single published case shows its three real photographs",
  );
  for (const image of page("#projects img").toArray()) {
    assert.ok(page(image).attr("alt"), "case photos need alt text");
    assert.ok(
      page(image).attr("src").startsWith("/home/case/"),
      "case photos are resized copies of the published Libra material",
    );
  }
  assert.ok(
    /không phải là FDA phê duyệt|not an FDA approval/i.test(
      page("#projects").text(),
    ),
    "The case keeps the limit-of-meaning disclaimer",
  );
  /*
   * Dải khách hàng nằm trong hero (đúng bản thiết kế), không còn là khối riêng
   * `#clients`, nên ảnh được đếm trong section đầu tiên của <main>.
   */
  const clientStrip = page("main section").first();
  assert.equal(
    clientStrip.find("img").filter(function () {
      return (page(this).attr("src") || "").startsWith("/home/clients/");
    }).length,
    5,
    "Client strip uses the five published client logos",
  );
  for (const image of clientStrip
    .find("img")
    .filter(function () {
      return (page(this).attr("src") || "").startsWith("/home/clients/");
    })
    .toArray()) {
    assert.ok(page(image).attr("alt"), "client logos need alt text");
    assert.ok(
      (page(image).attr("src") || "").startsWith("/home/clients/"),
      "client logos are the published files, not new artwork",
    );
  }
  assert.equal(
    page('#hero, #solutions img[src*="/home/device"], img[src*="buyer-intent"]')
      .length,
    0,
    "No fabricated browser chrome, dashboard or intent graphic",
  );
  /*
   * Bố cục mới dùng ảnh thật cho từng hàng dịch vụ và cho dải logo khách hàng,
   * nên chỉ cần chắc chắn ảnh đó nằm trong kho tư liệu đã có, không phải ảnh
   * mới tự dựng.
   */
  for (const image of page("#services img").toArray()) {
    assert.ok(page(image).attr("alt"), "service rows need alt text");
    assert.ok(
      (page(image).attr("src") || "").startsWith("/home/"),
      "service photos are existing artwork",
    );
  }
  /*
   * Con số duy nhất được công bố: 500+ doanh nghiệp (chủ website xác nhận
   * 18/11/2026, là số doanh nghiệp chứ không phải số hồ sơ). Bộ kiểm thử chặn
   * mọi con số khác xuất hiện như một thành tích.
   */
  assert.ok(
    page("main").text().includes("500+"),
    `${label} shows the confirmed client count`,
  );
  const bodyText = page("main").text();
  const invented = bodyText.match(/\b\d{2,3}(?:\.\d{3})?\+?\s*(?:doanh nghiệp|khách hàng|hồ sơ|dự án|clients|customers|projects)/gi) || [];
  for (const match of invented) {
    assert.ok(
      /^500\+?/i.test(match.trim().replace(/\s+/g, " ")),
      `${label} only the confirmed 500+ figure may be stated (saw "${match}")`,
    );
  }
  assert.equal(
    page('script#home-page-schema[type="application/ld+json"]').length,
    1,
  );
  const service = JSON.parse(page("script#home-page-schema").html())[
    "@graph"
  ].find((node) => node["@type"] === "Service");
  assert.equal(service.name, title, `${label} schema service name = H1`);
  /*
   * Catalog schema phải khớp nội dung nhìn thấy: mỗi mục dẫn tới một landing
   * page thật, và tuân thủ xuất khẩu đứng trước phát triển thị trường.
   */
  const offers = service.hasOfferCatalog.itemListElement;
  assert.ok(offers.length >= 15, `${label} catalog lists the compliance services`);
  assert.ok(
    offers.every(
      (offer) =>
        /^https:\/\/www\.veximglobal\.com\/(services|en?#?|#)/.test(offer.url) ||
        offer.url.startsWith("https://veximtrade.com"),
    ),
    `${label} every offer points at a real page`,
  );
  assert.ok(
    offers[0].itemOffered.category.includes(
      label === "VI" ? "Tuân thủ" : "compliance",
    ),
    `${label} compliance services come first in the catalog`,
  );
}
assert.ok(readFileSync("public/og-image.jpg").length < 300_000);
assert.ok(readFileSync("public/og-image-vi.jpg").length < 300_000);
const sitemapResponse = await fetch(`${base}/sitemap.xml`);
assert.equal(sitemapResponse.status, 200);
const sitemap = await sitemapResponse.text();
for (const url of [`${siteUrl}/en`, `${siteUrl}/en/privacy`])
  assert.ok(sitemap.includes(`<loc>${url}</loc>`), `sitemap ${url}`);
assert.ok(
  sitemap.includes(`<loc>${siteUrl}</loc>`),
  "sitemap default-language home",
);
assert.ok(
  sitemap.includes(`<loc>${siteUrl}/privacy</loc>`),
  "sitemap default-language privacy",
);
// Định tuyến ngôn ngữ: tiếng Việt là mặc định, khách quốc tế được chuyển sang
// /en, và lựa chọn thủ công (?lang=) được ghi cookie để không bị chuyển lại.
{
  const status = async (path, headers) => {
    const response = await fetch(`${base}${path}`, {
      headers,
      redirect: "manual",
    });
    return {
      code: response.status,
      location: response.headers.get("location"),
      cookies: response.headers.getSetCookie?.() ?? [],
    };
  };
  const english = { "accept-language": "en-US,en;q=0.9" };
  const vietnamese = { "accept-language": "vi-VN,vi;q=0.9" };

  assert.equal(
    (await status("/", {})).code,
    200,
    "no Accept-Language falls back to Vietnamese",
  );
  const enBrowser = await status("/", english);
  assert.equal(
    enBrowser.code,
    307,
    "English browser is redirected to the English page",
  );
  assert.ok(enBrowser.location?.endsWith("/en"), "redirects to /en");
  assert.equal(
    (await status("/privacy", english)).location?.endsWith("/en/privacy"),
    true,
  );
  assert.equal(
    (await status("/en", english)).code,
    200,
    "English page never bounces back",
  );
  assert.equal((await status("/", vietnamese)).code, 200);
  assert.equal(
    (await status("/", { "accept-language": "en;q=0.2, vi;q=0.9" })).code,
    200,
    "quality values decide",
  );
  assert.equal(
    (await status("/", { "accept-language": "fr-FR,fr;q=0.9" })).code,
    200,
    "unrelated languages stay on Vietnamese",
  );

  // Bấm "VI" trên bản tiếng Anh ghi cookie để lần sau trình duyệt tiếng Anh
  // không bị chuyển hướng nữa.
  const chooseVi = await status("/?lang=vi", english);
  assert.equal(chooseVi.code, 307);
  assert.ok(
    chooseVi.cookies.some((cookie) => cookie.startsWith("vexim_locale=vi")),
    "manual choice is persisted",
  );
  assert.equal(
    (await status("/", { ...english, cookie: "vexim_locale=vi" })).code,
    200,
    "remembered choice wins over the browser language",
  );
  assert.equal(
    (
      await status("/", { ...vietnamese, cookie: "vexim_locale=en" })
    ).location?.endsWith("/en"),
    true,
    "remembered English choice redirects",
  );

  // URL tiếng Việt cũ giữ 308 về URL mới để không mất tín hiệu SEO.
  const oldHome = await status("/vi", {});
  assert.equal(oldHome.code, 308);
  assert.ok(oldHome.location?.endsWith("/"), "/vi -> /");
  assert.equal(
    (await status("/vi/privacy", {})).location?.endsWith("/privacy"),
    true,
    "/vi/privacy -> /privacy",
  );
}
assert.ok(sitemap.includes('hreflang="vi"'));
const serviceSitemapEntry = sitemap.slice(
  sitemap.indexOf(`<loc>${siteUrl}/services/fda</loc>`),
  sitemap.indexOf(
    "</url>",
    sitemap.indexOf(`<loc>${siteUrl}/services/fda</loc>`),
  ),
);
assert.ok(serviceSitemapEntry.includes(`<loc>${siteUrl}/services/fda</loc>`));
assert.ok(
  !serviceSitemapEntry.includes('hreflang="en"'),
  "Unreviewed service translations must not be in sitemap",
);
const bad = await fetch(`${base}/api/digital-audit`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    website: "javascript:alert(1)",
    company: "Factory",
    markets: "US",
    email: "a@example.com",
  }),
});
assert.equal(bad.status, 400);
const injected = await fetch(`${base}/api/digital-audit`, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Origin: "https://invalid.example",
  },
  body: "{}",
});
assert.equal(injected.status, 403);
const honeypot = await fetch(`${base}/api/digital-audit`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ fax: "filled-by-bot" }),
});
assert.deepEqual(await honeypot.json(), { success: true });
const sameOrigin = await fetch(`${base}/api/digital-audit`, {
  method: "POST",
  headers: { "Content-Type": "application/json", origin: new URL(base).origin },
  body: JSON.stringify({ fax: "testing-same-origin" }),
});
assert.equal(
  sameOrigin.status,
  200,
  "Form accepts a browser request at the public host",
);
console.log(
  "PASS: bilingual SSR, privacy, hreflang, navigation, real artwork, no product catalogue, service schema and form endpoint",
);

const executablePath = process.env.BROWSER_EXECUTABLE_PATH;
if (!executablePath) {
  console.log("Set BROWSER_EXECUTABLE_PATH for browser checks.");
  process.exit(0);
}
const { default: puppeteer } = await import("puppeteer-core");
const browser = await puppeteer.launch({
  executablePath,
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});
const screenshots = process.env.HOME_TEST_SCREENSHOT_DIR;
if (screenshots) mkdirSync(screenshots, { recursive: true });
try {
  for (const locale of ["vi", "en"]) {
    const pathname = locale === "vi" ? "/" : "/en";
    const page = await browser.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.evaluateOnNewDocument(() => {
      window.__homeCLS = 0;
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries())
          if (!entry.hadRecentInput) window.__homeCLS += entry.value;
      }).observe({ type: "layout-shift", buffered: true });
    });
    await page.setExtraHTTPHeaders({ "Accept-Language": locale });
    await page.emulateMediaFeatures([
      { name: "prefers-reduced-motion", value: "reduce" },
    ]);
    for (const width of [
      320, 390, 620, 768, 820, 1024, 1141, 1244, 1440, 1920,
    ]) {
      await page.setViewport({ width, height: width < 500 ? 844 : 900 });
      await page.goto(`${base}${pathname}`, { waitUntil: "networkidle2" });
      const state = await page.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all(
          [...document.images].map(async (image) => {
            image.loading = "eager";
            await image.decode();
          }),
        );
        const rect = (selector) => {
          const el = document.querySelector(selector);
          return el ? el.getBoundingClientRect().toJSON() : null;
        };
        /*
         * Hero theo bản thiết kế: ảnh nhà máy tràn hết bề rộng, chữ nằm trên
         * ảnh. Vì vậy phép kiểm tra "hero hai cột" cũ được thay bằng: ảnh phủ
         * đúng khung section, và chữ nằm trong khung đó.
         */
        const heroSection = document.querySelector("main section");
        const heroCopy = heroSection.querySelector("h1").parentElement;
        const heroImage = heroSection.querySelector("img");
        return {
          cls: window.__homeCLS,
          width: document.documentElement.scrollWidth,
          lang: document.documentElement.lang,
          h1: document.querySelector("h1").textContent,
          hero: heroSection.getBoundingClientRect().toJSON(),
          heroCopy: heroCopy.getBoundingClientRect().toJSON(),
          heroImage: heroImage.getBoundingClientRect().toJSON(),
          brand: rect("header a[aria-label]"),
          menu: rect('button[aria-controls="home-mobile-nav"]'),
          cta: rect('nav details'),
          servicesTitleWidth:
            document.querySelector("#services h2").getBoundingClientRect().width,
          serviceRows: [...document.querySelectorAll("#services .grid")]
            .filter((el) => el.querySelector("img"))
            .map((el) => el.getBoundingClientRect().top),
          steps: [...document.querySelectorAll("#projects ol > li")].map(
            (el) => el.getBoundingClientRect().top,
          ),
        };
      });
      assert.equal(state.lang, locale);
      assert.equal(state.h1, locale === "vi" ? viHeading : heading);
      assert.ok(
        state.cls < 0.1,
        `Unexpected initial layout shift ${state.cls} at ${locale}/${width}`,
      );
      assert.equal(state.width, width, `Overflow at ${locale}/${width}`);
      /*
       * Ảnh hero phủ kín section (chênh lệch dưới 2px do làm tròn), và chữ nằm
       * trọn trong khung ảnh ở mọi bề rộng.
       */
      assert.ok(
        Math.abs(state.heroImage.width - state.hero.width) < 2 &&
          Math.abs(state.heroImage.height - state.hero.height) < 2,
        `Hero image is full-bleed at ${locale}/${width}`,
      );
      assert.ok(
        state.heroCopy.top >= state.hero.top - 1 &&
          state.heroCopy.bottom <= state.hero.bottom + 1,
        `Hero copy sits on the image at ${locale}/${width}`,
      );
      /*
       * Ba bước của dự án: hàng ngang từ 768px, xếp dọc dưới ngưỡng đó. Đây là
       * thay cho phép kiểm tra "lưới 3 dịch vụ" của bố cục cũ — trang chủ mới
       * không còn lưới card dịch vụ, chỉ còn danh sách nhóm.
       */
      assert.ok(
        width <= 620
          ? state.steps[1] > state.steps[0]
          : Math.abs(state.steps[1] - state.steps[0]) < 1,
        `Case steps reflow at ${width}`,
      );
      if (state.menu.width) {
        /* Dưới 1024px: logo, nút menu và vùng CTA không được chồng nhau. */
        assert.ok(
          state.menu.width >= 42 &&
            state.menu.left >= state.brand.right &&
            state.menu.right <= width,
          `Header overlap at ${locale}/${width}`,
        );
        await page.locator('button[aria-controls="home-mobile-nav"]').click();
        /* Nhóm dịch vụ trên di động là accordion, không phải dropdown bay. */
        const accordion = await page.$$("#home-mobile-nav details");
        assert.ok(accordion.length >= 3, "Service groups are accordions");
        /* Mở accordion nhóm "Tuân thủ xuất khẩu" rồi chọn một landing page. */
        await page.locator("#home-mobile-nav details > summary").click();
        assert.equal(
          await page.$eval("#home-mobile-nav details", (el) => el.open),
          true,
          "Accordion opens in place",
        );
        /* Link dịch vụ thật nằm trong accordion và trỏ tới landing page riêng. */
        assert.ok(
          (await page.$$('#home-mobile-nav details a[href="/services/fda"]')).length,
          1,
          "Compliance links reach their own landing page",
        );
        await page.locator('#home-mobile-nav a[href$="#projects"]').click();
        assert.equal(
          await page.$eval("#home-mobile-nav", (el) => el.hidden),
          true,
          "Mobile menu closes after choosing a destination",
        );
        assert.equal(new URL(page.url()).pathname, pathname);
        assert.equal(new URL(page.url()).hash, "#projects");
      }
      await page.evaluate(() => scrollTo({ top: 500, behavior: "instant" }));
      /* Dải tiện ích + thanh điều hướng cùng nằm trong một khối dính trên cùng. */
      assert.ok(
        Math.abs(
          await page.$eval("[data-site-header]", (el) =>
            el.getBoundingClientRect().top,
          ),
        ) < 1,
        "Sticky header",
      );
      if (screenshots && [390, 1440].includes(width)) {
        await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
        await page.screenshot({
          path: path.join(screenshots, `home-${locale}-${width}.png`),
          fullPage: true,
        });
      }
    }
    /*
     * Liên kết CTA trong menu "Phát triển thị trường" phải chọn sẵn đúng dịch
     * vụ trong biểu mẫu duy nhất — đây là hành vi nghiệp vụ của bản cũ, giữ
     * nguyên dù bố cục đổi.
     */
    await page.goto(`${base}${pathname}`, { waitUntil: "networkidle2" });
    await page.$eval("#audit-company", (el) => el.scrollIntoView());
    assert.equal(
      await page.$eval("#contact select", (el) => el.value),
      "",
      "No service is pre-selected on a cold visit",
    );
    let posted,
      ok = false;
    await page.setRequestInterception(true);
    page.on("request", (request) => {
      if (!request.url().endsWith("/api/digital-audit"))
        return void request.continue();
      posted = JSON.parse(request.postData());
      void request.respond({
        status: ok ? 200 : 503,
        contentType: "application/json",
        body: JSON.stringify({ success: ok }),
      });
    });
    /*
     * Bản thiết kế đặt dấu * cho tên công ty, điện thoại, email, dịch vụ và thị
     * trường mục tiêu, nên biểu mẫu gửi được phải có đủ năm trường đó. Thị
     * trường nay là <select> (giá trị cố định) chứ không còn là ô văn bản tự do.
     */
    await page.locator("#audit-company").fill("Example Factory");
    await page.locator("#audit-phone").fill("0912345678");
    await page.locator("#audit-email").fill("sales@factory.example");
    await page.select("#audit-scope", "fda");
    await page.select("#audit-markets", locale === "vi" ? "Hoa Kỳ" : "United States");
    await page.locator('#contact button[type="submit"]').click();
    await page.waitForSelector('#contact [role="alert"]');
    /* Chỉ xét trong <form>: khối thông tin liên hệ cũng có mailto riêng. */
    const href = await page.$eval(
      '#contact form a[href^="mailto:"]',
      (el) => el.href,
    );
    assert.ok(decodeURIComponent(href).includes("Example Factory"));
    assert.ok(
      /FDA/.test(posted.scope),
      "The chosen service is delivered as the engagement scope",
    );
    assert.ok(
      posted.markets === "Hoa Kỳ" || posted.markets === "United States",
      "The chosen market is delivered",
    );
    assert.equal(posted.website, "", "No website yet is a valid enquiry");
    ok = true;
    await page.locator('#contact button[type="submit"]').click();
    await page.waitForSelector('#contact [role="status"]');
    assert.equal(await page.$('#contact [role="alert"]'), null);
    assert.deepEqual(errors, []);
    await page.close();
    console.log(
      `PASS ${locale}: 320–1920px, decoded images, responsive header, no FAQ, inline enquiry success/fallback (no mail sent)`,
    );
  }
  const choose = await browser.newPage();
  /* Bộ chuyển ngữ nằm trong header ở desktop và trong menu ở di động; phép
     kiểm tra này đo hành vi cookie nên dùng bề rộng desktop cho ổn định. */
  await choose.setViewport({ width: 1440, height: 900 });
  await choose.setExtraHTTPHeaders({ "Accept-Language": "vi-VN" });
  await choose.goto(`${base}/privacy`, { waitUntil: "networkidle2" });
  for (const [lang, target] of [
    ["en", "/en/privacy"],
    ["vi", "/privacy"],
  ]) {
    await Promise.all([
      choose.waitForNavigation({ waitUntil: "networkidle2" }),
      choose.locator(`[data-language-switcher] a[lang="${lang}"]`).click(),
    ]);
    assert.equal(new URL(choose.url()).pathname, target);
    assert.equal(await choose.$eval("html", (el) => el.lang), lang);
    assert.ok(
      await choose.evaluate(
        (value) => document.cookie.includes(`vexim_locale=${value}`),
        lang,
      ),
    );
  }
  await choose.close();
} finally {
  await browser.close();
}
