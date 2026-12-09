import Link from "next/link"
import {
  type HomeLocale,
  CONSULTATION_OPTIONS,
} from "@/lib/home-page-content"
import {
  ADDRESS,
  OPENING_HOURS_LABELS,
  PUBLIC_EMAIL,
} from "@/lib/business-profile"
import { VEXIM_PHONE_DISPLAY, VEXIM_PHONE_TEL_URL } from "@/lib/contact-info"
import { ConsultationForm, ConsultationLink } from "./consultation-form"
import { HOME_CLIENT_MESSAGES } from "@/lib/home-client-i18n"
import { ReferenceMobileMenu } from "./reference-mobile-menu"

export interface HomeArticle {
  id: string
  slug: string
  title: string
  excerpt: string | null
  category: string | null
  featured_image: string | null
  published_at: string | null
}

const copy = {
  vi: {
    contact: "Liên hệ tư vấn",
    heroEyebrow: "Giải pháp xuất khẩu toàn diện",
    serviceEyebrow: "Dịch vụ của Vexim Global",
    heroTitle: "Đưa sản phẩm Việt vượt qua rào cản thị trường quốc tế",
    heroDescription: "Đồng hành cùng doanh nghiệp trong tuân thủ pháp lý, xây dựng hiện diện quốc tế và kết nối nhà mua toàn cầu.",
    consult: "Tư vấn ngay",
    services: "Xem dịch vụ",
    heroAlt: "Tàu hàng tại cảng biển",
    serviceTitle: "Ba giải pháp, một mục tiêu",
    serviceCards: [
      {
        id: "compliance",
        name: "Dịch vụ tuân thủ quốc tế",
        description: "Hỗ trợ doanh nghiệp đáp ứng yêu cầu pháp lý khi xuất khẩu thực phẩm, mỹ phẩm vào Mỹ và Trung Quốc.",
        alt: "Kiểm tra tại cơ sở sản xuất thực phẩm",
        items: ["Đăng ký FDA, GACC", "US Agent & Responsible Person", "FSVP, MoCRA, PIF và tư vấn liên quan"],
        link: "Tìm hiểu chi tiết",
        href: "/services/fda",
      },
      {
        id: "website",
        name: "Thiết kế website & SEO xuất khẩu",
        description: "Xây dựng hiện diện chuyên nghiệp và tăng khả năng tiếp cận nhà mua quốc tế.",
        alt: "Website doanh nghiệp xuất khẩu",
        items: ["Website dành cho doanh nghiệp xuất khẩu", "SEO theo thị trường mục tiêu", "Nội dung sản phẩm chuyên nghiệp"],
        link: "Xem giải pháp",
        href: "#contact",
      },
      {
        id: "trade",
        name: "Vexim Trade",
        description: "Nền tảng kết nối nhà cung cấp Việt Nam với nhà mua quốc tế.",
        alt: "Kết nối thương mại giữa các doanh nghiệp",
        items: ["Giới thiệu sản phẩm đến buyer tiềm năng", "Nhận và quản lý RFQ", "Hỗ trợ đàm phán & kết nối giao thương"],
        link: "Khám phá ngay",
        href: "/services/export-sales",
      },
    ],
    expertiseTitle: "Hiểu thị trường quốc tế, đồng hành từ thực tiễn",
    expertiseImage: "Cà phê Việt Nam",
    knowledgeTitle: "Kiến thức & Cập nhật",
    noPosts: "Bài viết mới sẽ được cập nhật tại đây.",
    allPosts: "Xem tất cả bài viết",
    supplierLink: "Đăng ký nhà cung cấp",
    ctaTitle: "Doanh nghiệp của bạn đang hướng đến thị trường nào?",
    ctaLead: "Chia sẻ sản phẩm, thị trường mục tiêu và kế hoạch của doanh nghiệp. Vexim sẽ cùng bạn xác định bước tiếp theo.",
  },
  en: {
    contact: "Talk to an adviser",
    heroEyebrow: "A complete export solution",
    serviceEyebrow: "Vexim Global services",
    heroTitle: "Helping Vietnamese products enter international markets",
    heroDescription: "We work alongside businesses on regulatory compliance, international visibility and connections with global buyers.",
    consult: "Talk to us",
    services: "Explore services",
    heroAlt: "Cargo ship at a seaport",
    serviceTitle: "Three solutions, one goal",
    serviceCards: [
      {
        id: "compliance",
        name: "International compliance",
        description: "Support for businesses navigating legal requirements for exporting food and cosmetics to the United States and China.",
        alt: "Inspection at a food production facility",
        items: ["FDA and GACC registration", "US Agent & Responsible Person", "FSVP, MoCRA, PIF and related guidance"],
        link: "Learn more",
        href: "/services/fda",
      },
      {
        id: "website",
        name: "Export website & SEO",
        description: "Build a professional presence and improve visibility with international buyers.",
        alt: "Website for an export business",
        items: ["Websites for exporting businesses", "SEO for target markets", "Professional product content"],
        link: "Explore solutions",
        href: "#contact",
      },
      {
        id: "trade",
        name: "Vexim Trade",
        description: "A platform connecting Vietnamese suppliers with international buyers.",
        alt: "Trade connections between businesses",
        items: ["Introduce products to potential buyers", "Receive and manage RFQs", "Support negotiation and trade connections"],
        link: "Discover Vexim Trade",
        href: "/services/export-sales",
      },
    ],
    expertiseTitle: "International market insight, grounded in practice",
    expertiseImage: "Vietnamese coffee cherries",
    knowledgeTitle: "Insights & updates",
    noPosts: "New articles will appear here.",
    allPosts: "View all articles",
    supplierLink: "Register as a supplier",
    ctaTitle: "Which market is your business preparing to enter?",
    ctaLead: "Tell us about your product, target market and plans. We can help you work out the next step.",
  },
} as const

