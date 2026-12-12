/**
 * QA screenshot runner for /services/fda.
 * Usage: LD_LIBRARY_PATH=/tmp/al2023libs/lib node scripts/capture-fda.mjs [label]
 * Output: artifacts/design-qa/fda/{label}/{locale}/{width}/…
 * Scrolls through the page first so lazy images load, then captures.
 */
import puppeteer from "puppeteer-core"
import { default as chromium } from "@sparticuz/chromium"
import fs from "node:fs/promises"
import path from "node:path"

const BASE = process.env.QA_BASE_URL || "http://127.0.0.1:3000"
const LABEL = process.argv[2] || "current"
const OUT_ROOT = path.join("artifacts", "design-qa", "fda", LABEL)

const PAGES = [
  { locale: "vi", url: `${BASE}/services/fda` },
  { locale: "en", url: `${BASE}/en` }, // EN service page does not exist; kept for parity checks only
]
const WIDTHS = [
  { name: "1440", width: 1440, height: 900 },
  { name: "768", width: 768, height: 1024 },
  { name: "390", width: 390, height: 844 },
]

const SECTION_IDS = [
  "fda-hero",
  "problems",
  "why-vexim",
  "comparison",
  "process",
  "documents",
  "case-studies",
  "partners",
  "fda-contact",
  "faq",
]

async function scrollThrough(page) {
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.6)
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y)
      await new Promise((r) => setTimeout(r, 110))
    }
    window.scrollTo(0, 0)
    // Đảm bảo mọi ảnh lazy đã decode xong trước khi chụp full-page.
    await Promise.race([
      Promise.all(
        [...document.images]
          .filter((img) => !img.complete)
          .map((img) => new Promise((r) => { img.onload = img.onerror = r })),
      ),
      new Promise((r) => setTimeout(r, 6000)),
    ])
    await new Promise((r) => setTimeout(r, 900))
  })
}

async function capture() {
  const executablePath =
    process.env.BROWSER_EXECUTABLE_PATH || (await chromium.executablePath())
  const browser = await puppeteer.launch({
    executablePath,
    args: chromium.args,
    headless: true,
  })
  let count = 0
  for (const pg of PAGES) {
    if (pg.locale === "en") continue // FDA page is VI-only
    for (const vp of WIDTHS) {
      const dir = path.join(OUT_ROOT, pg.locale, vp.name)
      await fs.mkdir(dir, { recursive: true })
      const page = await browser.newPage()
      await page.setViewport({ width: vp.width, height: vp.height })
      await page.goto(pg.url, { waitUntil: "networkidle2", timeout: 90000 })
      await page
        .waitForFunction(() => document.documentElement.classList.contains("vg-js") || true, { timeout: 5000 })
        .catch(() => {})
      await scrollThrough(page)
      await page.screenshot({ path: path.join(dir, "full.png"), fullPage: true })
      count++
      for (const id of SECTION_IDS) {
        const el = await page.$(`#${id}`)
        if (!el) continue
        await el.screenshot({ path: path.join(dir, `${id}.png`) })
        count++
      }
      await page.close()
      console.log(`captured ${pg.locale} @ ${vp.name}px`)
    }
  }
  await browser.close()
  console.log(`Done: ${count} screenshots in ${OUT_ROOT}`)
}

capture().catch((err) => {
  console.error(err)
  process.exit(1)
})
