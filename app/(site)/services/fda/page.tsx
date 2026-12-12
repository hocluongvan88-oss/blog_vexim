import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Check, ChevronRight, ExternalLink, Phone } from "lucide-react"
import "./fda.css"
import { SiteHeader } from "@/components/site-header"
import { Footer } from "@/components/footer"
import { FdaLeadForm } from "@/components/fda/lead-form"
import { JsonLd } from "@/components/json-ld"
import { ADDRESS, PUBLIC_EMAIL, SITE_URL } from "@/lib/business-profile"
import { VEXIM_CREDENTIALS_URL, VEXIM_PHONE_DISPLAY, VEXIM_PHONE_TEL_URL } from "@/lib/contact-info"
import {
  FDA_COMPARISON,
  FDA_FAQS,
  FDA_HERO_IMAGE,
  FDA_LANDING_MEDIA,
  FDA_LANDING_PROCESS,
  FDA_LIBRA_CASE,
  FDA_LIBRA_STEPS,
  FDA_PAGE,
  FDA_PARTNERS,
  FDA_BUSINESS_TYPES,
  FDA_SOURCES,
} from "@/lib/fda-page-content"
import { buildFdaPageSchema } from "@/lib/fda-page-schema"

const pageUrl = `${SITE_URL}${FDA_PAGE.path}`
const shareImage = { url: `${SITE_URL}${FDA_PAGE.image}`, width: 1200, height: 630, alt: FDA_PAGE.imageAlt }

export const metadata: Metadata = {
  title: { absolute: FDA_PAGE.title },
  description: FDA_PAGE.description,
  alternates: { canonical: pageUrl },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: "Vexim Global",
    url: pageUrl,
    title: FDA_PAGE.title,
    description: FDA_PAGE.description,
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: FDA_PAGE.title,
    description: FDA_PAGE.description,
    images: [{ url: shareImage.url, alt: FDA_PAGE.imageAlt }],
  },
}

const JUMP_LINKS = [
  { href: "#why-vexim", label: "Tóm tắt" },
  { href: "#problems", label: "Đối tượng" },
  { href: "#comparison", label: "So sánh" },
  { href: "#process", label: "Quy trình" },
  { href: "#documents", label: "Hồ sơ" },
  { href: "#case-studies", label: "Case Libra" },
  { href: "#faq", label: "FAQ" },
]

const SUMMARY_ROWS = [
  {
    term: "Hồ sơ cốt lõi",
    detail:
      "Mã DUNS/UFI khớp tên và địa chỉ cơ sở, cùng US Agent cư trú tại Mỹ. Cơ sở thực phẩm nước ngoài thuộc diện đăng ký phải chỉ định US Agent.",
  },
  {
    term: "Phạm vi thủ tục",
    detail:
      "Cơ sở thực phẩm làm Food Facility Registration. Mỹ phẩm theo MoCRA, thiết bị y tế và dược phẩm có nghĩa vụ riêng — phân loại sản phẩm trước khi xác định thủ tục.",
  },
  {
    term: "Chi phí",
    detail:
      "FDA không thu phí đăng ký hoặc gia hạn cơ sở thực phẩm. Phí dịch vụ và US Agent được báo theo phạm vi, làm rõ trước khi thực hiện.",
  },
  {
    term: "Gia hạn",
    detail:
      "Cơ sở thực phẩm thuộc diện đăng ký gia hạn từ 01/10 đến 31/12 năm chẵn. Không mặc định hiệu lực tròn hai năm kể từ ngày cấp.",
  },
  {
    term: "Kết quả",
    detail:
      "Đăng ký cơ sở không đồng nghĩa FDA phê duyệt sản phẩm. Giấy xác nhận của đơn vị dịch vụ, nếu có, ghi rõ chủ thể phát hành.",
  },
]

const INTAKE_STEPS = [
  {
    title: "Điền thông tin",
    text: "Sản phẩm, doanh nghiệp và kế hoạch xuất khẩu của bạn.",
  },
  {
    title: "Vexim phản hồi trong 24 giờ",
    text: "Rà soát thông tin và liên hệ làm rõ những điểm cần thiết.",
  },
  {
    title: "Nhận danh sách hồ sơ và báo giá",
    text: "Phạm vi công việc, thời gian và chi phí được xác nhận trước khi thực hiện.",
  },
]

