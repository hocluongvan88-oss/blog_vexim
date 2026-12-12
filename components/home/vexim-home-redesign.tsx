import { ArrowRight, ArrowUpRight, ChevronDown, Compass, Globe2, ShieldCheck, Sparkles } from "lucide-react"
import { ADDRESS, OPENING_HOURS_LABELS, PUBLIC_EMAIL, SOCIAL_PROFILES } from "@/lib/business-profile"
import { VEXIM_PHONE_DISPLAY, VEXIM_PHONE_TEL_URL } from "@/lib/contact-info"
import { CONSULTATION_OPTIONS, type HomeLocale } from "@/lib/home-page-content"
import { HOME_CLIENT_MESSAGES } from "@/lib/home-client-i18n"
import { ConsultationForm, ConsultationProvider } from "./consultation-form"
import { DEFAULT_HOME_CONTENT, type EditableHomeContent, type HomepageSection } from "@/lib/homepage-content-defaults"

const copy = {
  vi: {
    skip: "Bỏ qua đến nội dung chính", about: "Cách Vexim đồng hành", services: "Giải pháp", journey: "Cách bắt đầu", insights: "Kiến thức", contact: "Liên hệ", consult: "Trao đổi cùng Vexim",
    heroNote: "TUÂN THỦ · HIỆN DIỆN · KẾT NỐI", heroCard: "Một hành trình, ba điểm tựa", scroll: "Khám phá hành trình",
    serviceEyebrow: "BẮT ĐẦU TỪ ĐIỀU BẠN CẦN", aboutEyebrow: "KHÔNG CÓ MỘT CÔNG THỨC CHUNG", stepsEyebrow: "BƯỚC ĐẦU TIÊN RẤT ĐƠN GIẢN", contactLabel: "VEXIM GLOBAL · HÀ NỘI",
    phone: "Điện thoại / Zalo", email: "Email", address: "Địa chỉ", hours: "Giờ làm việc", explore: "Tìm hiểu thêm", serviceLinks: "Dịch vụ liên quan", company: "Vexim Global", links: "Khám phá", follow: "Kết nối", privacy: "Quyền riêng tư", blog: "Góc nhìn thị trường", marketTags: ["Hoa Kỳ · FDA", "Trung Quốc · GACC", "Hàn Quốc · MFDS"],
    pillars: [ShieldCheck, Globe2, Compass],
  },
  en: {
    skip: "Skip to main content", about: "How Vexim works", services: "Solutions", journey: "How to start", insights: "Insights", contact: "Contact", consult: "Talk with Vexim",
    heroNote: "COMPLIANCE · PRESENCE · CONNECTION", heroCard: "One journey, three ways forward", scroll: "Explore the journey",
    serviceEyebrow: "START WITH WHAT YOU NEED", aboutEyebrow: "THERE IS NO ONE-SIZE-FITS-ALL", stepsEyebrow: "A SIMPLE FIRST STEP", contactLabel: "VEXIM GLOBAL · HANOI",
    phone: "Phone / Zalo", email: "Email", address: "Address", hours: "Office hours", explore: "Explore", serviceLinks: "Related services", company: "Vexim Global", links: "Explore", follow: "Connect", privacy: "Privacy", blog: "Market insights", marketTags: ["United States · FDA", "China · GACC", "South Korea · MFDS"],
    pillars: [ShieldCheck, Globe2, Compass],
  },
} as const

function paragraphs(text: string, className = "") {
  return text.split(/\n\s*\n/).filter(Boolean).map((part, index) => <p className={className} key={`${index}-${part.slice(0, 18)}`}>{part}</p>)
}

function Image({ src, alt, className = "", priority = false }: { src: string; alt: string; className?: string; priority?: boolean }) {
  return <img src={src} alt={alt} className={className} loading={priority ? "eager" : "lazy"} decoding="async" fetchPriority={priority ? "high" : undefined} />
}

