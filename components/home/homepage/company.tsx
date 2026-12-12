import type { EditableHomeContent } from "@/lib/homepage-content-defaults"

/**
 * Giới thiệu & cách làm việc: ảnh toàn chiều rộng làm nhịp chuyển, dưới là lưới
 * bất đối xứng — cột trái giới thiệu, số liệu và phạm vi công việc; cột phải là
 * quy trình bốn bước. Nền giấy mềm phân tách với hai khối trắng hai bên.
 */
export function CompanySection({
  content,
}: {
  content: EditableHomeContent
}) {
  return (
    <section id="approach" className="vg-company">
      <figure className="vg-company-media">
        <img src={content.companyImage} alt="" loading="lazy" decoding="async" />
      </figure>
      <div className="ds-container vg-company-grid">
        <div className="vg-company-intro" data-reveal>
          <h2>{content.companyTitle}</h2>
          <p className="vg-company-lead">{content.companyLead}</p>
          <div className="vg-proof">
            <strong>{content.proofValue}</strong>
            <span>{content.proofLabel}</span>
          </div>
          <div className="vg-scope">
            <h3>{content.scopeTitle}</h3>
            <ul>
              {content.scopeItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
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