const CONTACT_ROWS = [
  {
    term: "Doanh nghiệp",
    detail: (
      <>
        VEXIM GLOBAL COMPANY LIMITED
        <small>MST: 0111040294</small>
      </>
    ),
  },
  {
    term: "Văn phòng Việt Nam",
    detail: (
      <>
        {ADDRESS.streetAddress}, {ADDRESS.addressLocality}
        <small>Việt Nam</small>
      </>
    ),
  },
  {
    term: "U.S. Agent (Mỹ)",
    detail: (
      <>
        Vexim Global LLC, 1207 Delaware Ave, Wilmington, DE 19806
        <small>EIN: 35-2957758</small>
      </>
    ),
  },
  {
    term: "Email",
    detail: <a href={`mailto:${PUBLIC_EMAIL}`}>{PUBLIC_EMAIL}</a>,
  },
  {
    term: "Hotline",
    detail: <a href={VEXIM_PHONE_TEL_URL}>{VEXIM_PHONE_DISPLAY}</a>,
  },
]

/** Tài liệu tham khảo từ hồ sơ được phép công bố; không thay bằng ảnh của khách khác. */
function MediaPanel({ mediaKey, label, alt }: { mediaKey: string; label: string; alt: string }) {
  const src = FDA_LANDING_MEDIA[mediaKey]
  if (!src) {
    return (
      <div className="fda-frame">
        <div className="fda-frame__fallback">
          <strong>{label}</strong>
          <span>Ảnh sẽ được bổ sung từ hồ sơ được phép công bố.</span>
        </div>
      </div>
    )
  }
  return (
    <div className="fda-frame">
      <a href={src} target="_blank" rel="noopener noreferrer" className="fda-frame__link">
        <Image src={src} alt={alt} width={640} height={480} sizes="(max-width: 899px) 92vw, 44vw" />
        <span className="sr-only">Xem ảnh đầy đủ: {label}</span>
      </a>
    </div>
  )
}

