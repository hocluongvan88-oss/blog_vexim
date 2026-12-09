import Link from "next/link"
import {
  HOME_CASE,
  HOME_CLIENT_LOGOS,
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
    nav: [
      ["Trang chủ", "/"],
      ["Tuân thủ quốc tế", "/services/fda"],
      ["Website & SEO", "/#website"],
      ["Vexim Trade", "/services/export-sales"],
      ["Kiến thức", "/blog"],
      ["Về chúng tôi", "/gioi-thieu"],
    ],
    contact: "Liên hệ tư vấn",
    heroTitle: "Đưa sản phẩm Việt vượt qua rào cản thị trường quốc tế",
    heroDescription:
      "Đồng hành cùng doanh nghiệp trong tuân thủ pháp lý, xây dựng hiện diện quốc tế và kết nối nhà mua toàn cầu.",
    consult: "Tư vấn ngay",
    services: "Xem dịch vụ",
    heroAlt: "Tàu container và hoạt động giao thương tại cảng biển quốc tế",
    strengths: [
      "Chuyên gia và mạng lưới đối tác quốc tế",
      "Quy trình làm việc rõ ràng",
      "Giải pháp phù hợp với từng doanh nghiệp",
      "Đồng hành dài hạn",
    ],
    serviceTitle: "Ba giải pháp, một mục tiêu",
    serviceIntro:
      "Từ hồ sơ tuân thủ đến hiện diện số và kết nối giao thương, mỗi giải pháp được xây dựng quanh kế hoạch xuất khẩu của doanh nghiệp.",
    serviceCards: [
      {
        id: "compliance",
        name: "Dịch vụ tuân thủ quốc tế",
        description:
          "Chuẩn bị và rà soát hồ sơ theo yêu cầu của thị trường nhập khẩu, với phạm vi công việc rõ ràng ngay từ đầu.",
        image: "/home/export-documentation-800.webp",
        alt: "Hồ sơ xuất khẩu được rà soát cùng thông tin thị trường quốc tế",
        items: ["Đăng ký FDA, GACC", "US Agent & Responsible Person", "FSVP, MoCRA và tư vấn tuân thủ"],
        link: "Tìm hiểu dịch vụ tuân thủ",
        href: "/services/fda",
        featured: true,
      },
      {
        id: "website",
        name: "Thiết kế website & SEO xuất khẩu",
        description:
          "Xây dựng thông tin doanh nghiệp rõ ràng, dễ kiểm chứng và phù hợp với cách nhà mua tìm kiếm nhà cung cấp.",
        image: "/home/buyer-meeting-800.webp",
        alt: "Cuộc trao đổi giữa nhà cung cấp và nhà mua quốc tế",
        items: ["Website dành cho doanh nghiệp xuất khẩu", "SEO theo thị trường mục tiêu", "Tối ưu nội dung và khả năng tiếp cận nhà mua"],
        link: "Trao đổi về website & SEO",
        href: "#contact",
        featured: false,
      },
      {
        id: "trade",
        name: "Vexim Trade",
        description:
          "Giới thiệu sản phẩm Việt đến nhà mua quốc tế và hỗ trợ doanh nghiệp quản lý đầu mối giao thương.",
        image: "/home/export/veximtrade-marketplace.webp",
        alt: "Giao diện website Vexim Trade dành cho nhà mua và nhà cung cấp",
        items: ["Giới thiệu sản phẩm đến nhà mua quốc tế", "Tiếp nhận và quản lý RFQ", "Hỗ trợ kết nối giao thương"],
        link: "Tìm hiểu Vexim Trade",
        href: "/services/export-sales",
        featured: false,
      },
    ],
    expertiseTitle: "Hiểu thị trường quốc tế, đồng hành từ thực tiễn",
    expertiseLead:
      "Mỗi thị trường có bộ yêu cầu riêng. Vexim cùng doanh nghiệp làm rõ sản phẩm, rà soát hồ sơ hiện có và xác định từng đầu việc trước khi triển khai.",
    expertiseSteps: [
      ["Xác định thị trường và sản phẩm", "Làm rõ đích đến, mặt hàng và kế hoạch xuất hàng để xác định yêu cầu phù hợp."],
      ["Rà soát hiện trạng hồ sơ", "Đối chiếu thông tin doanh nghiệp, cơ sở sản xuất và nhãn với yêu cầu liên quan."],
      ["Chuẩn bị và theo dõi", "Thống nhất phần việc của mỗi bên, theo dõi bổ sung và bàn giao thông tin cần thiết."],
    ],
    expertiseImage: "Đội ngũ tại cơ sở sản xuất đang kiểm tra sản phẩm trong quy trình chế biến",
    clientsTitle: "Khách hàng và dự án thực tế",
    clientsIntro: "Tư liệu khách hàng và hồ sơ dự án đã được công bố trên các trang dịch vụ của Vexim.",
    caseTitle: "Một trường hợp đã hoàn tất: Libra Việt Nam",
    caseLead: "Từ rà soát cơ sở đến hoàn tất đăng ký FDA và bàn giao thông tin đăng ký cho kế hoạch xuất khẩu sang Hoa Kỳ.",
    caseLink: "Xem hồ sơ dự án Libra",
    knowledgeTitle: "Kiến thức & cập nhật",
    knowledgeLead: "Bài viết mới từ Vexim Global về quy định thị trường và hoạt động xuất khẩu.",
    read: "Đọc bài viết",
    supplierLink: "Đăng ký nhà cung cấp",
    noPosts: "Bài viết mới sẽ được cập nhật tại đây.",
    allPosts: "Xem tất cả bài viết",
    ctaTitle: "Doanh nghiệp của bạn đang hướng đến thị trường nào?",
    ctaLead: "Chia sẻ sản phẩm, thị trường mục tiêu và kế hoạch của doanh nghiệp. Vexim sẽ cùng bạn xác định bước tiếp theo.",
  },
  en: {
    nav: [
      ["Home", "/en"],
      ["International compliance", "/services/fda"],
      ["Website & SEO", "/en#website"],
      ["Vexim Trade", "/services/export-sales"],
      ["Insights", "/blog"],
      ["About us", "/gioi-thieu"],
    ],
    contact: "Talk to an adviser",
    heroTitle: "Helping Vietnamese products enter international markets",
    heroDescription:
      "We work alongside businesses on regulatory compliance, international visibility and connections with global buyers.",
    consult: "Talk to us",
    services: "Explore services",
    heroAlt: "Container vessel and international trade activity at a seaport",
    strengths: [
      "Specialists and international partner network",
      "A clear working process",
      "Solutions shaped around each business",
      "Long-term support",
    ],
    serviceTitle: "Three solutions, one goal",
    serviceIntro:
      "From compliance documentation to digital presence and trade connections, each solution supports the business's export plan.",
    serviceCards: [
      {
        id: "compliance",
        name: "International compliance",
        description:
          "Prepare and review documentation against importing-market requirements, with a clear scope of work from the start.",
        image: "/home/export-documentation-800.webp",
        alt: "Export documents reviewed alongside international market information",
        items: ["FDA and GACC registration", "US Agent & Responsible Person", "FSVP, MoCRA and compliance advice"],
        link: "Explore compliance services",
        href: "/services/fda",
        featured: true,
      },
      {
        id: "website",
        name: "Export website & SEO",
        description:
          "Present clear, verifiable business information aligned with how international buyers search for suppliers.",
        image: "/home/buyer-meeting-800.webp",
        alt: "A discussion between an international buyer and supplier",
        items: ["Websites for exporters", "SEO for target markets", "Content and buyer reach optimisation"],
        link: "Discuss website & SEO",
        href: "#contact",
        featured: false,
      },
      {
        id: "trade",
        name: "Vexim Trade",
        description:
          "Introduce Vietnamese products to international buyers and help businesses manage trade enquiries.",
        image: "/home/export/veximtrade-marketplace.webp",
        alt: "Vexim Trade website for buyers and suppliers",
        items: ["Introduce products to international buyers", "Receive and manage RFQs", "Support trade connections"],
        link: "Explore Vexim Trade",
        href: "/services/export-sales",
        featured: false,
      },
    ],
    expertiseTitle: "International market insight, grounded in practice",
    expertiseLead:
      "Every market has its own requirements. We clarify the product, review existing documents and map the work with each business before implementation.",
    expertiseSteps: [
      ["Define the market and product", "Clarify the destination, product and export plan to identify the relevant requirements."],
      ["Review current documentation", "Check business and facility information and labelling against relevant requirements."],
      ["Prepare and follow through", "Agree each party's responsibilities, monitor follow-up and hand over the necessary details."],
    ],
    expertiseImage: "A production team checking products during a processing operation",
    clientsTitle: "Clients and project work",
    clientsIntro: "Client materials and project records already published on Vexim service pages.",
    caseTitle: "A completed case: Libra Vietnam",
    caseLead: "From facility review through FDA registration to handover of registration details for a planned export to the United States.",
    caseLink: "View the Libra project",
    knowledgeTitle: "Insights & updates",
    knowledgeLead: "Recent Vexim Global articles on market regulations and exporting.",
    read: "Read article",
    supplierLink: "Register as a supplier",
    noPosts: "New articles will appear here.",
    allPosts: "View all articles",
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

export function EditorialHome({ locale, articles }: { locale: HomeLocale; articles: HomeArticle[] }) {
  const t = copy[locale]
  const base = locale === "en" ? "/en" : ""
  const project = HOME_CASE[locale]
  const formText = HOME_CLIENT_MESSAGES[locale].form

  return (
    <div className="editorial-home" data-editorial-home lang={locale}>
      <a className="editorial-skip" href="#main-content">{HOME_CLIENT_MESSAGES[locale].nav.skip}</a>
      <header className="editorial-header">
        <div className="editorial-header-inner">
          <Link className="editorial-logo" href={base || "/"} aria-label="Vexim Global">
            <img src="/brand/logo-320.webp" alt="Vexim Global" width="320" height="205" />
          </Link>
          <nav className="editorial-nav" aria-label={locale === "vi" ? "Điều hướng chính" : "Main navigation"}>
            {t.nav.map(([label, href], index) => (
              <a className={index === 1 ? "is-priority" : undefined} href={href} key={label}>{label}</a>
            ))}
          </nav>
          <div className="editorial-header-actions">
            <nav className="editorial-language" data-language-switcher aria-label={locale === "vi" ? "Ngôn ngữ" : "Language"}>
              <a href="/" lang="vi" aria-current={locale === "vi" ? "page" : undefined}>VI</a>
              <span aria-hidden="true">/</span>
              <a href="/en" lang="en" aria-current={locale === "en" ? "page" : undefined}>EN</a>
            </nav>
            <a className="editorial-header-cta" href="#contact">{t.contact}</a>
          </div>
          <details className="editorial-mobile-menu">
            <summary aria-label={locale === "vi" ? "Mở điều hướng" : "Open navigation"}><span></span><span></span></summary>
            <nav aria-label={locale === "vi" ? "Điều hướng chính" : "Main navigation"}>
              {t.nav.map(([label, href]) => <a href={href} key={label}>{label}</a>)}
              <div className="editorial-mobile-languages"><a href="/">VI</a><a href="/en">EN</a></div>
              <a className="editorial-header-cta" href="#contact">{t.contact}</a>
            </nav>
          </details>
        </div>
      </header>

      <main id="main-content" lang={locale}>
        <section className="editorial-hero">
          <div className="editorial-container editorial-hero-grid">
            <div className="editorial-hero-copy">
              <h1>{t.heroTitle}</h1>
              <p>{t.heroDescription}</p>
              <div className="editorial-actions">
                <a className="editorial-button editorial-button-primary" href="#contact">{t.consult}</a>
                <a className="editorial-button editorial-button-secondary" href="#services">{t.services}</a>
              </div>
            </div>
            <figure className="editorial-hero-image">
              <img
                src="/home/port-logistics-800.webp"
                srcSet="/home/port-logistics-480.webp 480w, /home/port-logistics-800.webp 800w, /home/port-logistics.webp 1200w"
                sizes="(max-width: 760px) 100vw, 58vw"
                width="1200"
                height="655"
                alt={t.heroAlt}
                fetchPriority="high"
                decoding="async"
              />
            </figure>
          </div>
        </section>

        <section className="editorial-strengths" aria-label={locale === "vi" ? "Năng lực Vexim" : "How we work"}>
          <div className="editorial-container editorial-strength-list">
            {t.strengths.map((item) => <p key={item}>{item}</p>)}
          </div>
        </section>

        <section id="services" className="editorial-section editorial-services">
          <span id="solutions" />
          <span id="the-gap" />
          <div className="editorial-container">
            <div className="editorial-section-heading">
              <h2>{t.serviceTitle}</h2>
              <p>{t.serviceIntro}</p>
            </div>
            <div className="editorial-service-grid">
              {t.serviceCards.map((service) => (
                <article className={`editorial-service${service.featured ? " is-featured" : ""}`} id={service.id} key={service.id}>
                  {service.id === "website" && <span className="editorial-anchor" id="seo" />}
                  <a
                    className="editorial-service-image"
                    href={service.id === "trade" ? "https://www.veximtrade.com/" : service.href}
                    aria-label={service.alt}
                    {...(service.id === "trade" ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    <img
                      src={service.image}
                      alt={service.alt}
                      width={service.id === "trade" ? 760 : 800}
                      height={service.id === "trade" ? 312 : 500}
                      loading="lazy"
                      decoding="async"
                    />
                  </a>
                  <h3><a href={service.href}>{service.name}</a></h3>
                  <p className="editorial-service-description">{service.description}</p>
                  <ul>{service.items.map((item) => <li key={item}>{item}</li>)}</ul>
                  {service.id === "website" ? (
                    <ConsultationLink className="editorial-text-link" service="website">{service.link}<span aria-hidden="true"> →</span></ConsultationLink>
                  ) : (
                    <a className="editorial-text-link" href={service.href}>{service.link}<span aria-hidden="true"> →</span></a>
                  )}
                  {service.id === "trade" && (
                    <a className="editorial-secondary-link" href="https://veximtrade.com/supplier/register" target="_blank" rel="noopener noreferrer">
                      {t.supplierLink}<span aria-hidden="true"> ↗</span>
                    </a>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="editorial-expertise">
          <div className="editorial-container editorial-expertise-grid">
            <figure>
              <img src="/home/factory-floor-800.webp" alt={t.expertiseImage} loading="lazy" decoding="async" />
            </figure>
            <div className="editorial-expertise-copy">
              <h2>{t.expertiseTitle}</h2>
              <p className="editorial-expertise-lead">{t.expertiseLead}</p>
              <ol>
                {t.expertiseSteps.map(([title, body]) => (
                  <li key={title}><h3>{title}</h3><p>{body}</p></li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section id="clients" className="editorial-section editorial-proof">
          <div className="editorial-container">
            <div className="editorial-proof-heading">
              <div><h2>{t.clientsTitle}</h2><p>{t.clientsIntro}</p></div>
              <Link href="/services/fda#case-libra">{t.caseLink}<span aria-hidden="true"> →</span></Link>
            </div>
            <ul className="editorial-client-logos" aria-label={locale === "vi" ? "Khách hàng" : "Clients"}>
              {HOME_CLIENT_LOGOS.map((logo) => (
                <li key={logo.name}><img src={logo.src} alt={logo.name} width={logo.width} height={logo.height} loading="lazy" decoding="async" /></li>
              ))}
            </ul>
            <article className="editorial-case" id="projects">
              <div className="editorial-case-intro">
                <h3>{t.caseTitle}</h3>
                <p>{t.caseLead}</p>
              </div>
              <div className="editorial-case-grid">
                {project.steps.map((step) => (
                  <figure key={step.title}>
                    <img src={step.image} srcSet={step.srcSet} sizes="(max-width: 720px) 90vw, 33vw" alt={step.alt} loading="lazy" decoding="async" />
                    <figcaption><strong>{step.title}</strong><span>{step.text}</span></figcaption>
                  </figure>
                ))}
              </div>
              <p className="editorial-disclaimer">{project.disclaimers.join(" ")}</p>
              <Link className="editorial-text-link" href={project.link.href}>{t.caseLink}<span aria-hidden="true"> →</span></Link>
            </article>
          </div>
        </section>

        <section id="insights" className="editorial-section editorial-knowledge">
          <div className="editorial-container">
            <div className="editorial-proof-heading">
              <div><h2>{t.knowledgeTitle}</h2><p>{t.knowledgeLead}</p></div>
              <Link href="/blog">{t.allPosts}<span aria-hidden="true"> →</span></Link>
            </div>
            {articles.length ? (
              <div className="editorial-article-grid">
                {articles.map((article) => (
                  <article key={article.id}>
                    {article.featured_image && (
                      <a className="editorial-article-image" href={`/blog/${article.slug}`} tabIndex={-1} aria-hidden="true">
                        <img src={article.featured_image} alt="" loading="lazy" decoding="async" />
                      </a>
                    )}
                    <p className="editorial-article-meta">{article.category || "Vexim Global"}{article.published_at ? ` · ${dateLabel(article.published_at, locale)}` : ""}</p>
                    <h3><a href={`/blog/${article.slug}`}>{article.title}</a></h3>
                    {article.excerpt && <p className="editorial-article-excerpt">{article.excerpt}</p>}
                    <a className="editorial-text-link" href={`/blog/${article.slug}`}>{t.read}<span aria-hidden="true"> →</span></a>
                  </article>
                ))}
              </div>
            ) : <p className="editorial-no-posts">{t.noPosts}</p>}
          </div>
        </section>

        <section id="contact" className="editorial-contact">
          <div className="editorial-container editorial-contact-grid">
            <div className="editorial-contact-copy">
              <h2>{t.ctaTitle}</h2>
              <p>{t.ctaLead}</p>
              <dl>
                <div><dt>{locale === "vi" ? "Điện thoại" : "Phone"}</dt><dd><a href={VEXIM_PHONE_TEL_URL}>{VEXIM_PHONE_DISPLAY}</a></dd></div>
                <div><dt>Email</dt><dd><a href={`mailto:${PUBLIC_EMAIL}`}>{PUBLIC_EMAIL}</a></dd></div>
                <div><dt>{locale === "vi" ? "Địa chỉ" : "Address"}</dt><dd>{ADDRESS.streetAddress}, {ADDRESS.addressLocality}</dd></div>
                <div><dt>{locale === "vi" ? "Giờ làm việc" : "Opening hours"}</dt><dd>{OPENING_HOURS_LABELS.map((line) => <span key={line}>{line}</span>)}</dd></div>
              </dl>
            </div>
            <div className="editorial-contact-form">
              <ConsultationForm locale={locale} options={CONSULTATION_OPTIONS[locale]} labels={{
                company: formText.company,
                companyHint: formText.companyHint,
                phone: formText.phone,
                email: formText.email,
                website: formText.website,
                service: formText.service,
                choose: formText.choose,
                markets: formText.markets,
                marketsHint: formText.marketsHint,
                submit: formText.submit,
              }} />
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
