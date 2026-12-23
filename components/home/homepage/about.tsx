import { ArrowRight } from "lucide-react"
import type { EditableHomeContent } from "@/lib/homepage-content-defaults"

/**
 * Giới thiệu (brief §5F): ảnh doanh nghiệp toàn chiều rộng, nội dung editorial
 * và dải logo khách hàng thật (chỉ hiển thị logo đã được chủ website cung cấp).
 */
export function AboutSection({
  content,
}: {
  content: EditableHomeContent
}) {
  const visibleLogos = content.clients.filter((logo) => logo.visible)

  return (
    <section id="about" className="vg-about">
      <span id="company" aria-hidden="true" />
      <figure className="vg-company-media">
        <img src={content.aboutImage} alt="" loading="lazy" decoding="async" />
      </figure>
      <div className="ds-container vg-about-grid">
        <div className="vg-about-copy" data-reveal>
          <h2>{content.aboutTitle}</h2>
          <p className="vg-about-statement">{content.brandStatement}</p>
          <p className="vg-company-lead">{content.aboutLead}</p>
          <a className="vg-text-cta" href="/gioi-thieu">
            {content.aboutCta}
            <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
          </a>
        </div>
      </div>
      {visibleLogos.length > 0 && (
        <div id="clients" className="vg-clients">
          <div className="ds-container vg-clients-inner">
            <p className="vg-clients-label">{content.clientsLabel}</p>
            <ul className="vg-clients-list">
              {visibleLogos.map((logo) => (
                <li key={logo.name}>
                  <img src={logo.src} alt={logo.name} loading="lazy" decoding="async" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </section>
  )
}