function Header({ locale }: { locale: HomeLocale }) {
  const t = copy[locale]
  const home = locale === "en" ? "/en" : "/"
  return <>
    <a className="vx-skip" href="#main-content">{t.skip}</a>
    <div className="vx-topline"><div className="vx-shell"><span>{locale === "vi" ? "Tử Tế · Tận Tâm · Trách Nhiệm" : "Thoughtful · Dedicated · Responsible"}</span><a href={VEXIM_PHONE_TEL_URL}>{VEXIM_PHONE_DISPLAY}<ArrowUpRight size={13} /></a></div></div>
    <header className="vx-header">
      <div className="vx-shell vx-header-inner">
        <a className="vx-logo" href={home} aria-label="Vexim Global"><img src="/brand/logo-320.webp" width="320" height="205" alt="Vexim Global" /></a>
        <nav className="vx-nav" aria-label={locale === "vi" ? "Điều hướng chính" : "Main navigation"}>
          <a href="#about">{t.about}</a><a href="#services">{t.services}</a><a href="#journey">{t.journey}</a><a href="/blog">{t.insights}</a>
        </nav>
        <div className="vx-header-actions">
          <nav className="vx-locale" aria-label={locale === "vi" ? "Chọn ngôn ngữ" : "Choose language"}><a href="/" lang="vi" aria-current={locale === "vi" ? "page" : undefined}>VI</a><span>/</span><a href="/en" lang="en" aria-current={locale === "en" ? "page" : undefined}>EN</a></nav>
          <a className="vx-button vx-button-small" href="#contact">{t.consult}<ArrowUpRight size={15} /></a>
        </div>
        <details className="vx-mobile-nav"><summary aria-label={locale === "vi" ? "Mở điều hướng" : "Open navigation"}><span /><span /><span /></summary><nav>
          <a href="#about">{t.about}</a><a href="#services">{t.services}</a><a href="#journey">{t.journey}</a><a href="/blog">{t.insights}</a><a href="#contact">{t.contact}</a>
          <div className="vx-mobile-locales"><a href="/" lang="vi">Tiếng Việt</a><a href="/en" lang="en">English</a></div>
        </nav></details>
      </div>
    </header>
  </>
}

function SectionHeading({ section, align = "left" }: { section: HomepageSection; align?: "left" | "center" }) {
  return <div className={`vx-section-heading ${align === "center" ? "is-center" : ""}`}>
    {section.eyebrow && <p className="vx-eyebrow">{section.eyebrow}</p>}
    <h2>{section.title}</h2>
    {section.description && <div className="vx-section-description">{paragraphs(section.description)}</div>}
  </div>
}

