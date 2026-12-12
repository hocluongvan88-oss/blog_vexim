import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react"
import { ADDRESS, OPENING_HOURS_LABELS, PUBLIC_EMAIL, SOCIAL_PROFILES } from "@/lib/business-profile"
import { VEXIM_PHONE_DISPLAY } from "@/lib/contact-info"
import { CONSULTATION_OPTIONS, type HomeLocale } from "@/lib/home-page-content"
import { HOME_CLIENT_MESSAGES } from "@/lib/home-client-i18n"
import { ConsultationDialog } from "@/components/consultation-dialog"
import { ConsultationForm, ConsultationProvider } from "./consultation-form"
import { DEFAULT_HOME_CONTENT, type EditableHomeContent, type HomepageSection } from "@/lib/homepage-content-defaults"
import type { HomepageArticle } from "@/lib/homepage-articles"

const navCopy = {
  vi: { skip: "Bỏ qua đến nội dung chính", about: "Giới thiệu", compliance: "Tuân thủ", trade: "Sàn B2B", website: "Website", knowledge: "Kiến thức", contact: "Liên hệ", consult: "Tư vấn" },
  en: { skip: "Skip to main content", about: "About", compliance: "Compliance", trade: "B2B marketplace", website: "Websites", knowledge: "Knowledge", contact: "Contact", consult: "Consultation" },
} as const

function paragraphs(text: string, className?: string) {
  return text.split(/\n\s*\n/).filter(Boolean).map((part, index) => <p className={className} key={`${index}-${part.slice(0, 20)}`}>{part}</p>)
}

function Image({ src, alt, className = "", priority = false }: { src: string; alt: string; className?: string; priority?: boolean }) {
  if (!src) return <div className={`rv-image-placeholder ${className}`} aria-hidden="true" />
  return <img className={className} src={src} alt={alt} loading={priority ? "eager" : "lazy"} decoding="async" fetchPriority={priority ? "high" : undefined} />
}

function SectionHeading({ section, align = "left" }: { section: HomepageSection; align?: "left" | "wide" }) {
  return (
    <div className={`rv-section-heading ${align === "wide" ? "rv-section-heading-wide" : ""}`}>
      {section.eyebrow && <p className="rv-eyebrow">{section.eyebrow}</p>}
      {section.title && <h2>{section.title}</h2>}
      {section.description && <div className="rv-section-lead">{paragraphs(section.description)}</div>}
    </div>
  )
}

function HomepageHeader({ locale, consultLabel }: { locale: HomeLocale; consultLabel: string }) {
  const labels = navCopy[locale]
  return (
    <>
      <a className="rv-skip" href="#main-content">{labels.skip}</a>
      <header className="rv-header">
        <div className="rv-container rv-header-inner">
          <a className="rv-logo" href={locale === "en" ? "/en" : "/"} aria-label="Vexim Global">
            <img src="/brand/logo-320.webp" width="320" height="205" alt="Vexim Global" />
          </a>
          <nav className="rv-nav" aria-label={locale === "en" ? "Main navigation" : "Điều hướng chính"}>
            <a href="/gioi-thieu">{labels.about}</a>
            <a href="/services/fda">{labels.compliance}</a>
            <a href="/services/export-sales">{labels.trade}</a>
            <a href="#website-pillar">{labels.website}</a>
            <a href="/blog">{labels.knowledge}</a>
            <a href="#contact">{labels.contact}</a>
          </nav>
          <div className="rv-header-actions">
            <nav className="rv-locale" aria-label={locale === "en" ? "Language" : "Ngôn ngữ"}>
              <a href="/" lang="vi" aria-current={locale === "vi" ? "page" : undefined}>VI</a>
              <span aria-hidden="true">/</span>
              <a href="/en" lang="en" aria-current={locale === "en" ? "page" : undefined}>EN</a>
            </nav>
            <ConsultationDialog defaultService="" trackingSource="homepage_header">
              <a className="rv-header-cta" href="#contact">{consultLabel || labels.consult}<ArrowUpRight size={16} aria-hidden="true" /></a>
            </ConsultationDialog>
          </div>
          <details className="rv-mobile-menu">
            <summary aria-label={locale === "en" ? "Open navigation" : "Mở điều hướng"}><span /><span /><span /></summary>
            <nav aria-label={locale === "en" ? "Mobile navigation" : "Điều hướng di động"}>
              <a href="/gioi-thieu">{labels.about}</a>
              <a href="/services/fda">{labels.compliance}</a>
              <a href="/services/export-sales">{labels.trade}</a>
              <a href="#website-pillar">{labels.website}</a>
              <a href="/blog">{labels.knowledge}</a>
              <a href="#contact">{labels.contact}</a>
              <div className="rv-mobile-locales"><a href="/" lang="vi">Tiếng Việt</a><a href="/en" lang="en">English</a></div>
              <ConsultationDialog defaultService="" trackingSource="homepage_header">
                <a className="rv-header-cta" href="#contact">{consultLabel || labels.consult}<ArrowUpRight size={16} aria-hidden="true" /></a>
              </ConsultationDialog>
            </nav>
          </details>
        </div>
      </header>
    </>
  )
}

