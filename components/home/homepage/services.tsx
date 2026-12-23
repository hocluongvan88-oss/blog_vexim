import { ArrowRight, ArrowUpRight } from "lucide-react"
import type { HomeLocale } from "@/lib/home-page-content"
import type { EditableHomeContent } from "@/lib/homepage-content-defaults"

type ServiceBand = {
  id: string
  anchor?: string
  num: string
  title: string
  text: string
  image: string
  items: string[]
  ctaLabel: string
  ctaHref: string
  ctaService: string
}

/**
 * Dịch vụ (brief §5C): ba khối editorial riêng biệt, không card icon lặp lại.
 * Mỗi khối: số thứ tự, tiêu đề, mô tả, danh mục công việc và một CTA dẫn tới
 * trang dịch vụ tương ứng. Ảnh xen kẽ trái/phải tạo nhịp như trang tạp chí.
 */
export function ServicesSection({
  locale,
  content,
}: {
  locale: HomeLocale
  content: EditableHomeContent
}) {
  const bands: ServiceBand[] = [
    {
      id: "service-fda",
      anchor: "area-compliance",
      num: "01",
      title: content.areaComplianceTitle,
      text: content.areaComplianceText,
      image: content.areaComplianceImage,
      items: content.serviceFdaItems,
      ctaLabel: content.areaComplianceCtaLabel,
      ctaHref: content.areaComplianceCtaHref,
      ctaService: "fda",
    },
    {
      id: "service-gacc",
      anchor: "area-digital",
      num: "02",
      title: content.areaDigitalTitle,
      text: content.areaDigitalText,
      image: content.areaDigitalImage,
      items: content.serviceGaccItems,
      ctaLabel: content.areaDigitalCtaLabel,
      ctaHref: content.areaDigitalCtaHref,
      ctaService: "gacc",
    },
    {
      id: "service-sourcing",
      num: "03",
      title: content.areaTradeTitle,
      text: content.areaTradeText,
      image: content.areaTradeImage,
      items: content.serviceSourcingItems,
      ctaLabel: content.areaTradeCtaLabel,
      ctaHref: content.areaTradeCtaHref,
      ctaService: "",
    },
  ]

  return (
    <section id="services" className="vg-areas">
      <div className="ds-container">
        <div className="vg-areas-head">
          <h2>{content.servicesTitle}</h2>
          <p>{content.servicesIntro}</p>
        </div>
      </div>

      {bands.map((band, index) => (
        <div key={band.id} id={band.id} className={`vg-band${index % 2 ? " vg-band--flip" : ""}`}>
          {/* Neo tương thích: các liên kết ngoài đã trỏ về /#area-compliance, /#area-digital. */}
          {band.anchor && <span id={band.anchor} aria-hidden="true" />}
          <div className="ds-container vg-band-grid">
            <figure className="vg-band-media">
              <img src={band.image} alt="" loading="lazy" decoding="async" />
            </figure>
            <div className="vg-band-copy">
              <p className="vg-band-index">
                <span aria-hidden="true">{band.num}</span>
              </p>
              <h3>{band.title}</h3>
              <p className="vg-band-text">{band.text}</p>
              <ul className="vg-band-items">
                {band.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <a className="vg-band-cta" href={band.ctaHref}>
                {band.ctaLabel}
                {band.ctaHref.startsWith("http") ? (
                  <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
                ) : (
                  <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
                )}
              </a>
            </div>
          </div>
        </div>
      ))}

      {/* Mảng dịch vụ khác: neo tương thích /#website, /#seo vẫn resolves. */}
      <div className="ds-container vg-services-more">
        <p>
          <span className="vg-services-more-label">
            {locale === "en" ? "Also available" : "Mảng dịch vụ khác"}
          </span>
          <a id="website" href="#contact">
            {locale === "en" ? "Export websites" : "Website xuất khẩu"}
          </a>
          <a id="seo" href="#contact">
            {locale === "en" ? "International SEO" : "SEO quốc tế"}
          </a>
          <a href="/services/export-delegation">
            {locale === "en" ? "Export delegation" : "Uỷ thác xuất khẩu"}
          </a>
          <a href="https://veximtrade.com">Vexim Trade</a>
        </p>
      </div>
    </section>
  )
}