function Footer({ locale, content }: { locale: HomeLocale; content: EditableHomeContent }) {
  const t = copy[locale]
  const footer = content.sections.footer
  return <footer className="vx-footer">
    <div className="vx-shell">
      <div className="vx-footer-main">
        <div className="vx-footer-brand"><a href={locale === "en" ? "/en" : "/"} aria-label="Vexim Global"><img src="/brand/logo-320.webp" width="320" height="205" alt="Vexim Global" /></a><p>{footer.description}</p><span>{t.company}</span></div>
        <nav aria-label={t.links}><h2>{t.links}</h2><a href="/gioi-thieu">{t.about}</a><a href="/services/fda">{locale === "vi" ? "Tuân thủ xuất khẩu" : "Export compliance"}</a><a href="/services/export-sales">Vexim Trade</a><a href="/blog">{t.insights}</a><a href="/client-portal">{locale === "vi" ? "Cổng khách hàng" : "Client portal"}</a></nav>
        <nav aria-label={t.follow}><h2>{t.follow}</h2><a href={SOCIAL_PROFILES.facebook} target="_blank" rel="noopener noreferrer">Facebook <ArrowUpRight size={13} /></a><a href={SOCIAL_PROFILES.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={13} /></a><a href={SOCIAL_PROFILES.zalo} target="_blank" rel="noopener noreferrer">Zalo <ArrowUpRight size={13} /></a></nav>
        <div className="vx-footer-contact"><h2>{t.contact}</h2><a href={`mailto:${PUBLIC_EMAIL}`}>{PUBLIC_EMAIL}</a><a href={VEXIM_PHONE_TEL_URL}>{VEXIM_PHONE_DISPLAY}</a><p>{ADDRESS.streetAddress}, {ADDRESS.addressLocality}</p></div>
      </div>
      <div className="vx-footer-bottom"><p>© {new Date().getFullYear()} Vexim Global</p><a href={locale === "en" ? "/en/privacy" : "/privacy"}>{t.privacy}</a><span>{locale === "vi" ? OPENING_HOURS_LABELS.join(" · ") : "Mon–Fri 8:00–18:00 · Sat 8:00–12:00"}</span></div>
    </div>
  </footer>
}

export function VeximHomeRedesign({ locale, content = DEFAULT_HOME_CONTENT[locale] }: { locale: HomeLocale; content?: EditableHomeContent }) {
  const t = copy[locale]
  const section = content.sections
  const form = HOME_CLIENT_MESSAGES[locale].form
  const tel = VEXIM_PHONE_TEL_URL
  const marketTags = t.marketTags

  return <div className="vx-home" lang={locale} data-vexim-homepage>
    <Header locale={locale} />
    <ConsultationProvider>
      <main id="main-content">
        <section className="vx-hero" aria-labelledby="vx-hero-title">
          <div className="vx-shell vx-hero-grid">
            <div className="vx-hero-copy">
              <p className="vx-kicker"><span />{section.hero.eyebrow}</p>
              <h1 id="vx-hero-title">{section.hero.title}</h1>
              <p className="vx-hero-lead">{section.hero.description}</p>
              <div className="vx-hero-actions"><a className="vx-button" href={section.hero.primaryHref || "#services"}>{section.hero.primaryLabel}<ArrowUpRight size={17} /></a><a className="vx-text-link" href={section.hero.secondaryHref || "#contact"}>{section.hero.secondaryLabel}<ArrowRight size={17} /></a></div>
              <div className="vx-market-tags" aria-label={locale === "vi" ? "Một số thị trường và quy định" : "Selected markets and regulations"}>{marketTags.map((market) => <span key={market}>{market}</span>)}</div>
            </div>
            <figure className="vx-hero-visual">
              <Image src={section.hero.imageUrl || "/home/vexim-home-hero.jpg"} alt={section.hero.imageAlt} className="vx-hero-image" priority />
              <figcaption className="vx-hero-card"><span className="vx-card-icon"><Sparkles size={16} /></span><span><strong>{t.heroCard}</strong><small>{t.heroNote}</small></span><ArrowUpRight size={16} /></figcaption>
              <div className="vx-hero-orbit" aria-hidden="true"><span /><span /><span /></div>
            </figure>
          </div>
          <a className="vx-scroll-cue" href="#services"><span>{t.scroll}</span><span className="vx-scroll-line" /></a>
        </section>

        {section.values.enabled && <section className="vx-promise" aria-label={section.values.title}>
          <div className="vx-shell vx-promise-inner"><div><p className="vx-eyebrow">{section.values.eyebrow}</p><h2>{section.values.title}</h2></div><div className="vx-promise-points">{section.values.items.slice(0, 3).map((item, index) => <article key={`${item.title}-${index}`}><span>0{index + 1}</span><h3>{item.title}</h3></article>)}</div></div>
        </section>}

        {section.pillars.enabled && <section className="vx-services vx-section" id="services" aria-labelledby="vx-services-title">
          <div className="vx-shell">
            <div className="vx-services-intro"><div><p className="vx-eyebrow">{section.pillars.eyebrow || t.serviceEyebrow}</p><h2 id="vx-services-title">{section.pillars.title}</h2></div>{section.pillars.description && <p>{section.pillars.description}</p>}</div>
            <div className="vx-service-grid">{section.pillars.items.slice(0, 3).map((item, index) => {
              const Icon = t.pillars[index] || Compass
              return <article id={index === 2 ? "website" : undefined} className={`vx-service-card vx-service-card-${index + 1}`} key={`${item.title}-${index}`}>
                <div className="vx-service-top"><span className="vx-service-index">0{index + 1}</span><Icon size={20} strokeWidth={1.5} aria-hidden="true" /></div>
                <a className="vx-service-image" href={item.href || "#contact"} aria-label={`${item.title} — ${item.ctaLabel || t.explore}`}><Image src={item.imageUrl} alt={item.imageAlt} /></a>
                <div className="vx-service-copy" id={index === 2 ? "seo" : undefined}><h3><a href={item.href || "#contact"}>{item.title}</a></h3><p>{item.description}</p>
                  {item.features.length > 0 && <ul className="vx-service-features">{item.features.slice(0, 3).map((feature, i) => <li key={`${feature}-${i}`}>{feature}</li>)}</ul>}
                  {item.links.length > 0 && <details className="vx-service-links"><summary>{t.serviceLinks}<ChevronDown size={15} /></summary><ul>{item.links.map((link, i) => <li key={`${link.href}-${i}`}><a href={link.href}>{link.label}<ArrowUpRight size={13} /></a></li>)}</ul></details>}
                  {item.ctaLabel && <a className="vx-service-cta" href={item.href || "#contact"}>{item.ctaLabel}<ArrowRight size={16} /></a>}
                </div>
              </article>
            })}</div>
          </div>
        </section>}

        {section.about.enabled && <section className="vx-about vx-section" id="about" aria-labelledby="vx-about-title">
          <div className="vx-shell vx-about-grid"><figure className="vx-about-visual"><Image src={section.about.imageUrl} alt={section.about.imageAlt} /><span className="vx-about-caption"><span className="vx-caption-mark">V</span>{locale === "vi" ? "Từ Việt Nam, cùng nhìn xa hơn." : "Rooted in Vietnam. Looking further."}</span></figure>
            <div className="vx-about-copy"><p className="vx-eyebrow">{section.about.eyebrow || t.aboutEyebrow}</p><h2 id="vx-about-title">{section.about.title}</h2><div className="vx-rich-copy">{paragraphs(section.about.description)}</div><a className="vx-text-link" href={section.about.primaryHref || "/gioi-thieu"}>{section.about.primaryLabel}<ArrowRight size={17} /></a></div>
          </div>
        </section>}

        {section.expertise.enabled && <section className="vx-direction vx-section" aria-labelledby="vx-direction-title">
          <div className="vx-shell vx-direction-grid"><div className="vx-direction-copy"><p className="vx-eyebrow">{section.expertise.eyebrow}</p><h2 id="vx-direction-title">{section.expertise.title}</h2><p className="vx-direction-lead">{section.expertise.description}</p><ol>{section.expertise.items.slice(0, 3).map((item, index) => <li key={`${item.title}-${index}`}><span>0{index + 1}</span><div><h3>{item.title}</h3><p>{item.description}</p></div></li>)}</ol></div><figure className="vx-direction-image"><Image src={section.expertise.imageUrl} alt={section.expertise.imageAlt} /><figcaption>{locale === "vi" ? "Rõ điều cần làm. Vững bước tiếp theo." : "Clear on what matters. Ready for what comes next."}</figcaption></figure></div>
        </section>}

        {section.process.enabled && <section className="vx-journey vx-section" id="journey" aria-labelledby="vx-journey-title">
          <div className="vx-shell"><SectionHeading section={section.process} align="center" /><ol className="vx-journey-steps">{section.process.items.slice(0, 3).map((item, index) => <li key={`${item.title}-${index}`}><span className="vx-step-number">0{index + 1}</span><div><h3>{item.title}</h3><p>{item.description}</p></div>{index < 2 && <ArrowRight className="vx-step-arrow" size={19} aria-hidden="true" />}</li>)}</ol></div>
        </section>}

        {section.contact.enabled && <section className="vx-contact vx-section" id="contact" aria-labelledby="vx-contact-title">
          <div className="vx-shell vx-contact-grid"><div className="vx-contact-copy"><p className="vx-eyebrow">{section.contact.eyebrow}</p><h2 id="vx-contact-title">{section.contact.title}</h2><p className="vx-contact-lead">{section.contact.description}</p>
              <div className="vx-contact-direct"><span>{t.contactLabel}</span><a href={tel}><span>{t.phone}</span><strong>{VEXIM_PHONE_DISPLAY}<ArrowUpRight size={16} /></strong></a><a href={`mailto:${PUBLIC_EMAIL}`}><span>{t.email}</span><strong>{PUBLIC_EMAIL}<ArrowUpRight size={16} /></strong></a></div>
            </div><div className="vx-form-card" id="contact-form"><div className="vx-form-card-heading"><span>01 / 02</span><h3>{section.contact.primaryLabel}</h3><p>{locale === "vi" ? "Chỉ những thông tin cần thiết để Vexim có thể liên hệ với bạn." : "Just the details Vexim needs to get in touch."}</p></div>
              <ConsultationForm locale={locale} options={CONSULTATION_OPTIONS[locale]} labels={{ company: form.company, companyHint: form.companyHint, phone: form.phone, email: form.email, website: form.website, service: form.service, choose: form.choose, markets: form.markets, marketsHint: form.marketsHint, submit: form.submit }} />
            </div></div>
        </section>}
      </main>
    </ConsultationProvider>
    <Footer locale={locale} content={content} />
  </div>
}
