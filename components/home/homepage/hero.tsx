import { ArrowRight } from "lucide-react"
import type { HomeLocale } from "@/lib/home-page-content"
import type { EditableHomeContent } from "@/lib/homepage-content-defaults"

/**
 * Hero toàn chiều rộng (brief §5B): ảnh tràn màn hình, phủ tối có chủ đích,
 * chữ nằm dưới bên trái. Dải ba dịch vụ ở đáy hero trả lời ngay câu hỏi
 * "Vexim làm gì" trong những giây đầu tiên và dẫn đến từng khối dịch vụ.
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
    { num: "01", label: content.areaComplianceTitle, href: "#service-fda" },
    { num: "02", label: content.areaDigitalTitle, href: "#service-gacc" },
    { num: "03", label: content.areaTradeTitle, href: "#service-sourcing" },
  ]

  return (
    <section id="hero" className="vg-hero">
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
            <a className="ds-btn ds-btn--on-navy" href="#services">
              {content.heroPrimaryCta}
            </a>
            <a className="vg-hero-link" href={`${base}/vietnam-sourcing#sourcing-request`}>
              {content.heroSecondaryCta}
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>
        </div>
        <nav className="vg-hero-index" aria-label={locale === "en" ? "Core services" : "Dịch vụ chính"}>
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
