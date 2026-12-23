import { SiteHeader } from "@/components/site-header"
import { HOME_CLIENT_MESSAGES } from "@/lib/home-client-i18n"
import type { HomeLocale } from "@/lib/home-page-content"
import type { EditableHomeContent, HomeSectionId } from "@/lib/homepage-content-defaults"
import { ConsultationProvider } from "../consultation-form"
import { AboutSection } from "./about"
import { ApproachSection } from "./approach"
import { ContactSection } from "./contact"
import { HeroSection } from "./hero"
import { ServicesSection } from "./services"
import { SourcingSection } from "./sourcing"
import { HomepageFooter } from "./footer"
import { RevealManager } from "./reveal"
import "./homepage.css"

/**
 * Trang chủ Vexim Global — kiến trúc theo brief chủ website 12/2026.
 *
 * Hành trình: hero nhận diện → ba dịch vụ editorial → Vietnam Sourcing →
 * cách làm việc → giới thiệu → liên hệ (hai luồng khách hàng) → footer.
 * Thứ tự và trạng thái hiển thị của các khối thân trang lấy từ CRM
 * (`sectionOrder` / `sectionHidden`), nên admin sắp xếp mà không đụng mã nguồn.
 *
 * Mọi copy thương mại đến từ `EditableHomeContent` (fallback tập trung trong
 * `lib/homepage-content-defaults.ts`).
 */
export async function Homepage({
  locale,
  content,
}: {
  locale: HomeLocale
  content: EditableHomeContent
}) {
  const text = HOME_CLIENT_MESSAGES[locale]
  const hidden = new Set<HomeSectionId>(content.sectionHidden)
  const ordered = content.sectionOrder.filter((id) => !hidden.has(id))

  const renderSection = (id: HomeSectionId) => {
    switch (id) {
      case "services":
        return <ServicesSection key={id} locale={locale} content={content} />
      case "sourcing":
        return <SourcingSection key={id} locale={locale} content={content} />
      case "approach":
        return <ApproachSection key={id} content={content} />
      case "about":
        return <AboutSection key={id} content={content} />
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
