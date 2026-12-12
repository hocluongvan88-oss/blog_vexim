import { ArrowRight } from "lucide-react"
import { ConsultationLink } from "../consultation-form"
import type { HomeLocale } from "@/lib/home-page-content"
import type { EditableHomeContent } from "@/lib/homepage-content-defaults"

/**
 * Hero toàn chiều rộng: ảnh tràn màn hình, phủ tối có chủ đích, chữ nằm dưới
 * bên trái. Dải ba lĩnh vực ở đáy hero trả lời ngay câu hỏi "Vexim làm gì"
 * trong những giây đầu tiên và dẫn đến từng khối tương ứng.
 */
export function HeroSection({
  locale,
  content,
}: {
  locale: HomeLocale
  content: EditableHomeContent
}) {
  const base = locale === "en" ? "/en" : ""
  const index = [
    { num: "01", label: content.areaComplianceTitle, href: "#area-compliance" },
    { num: "02", label: content.areaTradeTitle, href: "#trade" },
    { num: "03", label: content.areaDigitalTitle, href: "#area-digital" },
  ]

  return (
    <section id="company" className="vg-hero">
      <img
        className="vg-hero-image"
        src={content.heroImage}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        decoding="async"
      />
      <div className="vg-hero-scrim" aria-hidden="true" />
      <div className="ds-container vg-hero-inner">
        <div className="vg-hero-copy">
          <h1>{content.heroTitle}</h1>
          <p className="vg-hero-lead">{content.heroLead}</p>
          <div className="vg-hero-actions">
            <a className="ds-btn ds-btn--on-navy" href={`${base}#services`}>
              {content.heroPrimaryCta}
            </a>
            <ConsultationLink className="vg-hero-link" service="">
              {content.heroSecondaryCta}
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </ConsultationLink>
          </div>
        </div>
        <nav className="vg-hero-index" aria-label={locale === "en" ? "Business areas" : "Lĩnh vực hoạt động"}>
          {index.map((item) => (
            <a key={item.href} href={item.href}>
              <span className="vg-hero-index-num" aria-hidden="true">{item.num}</span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>
      </div>
    </section>
  )
}
