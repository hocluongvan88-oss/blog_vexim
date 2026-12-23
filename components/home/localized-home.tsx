import { JsonLd } from "@/components/json-ld"
import { buildHomePageSchema, buildVietnameseHomePageSchema } from "@/lib/schema"
import type { HomeLocale } from "@/lib/locale-routes"
import { getHomepageContent } from "@/lib/homepage-content-cms"
import { Homepage } from "./homepage"

/**
 * Trang chủ song ngữ: JSON-LD giữ nguyên như trước, giao diện là bộ phận
 * `Homepage` (redesign 12/2026: hero, ba dịch vụ, Vietnam Sourcing, cách làm
 * việc, giới thiệu, liên hệ, footer). Nội dung lấy từ CRM qua
 * `getHomepageContent`.
 */
export async function LocalizedHome({ locale }: { locale: HomeLocale }) {
  const content = await getHomepageContent(locale)
  return (
    <>
      <JsonLd
        id="home-page-schema"
        data={locale === "en" ? buildHomePageSchema() : buildVietnameseHomePageSchema()}
      />
      <Homepage locale={locale} content={content} />
    </>
  )
}
