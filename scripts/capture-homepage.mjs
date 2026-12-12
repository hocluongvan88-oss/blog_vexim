import { mkdir } from "node:fs/promises"
import path from "node:path"
import puppeteer from "puppeteer-core"

/**
 * Chụp ma trận Design QA cho trang chủ: 2 locale × 4 độ rộng, ảnh toàn trang
 * và ảnh từng section, theo ma trận trong `docs/design/pages/home/acceptance/design-qa.md`.
 *
 * Trình duyệt: ưu tiên `BROWSER_EXECUTABLE_PATH`; nếu thiếu, dùng chromium đóng
 * gói trong `@sparticuz/chromium` (cài thêm nếu môi trường chưa có).
 *
 *   node scripts/capture-homepage.mjs [baseUrl]
 *
 * Ảnh ghi vào `artifacts/design-qa/home/{locale}/{width}/` — khu vực review,
 * không commit vào Git.
 */

const base = (process.argv[2] || process.env.HOME_TEST_BASE_URL || "http://127.0.0.1:3000").replace(/\/$/, "")
const outRoot = path.resolve("artifacts/design-qa/home")

const viewports = [
  { width: 1440, height: 1000 },
  { width: 1280, height: 900 },
  { width: 768, height: 1024 },
  { width: 390, height: 844 },
]

const locales = [
  { id: "vi", route: "/" },
  { id: "en", route: "/en" },
]

async function launchBrowser() {
  if (process.env.BROWSER_EXECUTABLE_PATH) {
    return puppeteer.launch({
      executablePath: process.env.BROWSER_EXECUTABLE_PATH,
      headless: true,
      args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"],
    })
  }
  const { default: chromium } = await import("@sparticuz/chromium")
  return puppeteer.launch({
    executablePath: await chromium.executablePath(),
    headless: true,
    args: [...chromium.args, "--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"],
  })
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

const browser = await launchBrowser()
const page = await browser.newPage()

// Chặn mọi yêu cầu ra ngoài: server trong sandbox không có Internet, và QA
// không được gửi dữ liệu ra dịch vụ bên thứ ba.
await page.setRequestInterception(true)
page.on("request", (request) => {
  const url = new URL(request.url())
  if (url.hostname === "127.0.0.1" || url.hostname === "localhost" || url.hostname === "0.0.0.0") {
    request.continue()
  } else {
    request.abort()
  }
})

const sections = [
  { name: "01-header", selector: "[data-site-header]" },
  { name: "02-hero", selector: "#company" },
  { name: "03-clients", selector: "#clients" },
  { name: "04-areas", selector: "#services" },
  { name: "05-company", selector: "#approach" },
  { name: "06-insights", selector: "#insights" },
  { name: "07-contact", selector: "#contact" },
  { name: "08-footer", selector: "footer.vg-footer" },
]

let captures = 0

for (const locale of locales) {
  for (const viewport of viewports) {
    const dir = path.join(outRoot, locale.id, String(viewport.width))
    await mkdir(dir, { recursive: true })

    await page.setViewport(viewport)
    await page.goto(`${base}${locale.route}`, { waitUntil: "domcontentloaded", timeout: 60000 })
    await page.evaluate(() => document.fonts.ready)
    // Đợi ảnh tải xong (tối đa 10 giây) rồi cho hoạt ảnh vào trang ổn định.
    await page
      .evaluate(async () => {
        await Promise.all(
          Array.from(document.images)
            .filter((img) => !img.complete)
            .map(
              (img) =>
                new Promise((resolve) => {
                  img.addEventListener("load", resolve, { once: true })
                  img.addEventListener("error", resolve, { once: true })
                  setTimeout(resolve, 10000)
                }),
            ),
        )
      })
      .catch(() => {})

    // Cuộn chậm toàn trang để kích hoạt mọi hiệu ứng reveal (IntersectionObserver)
    // như hành vi người dùng thật, rồi quay lại đầu trang và chờ transition xong.
    await page.evaluate(async () => {
      const step = Math.max(300, Math.round(window.innerHeight * 0.6))
      const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
      for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
        window.scrollTo(0, y)
        await delay(110)
      }
      window.scrollTo(0, document.documentElement.scrollHeight)
      await delay(350)
      window.scrollTo(0, 0)
      await delay(200)
    })
    await sleep(900)

    await page.screenshot({ path: path.join(dir, "full.png"), fullPage: true })
    captures++

    for (const section of sections) {
      const handle = await page.$(section.selector)
      if (!handle) {
        console.warn(`skip ${section.selector} @ ${locale.id}/${viewport.width}`)
        continue
      }
      await handle.screenshot({ path: path.join(dir, `${section.name}.png`) }).catch((error) => {
        console.warn(`capture failed ${section.name} @ ${locale.id}/${viewport.width}: ${error.message}`)
      })
      captures++
    }

    // Trạng thái menu mobile mở.
    if (viewport.width === 390) {
      const toggle = await page.$('button[aria-controls="home-mobile-nav"]')
      if (toggle) {
        await toggle.click()
        await sleep(400)
        await page.screenshot({ path: path.join(dir, "09-mobile-nav-open.png") })
        captures++
      }
    }

    console.log(`captured ${locale.id} @ ${viewport.width}px`)
  }
}

await browser.close()
console.log(`Done: ${captures} screenshots in ${outRoot}`)
