import { ArrowRight } from "lucide-react"
import type { HomeLocale } from "@/lib/home-page-content"
import type { EditableHomeContent } from "@/lib/homepage-content-defaults"

/**
 * Vietnam Sourcing (brief §5D): khối trọng tâm cho nhà mua quốc tế. Một dải
 * ảnh toàn chiều rộng làm nhịp chuyển, quy trình bốn bước rõ ràng và CTA dẫn
 * tới trang /vietnam-sourcing cùng biểu mẫu yêu cầu nguồn cung ứng.
 */
export function SourcingSection({
  locale,
  content,
}: {
  locale: HomeLocale
  content: EditableHomeContent
}) {
  const base = locale === "en" ? "/en" : ""

  return (
    <section id="sourcing" className="vg-sourcing">
      <span id="trade" aria-hidden="true" />
      <div className="ds-container">
        <div className="vg-areas-head">
          <h2>{content.sourcingTitle}</h2>
          <p>{content.sourcingLead}</p>
        </div>
      </div>
      <figure className="vg-sourcing-media">
        <img src={content.sourcingImage} alt="" loading="lazy" decoding="async" />
      </figure>
      <div className="ds-container vg-sourcing-body">
        <ol className="vg-steps vg-steps--grid">
          {content.sourcingSteps.map((step, index) => (
            <li key={step.title}>
              <span className="vg-step-index" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <a className="vg-text-cta" href={`${base}/vietnam-sourcing#sourcing-request`}>
          {content.sourcingCta}
          <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}
