import { ArrowRight, ArrowUpRight } from "lucide-react"
import { ConsultationLink } from "../consultation-form"
import type { HomeLocale } from "@/lib/home-page-content"
import {
  homeAreaLinks,
  type EditableHomeContent,
} from "@/lib/homepage-content-defaults"

type Band = {
  id: string
  num: string
  title: string
  text: string
  image: string
  links: { label: string; detail?: string; href: string; external?: boolean }[]
  cta?: { label: string; href: string; service: string }
  /** Neo tương thích cho liên kết ngoài trỏ tới /#website và /#seo. */
  anchors?: string[]
}

/**
 * Ba lĩnh vực kinh doanh — khối trọng tâm của trang chủ.
 *
 * Mỗi lĩnh vực là một dải editorial full-width (ảnh đối lập chữ, xen kẽ trái
 * phải), có số thứ tự, mô tả, danh sách dịch vụ liên quan và một CTA. Không dùng
 * card lặp: ba dải cùng gia đình thị giác nhưng có cấu trúc nội dung riêng.
 * Số thứ tự 01–02–03 trùng với dải điều hướng ở đáy hero.
 */
export function AreasSection({
  locale,
  content,
}: {
  locale: HomeLocale
  content: EditableHomeContent
}) {
  const areaLinks = homeAreaLinks(locale)
  const contactHref = "#contact"

  const bands: Band[] = [
    {
      id: "area-compliance",
      num: "01",
      title: content.areaComplianceTitle,
      text: content.areaComplianceText,
      image: content.areaComplianceImage,
      links: areaLinks.compliance,
      cta: content.areaComplianceCtaLabel
        ? { label: content.areaComplianceCtaLabel, href: content.areaComplianceCtaHref || contactHref, service: "" }
        : undefined,
    },
    {
      id: "trade",
      num: "02",
      title: content.areaTradeTitle,
      text: content.areaTradeText,
      image: content.areaTradeImage,
      links: areaLinks.trade,
      cta: content.areaTradeCtaLabel
        ? { label: content.areaTradeCtaLabel, href: content.areaTradeCtaHref || contactHref, service: "" }
        : undefined,
    },
    {
      id: "area-digital",
      num: "03",
      title: content.areaDigitalTitle,
      text: content.areaDigitalText,
      image: content.areaDigitalImage,
      links: [],
      anchors: ["website", "seo"],
      cta: content.areaDigitalCtaLabel
        ? { label: content.areaDigitalCtaLabel, href: content.areaDigitalCtaHref || contactHref, service: "website" }
        : undefined,
    },
  ]

  return (
    <section id="services" className="vg-areas">
      <div className="ds-container vg-areas-head" data-reveal>
        <h2>{content.areasTitle}</h2>
        <p>{content.areasIntro}</p>
      </div>

      {bands.map((band, index) => (
        <article
          key={band.id}
          id={band.id}
          className={`vg-band${index % 2 === 1 ? " vg-band--flip" : ""}`}
          data-reveal
        >
          <div className="ds-container vg-band-grid">
            <figure className="vg-band-media">
              <img src={band.image} alt="" loading="lazy" decoding="async" />
            </figure>
            <div className="vg-band-copy">
              <p className="vg-band-index">
                <span>{band.num}</span>
              </p>
              <h3>{band.title}</h3>
              <p className="vg-band-text">{band.text}</p>
              {band.anchors?.map((anchor) => (
                <span key={anchor} id={anchor} />
              ))}

              {band.links.length > 0 && (
                <ul className="vg-band-links">
                  {band.links.map((link) => (
                    <li key={link.href + link.label}>
                      <a
                        href={link.href}
                        {...(link.external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                      >
                        <span className="vg-band-link-label">{link.label}</span>
                        {link.detail && (
                          <span className="vg-band-link-detail">{link.detail}</span>
                        )}
                        {link.external ? (
                          <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
                        ) : (
                          <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
                        )}
                      </a>
                    </li>
                  ))}
                </ul>
              )}

              {band.cta && (
                band.cta.href === contactHref ? (
                  <ConsultationLink className="vg-band-cta" service={band.cta.service}>
                    {band.cta.label}
                    <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
                  </ConsultationLink>
                ) : (
                  <a
                    className="vg-band-cta"
                    href={band.cta.href}
                    {...(band.cta.href.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    {band.cta.label}
                    {band.cta.href.startsWith("http") ? (
                      <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
                    ) : (
                      <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
                    )}
                  </a>
                )
              )}
            </div>
          </div>
        </article>
      ))}
    </section>
  )
}