function contactValue(section: HomepageSection, pattern: RegExp, fallback: string) {
  return section.items.find((item) => pattern.test(item.title))?.description || fallback
}

function HomeFooter({ locale, section }: { locale: HomeLocale; section: HomepageSection }) {
  const labels = navCopy[locale]
  const email = contactValue(section, /email/i, PUBLIC_EMAIL)
  const phone = contactValue(section, /phone|điện thoại/i, VEXIM_PHONE_DISPLAY)
  const phoneHref = `tel:${phone.replace(/[^+\d]/g, "")}`
  const address = contactValue(section, /address|địa chỉ/i, `${ADDRESS.streetAddress}, ${ADDRESS.addressLocality}`)
  const hours = contactValue(section, /hours|giờ/i, OPENING_HOURS_LABELS.join(" · "))
  return (
    <footer className="rv-footer">
      <div className="rv-container">
        <div className="rv-footer-main">
          <div className="rv-footer-brand">
            <a className="rv-footer-logo" href={locale === "en" ? "/en" : "/"} aria-label="Vexim Global"><img src="/brand/logo-320.webp" width="320" height="205" alt="Vexim Global" /></a>
            <p>{section.description}</p>
          </div>
          <nav aria-label={locale === "en" ? "Company" : "Doanh nghiệp"}>
            <h2>{locale === "en" ? "Company" : "Doanh nghiệp"}</h2>
            <a href="/gioi-thieu">{labels.about}</a>
            <a href="/services/fda">{labels.compliance}</a>
            <a href="/services/export-sales">{labels.trade}</a>
            <a href="/blog">{labels.knowledge}</a>
            <a href="/client-portal">{locale === "en" ? "Client portal" : "Cổng khách hàng"}</a>
            <a href="/admin/login">{locale === "en" ? "Admin sign in" : "Đăng nhập quản trị"}</a>
          </nav>
          <nav aria-label={locale === "en" ? "Contact" : "Liên hệ"}>
            <h2>{locale === "en" ? "Contact" : "Liên hệ"}</h2>
            <a href={`mailto:${email}`}>{email}</a>
            <a href={phoneHref}>{phone}</a>
            <p>{address}</p>
            <p>{hours}</p>
          </nav>
          <nav aria-label={locale === "en" ? "Social links" : "Mạng xã hội"}>
            <h2>{locale === "en" ? "Follow Vexim" : "Kết nối với Vexim"}</h2>
            <a href={SOCIAL_PROFILES.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
            <a href={SOCIAL_PROFILES.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href={SOCIAL_PROFILES.zalo} target="_blank" rel="noopener noreferrer">Zalo</a>
          </nav>
        </div>
        <div className="rv-footer-bottom">
          <p>© {new Date().getFullYear()} Vexim Global</p>
          <a href={locale === "en" ? "/en/privacy" : "/privacy"}>{locale === "en" ? "Privacy policy" : "Chính sách quyền riêng tư"}</a>
        </div>
      </div>
    </footer>
  )
}

export function VeximComplianceHome({ locale, content = DEFAULT_HOME_CONTENT[locale], articles = [] }: { locale: HomeLocale; content?: EditableHomeContent; articles?: HomepageArticle[] }) {
  const sections = content.sections
  const labels = navCopy[locale]
  const form = HOME_CLIENT_MESSAGES[locale].form
  const projectItems = sections.projects.items.filter((item) => item.title.trim() && (item.description.trim() || item.imageUrl.trim()))
  const testimonialItems = sections.testimonials.items.filter((item) => item.title.trim() && item.description.trim())
  const clientItems = sections.clients.items.filter((item) => item.title.trim() && item.imageUrl.trim())
  const hasProjectData = sections.projects.enabled && projectItems.length > 0
  const hasTestimonialData = sections.testimonials.enabled && testimonialItems.length > 0
  const visibleArticles = articles.filter((article) => article.featured_image)
  const showKnowledge = sections.knowledge.enabled && visibleArticles.length > 0
  const email = contactValue(sections.footer, /email/i, PUBLIC_EMAIL)
  const phone = contactValue(sections.footer, /phone|điện thoại/i, VEXIM_PHONE_DISPLAY)
  const address = contactValue(sections.footer, /address|địa chỉ/i, `${ADDRESS.streetAddress}, ${ADDRESS.addressLocality}`)
  const phoneHref = `tel:${phone.replace(/[^+\d]/g, "")}`

  return (
    <div className="rv-home" lang={locale} data-vexim-homepage>
      <HomepageHeader locale={locale} consultLabel={sections.contact.primaryLabel} />
      <ConsultationProvider>
        <main id="main-content">
          {sections.hero.enabled && <section className="rv-hero" id="company" aria-labelledby="rv-hero-title">
            <div className="rv-container rv-hero-grid">
              <div className="rv-hero-copy">
                {sections.hero.eyebrow && <p className="rv-eyebrow">{sections.hero.eyebrow}</p>}
                <h1 id="rv-hero-title">{sections.hero.title}</h1>
                {paragraphs(sections.hero.description, "rv-hero-lead")}
                <div className="rv-actions">
                  {sections.hero.primaryLabel && <a className="rv-button rv-button-dark" href={sections.hero.primaryHref || "#services"}>{sections.hero.primaryLabel}<ArrowUpRight size={16} aria-hidden="true" /></a>}
                  {sections.hero.secondaryLabel && <a className="rv-text-link" href={sections.hero.secondaryHref || "#contact"}>{sections.hero.secondaryLabel}<ArrowRight size={17} aria-hidden="true" /></a>}
                </div>
              </div>
              <figure className="rv-hero-media">
                <Image src={sections.hero.imageUrl} alt={sections.hero.imageAlt} className="rv-hero-image" priority />
              </figure>
            </div>
          </section>}

          {sections.values.enabled && <section className="rv-values" aria-labelledby="rv-values-title">
            <div className="rv-container">
              <div className="rv-values-heading">
                {sections.values.eyebrow && <p className="rv-eyebrow">{sections.values.eyebrow}</p>}
                <h2 id="rv-values-title">{sections.values.title}</h2>
                {sections.values.description && <p>{sections.values.description}</p>}
              </div>
              <div className="rv-values-list">
                {sections.values.items.map((item, index) => <article key={`${item.title}-${index}`}>
                  <span className="rv-index">0{index + 1}</span><div><h3>{item.title}</h3>{item.description && <p>{item.description}</p>}</div>
                </article>)}
              </div>
            </div>
          </section>}

          {sections.about.enabled && <section className="rv-about rv-section" id="about" aria-labelledby="rv-about-title">
            <div className="rv-container rv-about-grid">
              <figure className="rv-about-media"><Image src={sections.about.imageUrl} alt={sections.about.imageAlt} className="rv-about-image" /></figure>
              <div className="rv-about-copy">
                {sections.about.eyebrow && <p className="rv-eyebrow">{sections.about.eyebrow}</p>}
                <h2 id="rv-about-title">{sections.about.title}</h2>
                <div className="rv-copy-block">{paragraphs(sections.about.description)}</div>
                {sections.about.primaryLabel && <a className="rv-text-link" href={sections.about.primaryHref || "/gioi-thieu"}>{sections.about.primaryLabel}<ArrowRight size={17} aria-hidden="true" /></a>}
              </div>
            </div>
          </section>}

          {sections.pillars.enabled && <section className="rv-services rv-section" id="services" aria-labelledby="rv-services-title">
            <div className="rv-container">
              <div className="rv-section-heading rv-section-heading-wide">
                {sections.pillars.eyebrow && <p className="rv-eyebrow">{sections.pillars.eyebrow}</p>}
                <div className="rv-services-heading-row"><h2 id="rv-services-title">{sections.pillars.title}</h2>{sections.pillars.description && <p>{sections.pillars.description}</p>}</div>
              </div>
              <div className="rv-pillar-grid">
                {sections.pillars.items.slice(0, 3).map((item, index) => <article className="rv-pillar" id={index === 2 ? "website-pillar" : undefined} key={`${item.title}-${index}`}>
                  <a className="rv-pillar-image" href={item.href || "#contact"} aria-label={`${item.ctaLabel || item.title}: ${item.title}`}><Image src={item.imageUrl} alt={item.imageAlt} /></a>
                  <div className="rv-pillar-copy">
                    <p className="rv-index">0{index + 1}</p>
                    <h3><a href={item.href || "#contact"}>{item.title}</a></h3>
                    <p>{item.description}</p>
                    {item.features.length > 0 && <ul className="rv-pillar-features">{item.features.map((feature, featureIndex) => <li key={`${feature}-${featureIndex}`}>{feature}</li>)}</ul>}
                    {item.links.length > 0 && <details className="rv-pillar-links">
                      <summary>{locale === "en" ? "View related services" : "Xem dịch vụ liên quan"}<ChevronDown size={16} aria-hidden="true" /></summary>
                      <ul>{item.links.map((link, linkIndex) => <li key={`${link.href}-${linkIndex}`}><a href={link.href}>{link.label}<ArrowUpRight size={14} aria-hidden="true" /></a></li>)}</ul>
                    </details>}
                    {item.ctaLabel && <a className="rv-text-link" href={item.href || "#contact"}>{item.ctaLabel}<ArrowRight size={16} aria-hidden="true" /></a>}
                  </div>
                </article>)}
              </div>
            </div>
          </section>}

          {sections.clients.enabled && clientItems.length > 0 && <section className="rv-clients" id="clients" aria-labelledby="rv-clients-title">
            <div className="rv-container">
              <div className="rv-clients-heading"><p className="rv-eyebrow">{sections.clients.eyebrow}</p><h2 id="rv-clients-title">{sections.clients.title}</h2></div>
              <ul className="rv-client-logos">{clientItems.map((item, index) => <li key={`${item.title}-${index}`}><Image src={item.imageUrl} alt={item.imageAlt || item.title} /></li>)}</ul>
            </div>
          </section>}

          {sections.expertise.enabled && <section className="rv-expertise rv-section" id="expertise" aria-labelledby="rv-expertise-title">
            <div className="rv-container rv-expertise-grid">
              <figure className="rv-expertise-media"><Image src={sections.expertise.imageUrl} alt={sections.expertise.imageAlt} /></figure>
              <div className="rv-expertise-copy">
                {sections.expertise.eyebrow && <p className="rv-eyebrow">{sections.expertise.eyebrow}</p>}
                <h2 id="rv-expertise-title">{sections.expertise.title}</h2>
                {sections.expertise.description && <p className="rv-expertise-lead">{sections.expertise.description}</p>}
                <ol>{sections.expertise.items.map((item, index) => <li key={`${item.title}-${index}`}><span className="rv-index">0{index + 1}</span><div><h3>{item.title}</h3><p>{item.description}</p></div></li>)}</ol>
              </div>
            </div>
          </section>}

          {hasProjectData && <section className="rv-projects rv-section" id="projects" aria-labelledby="rv-projects-title">
            <div className="rv-container">
              <SectionHeading section={sections.projects} align="wide" />
              <div className="rv-project-grid">{projectItems.map((item, index) => <article className="rv-project" key={`${item.title}-${index}`}>
                {item.imageUrl && <a className="rv-project-image" href={item.href || "#contact"}><Image src={item.imageUrl} alt={item.imageAlt} /></a>}
                {item.category && <p className="rv-eyebrow">{item.category}</p>}
                <h3>{item.title}</h3><p>{item.description}</p>
                {item.ctaLabel && <a className="rv-text-link" href={item.href || "#contact"}>{item.ctaLabel}<ArrowRight size={16} aria-hidden="true" /></a>}
              </article>)}</div>
            </div>
          </section>}

          {sections.process.enabled && <section className="rv-process rv-section" id="process" aria-labelledby="rv-process-title">
            <div className="rv-container">
              <SectionHeading section={sections.process} align="wide" />
              <ol className="rv-process-list">{sections.process.items.map((item, index) => <li key={`${item.title}-${index}`}><span className="rv-index">0{index + 1}</span><div><h3>{item.title}</h3><p>{item.description}</p></div></li>)}</ol>
            </div>
          </section>}

          {hasTestimonialData && <section className="rv-testimonials rv-section" id="testimonials" aria-labelledby="rv-testimonials-title">
            <div className="rv-container">
              <SectionHeading section={sections.testimonials} />
              <div className="rv-testimonial-grid">{testimonialItems.map((item, index) => <figure key={`${item.title}-${index}`}>
                <blockquote>{item.description}</blockquote><figcaption>{item.imageUrl && <Image src={item.imageUrl} alt={item.imageAlt} />}<div><strong>{item.title}</strong>{item.category && <span>{item.category}</span>}</div></figcaption>
              </figure>)}</div>
            </div>
          </section>}

          {sections.contact.enabled && <section className="rv-contact rv-section" id="contact" aria-labelledby="rv-contact-title">
            <div className="rv-container">
              <div className="rv-contact-intro">
                {sections.contact.eyebrow && <p className="rv-eyebrow rv-eyebrow-light">{sections.contact.eyebrow}</p>}
                <h2 id="rv-contact-title">{sections.contact.title}</h2>
                <p>{sections.contact.description}</p>
              </div>
              <div className="rv-contact-grid">
                <div className="rv-contact-details">
                  <h3>{locale === "en" ? "Talk with Vexim" : "Trao đổi với Vexim"}</h3>
                  <dl>
                    <div><dt>{locale === "en" ? "Phone / Zalo" : "Điện thoại / Zalo"}</dt><dd><a href={phoneHref}>{phone}</a></dd></div>
                    <div><dt>Email</dt><dd><a href={`mailto:${email}`}>{email}</a></dd></div>
                    <div><dt>{locale === "en" ? "Office" : "Địa chỉ"}</dt><dd>{address}</dd></div>
                  </dl>
                </div>
                <div className="rv-contact-form" id="contact-form">
                  {sections.contact.primaryLabel && <h3>{sections.contact.primaryLabel}</h3>}
                  <ConsultationForm locale={locale} options={CONSULTATION_OPTIONS[locale]} labels={{ company: form.company, companyHint: form.companyHint, phone: form.phone, email: form.email, website: form.website, service: form.service, choose: form.choose, markets: form.markets, marketsHint: form.marketsHint, submit: form.submit }} />
                </div>
              </div>
            </div>
          </section>}

          {showKnowledge && <section className="rv-knowledge rv-section" id="insights" aria-labelledby="rv-knowledge-title">
            <div className="rv-container">
              <div className="rv-knowledge-heading">
                <div>{sections.knowledge.eyebrow && <p className="rv-eyebrow">{sections.knowledge.eyebrow}</p>}<h2 id="rv-knowledge-title">{sections.knowledge.title}</h2></div>
                {sections.knowledge.description && <p>{sections.knowledge.description}</p>}
                {sections.knowledge.primaryLabel && <a className="rv-text-link" href={sections.knowledge.primaryHref || "/blog"}>{sections.knowledge.primaryLabel}<ArrowRight size={17} aria-hidden="true" /></a>}
              </div>
              <div className="rv-article-grid">{visibleArticles.slice(0, 3).map((article) => {
                const href = `/blog/${article.slug}`
                const date = article.published_at ? new Intl.DateTimeFormat(locale === "en" ? "en-US" : "vi-VN", { day: "2-digit", month: "short", year: "numeric" }).format(new Date(article.published_at)) : ""
                return <article className="rv-article" key={article.id}>
                  <a className="rv-article-image" href={href}><Image src={article.featured_image || ""} alt={article.title} /></a>
                  <div className="rv-article-meta">{article.category && <span>{article.category}</span>}{date && <time dateTime={article.published_at || undefined}>{date}</time>}</div>
                  <h3><a href={href}>{article.title}</a></h3>
                  {article.excerpt && <p>{article.excerpt}</p>}
                  <a className="rv-text-link" href={href}>{locale === "en" ? "Read article" : "Đọc bài viết"}<ArrowRight size={16} aria-hidden="true" /></a>
                </article>
              })}</div>
            </div>
          </section>}
        </main>
      </ConsultationProvider>
      {sections.footer.enabled && <HomeFooter locale={locale} section={sections.footer} />}
    </div>
  )
}
