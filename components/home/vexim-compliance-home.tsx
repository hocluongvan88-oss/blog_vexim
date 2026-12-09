import Link from "next/link"
import { SiteHeader } from "@/components/site-header"
import { ADDRESS, OPENING_HOURS_LABELS, PUBLIC_EMAIL } from "@/lib/business-profile"
import { VEXIM_PHONE_DISPLAY, VEXIM_PHONE_TEL_URL } from "@/lib/contact-info"
import {
  CONSULTATION_OPTIONS,
  HOME_CAPABILITY,
  HOME_CLIENT_LOGOS,
  HOME_HERO,
  HOME_KNOWLEDGE,
  HOME_TRADE,
  type HomeLocale,
} from "@/lib/home-page-content"
import { HOME_CLIENT_MESSAGES } from "@/lib/home-client-i18n"
import { ConsultationForm, ConsultationLink, ConsultationProvider } from "./consultation-form"
import { HomeFooter } from "./home-sections"
import { VeximHomeServiceGallery } from "./vexim-home-service-gallery"
import { VeximTradeFlowDiagram } from "./vexim-trade-flow-diagram"
import { DEFAULT_HOME_CONTENT, type EditableHomeContent } from "@/lib/homepage-content-defaults"
import type { HomepageArticle } from "@/lib/homepage-articles"

const serviceCards = {
  vi: [
    { pillar:"Tuân thủ quốc tế", name:"Hoa Kỳ: FDA", summary:"Đăng ký cơ sở thực phẩm và các thủ tục liên quan cho doanh nghiệp xuất khẩu sang Hoa Kỳ.", image:"/fda-food-safety-inspection-laboratory-professional.jpg", alt:"Kiểm tra an toàn thực phẩm", href:"/services/fda" },
    { pillar:"Tuân thủ quốc tế", name:"Trung Quốc: GACC", summary:"Hỗ trợ đăng ký mã doanh nghiệp xuất khẩu theo yêu cầu của Hải quan Trung Quốc.", image:"/china-customs-port-container-shipping-trade.jpg", alt:"Cảng container trong hoạt động thương mại quốc tế", href:"/services/gacc" },
    { pillar:"Tuân thủ quốc tế", name:"Hàn Quốc: MFDS", summary:"Tư vấn hồ sơ theo nhóm sản phẩm và yêu cầu chứng nhận tại Hàn Quốc.", image:"/korean-cosmetics-health-products-laboratory-qualit.jpg", alt:"Rà soát chất lượng sản phẩm", href:"/services/mfds" },
    { pillar:"Tuân thủ quốc tế", name:"Mỹ phẩm: MoCRA", summary:"Đăng ký cơ sở, liệt kê sản phẩm và các đầu việc tuân thủ mỹ phẩm vào Hoa Kỳ.", image:"/mocra-cosmetics-fda-registration.jpg", alt:"Rà soát sản phẩm mỹ phẩm", href:"/services/cosmetics/mocra-registration" },
    { pillar:"Giải pháp số", name:"Website & SEO quốc tế", summary:"Website xuất khẩu và hiện diện tìm kiếm hướng tới nhà mua hàng quốc tế.", image:"/home/catalog-device-800.webp", alt:"Giao diện website doanh nghiệp trên thiết bị số", href:"/#website" },
    { pillar:"Kết nối giao thương", name:"Vexim Trade", summary:"Danh bạ nhà cung cấp nông sản Việt Nam cho người mua nước ngoài.", image:"/home/export/veximtrade-marketplace.webp", alt:"Giao diện sàn Vexim Trade", href:"/services/export-sales" },
  ],
  en: [
    { pillar:"International compliance", name:"United States: FDA", summary:"Food facility registration and related filing work for businesses exporting to the United States.", image:"/fda-food-safety-inspection-laboratory-professional.jpg", alt:"Food safety inspection", href:"/services/fda" },
    { pillar:"International compliance", name:"China: GACC", summary:"Support with exporter registration codes under China Customs requirements.", image:"/china-customs-port-container-shipping-trade.jpg", alt:"Container port in international trade", href:"/services/gacc" },
    { pillar:"International compliance", name:"South Korea: MFDS", summary:"Guidance on documentation by product group and certification requirements in South Korea.", image:"/korean-cosmetics-health-products-laboratory-qualit.jpg", alt:"Product quality review", href:"/services/mfds" },
    { pillar:"International compliance", name:"Cosmetics: MoCRA", summary:"Facility registration, product listing and related compliance tasks for cosmetics entering the United States.", image:"/mocra-cosmetics-fda-registration.jpg", alt:"Cosmetics product review", href:"/services/cosmetics/mocra-registration" },
    { pillar:"Digital solutions", name:"Export website & international SEO", summary:"An export website and search presence built for international buyers.", image:"/home/catalog-device-800.webp", alt:"A company's website shown on digital devices", href:"/en#website" },
    { pillar:"Trade connections", name:"Vexim Trade", summary:"A directory of Vietnamese agricultural suppliers for overseas buyers.", image:"/home/export/veximtrade-marketplace.webp", alt:"The Vexim Trade marketplace", href:"/services/export-sales" },
  ],
} as const

