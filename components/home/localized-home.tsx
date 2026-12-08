import { JsonLd } from "@/components/json-ld"
import { buildHomePageSchema, buildVietnameseHomePageSchema } from "@/lib/schema"
import type { HomeLocale } from "@/lib/locale-routes"
import { ConsultationProvider } from "./consultation-form"
import { HomeHeader } from "./home-header"
import {
  HomeCapability,
  HomeCase,
  HomeClients,
  HomeContact,
  HomeFooter,
  HomeHero,
  HomeKnowledge,
  HomeServices,
  HomeTrade,
} from "./home-sections"

/**
 * Thứ tự khối là một quyết định nội dung, không phải lựa chọn thẩm mỹ:
 * tuân thủ xuất khẩu đứng trước, phát triển thị trường và Vexim Trade đứng sau.
 *
 *  1. Hero            — định vị
 *  2. Khách hàng      — doanh nghiệp đã làm việc cùng
 *  3. Dịch vụ         — phạm vi, nhóm theo nghiệp vụ rồi theo thị trường
 *  4. Dự án           — trường hợp Libra đã công bố
 *  5. Vexim Trade     — hướng mở rộng, khối navy thứ nhất
 *  6. Năng lực        — quy trình, phạm vi, con số đã xác nhận
 *  7. Kiến thức       — bài viết thật từ blog
 *  8. Liên hệ         — biểu mẫu thật, khối navy thứ hai
 *  9. Footer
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
        <ConsultationProvider>
          <main id="main-content" lang={locale}>
            <HomeHero locale={locale} />
            <HomeClients locale={locale} />
            <HomeServices locale={locale} />
            <HomeCase locale={locale} />
            <HomeTrade locale={locale} />
            <HomeCapability locale={locale} />
            <HomeKnowledge locale={locale} />
            <HomeContact locale={locale} />
          </main>
        </ConsultationProvider>
        <HomeFooter locale={locale} />
      </div>
    </>
  )
}
