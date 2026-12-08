import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { Footer } from "@/components/footer"
import { JsonLd } from "@/components/json-ld"
import {
  ADDRESS,
  OPENING_HOURS_LABELS,
  ORGANIZATION_NAME,
  PUBLIC_EMAIL,
  SITE_URL,
} from "@/lib/business-profile"
import { buildWebPageSchema } from "@/lib/schema"
import { VEXIM_PHONE_DISPLAY, VEXIM_PHONE_TEL_URL } from "@/lib/contact-info"

/**
 * Trang "Giới thiệu" — đích thật cho mục đầu tiên của menu cấp cao nhất
 * ("Giới thiệu"). Trước đây mục này trỏ vào `/#solutions`, tức là một neo
 * trong trang chủ; khi trang chủ được thiết kế lại, một trang riêng ngắn gọn
 * vừa đúng ý nghĩa mục menu, vừa giữ được liên kết nội bộ ổn định.
 *
 * Nội dung: chỉ mô tả doanh nghiệp, phạm vi công việc và cách liên hệ. Không
 * nêu thành tích, không hứa kết quả, không lặp lại nội dung trang chủ.
 */
const url = `${SITE_URL}/gioi-thieu`

export const metadata: Metadata = {
  title: "Giới thiệu Vexim Global | Tuân thủ xuất khẩu & phát triển thị trường",
  description:
    "Vexim Global hỗ trợ doanh nghiệp thực phẩm Việt Nam chuẩn bị hồ sơ tuân thủ tại thị trường nhập khẩu (FDA, GACC, MFDS, MoCRA) và phát triển kênh tiếp cận người mua.",
  alternates: { canonical: url },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url,
    siteName: ORGANIZATION_NAME,
    title: "Giới thiệu Vexim Global",
    description:
      "Phạm vi công việc, cách làm việc và đầu mối liên hệ của Vexim Global.",
  },
}

const SCOPE = [
  {
    title: "Tuân thủ xuất khẩu",
    text: "Đăng ký cơ sở thực phẩm và các thủ tục liên quan theo yêu cầu của cơ quan quản lý tại Hoa Kỳ (FDA), Trung Quốc (GACC), Hàn Quốc (MFDS) và quy định MoCRA cho mỹ phẩm vào Hoa Kỳ.",
  },
  {
    title: "Hồ sơ pháp lý tại Hoa Kỳ",
    text: "US Agent, thành lập LLC và xin mã EIN để doanh nghiệp Việt tự đứng tên ở vai trò nhà nhập khẩu khi cần.",
  },
  {
    title: "Phát triển thị trường",
    text: "Website xuất khẩu, hiện diện tìm kiếm ở thị trường mục tiêu và hồ sơ nhà cung cấp trên Vexim Trade — triển khai sau khi sản phẩm đã đáp ứng yêu cầu nhập khẩu.",
  },
]

export default function AboutPage() {
  return (
    <>
      <JsonLd
        id="about-page-schema"
        data={buildWebPageSchema({
          path: "/gioi-thieu",
          name: "Giới thiệu Vexim Global",
          description:
            "Phạm vi công việc và cách làm việc của Vexim Global trong tuân thủ xuất khẩu và phát triển thị trường.",
          inLanguage: "vi",
        })}
      />
      <SiteHeader />
      <main id="main-content" className="bg-white text-ink">
        <div className="ds-container ds-section">
          <p className="text-sm text-ink-faint">Giới thiệu</p>
          <h1 className="mt-4 max-w-3xl text-3xl font-semibold leading-tight text-ink md:text-5xl">
            Công việc của chúng tôi là làm cho hồ sơ xuất khẩu đứng vững ở thị
            trường nhập khẩu
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-muted">
            {ORGANIZATION_NAME} làm việc với doanh nghiệp sản xuất Việt Nam ở
            hai việc: chuẩn bị hồ sơ để hàng được phép vào thị trường, và mở
            rộng kênh tiếp cận người mua sau khi hàng đã vào được.
          </p>

          <hr className="ds-rule mt-12" />

          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {SCOPE.map((item) => (
              <section key={item.title}>
                <h2 className="text-xl font-semibold text-ink">{item.title}</h2>
                <p className="mt-3 text-base leading-relaxed text-ink-muted">
                  {item.text}
                </p>
              </section>
            ))}
          </div>

          <hr className="ds-rule mt-12" />

          <div className="mt-12 grid gap-10 md:grid-cols-2">
            <section>
              <h2 className="text-xl font-semibold text-ink">
                Cách chúng tôi làm việc
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-muted">
                Mỗi thị trường có bộ thủ tục riêng. Chúng tôi xác định thị
                trường và sản phẩm trước, rà soát hồ sơ hiện có, chốt danh mục
                đầu việc giữa hai bên, rồi mới nộp. Kết quả bàn giao kèm lịch
                gia hạn cần theo dõi.
              </p>
              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                Đăng ký cơ sở thực phẩm không phải là cơ quan quản lý phê duyệt
                chất lượng sản phẩm. Chúng tôi không cam kết thông quan cho một
                lô hàng cụ thể.
              </p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-ink">Liên hệ</h2>
              <ul className="mt-3 space-y-2 text-base text-ink-muted">
                <li>
                  Hotline/Zalo:{" "}
                  <a className="ds-link" href={VEXIM_PHONE_TEL_URL}>
                    {VEXIM_PHONE_DISPLAY}
                  </a>
                </li>
                <li>
                  Email:{" "}
                  <a className="ds-link" href={`mailto:${PUBLIC_EMAIL}`}>
                    {PUBLIC_EMAIL}
                  </a>
                </li>
                <li>
                  Địa chỉ: {ADDRESS.streetAddress}, {ADDRESS.addressLocality}
                </li>
              </ul>
              <ul className="mt-4 space-y-1 text-sm text-ink-faint">
                {OPENING_HOURS_LABELS.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
              <a className="ds-btn ds-btn--primary mt-6" href="/#contact">
                Liên hệ tư vấn
              </a>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
