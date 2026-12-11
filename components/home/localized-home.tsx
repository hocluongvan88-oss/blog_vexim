import { JsonLd } from "@/components/json-ld"
import { buildHomePageSchema, buildVietnameseHomePageSchema } from "@/lib/schema"
import type { HomeLocale } from "@/lib/locale-routes"
import { getHomepageContent } from "@/lib/homepage-content-cms"
import { getHomepageArticles } from "@/lib/homepage-articles"
import { VeximFramoHome } from "@/components/framo/vexim-home"
import "@/app/(framo)/framo.css"

/**
 * Trang chủ (VI tại `/`, EN tại `/en`).
 *
 * Giao diện: clone thiết kế Framo Corporate (xem `app/(framo)/framo.css`),
 * nội dung: nguồn thật từ CMS (`homepage_content`) + bài viết đã xuất bản.
 * JSON-LD và metadata giữ nguyên như trước — chỉ phần hiển thị được thay.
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
      <VeximFramoHome locale={locale} content={content} articles={articles} />
    </>
  )
}
