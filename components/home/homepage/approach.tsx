import type { EditableHomeContent } from "@/lib/homepage-content-defaults"

/**
 * Cách làm việc (brief §5E): bốn bước, bố cục danh sách có đường kẻ mảnh.
 * Không sơ đồ hoạt hình, không thống kê trang trí.
 */
export function ApproachSection({ content }: { content: EditableHomeContent }) {
  return (
    <section id="approach" className="vg-approach">
      <div className="ds-container vg-approach-grid">
        <div className="vg-approach-intro" data-reveal>
          <h2>{content.companyTitle}</h2>
          <p className="vg-company-lead">{content.companyLead}</p>
        </div>
        <ol className="vg-steps" data-reveal>
          {content.steps.map((step, index) => (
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
      </div>
    </section>
  )
}