export default function FDAPage() {
  return (
    <>
      <JsonLd id="fda-page-schema" data={buildFdaPageSchema()} />
      <SiteHeader />
      <main id="main-content" className="fda-page">
        {/* Hero full-bleed: dẫn đường, cam kết chính và3 dữ kiện ngắn. */}
        <section id="fda-hero" className="fda-hero">
          <div className="fda-hero__media">
            <Image
              src={FDA_HERO_IMAGE}
              alt="Cảng container phục vụ hoạt động xuất khẩu hàng hóa"
              fill
              priority
              sizes="100vw"
            />
          </div>
          <div className="fda-hero__scrim" aria-hidden="true" />
          <div className="ds-container">
            <nav aria-label="Đường dẫn trang" className="fda-crumbs">
              <Link href="/">Trang chủ</Link>
              <ChevronRight className="h-3 w-3" aria-hidden="true" />
              <span aria-current="page">Đăng ký FDA</span>
            </nav>
            <h1>
              Dịch vụ đăng ký FDA
              <span className="fda-hero__accent">Vững bước vào thị trường Mỹ</span>
            </h1>
            <p className="fda-hero__lead">
              Vexim Global đồng hành từ tư vấn, chuẩn bị hồ sơ đến đăng ký và hỗ trợ sau đăng ký. Làm rõ yêu cầu FDA,
              DUNS và US Agent để doanh nghiệp chủ động kế hoạch xuất khẩu.
            </p>
            <div className="fda-hero__actions">
              <a className="ds-btn ds-btn--on-navy" href="#fda-start">
                Nhận tư vấn đăng ký FDA <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a className="ds-btn ds-btn--quiet-on-navy" href="#case-studies">
                Xem case study Libra
              </a>
            </div>
            <ul className="fda-hero__facts">
              <li className="fda-hero__fact">
                <strong>US Agent tại Mỹ</strong>
                <span>Vexim Global LLC — Delaware</span>
              </li>
              <li className="fda-hero__fact">
                <strong>Gia hạn cơ sở thực phẩm</strong>
                <span>01/10 – 31/12 năm chẵn</span>
              </li>
              <li className="fda-hero__fact">
                <strong>Phản hồi tư vấn</strong>
                <span>Trong 24 giờ</span>
              </li>
            </ul>
          </div>
        </section>

        {/* Điều hướng nhanh: dính dưới header, chỉ trên desktop. */}
        <nav className="fda-jump" aria-label="Điều hướng nhanh trong trang">
          <div className="ds-container fda-jump__inner">
            {JUMP_LINKS.map((link) => (
              <a key={link.href} className="fda-jump__link" href={link.href}>
                {link.label}
              </a>
            ))}
            <a className="ds-btn ds-btn--primary" href="#fda-contact">
              Nhận tư vấn
            </a>
          </div>
        </nav>

        {/* Tóm tắt thủ tục:5 điểm cần nắm, trả lời đúng tiêu đề trang. */}
        <section id="why-vexim" className="fda-section bg-white">
          <div className="ds-container">
            <div className="fda-head">
              <h2>Đăng ký FDA gồm những gì?</h2>
              <p className="fda-lead">
                Năm điểm cần làm rõ trước khi bắt đầu — hồ sơ, phạm vi, chi phí, thời gian và kết quả kỳ vọng — để kế
                hoạch xuất khẩu không bị ngưng trệ giữa chừng.
              </p>
            </div>
            <dl className="fda-facts-list">
              {SUMMARY_ROWS.map((row) => (
                <div key={row.term} className="fda-facts-list__row">
                  <dt>{row.term}</dt>
                  <dd>{row.detail}</dd>
                </div>
              ))}
            </dl>
            <p className="fda-related">
              <span>Dịch vụ liên quan:</span>
              <Link href="/services/food/fda-registration">Thực phẩm</Link>
              <Link href="/services/cosmetics/mocra-registration">Mỹ phẩm / MoCRA</Link>
              <Link href="/services/us-agent">US Agent</Link>
              <Link href="/services/fsvp">FSVP</Link>
              <a href="#fda-contact">Thiết bị y tế, thực phẩm chức năng, dược phẩm</a>
            </p>
          </div>
        </section>

        {/* Khởi tạo nhanh:3 bước + form ngắn ngay đầu trang. */}
        <section id="fda-start" className="fda-section bg-paper-soft">
          <div className="ds-container">
            <div className="fda-intake">
              <div>
                <div className="fda-head mb-6">
                  <h2>Bắt đầu với hồ sơ của bạn</h2>
                  <p className="fda-lead">
                    Điền thông tin trong ít phút. Vexim phản hồi và gửi lại danh sách việc cần làm cho đúng ngành hàng
                    của bạn.
                  </p>
                </div>
                <ol className="m-0 p-0 list-none">
                  {INTAKE_STEPS.map((step, index) => (
                    <li key={step.title} className="fda-intake__step">
                      <span className="fda-intake__num">0{index + 1}</span>
                      <div>
                        <h3>{step.title}</h3>
                        <p>{step.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="fda-panel">
                <div className="fda-panel__head">
                  <h3>Nhận tư vấn miễn phí</h3>
                  <p>Điền thông tin, chúng tôi liên hệ trong vòng 24 giờ.</p>
                </div>
                <FdaLeadForm compact />
              </div>
            </div>
          </div>
        </section>

        {/* Đối tượng: hàng list thay cho6 card giống hệt nhau. */}
        <section id="problems" className="fda-section bg-white">
          <div className="ds-container">
            <div className="fda-head">
              <h2>Những doanh nghiệp nào cần đăng ký FDA?</h2>
              <p className="fda-lead">
                Yêu cầu đăng ký FDA phụ thuộc vào lĩnh vực, hoạt động của cơ sở và sản phẩm cung cấp cho thị trường Mỹ.
                Dưới đây là các nhóm doanh nghiệp cần rà soát nghĩa vụ đăng ký và các trường hợp được miễn.
              </p>
            </div>
            <ol className="fda-who">
              {FDA_BUSINESS_TYPES.map((item, index) => (
                <li key={item.title} className="fda-who__row">
                  <span className="fda-who__num">0{index + 1}</span>
                  <h3>{item.title}</h3>
                  <p>{item.requirement}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Bảng tiêu chí: giữ nguyên dữ liệu, đổi khung sang hairline. */}
        <section id="comparison" className="fda-section bg-paper-soft">
          <div className="ds-container">
            <div className="fda-head">
              <h2>Tiêu chí khi chọn dịch vụ FDA</h2>
              <p className="fda-lead">
                Đối chiếu các tiêu chí quan trọng trước khi lựa chọn dịch vụ FDA, thay vì chỉ so sánh một mức giá hoặc
                thời gian quảng cáo.
              </p>
            </div>
            <div
              className="fda-table-wrap"
              role="region"
              aria-label="So sánh các tiêu chí lựa chọn dịch vụ FDA"
              tabIndex={0}
            >
              <table className="fda-table">
                <caption className="sr-only">
                  Phạm vi của Vexim và các điểm doanh nghiệp nên kiểm tra khi so sánh dịch vụ
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Tiêu chí</th>
                    <th scope="col" className="fda-table__hl">
                      Vexim Global
                    </th>
                    <th scope="col">Khi so sánh dịch vụ</th>
                  </tr>
                </thead>
                <tbody>
                  {FDA_COMPARISON.map((item) => (
                    <tr key={item.label}>
                      <th scope="row">{item.label}</th>
                      <td className="fda-table__hl">
                        <span className="fda-table__check">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                          <span>{item.vexim}</span>
                        </span>
                      </td>
                      <td>{item.check}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="fda-table__hint">Vuốt ngang để xem đủ bảng trên điện thoại. Phạm vi cụ thể được xác nhận trong báo giá.</p>
          </div>
        </section>

        {/* Quy trình: timeline5 bước. */}
        <section id="process" className="fda-section bg-white">
          <div className="ds-container">
            <div className="fda-head">
              <h2>Quy trình đăng ký FDA tại Vexim Global</h2>
              <p className="fda-lead">
                5 bước đồng hành cùng doanh nghiệp từ xác định yêu cầu đến bàn giao và hỗ trợ sau đăng ký.
              </p>
            </div>
            <ol className="fda-flow m-0 p-0 list-none">
              {FDA_LANDING_PROCESS.map((step, index) => (
                <li key={step.title} className="fda-flow__step">
                  <span className="fda-flow__num">0{index + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                  <span className="fda-flow__note">{step.note}</span>
                </li>
              ))}
            </ol>
            <p className="fda-flow__foot">
              Thời gian dự kiến được thống nhất khi đã rà soát đủ hồ sơ. Đăng ký không đồng nghĩa FDA phê duyệt sản
              phẩm; cơ sở thực phẩm thuộc diện áp dụng gia hạn từ 01/10 đến 31/12 năm chẵn.
            </p>
          </div>
        </section>

        {/* Hồ sơ thực tế:2 tài liệu, phân biệt rõ bản chất. */}
        <section id="documents" className="fda-section bg-paper-soft">
          <div className="ds-container">
            <div className="fda-head">
              <h2>Hồ sơ &amp; Xác nhận đăng ký thực tế</h2>
              <p className="fda-lead">
                Phân biệt hồ sơ đăng ký trên hệ thống FDA với giấy xác nhận do đơn vị dịch vụ phát hành. Tham khảo tư
                liệu được Vexim công bố trong hồ sơ năng lực.
              </p>
            </div>
            <div className="fda-docs">
              {[
                {
                  key: "registration",
                  title: "Form FDA 3537",
                  subtitle: "Thông tin đăng ký cơ sở thực phẩm",
                  note: "Biểu mẫu đăng ký cơ sở cần được hiểu theo đúng phạm vi Food Facility Registration; không phải chứng nhận chất lượng sản phẩm.",
                },
                {
                  key: "certificate",
                  title: "Xác nhận đăng ký từ Vexim",
                  subtitle: "Thông tin bàn giao từ đơn vị dịch vụ",
                  note: "Giấy xác nhận do Vexim phát hành không phải chứng nhận của FDA. FDA không cấp chứng nhận đăng ký cơ sở thực phẩm.",
                },
              ].map((doc) => (
                <article key={doc.key} className="fda-doc">
                  <h3>{doc.title}</h3>
                  <p className="fda-doc__sub">{doc.subtitle}</p>
                  <MediaPanel mediaKey={doc.key} label={doc.title} alt={doc.subtitle} />
                  <p className="fda-doc__note">{doc.note}</p>
                  <a
                    href={VEXIM_CREDENTIALS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="fda-doc__link"
                  >
                    Xem hồ sơ được công bố <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Case Libra:4 bước hairline, giữ nguyên dữ liệu và ảnh thật. */}
        <section id="case-studies" className="fda-section bg-white">
          <div id="case-libra" className="ds-container">
            <div className="fda-head">
              <h2>Hành trình đăng ký của Libra</h2>
              <p className="fda-lead">
                Vexim Global đồng hành cùng {FDA_LIBRA_CASE.company} chuẩn bị hồ sơ phục vụ xuất khẩu bánh kẹo sang
                thị trường Mỹ.
              </p>
            </div>
            <div className="fda-case">
              {FDA_LIBRA_STEPS.map((step, index) => (
                <article
                  key={step.media}
                  className={`fda-case__row${index % 2 ? " fda-case__row--flip" : ""}`}
                >
                  <div className="fda-case__media">
                    <Image
                      src={FDA_LANDING_MEDIA[step.media]!}
                      alt={`${step.mediaLabel} của ${FDA_LIBRA_CASE.company}`}
                      fill
                      sizes="(max-width: 899px) 100vw, 50vw"
                    />
                  </div>
                  <div className="fda-case__text">
                    <span className="fda-case__num">0{index + 1}</span>
                    <h3>{step.title}</h3>
                    <p className="fda-case__sub">{step.subtitle}</p>
                    <p className="fda-case__desc">{step.description}</p>
                  </div>
                </article>
              ))}
            </div>
            <p className="fda-case__note">{FDA_LIBRA_CASE.note}</p>
            <div className="fda-case__cta">
              <a className="ds-btn ds-btn--primary" href="#fda-contact">
                Liên hệ tư vấn miễn phí <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* Đối tác: dải logo grayscale, không khung. */}
        <section id="partners" className="fda-partners bg-white">
          <div className="ds-container fda-partners__inner">
            <p className="fda-partners__label">Đối tác đồng hành cùng Vexim Global trong xuất khẩu thực phẩm</p>
            <div className="fda-partners__logos">
              {FDA_PARTNERS.map((partner) => (
                <Image
                  key={partner.name}
                  src={FDA_LANDING_MEDIA[partner.media]!}
                  alt={`Logo ${partner.name}`}
                  width={160}
                  height={34}
                  sizes="160px"
                  className="h-[34px] w-auto"
                />
              ))}
            </div>
          </div>
        </section>

        {/* Liên hệ: khối navy, thông tin hairline + form đầy đủ. */}
        <section id="fda-contact" className="fda-section fda-contact">
          <div className="ds-container">
            <div className="fda-head">
              <h2>Liên hệ tư vấn đăng ký FDA</h2>
              <p className="fda-lead">
                Để lại thông tin, Vexim phản hồi trong vòng 24 giờ. Thông tin rõ ràng để tư vấn đúng nhu cầu của bạn.
              </p>
            </div>
            <div className="fda-contact__grid">
              <dl className="fda-contact__dl">
                {CONTACT_ROWS.map((row) => (
                  <div key={row.term} className="fda-contact__row">
                    <dt>{row.term}</dt>
                    <dd>{row.detail}</dd>
                  </div>
                ))}
              </dl>
              <div className="fda-contact__panel">
                <div className="fda-panel__head">
                  <h3>Trao đổi nhu cầu đăng ký FDA</h3>
                  <p>Điền đầy đủ để Vexim rà soát đúng thủ tục áp dụng cho ngành hàng của bạn.</p>
                </div>
                <FdaLeadForm />
              </div>
            </div>
          </div>
        </section>

        {/* FAQ + nguồn chính thức. */}
        <section id="faq" className="fda-section bg-white">
          <div className="ds-container">
            <div className="fda-head">
              <h2>Câu hỏi thường gặp về đăng ký FDA</h2>
              <p className="fda-lead">
                Những câu hỏi phổ biến về thủ tục, chi phí và phạm vi hỗ trợ trước khi bắt đầu.
              </p>
            </div>
            <div className="fda-faq">
              {FDA_FAQS.map((faq) => (
                <details key={faq.question}>
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
            <p className="fda-faq__foot">
              Không tìm thấy câu trả lời bạn cần? <a href="#fda-contact">Liên hệ với chúng tôi</a>
            </p>
            <aside aria-label="Nguồn quy định chính thức FDA" className="fda-sources">
              <h3>Tham khảo nguồn chính thức từ FDA</h3>
              <ul>
                {FDA_SOURCES.map((source) => (
                  <li key={source.url}>
                    <a href={source.url} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {source.title}
                    </a>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </section>

        {/* CTA cố định cho mobile: một chạm tới form và hotline. */}
        <div className="fda-mobile-cta">
          <a className="ds-btn ds-btn--primary" href="#fda-contact">
            Nhận tư vấn
          </a>
          <a className="ds-btn ds-btn--secondary" href={VEXIM_PHONE_TEL_URL} aria-label={`Gọi ${VEXIM_PHONE_DISPLAY}`}>
            <Phone className="h-4 w-4" aria-hidden="true" />
            {VEXIM_PHONE_DISPLAY}
          </a>
        </div>
      </main>
      <Footer />
    </>
  )
}
