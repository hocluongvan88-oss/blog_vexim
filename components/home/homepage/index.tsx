import { SiteHeader } from "@/components/site-header"
import { HOME_CLIENT_MESSAGES } from "@/lib/home-client-i18n"
import type { HomeLocale } from "@/lib/home-page-content"
import type { EditableHomeContent, HomeSectionId } from "@/lib/homepage-content-defaults"
import type { HomepageArticle } from "@/lib/homepage-articles"
import { ConsultationProvider } from "../consultation-form"
import { AreasSection } from "./areas"
import { ClientsSection } from "./clients"
import { CompanySection } from "./company"
import { ContactSection } from "./contact"
import { HeroSection } from "./hero"
import { InsightsSection } from "./insights"
import { HomepageFooter } from "./footer"
import { RevealManager } from "./reveal"
import "./homepage.css"

/**
 * Trang chủ Vexim Global — kiến trúc Multi-business Corporate.
 *
 * Hành trình: hero nhận diện thương hiệu → dải khách hàng → ba lĩnh vực hoạt
 * động (trọng tâm) → cách làm việc & năng lực → kiến thức → liên hệ → footer.
 * Thứ tự và trạng thái hiển thị của các khối thân trang lấy từ CRM
 * (`sectionOrder` / `sectionHidden`), nên admin sắp xếp mà không đụng mã nguồn.
 *
 * Mọi copy thương mại đến từ `EditableHomeContent` (fallback tập trung trong
 * `lib/homepage-content-defaults.ts`); các liên kết dịch vụ lấy từ
 * `SERVICE_GROUPS` — cùng nguồn với menu đầu trang.
 */
export async function Homepage({
  locale,
  content,
  articles,
}: {
  locale: HomeLocale
  content: EditableHomeContent
  articles: HomepageArticle[]
}) {
  const text = HOME_CLIENT_MESSAGES[locale]
  const hidden = new Set<HomeSectionId>(content.sectionHidden)
  const ordered = content.sectionOrder.filter((id) => !hidden.has(id))
  const visibleLogos = content.clients.filter((logo) => logo.visible)

  const renderSection = (id: HomeSectionId) => {
    switch (id) {
      case "clients":
        return visibleLogos.length > 0 ? (
          <ClientsSection key={id} locale={locale} content={content} />
        ) : null
      case "areas":
        return <AreasSection key={id} locale={locale} content={content} />
      case "company":
        return <CompanySection key={id} content={content} />
      case "insights":
        return <InsightsSection key={id} locale={locale} content={content} articles={articles} />
      case "contact":
        return <ContactSection key={id} locale={locale} content={content} />
    }
  }

  return (
    <div className="vg-root" lang={locale} data-vexim-homepage>
      <a className="vg-skip" href="#main-content">
        {text.nav.skip}
      </a>
      <SiteHeader locale={locale} page="home" />
      <ConsultationProvider>
        <main id="main-content">
          <HeroSection locale={locale} content={content} />
          {ordered.map(renderSection)}
        </main>
      </ConsultationProvider>
      <HomepageFooter locale={locale} content={content} />
      <RevealManager />
    </div>
  )
}
