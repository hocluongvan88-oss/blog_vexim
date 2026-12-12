import { JsonLd } from "@/components/json-ld"
import { buildHomePageSchema, buildVietnameseHomePageSchema } from "@/lib/schema"
import type { HomeLocale } from "@/lib/locale-routes"
import { getHomepageContent } from "@/lib/homepage-content-cms"
import { getHomepageArticles } from "@/lib/homepage-articles"
import { Homepage } from "./homepage"

/**
 * Trang chủ song ngữ: JSON-LD giữ nguyên như trước, giao diện là bộ phận
 * `Homepage` mới (redesign toàn bộ: hero, ba lĩnh vực, cách làm việc, kiến thức,
 * liên hệ, footer). Nội dung lấy từ CRM qua `getHomepageContent`.
 */
export async function LocalizedHome({ locale }: { locale: HomeLocale }) {
  const [content, articles] = await Promise.all([
    getHomepageContent(locale),
    getHomepageArticles(),
  ])
  return (
    <>
      <JsonLd
        id="home-page-schema"
        data={locale === "en" ? buildHomePageSchema() : buildVietnameseHomePageSchema()}
      />
      <Homepage locale={locale} content={content} articles={articles} />
    </>
  )
}
