import type { HomeLocale } from "@/lib/home-page-content"
import type { EditableHomeContent } from "@/lib/homepage-content-defaults"

/**
 * Dải logo khách hàng: một hàng phẳng, đơn sắc, không khung. Nhãn bên trái nêu
 * rõ quan hệ, danh sách bên phải lấy từ dữ liệu CRM (có thể ẩn từng logo).
 */
export function ClientsSection({
  locale,
  content,
}: {
  locale: HomeLocale
  content: EditableHomeContent
}) {
  const logos = content.clients.filter((logo) => logo.visible)
  if (logos.length === 0) return null

  return (
    <section
      id="clients"
      className="vg-clients"
      aria-label={locale === "en" ? "Businesses that have worked with Vexim Global" : content.clientsLabel}
    >
      <div className="ds-container vg-clients-inner">
        <p className="vg-clients-label">{content.clientsLabel}</p>
        <ul className="vg-clients-list">
          {logos.map((logo) => (
            <li key={logo.src + logo.name}>
              <img src={logo.src} alt={logo.name} loading="lazy" decoding="async" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
