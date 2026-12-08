import { JsonLd } from "@/components/json-ld"
import { buildHomePageSchema, buildVietnameseHomePageSchema } from "@/lib/schema"
import type { HomeLocale } from "@/lib/locale-routes"
import { HomeHeader } from "./home-header"
import {
  HomeCapability,
  HomeCase,
  HomeContact,
  HomeFooter,
  HomeHero,
  HomeKnowledge,
  HomeServices,
  HomeTrade,
} from "./home-sections"

/**
 * Thứ tự khối bám đúng bản thiết kế đã duyệt:
 *
 *  1. Hero            — ảnh nhà máy, định vị, dải khách hàng tiêu biểu
 *  2. Dịch vụ         — hai hàng ảnh ↔ thẻ xen kẽ
 *  3. Dự án           — Libra Việt Nam, ba thẻ ảnh
 *  4. Vexim Trade     — khối navy thứ nhất
 *  5. Năng lực        — hai cột: năng lực và con số đã xác nhận
 *  6. Kiến thức       — ba thẻ ảnh dẫn về chuyên mục blog thật
 *  7. Liên hệ         — khối navy thứ hai với biểu mẫu thật
 *  8. Footer
 *
 * FAQ đã được bỏ khỏi trang chủ theo yêu cầu: câu hỏi chuyên môn thuộc về
 * từng landing page dịch vụ, nơi chúng có ngữ cảnh và giữ được FAQ schema.
 */
export function LocalizedHome({ locale }: { locale: HomeLocale }) {
  return (
    <>
      <JsonLd
        id="home-page-schema"
        data={locale === "en" ? buildHomePageSchema() : buildVietnameseHomePageSchema()}
      />
      <div lang={locale} data-vexim-homepage>
        <HomeHeader locale={locale} page="home" />
        <main id="main-content" lang={locale}>
          <HomeHero locale={locale} />
          <HomeServices locale={locale} />
          <HomeCase locale={locale} />
          <HomeTrade locale={locale} />
          <HomeCapability locale={locale} />
          <HomeKnowledge locale={locale} />
          <HomeContact locale={locale} />
        </main>
        <HomeFooter locale={locale} />
      </div>
    </>
  )
}