const insightImages = [
  "/fda-food-safety-inspection-laboratory-professional.jpg",
  "/china-customs-port-container-shipping-trade.jpg",
  "/korean-cosmetics-health-products-laboratory-qualit.jpg",
]

const display = {
  vi: {
    skip:"Bỏ qua đến nội dung chính",
    companyPillars:["Tuân thủ theo thị trường nhập khẩu","Phạm vi hồ sơ được thống nhất trước","Hỗ trợ bằng tiếng Việt và tiếng Anh"], companyCta:"Tìm hiểu dịch vụ",
    serviceEyebrow:"Dịch vụ", serviceTitle:"Giải pháp theo thị trường và nhu cầu xuất khẩu", serviceIntro:"Bắt đầu từ thị trường bạn dự định tiếp cận. Mỗi dịch vụ có trang riêng mô tả phạm vi, hồ sơ cần chuẩn bị và quy trình thực hiện.", serviceCta:"Xem thêm dịch vụ", recurringEyebrow:"Kết nối giao thương", readArticle:"Đọc bài viết", capabilityEyebrow:"Cách chúng tôi làm việc", capabilityTitle:"Từng bước từ yêu cầu đến bàn giao", scopeTitle:"Phạm vi công việc", knowledgeEyebrow:"Kiến thức xuất khẩu", allArticles:"Xem blog", contactEyebrow:"Liên hệ tư vấn", contactCta:"Trao đổi với Vexim", phone:"Hotline / Zalo", email:"Email", address:"Địa chỉ", hours:"Giờ làm việc",
  },
  en: {
    skip:"Skip to main content",
    companyPillars:["Compliance based on the destination market","Agree the filing scope before work starts","Support in Vietnamese and English"], companyCta:"Explore services",
    serviceEyebrow:"Services", serviceTitle:"Support by destination market and export need", serviceIntro:"Start with the market you plan to enter. Each service page explains its scope, required documents and process.", serviceCta:"More services", recurringEyebrow:"Trade connections", readArticle:"Read article", capabilityEyebrow:"How we work", capabilityTitle:"From requirements to handover, step by step", scopeTitle:"Scope of work", knowledgeEyebrow:"Export knowledge", allArticles:"Read the blog", contactEyebrow:"Contact", contactCta:"Talk with Vexim", phone:"Phone / Zalo", email:"Email", address:"Address", hours:"Office hours",
  },
} as const