function dateLabel(value: string | null, locale: HomeLocale) {
  if (!value) return ""
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ""
  return new Intl.DateTimeFormat(locale === "vi" ? "vi-VN" : "en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date)
}

function referenceArticleImage(category: string | null) {
  const value = category?.toLocaleLowerCase() || ""
  if (value.includes("fda")) return "/home/reference/fda-article.webp"
  if (value.includes("gacc")) return "/home/reference/gacc-article.webp"
  if (value.includes("mocra")) return "/home/reference/mocra-article.webp"
  return null
}

export function EditorialHome({ locale, articles }: { locale: HomeLocale; articles: HomeArticle[] }) {
  const t = copy[locale]
  const base = locale === "en" ? "/en" : ""
  const formText = HOME_CLIENT_MESSAGES[locale].form
  const nav = locale === "vi"
    ? [["Trang chủ", base || "/"], ["Tuân thủ quốc tế", "/services/fda"], ["Website & SEO", base ? `${base}#website` : "/#website"], ["Vexim Trade", "/services/export-sales"], ["Kiến thức", "/blog"], ["Về chúng tôi", "/gioi-thieu"]]
    : [["Home", base || "/en"], ["International compliance", "/services/fda"], ["Website & SEO", base ? `${base}#website` : "/#website"], ["Vexim Trade", "/services/export-sales"], ["Insights", "/blog"], ["About us", "/gioi-thieu"]]
  const aboutBenefits = locale === "vi"
    ? ["Tập trung thị trường|Mỹ và Trung Quốc", "Giải pháp linh hoạt|và hiệu quả", "Đồng hành cùng|doanh nghiệp xuất khẩu", "Hướng đến|phát triển bền vững"]
    : ["Focus markets|United States and China", "Flexible solutions|that work in practice", "Alongside|exporting businesses", "Working toward|long-term sustainability"]

  return (
    <div className="editorial-home" data-editorial-home lang={locale}>
      <a className="skip-link" href="#main-content">{HOME_CLIENT_MESSAGES[locale].nav.skip}</a>
      <header className="header">
        <div className="nav wrap">
          <Link className="brand" href={base || "/"} aria-label="Vexim Global">
            <img src="/home/reference/logo.webp" alt="Vexim Global" width="145" height="32" />
          </Link>
          <ReferenceMobileMenu>
            <nav id="navigation" aria-label={locale === "vi" ? "Điều hướng chính" : "Main navigation"}>
              {nav.map(([label, href], i) => i === 1 ? (
                <details className="compliance-menu" key={i}>
                  <summary>{label}<span aria-hidden="true"> ⌄</span></summary>
                  <div className="compliance-links">
                    <a href="/services/fda">{locale === "vi" ? "Đăng ký FDA" : "FDA registration"}</a>
                    <a href="/services/gacc">{locale === "vi" ? "Đăng ký GACC" : "GACC registration"}</a>
                    <a href="/services/us-agent">US Agent</a>
                    <a href="/services/fsvp">FSVP</a>
                    <a href="/services/cosmetics/mocra-registration">MoCRA</a>
                    <a href="/client-portal">{locale === "vi" ? "Cổng khách hàng" : "Client portal"}</a>
                  </div>
                </details>
              ) : <a href={href} key={i}>{label}</a>)}
              <a href="/" lang="vi">Tiếng Việt</a><a href="/en" lang="en">English</a>
            </nav>
          </ReferenceMobileMenu>
          <div className="nav-end">
            <details className="language" data-language-switcher>
              <summary>{locale.toUpperCase()} <span aria-hidden="true">⌄</span></summary>
              <div className="language-options"><a href="/" lang="vi">Tiếng Việt</a><a href="/en" lang="en">English</a></div>
            </details>
            <a className="btn primary nav-cta" href="#contact">{t.contact}</a>
          </div>
        </div>
      </header>

      <main id="main-content" lang={locale}>
        <section className="hero" id="home">
          <div className="hero-image" role="img" aria-label={t.heroAlt} />
          <div className="wrap hero-inner">
            <div className="hero-copy">
              <p className="eyebrow">{t.heroEyebrow}</p>
              <h1>{locale === "vi" ? <>Đưa sản phẩm Việt<br className="desktop-break" /> vượt qua rào cản thị trường quốc tế</> : t.heroTitle}</h1>
              <p className="hero-desc">{locale === "vi" ? <>Đồng hành cùng doanh nghiệp trong tuân thủ pháp lý,<br className="desktop-break" /> xây dựng hiện diện quốc tế và kết nối nhà mua toàn cầu.</> : t.heroDescription}</p>
              <div className="actions">
                <a className="btn primary" href="#contact">{t.consult}<span aria-hidden="true">→</span></a>
                <a className="btn outline" href="#services">{t.services}</a>
              </div>
            </div>
          </div>
        </section>

        <section className="trust" aria-label={locale === "vi" ? "Năng lực Vexim" : "How we work"}>
          <div className="wrap trust-grid">
            <div className="trust-item"><svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="12" cy="9" r="4"/><path d="M3 26v-3a9 9 0 0 1 18 0v3zM22 5a4 4 0 0 1 0 8m2 4a7 7 0 0 1 5 7v2h-5"/></svg><p>{locale === "vi" ? <>Chuyên gia quốc tế<br/>và mạng lưới đối tác uy tín</> : <>International experts<br/>and trusted partners</>}</p></div>
            <div className="trust-item"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3 28 8v9c0 6-7 11-12 13C11 28 4 23 4 17V8zM10 16l4 4 8-9"/></svg><p>{locale === "vi" ? <>Quy trình rõ ràng<br/>hỗ trợ đáp ứng yêu cầu</> : <>A clear process<br/>to support compliance</>}</p></div>
            <div className="trust-item"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 27V17h5v10zM13 27V11h5v16zM22 27V4h5v23z"/></svg><p>{locale === "vi" ? <>Giải pháp thực tiễn<br/>phù hợp từng doanh nghiệp</> : <>Practical solutions<br/>for each business</>}</p></div>
            <div className="trust-item"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 19v-4a11 11 0 0 1 22 0v4M5 15H3v9h6v-9zM27 15h2v9h-6v-9zM27 24c0 4-5 5-9 5"/></svg><p>{locale === "vi" ? <>Đồng hành dài hạn<br/>trên hành trình xuất khẩu</> : <>Long-term support<br/>throughout the export journey</>}</p></div>
          </div>
        </section>

        <section id="services" className="services wrap">
          <span id="solutions" /><span id="the-gap" />
          <div className="section-head">
            <p className="eyebrow">{t.serviceEyebrow}</p><h2>{t.serviceTitle}</h2><div className="accent" />
          </div>
          <div className="service-grid">
            {t.serviceCards.map((service) => (
              <article className="service" id={service.id === "website" ? "web" : service.id} key={service.id}>
                {service.id === "website" && <><span id="website" /><span id="seo" /></>}
                {service.id === "trade" ? <a href="https://www.veximtrade.com/" aria-label={service.alt} target="_blank" rel="noopener noreferrer"><img src="/home/reference/trade.webp" alt={service.alt} width="301" height="166" loading="lazy" decoding="async" /></a> : <img src={service.id === "compliance" ? "/home/reference/compliance.webp" : "/home/reference/website.webp"} alt={service.alt} width="301" height="166" loading="lazy" decoding="async" />}
                <div className="service-copy">
                  <h3>{service.name}</h3><p>{service.description}</p>
                  <ul>{service.items.map((item) => <li key={item}>{item}</li>)}</ul>
                  {service.id === "website" ? <ConsultationLink className="more" service="website">{service.link}<span aria-hidden="true"> →</span></ConsultationLink> : <a className="more" href={service.id === "trade" ? "https://veximtrade.com/" : service.href} target={service.id === "trade" ? "_blank" : undefined} rel={service.id === "trade" ? "noopener noreferrer" : undefined}>{service.link}<span aria-hidden="true"> →</span></a>}
                  {service.id === "trade" && <a className="supplier-link" href="https://veximtrade.com/supplier/register" target="_blank" rel="noopener noreferrer">{t.supplierLink}<span aria-hidden="true"> ↗</span></a>}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="about" id="about">
          <div className="about-top">
            <div className="about-image" role="img" aria-label={t.expertiseImage} />
            <div className="wrap about-inner">
              <div className="about-copy"><p className="eyebrow">{locale === "vi" ? "Vì sao chọn Vexim Global" : "Why Vexim Global"}</p><h2>{t.expertiseTitle}</h2><div className="accent" /></div>
            </div>
          </div>
          <div className="wrap about-grid">
            {aboutBenefits.map((item, i) => <div key={item}><span className="symbol" aria-hidden="true">{["◎", "⚙", "◇", "↗"][i]}</span><p>{item.split("|").map((line, j) => <span key={j}>{line}{j === 0 && <br/>}</span>)}</p></div>)}
          </div>
        </section>

        <section id="knowledge" className="knowledge wrap">
          <span id="insights" /><span id="projects" />
          <div className="knowledge-heading"><h2>{t.knowledgeTitle}</h2><a className="more" href="/blog">{t.allPosts}<span aria-hidden="true"> →</span></a></div>
          {articles.length ? <div className="article-grid">{articles.map((article) => <article key={article.id}>
            {(article.featured_image || referenceArticleImage(article.category)) && <a href={`/blog/${article.slug}`} aria-hidden="true" tabIndex={-1}><img src={article.featured_image || referenceArticleImage(article.category) || ""} alt="" loading="lazy" decoding="async" /></a>}
            <div><h3><a href={`/blog/${article.slug}`}>{article.title}</a></h3><p>{article.category || "Vexim Global"}{article.published_at ? ` · ${dateLabel(article.published_at, locale)}` : ""}</p></div>
          </article>)}</div> : <p className="no-posts">{t.noPosts}</p>}
        </section>

        <section id="contact" className="contact">
          <div className="wrap contact-inner"><div><h2>{t.ctaTitle}</h2><p>{locale === "vi" ? "Trao đổi cùng Vexim để tìm giải pháp phù hợp." : "Talk with Vexim to find the right solution."}</p></div><a className="btn light" href="https://www.veximglobal.com/">{locale === "vi" ? "Đến website Vexim" : "Visit Vexim"} →</a></div>
          <div className="wrap contact-form-panel">
            <div className="contact-form-intro"><p>{t.ctaLead}</p><dl>
              <div><dt>{locale === "vi" ? "Điện thoại" : "Phone"}</dt><dd><a href={VEXIM_PHONE_TEL_URL}>{VEXIM_PHONE_DISPLAY}</a></dd></div>
              <div><dt>Email</dt><dd><a href={`mailto:${PUBLIC_EMAIL}`}>{PUBLIC_EMAIL}</a></dd></div>
              <div><dt>{locale === "vi" ? "Địa chỉ" : "Address"}</dt><dd>{ADDRESS.streetAddress}, {ADDRESS.addressLocality}</dd></div>
              <div><dt>{locale === "vi" ? "Giờ làm việc" : "Opening hours"}</dt><dd>{OPENING_HOURS_LABELS.map((line) => <span key={line}>{line}</span>)}</dd></div>
            </dl></div>
            <div className="contact-form"><ConsultationForm locale={locale} options={CONSULTATION_OPTIONS[locale]} labels={{company:formText.company,companyHint:formText.companyHint,phone:formText.phone,email:formText.email,website:formText.website,service:formText.service,choose:formText.choose,markets:formText.markets,marketsHint:formText.marketsHint,submit:formText.submit}} /></div>
          </div>
        </section>
      </main>
      <footer className="footer"><div className="wrap"><strong>Vexim Global</strong><span>{locale === "vi" ? "Tuân thủ · Hiện diện · Kết nối" : "Compliance · Visibility · Connections"}</span></div></footer>
    </div>
  )
}
