import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowDown, ArrowRight, ChevronRight, ExternalLink, Plus } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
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

/*
 * Bố cục trang đi theo ngôn ngữ thiết kế của trang chủ (xem
 * components/home/homepage/homepage.css): nhịp tạo từ đường kẻ mảnh, khoảng
 * trắng và đổi nền (trắng / giấy mềm / navy) — không lặp card, không badge,
 * không icon trang trí, không bóng đổ. Icon chỉ giữ lại cho điều hướng
 * (mũi tên, liên kết ngoài). Nội dung và dữ liệu nằm ở lib/fda-page-content.
 */

function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "light",
}: {
  eyebrow: string
  title: string
  description?: string
  tone?: "light" | "dark"
}) {
  const dark = tone === "dark"
  return (
    <div
      className={`mb-10 grid gap-x-12 gap-y-4 border-t pt-6 md:mb-14 md:grid-cols-[1.1fr_1fr] md:items-end ${
        dark ? "border-white/25" : "border-rule-strong"
      }`}
    >
      <div>
        <p className={`mb-3 text-xs font-semibold uppercase tracking-[0.16em] ${dark ? "text-white/70" : "text-accent"}`}>
          {eyebrow}
        </p>
        <h2
          className={`text-balance text-3xl font-bold leading-[1.2] tracking-tight md:text-[2.5rem] ${
            dark ? "text-white" : "text-primary"
          }`}
        >
          {title}
        </h2>
      </div>
      {description && (
        <p
          className={`max-w-2xl text-[15px] leading-[1.8] md:text-base ${
            dark ? "text-[var(--ds-on-navy-muted)]" : "text-muted-foreground"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  )
}

/** CTA chữ: gạch chân mảnh khi hover thay cho nút lớn lặp lại giữa trang. */
function TextCta({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="inline-flex items-center gap-2 border-b border-transparent pb-0.5 text-[15px] font-semibold text-accent transition-colors hover:border-accent"
    >
      {children}
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </a>
  )
}

/** Never substitute another client's documents when approved case images are absent. */
function MediaPanel({
  mediaKey,
  label,
  alt,
  className = "",
}: {
  mediaKey: string
  label: string
  alt: string
  className?: string
}) {
  const src = FDA_LANDING_MEDIA[mediaKey]
  return (
    <div className={`relative flex min-h-64 items-center justify-center overflow-hidden border border-rule bg-white ${className}`}>
      {src ? (
        <a
          href={src}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute inset-0"
          aria-label={`Xem ảnh đầy đủ: ${label}`}
        >
          <Image src={src} alt={alt} fill sizes="(max-width: 767px) 100vw, 560px" className="object-contain p-4" />
        </a>
      ) : (
        <div className="max-w-xs px-6 py-12 text-center">
          <p className="text-sm font-semibold text-primary">{label}</p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Tư liệu sẽ được bổ sung từ hồ sơ được phép công bố.
          </p>
        </div>
      )}
    </div>
  )
}

export default function FDAPage() {
  return (
    <>
      <JsonLd id="fda-page-schema" data={buildFdaPageSchema()} />
      <SiteHeader />
      <main id="main-content">
        {/* Hero: ảnh cảng + nội dung chính + biểu mẫu tư vấn dùng được ngay. */}
        <section id="fda-hero" className="relative isolate overflow-hidden pb-14 pt-8 md:pb-20 md:pt-12">
          <Image
            src={FDA_HERO_IMAGE}
            alt="Minh họa cảng container và hoạt động xuất khẩu hàng hóa"
            fill
            priority
            sizes="100vw"
            className="-z-20 object-cover object-center"
          />
          <div className="absolute inset-0 -z-10 bg-black/35" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/75 via-black/35 to-black/5" />
          <div className="container mx-auto px-4">
            <div className="grid items-center gap-10 lg:grid-cols-[1.25fr_0.85fr] lg:gap-16">
              <div className="py-3 text-white md:py-8">
                <nav aria-label="Đường dẫn trang" className="mb-7 text-sm text-white/80">
                  <ol className="flex items-center gap-2">
                    <li>
                      <Link href="/" className="hover:text-white hover:underline">
                        Trang chủ
                      </Link>
                    </li>
                    <li aria-hidden="true">
                      <ChevronRight className="h-3 w-3" />
                    </li>
                    <li aria-current="page">Đăng ký FDA</li>
                  </ol>
                </nav>
                <p className="mb-6 text-xs font-semibold uppercase tracking-[0.18em] text-white/75">
                  Đồng hành cùng doanh nghiệp xuất khẩu Mỹ
                </p>
                <h1 className="text-balance text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl">
                  Dịch vụ đăng ký FDA <span className="mt-3 block text-[color:var(--ds-blue-300)]">Vững bước vào thị trường Mỹ</span>
                </h1>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/90">
                  Vexim Global đồng hành từ tư vấn, chuẩn bị hồ sơ đến đăng ký và hỗ trợ sau đăng ký. Làm rõ yêu cầu
                  FDA, DUNS và US Agent để doanh nghiệp chủ động kế hoạch xuất khẩu.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button asChild variant="cta" size="lg" className="min-h-12 h-auto px-6 py-3 text-base">
                    <a href="#fda-contact">
                      Nhận tư vấn đăng ký FDA <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="min-h-12 border-white/40 bg-white/10 text-white hover:bg-white/20 hover:text-white"
                  >
                    <a href="#case-studies">
                      Xem case study Libra <ArrowDown className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </Button>
                </div>
                <div className="mt-10 grid grid-cols-3 gap-3 border-t border-white/25 pt-6">
                  {[
                    { value: "FDA & DUNS", label: "Hồ sơ rõ ràng" },
                    { value: "US Agent", label: "Đầu mối tại Mỹ" },
                    { value: "24 giờ", label: "Phản hồi tư vấn" },
                  ].map((item) => (
                    <div key={item.value}>
                      <p className="text-lg font-bold md:text-xl">{item.value}</p>
                      <p className="mt-1 text-xs text-white/75 sm:text-sm">{item.label}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-[2px] border border-slate-200 bg-white p-5 sm:p-7 lg:ml-auto lg:w-full lg:max-w-md">
                <div className="mb-6 border-b border-border pb-5">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                    Bắt đầu từ nhu cầu của bạn
                  </p>
                  <h2 className="text-2xl font-bold text-primary">Nhận tư vấn miễn phí</h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Điền thông tin, chúng tôi liên hệ trong vòng 24 giờ.
                  </p>
                </div>
                <FdaLeadForm compact />
              </div>
            </div>
          </div>
        </section>

        <section id="problems" className="bg-white py-16 md:py-24">
          <div className="container mx-auto px-4">
            <SectionHeading
              eyebrow="Đối tượng cần đăng ký FDA"
              title="Những doanh nghiệp nào cần đăng ký FDA?"
              description="Yêu cầu đăng ký FDA phụ thuộc vào lĩnh vực, hoạt động của cơ sở và sản phẩm cung cấp cho thị trường Mỹ. Dưới đây là các nhóm doanh nghiệp cần rà soát nghĩa vụ đăng ký và các trường hợp được miễn."
            />
            <div className="grid md:grid-cols-2 md:gap-x-14">
              {FDA_BUSINESS_TYPES.map((item, index) => (
                <article key={item.title} className="border-t border-rule py-6 md:py-8">
                  <p className="text-xs font-semibold tracking-[0.12em] text-accent">0{index + 1}</p>
                  <h3 className="mt-3 text-lg font-semibold leading-snug text-primary">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-[1.8] text-muted-foreground">{item.requirement}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="why-vexim" className="bg-secondary py-16 md:py-24">
          <div className="container mx-auto px-4">
            <SectionHeading
              eyebrow="Giá trị Vexim mang lại"
              title="Tại sao chọn Vexim Global?"
              description="Một đầu mối đồng hành, phạm vi công việc rõ ràng và kế hoạch phù hợp với từng doanh nghiệp."
            />
            <div className="grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  title: "Nhanh chóng",
                  text: "Rà soát thông tin từ đầu, xác định thứ tự công việc để hạn chế việc phải bổ sung nhiều lần.",
                },
                {
                  title: "Tiết kiệm",
                  text: "Làm rõ từng hạng mục trong báo giá, chủ động ngân sách trước khi bắt đầu thực hiện.",
                },
                {
                  title: "An tâm",
                  text: "Trao đổi trực tiếp về hồ sơ, đầu mối US Agent và những nghĩa vụ cần theo dõi sau đăng ký.",
                },
                {
                  title: "Uy tín",
                  text: "Có hồ sơ năng lực và trường hợp khách hàng công khai để doanh nghiệp tự tham khảo.",
                },
              ].map(({ title, text }) => (
                <div key={title} className="border-t border-rule-strong pt-5">
                  <h3 className="text-lg font-semibold text-primary">{title}</h3>
                  <p className="mt-3 text-sm leading-[1.8] text-muted-foreground">{text}</p>
                </div>
              ))}
            </div>
            <div className="mt-16 grid gap-x-14 gap-y-8 border-t border-rule-strong pt-10 md:grid-cols-[1fr_1.15fr]">
              <div>
                <h3 className="text-xl font-bold text-primary">Dịch vụ FDA theo từng nhóm sản phẩm</h3>
                <p className="mt-3 max-w-md text-sm leading-[1.8] text-muted-foreground">
                  Thực phẩm, mỹ phẩm và các lĩnh vực khác có yêu cầu riêng. Phân loại sản phẩm trước khi xác nhận thủ
                  tục, không áp dụng một quy trình chung cho mọi ngành hàng.
                </p>
              </div>
              <ul className="border-t border-rule">
                {[
                  { label: "Thực phẩm", href: "/services/food/fda-registration" },
                  { label: "Mỹ phẩm / MoCRA", href: "/services/cosmetics/mocra-registration" },
                  { label: "US Agent", href: "/services/us-agent" },
                  { label: "FSVP", href: "/services/fsvp" },
                ].map((item) => (
                  <li key={item.label} className="border-b border-rule">
                    <Link
                      href={item.href}
                      className="group flex items-baseline justify-between gap-6 py-3.5 text-[15px] font-medium text-primary transition-colors hover:text-accent"
                    >
                      <span>{item.label}</span>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 translate-y-0.5 text-accent opacity-70 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
                {["Thiết bị y tế", "Thực phẩm chức năng", "Dược phẩm"].map((label) => (
                  <li key={label} className="border-b border-rule">
                    <a
                      href="#fda-contact"
                      className="group flex items-baseline justify-between gap-6 py-3.5 text-[15px] font-medium text-muted-foreground transition-colors hover:text-accent"
                    >
                      <span>{label}</span>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 translate-y-0.5 text-accent opacity-70 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="comparison" className="bg-white py-16 md:py-24">
          <div className="container mx-auto max-w-6xl px-4">
            <SectionHeading
              eyebrow="Lựa chọn có cơ sở"
              title="Những ưu điểm của Vexim Global"
              description="Đối chiếu các tiêu chí quan trọng trước khi lựa chọn dịch vụ FDA, thay vì chỉ so sánh một mức giá hoặc thời gian quảng cáo."
            />
            <div
              className="overflow-x-auto"
              role="region"
              aria-label="So sánh các tiêu chí lựa chọn dịch vụ FDA"
              tabIndex={0}
            >
              <table className="w-full min-w-[660px] border-collapse text-left">
                <caption className="sr-only">
                  Phạm vi của Vexim và các điểm doanh nghiệp nên kiểm tra khi so sánh dịch vụ
                </caption>
                <thead>
                  <tr>
                    <th scope="col" className="border-b border-rule-strong p-5 text-sm font-semibold text-primary">
                      Tiêu chí
                    </th>
                    <th scope="col" className="border-b border-rule-strong bg-accent-soft p-5 text-sm font-bold text-navy-900">
                      Vexim Global
                    </th>
                    <th scope="col" className="border-b border-rule-strong p-5 text-sm font-semibold text-primary">
                      Khi so sánh dịch vụ
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {FDA_COMPARISON.map((item) => (
                    <tr key={item.label} className="border-b border-rule align-top">
                      <th scope="row" className="p-5 text-sm font-semibold text-primary">
                        {item.label}
                      </th>
                      <td className="bg-accent-soft/60 p-5 text-sm leading-relaxed text-primary">{item.vexim}</td>
                      <td className="p-5 text-sm leading-relaxed text-muted-foreground">{item.check}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              Vuốt ngang để xem đủ bảng trên điện thoại. Phạm vi cụ thể được xác nhận trong báo giá.
            </p>
            <div className="mt-8">
              <TextCta href="#fda-contact">So sánh nhu cầu và nhận tư vấn</TextCta>
            </div>
          </div>
        </section>

        <section id="process" className="bg-white py-16 md:py-24">
          <div className="container mx-auto px-4">
            <SectionHeading
              eyebrow="Rõ từng bước, sát tiến độ"
              title="Quy trình đăng ký FDA tại Vexim Global"
              description="5 bước đồng hành cùng doanh nghiệp từ xác định yêu cầu đến bàn giao và hỗ trợ sau đăng ký."
            />
            <ol className="grid gap-x-8 md:grid-cols-5">
              {FDA_LANDING_PROCESS.map((step, index) => (
                <li key={step.title} className="border-t border-rule-strong py-6">
                  <p className="text-xs font-semibold tracking-[0.12em] text-accent">0{index + 1}</p>
                  <h3 className="mt-3 text-[17px] font-semibold leading-snug text-primary">{step.title}</h3>
                  <p className="mt-2.5 text-sm leading-[1.8] text-muted-foreground">{step.description}</p>
                  <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground/85">{step.note}</p>
                </li>
              ))}
            </ol>
            <p className="mt-10 max-w-3xl text-sm leading-[1.8] text-muted-foreground">
              Thời gian dự kiến được thống nhất khi đã rà soát đủ hồ sơ. Đăng ký không đồng nghĩa FDA phê duyệt sản
              phẩm; cơ sở thực phẩm thuộc diện áp dụng gia hạn từ 01/10 đến 31/12 năm chẵn.
            </p>
          </div>
        </section>

        <section id="documents" className="bg-white py-16 md:py-24">
          <div className="container mx-auto max-w-6xl px-4">
            <SectionHeading
              eyebrow="Uy tín được kiểm chứng"
              title="Hồ sơ & Xác nhận đăng ký thực tế"
              description="Phân biệt hồ sơ đăng ký trên hệ thống FDA với giấy xác nhận do đơn vị dịch vụ phát hành. Tham khảo tư liệu được Vexim công bố trong hồ sơ năng lực."
            />
            <div className="space-y-12 md:space-y-16">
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
                <article key={doc.key} className="grid items-start gap-8 border-t border-rule-strong pt-10 md:grid-cols-2 md:gap-14">
                  <div>
                    <h3 className="text-2xl font-bold leading-snug text-primary">{doc.title}</h3>
                    <p className="mt-2 text-sm font-medium text-muted-foreground">{doc.subtitle}</p>
                    <p className="mt-5 max-w-md text-sm leading-[1.8] text-muted-foreground">{doc.note}</p>
                    <a
                      href={VEXIM_CREDENTIALS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-2 border-b border-transparent pb-0.5 text-sm font-semibold text-accent transition-colors hover:border-accent"
                    >
                      Xem hồ sơ được công bố <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                  <MediaPanel mediaKey={doc.key} label={doc.title} alt={doc.subtitle} className="min-h-80" />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="case-studies" className="bg-secondary py-16 md:py-24">
          <div id="case-libra" className="container mx-auto max-w-6xl px-4">
            <SectionHeading
              eyebrow="Case study"
              title="Hành trình thành công của Libra"
              description={`Vexim Global đồng hành cùng ${FDA_LIBRA_CASE.company} chuẩn bị hồ sơ phục vụ xuất khẩu bánh kẹo sang thị trường Mỹ.`}
            />
            <div>
              {FDA_LIBRA_STEPS.map((step, index) => (
                <article
                  key={step.media}
                  className="grid items-center gap-8 border-t border-rule-strong py-10 md:grid-cols-2 md:gap-14 md:py-14"
                >
                  <div className={index % 2 ? "md:order-2" : ""}>
                    <MediaPanel
                      mediaKey={step.media}
                      label={step.mediaLabel}
                      alt={`${step.mediaLabel} của ${FDA_LIBRA_CASE.company}`}
                      className="min-h-64 md:min-h-80"
                    />
                  </div>
                  <div className={index % 2 ? "md:order-1" : ""}>
                    <p className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                      Bước {index + 1}
                      <span className="h-px flex-1 bg-rule-strong" aria-hidden="true" />
                    </p>
                    <h3 className="mt-5 text-2xl font-bold leading-snug text-primary">{step.title}</h3>
                    <p className="mt-2 text-sm font-semibold text-primary">{step.subtitle}</p>
                    <p className="mt-4 max-w-md text-[15px] leading-[1.8] text-muted-foreground">{step.description}</p>
                  </div>
                </article>
              ))}
            </div>
            <p className="mt-8 max-w-3xl text-xs leading-relaxed text-muted-foreground">{FDA_LIBRA_CASE.note}</p>
            <div className="mt-10 border-t border-rule-strong pt-8">
              <p className="text-lg font-semibold text-primary">Bạn đã sẵn sàng cho hành trình xuất khẩu của mình?</p>
              <div className="mt-4">
                <TextCta href="#fda-contact">Liên hệ tư vấn miễn phí</TextCta>
              </div>
            </div>
          </div>
        </section>

        <section id="partners" className="border-y border-border bg-white py-12 md:py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-center text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Đối tác đồng hành cùng Vexim Global
            </h2>
            <ul className="mt-9 flex flex-wrap items-center justify-center gap-x-12 gap-y-8">
              {FDA_PARTNERS.map((partner) => (
                <li key={partner.name} className="flex h-12 w-40 items-center justify-center">
                  {FDA_LANDING_MEDIA[partner.media] ? (
                    <div className="relative h-full w-full">
                      <Image
                        src={FDA_LANDING_MEDIA[partner.media]!}
                        alt={`Logo ${partner.name}`}
                        fill
                        sizes="160px"
                        className="object-contain opacity-70 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0"
                      />
                    </div>
                  ) : (
                    <span className="text-center text-base font-semibold text-primary/70">{partner.name}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="fda-contact" className="scroll-mt-24 bg-navy-900 py-16 md:py-24">
          <div className="container mx-auto max-w-6xl px-4">
            <SectionHeading
              tone="dark"
              eyebrow="Kết nối với Vexim"
              title="Bắt đầu hành trình của bạn ngay hôm nay"
              description="Để lại thông tin, chúng tôi sẽ liên hệ tư vấn miễn phí trong vòng 24 giờ."
            />
            <div className="grid items-start gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
              <div>
                <h3 className="text-2xl font-bold text-white">Thông tin liên hệ</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[var(--ds-on-navy-muted)]">
                  Liên hệ trực tiếp với chúng tôi qua các kênh sau.
                </p>
                <dl className="mt-8 border-t border-white/25">
                  <div className="grid gap-1.5 border-b border-white/15 py-4 sm:grid-cols-[150px_1fr] sm:gap-6">
                    <dt className="text-[13px] text-white/70">Doanh nghiệp</dt>
                    <dd className="text-[15px] leading-[1.7] text-white">
                      VEXIM GLOBAL COMPANY LIMITED
                      <span className="mt-1 block text-[13px] text-white/70">MST: 0111040294</span>
                    </dd>
                  </div>
                  <div className="grid gap-1.5 border-b border-white/15 py-4 sm:grid-cols-[150px_1fr] sm:gap-6">
                    <dt className="text-[13px] text-white/70">Văn phòng Việt Nam</dt>
                    <dd className="text-[15px] leading-[1.7] text-white">
                      {ADDRESS.streetAddress}, {ADDRESS.addressLocality}, Việt Nam
                    </dd>
                  </div>
                  <div className="grid gap-1.5 border-b border-white/15 py-4 sm:grid-cols-[150px_1fr] sm:gap-6">
                    <dt className="text-[13px] text-white/70">U.S. Agent (Mỹ)</dt>
                    <dd className="text-[15px] leading-[1.7] text-white">
                      Vexim Global LLC
                      <br />
                      1207 Delaware Ave
                      <br />
                      Wilmington, DE 19806, United States
                      <span className="mt-1 block text-[13px] text-white/70">EIN: 35-2957758</span>
                    </dd>
                  </div>
                  <div className="grid gap-1.5 border-b border-white/15 py-4 sm:grid-cols-[150px_1fr] sm:gap-6">
                    <dt className="text-[13px] text-white/70">Email</dt>
                    <dd className="min-w-0 text-[15px] leading-[1.7] text-white">
                      <a
                        href={`mailto:${PUBLIC_EMAIL}`}
                        className="break-all underline decoration-white/30 underline-offset-4 hover:decoration-white"
                      >
                        {PUBLIC_EMAIL}
                      </a>
                    </dd>
                  </div>
                  <div className="grid gap-1.5 border-b border-white/15 py-4 sm:grid-cols-[150px_1fr] sm:gap-6">
                    <dt className="text-[13px] text-white/70">Hotline</dt>
                    <dd className="text-[15px] leading-[1.7] text-white">
                      <a
                        href={VEXIM_PHONE_TEL_URL}
                        className="text-xl font-bold decoration-white/30 underline-offset-4 hover:underline"
                      >
                        {VEXIM_PHONE_DISPLAY}
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
              <div className="rounded-[2px] border border-white/20 bg-white p-5 sm:p-8">
                <div className="mb-6 border-b border-border pb-5">
                  <h3 className="text-xl font-bold text-primary">Trao đổi nhu cầu đăng ký FDA</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">Thông tin rõ ràng để tư vấn đúng nhu cầu.</p>
                </div>
                <FdaLeadForm />
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className="bg-white py-16 md:py-24">
          <div className="container mx-auto max-w-4xl px-4">
            <SectionHeading
              eyebrow="Câu hỏi thường gặp"
              title="Giải đáp mọi thắc mắc về đăng ký FDA"
              description="Những câu hỏi phổ biến về thủ tục, chi phí và phạm vi hỗ trợ trước khi bắt đầu."
            />
            <div className="border-t border-rule-strong">
              {FDA_FAQS.map((faq) => (
                <details key={faq.question} className="group border-b border-rule">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-8 py-5 text-[17px] font-semibold leading-snug text-primary [&::-webkit-details-marker]:hidden">
                    {faq.question}
                    <Plus
                      className="mt-1 h-4 w-4 shrink-0 text-accent transition-transform duration-200 group-open:rotate-45"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="max-w-3xl pb-6 text-[15px] leading-[1.8] text-muted-foreground">{faq.answer}</p>
                </details>
              ))}
            </div>
            <p className="mt-8 text-sm text-muted-foreground">
              Không tìm thấy câu trả lời bạn cần?{" "}
              <a href="#fda-contact" className="font-semibold text-accent underline underline-offset-4">
                Liên hệ với chúng tôi
              </a>
            </p>
            <aside aria-label="Nguồn quy định chính thức FDA" className="mt-10 border-t border-rule pt-6">
              <h3 className="mb-4 text-sm font-bold text-primary">Tham khảo nguồn chính thức từ FDA</h3>
              <ul className="grid gap-3 text-xs sm:grid-cols-2">
                {FDA_SOURCES.map((source) => (
                  <li key={source.url}>
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-start gap-2 leading-relaxed text-muted-foreground hover:text-accent"
                    >
                      <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {source.title}
                    </a>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