export function VeximComplianceHome({ locale, content = DEFAULT_HOME_CONTENT[locale], articles = [] }: { locale: HomeLocale; content?: EditableHomeContent; articles?: HomepageArticle[] }) {
  const t = display[locale]
  const hero = HOME_HERO[locale]
  const trade = HOME_TRADE[locale]
  const capability = HOME_CAPABILITY[locale]
  const knowledge = HOME_KNOWLEDGE[locale]
  const form = HOME_CLIENT_MESSAGES[locale].form
  const localePrefix = locale === "en" ? "/en" : ""

  return (
    <div className="vexim-consulo-home" lang={locale} data-vexim-homepage>
      <a className="vc-skip" href="#main-content">{t.skip}</a>
      <SiteHeader locale={locale} page="home" />
      <ConsultationProvider>
        <main id="main-content" lang={locale}>
          <section className="vc-company vc-hero" id="company">
            <img className="vc-hero-image" src={hero.image.src} alt="" width={hero.image.width} height={hero.image.height} fetchPriority="high" decoding="async" aria-hidden="true" />
            <div className="vc-hero-shade" aria-hidden="true" />
            <div className="vc-container vc-hero-content">
              <h1>{content.heroTitle}</h1>
              <p className="vc-lead">{content.heroLead}</p>
              <ul className="vc-pillars">{t.companyPillars.map((line)=><li key={line}><span aria-hidden="true">✓</span>{line}</li>)}</ul>
              <div className="vc-company-actions"><a className="vc-button vc-button-light" href={`${localePrefix}#services`}>{t.companyCta}<span aria-hidden="true">↗</span></a><ConsultationLink className="vc-hero-link" service="">{HOME_CLIENT_MESSAGES[locale].nav.consult}<span aria-hidden="true">→</span></ConsultationLink></div>
            </div>
          </section>

          <section className="vc-client-strip" id="clients" aria-label={locale === "en" ? "Business logos" : "Logo các doanh nghiệp"}>
            <div className="vc-container vc-client-row"><div className="vc-logo-marquee"><div className="vc-logo-track">{[false,true].map((duplicate)=><ul key={String(duplicate)} className="vc-logo-set" aria-hidden={duplicate || undefined}>{HOME_CLIENT_LOGOS.map((logo)=><li key={logo.name}><img src={logo.src} alt={duplicate ? "" : logo.name} width={logo.width} height={logo.height} loading="lazy" decoding="async"/></li>)}</ul>)}</div></div></div>
          </section>

          <section className="vc-services vc-section" id="services">
            <span id="website"/><span id="seo"/>
            <div className="vc-container">
              <div className="vc-services-heading">
                <div>
                  <p className="vc-eyebrow">{t.serviceEyebrow}</p>
                  <h2>{content.serviceTitle}</h2>
                </div>
                <p className="vc-services-lead">{content.serviceIntro}</p>
              </div>
              <VeximHomeServiceGallery cards={serviceCards[locale]} locale={locale}/>
            </div>
          </section>

          <section className="vc-trade vc-section" id="trade">
            <div className="vc-container vc-trade-grid">
              <header className="vc-trade-heading">
                <p className="vc-eyebrow vc-eyebrow-light">{t.recurringEyebrow}</p>
                <h2>{content.tradeTitle}</h2>
                <p className="vc-trade-copy">{content.tradeText}</p>
                <div className="vc-trade-actions">
                  <Link className="vc-button vc-button-light" href={trade.primary.href}>{trade.primary.label}<span aria-hidden="true">↗</span></Link>
                  <a className="vc-trade-secondary" href={trade.secondary.href} target="_blank" rel="noopener noreferrer">{trade.secondary.label}<span aria-hidden="true">↗</span></a>
                </div>
              </header>
              <VeximTradeFlowDiagram locale={locale}/>
            </div>
          </section>



          <section className="vc-proof vc-section" id="approach" aria-labelledby="vc-approach-title">
            <div className="vc-container vc-proof-grid">
              <div className="vc-proof-stat">
                <p className="vc-eyebrow vc-eyebrow-light">{t.capabilityEyebrow}</p>
                <strong>{capability.proof.value}</strong>
                <p>{capability.proof.label}</p>
                <img src="/home/export/food-processing-team.webp" alt={locale === "en" ? "Food production team at work" : "Đội ngũ tại cơ sở chế biến thực phẩm"} loading="lazy" decoding="async" />
              </div>
              <div className="vc-proof-copy">
                <header className="vc-approach-heading">
                  <p className="vc-eyebrow">{t.capabilityEyebrow}</p>
                  <h2 id="vc-approach-title">{content.approachTitle}</h2>
                  <p className="vc-proof-lead">{content.approachLead}</p>
                </header>
                <ol>{capability.steps.map((step,index)=><li key={step.title}><span>0{index+1}</span><div><h3>{step.title}</h3><p>{step.text}</p></div></li>)}</ol>
                <div className="vc-scope"><h3>{t.scopeTitle}</h3><ul>{capability.scope.items.map((item)=><li key={item}>{item}</li>)}</ul></div>
              </div>
            </div>
          </section>

          <section className="vc-knowledge vc-section" id="insights">
            <div className="vc-container">
              <div className="vc-insights-heading">
                <div>
                  <p className="vc-eyebrow">{t.knowledgeEyebrow}</p>
                  <h2>{content.knowledgeTitle}</h2>
                </div>
                <p className="vc-insights-lead">{content.knowledgeLead}</p>
                <Link className="vc-text-link vc-insights-cta" href={knowledge.all.href}>
                  {t.allArticles}<span aria-hidden="true">→</span>
                </Link>
              </div>
              {articles.length > 0 && (
                <div className="vc-blog-grid">
                  {articles.map((article, index) => {
                    const href = `/blog/${article.slug}`
                    return (
                      <article className="vc-blog-card" key={article.id}>
                        <Link className="vc-blog-image" href={href}>
                          <img src={article.featured_image || insightImages[index % insightImages.length]} alt={article.title} loading="lazy" decoding="async" />
                          <span aria-hidden="true">↗</span>
                        </Link>
                        <h3><Link href={href}>{article.title}</Link></h3>
                        {article.excerpt && <p className="vc-blog-summary">{article.excerpt}</p>}
                        <Link className="vc-text-link" href={href}>{t.readArticle}<span aria-hidden="true">→</span></Link>
                      </article>
                    )
                  })}
                </div>
              )}
            </div>
          </section>

          <section className="vc-contact vc-section" id="contact">
            <div className="vc-container">
              <header className="vc-contact-heading">
                <p className="vc-eyebrow vc-eyebrow-light">{t.contactEyebrow}</p>
                <h2>{HOME_CLIENT_MESSAGES[locale].nav.contact}</h2>
                <p className="vc-contact-lead">{HOME_CLIENT_MESSAGES[locale].form.note}</p>
              </header>
              <div className="vc-contact-grid">
                <div>
                  <dl><div><dt>{t.phone}</dt><dd><a href={VEXIM_PHONE_TEL_URL}>{VEXIM_PHONE_DISPLAY}</a></dd></div><div><dt>{t.email}</dt><dd><a href={`mailto:${PUBLIC_EMAIL}`}>{PUBLIC_EMAIL}</a></dd></div><div><dt>{t.address}</dt><dd>{ADDRESS.streetAddress}, {ADDRESS.addressLocality}</dd></div><div><dt>{t.hours}</dt><dd>{OPENING_HOURS_LABELS.map((line)=><span key={line}>{line}</span>)}</dd></div></dl>
                </div>
                <div className="vc-contact-form"><h3>{t.contactCta}</h3><ConsultationForm locale={locale} options={CONSULTATION_OPTIONS[locale]} labels={{company:form.company,companyHint:form.companyHint,phone:form.phone,email:form.email,website:form.website,service:form.service,choose:form.choose,markets:form.markets,marketsHint:form.marketsHint,submit:form.submit}}/></div>
              </div>
            </div>
          </section>
        </main>
      </ConsultationProvider>
      <HomeFooter locale={locale}/>
    </div>
  )
}
