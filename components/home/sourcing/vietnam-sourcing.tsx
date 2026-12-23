import { SiteHeader } from "@/components/site-header"
import { JsonLd } from "@/components/json-ld"
import { getHomepageContent } from "@/lib/homepage-content-cms"
import { PUBLIC_EMAIL, SITE_URL } from "@/lib/business-profile"
import { VEXIM_PHONE_DISPLAY, VEXIM_PHONE_TEL_URL } from "@/lib/contact-info"
import {
  SOURCING_ASSESSMENT,
  SOURCING_CATEGORIES,
  SOURCING_FAQ,
  SOURCING_PAGE,
  SOURCING_PROCESS,
  SOURCING_SUPPORT,
  SOURCING_WHY,
  type SourcingLocale,
} from "@/lib/vietnam-sourcing-content"
import { HomepageFooter } from "../homepage/footer"
import { SourcingRequestForm } from "./sourcing-request-form"
import "./vietnam-sourcing.css"

function faqSchema(locale: SourcingLocale) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: SOURCING_FAQ.map((item) => ({
      "@type": "Question",
      name: item.question[locale],
      acceptedAnswer: { "@type": "Answer", text: item.answer[locale] },
    })),
  }
}

/**
 * Trang Vietnam Sourcing (brief §6) — thiết kế cho nhà mua quốc tế, tiếng Anh
 * là ngôn ngữ chính (`/en/vietnam-sourcing`), bản tiếng Việt tại
 * `/vietnam-sourcing`. Bố cục editorial: đường kẻ mảnh, không card lặp,
 * khối biểu mẫu navy ở cuối trang.
 */
export async function VietnamSourcing({ locale }: { locale: SourcingLocale }) {
  const content = await getHomepageContent(locale)

  return (
    <div className="vs-root" lang={locale}>
      <JsonLd id="sourcing-faq-schema" data={faqSchema(locale)} />
      <SiteHeader locale={locale} page="sourcing" />
      <main id="main-content">
        <header className="vs-hero">
          <div className="ds-container vs-hero-inner">
            <nav aria-label="Breadcrumb" className="vs-breadcrumb">
              <a href={locale === "en" ? "/en" : "/"}>{locale === "en" ? "Home" : "Trang chủ"}</a>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Vietnam Sourcing</span>
            </nav>
            <h1>{SOURCING_PAGE.h1[locale]}</h1>
            <p className="vs-hero-lead">{SOURCING_PAGE.lead[locale]}</p>
            <a className="ds-btn ds-btn--primary" href="#sourcing-request">
              {locale === "en" ? "Submit a Sourcing Request" : "Gửi yêu cầu tìm nguồn cung ứng"}
            </a>
          </div>
        </header>

        <section id="why" className="vs-section">
          <div className="ds-container">
            <div className="vs-head">
              <h2>{SOURCING_WHY.title[locale]}</h2>
              <p>{SOURCING_WHY.lead[locale]}</p>
            </div>
            <div className="vs-quad">
              {SOURCING_WHY.points.map((point) => (
                <div key={point.en.title} className="vs-quad-item">
                  <h3>{point[locale].title}</h3>
                  <p>{point[locale].text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="support" className="vs-section vs-section--soft">
          <div className="ds-container vs-split">
            <div>
              <h2>{SOURCING_SUPPORT.title[locale]}</h2>
              <p className="vs-lead">{SOURCING_SUPPORT.lead[locale]}</p>
              <p className="vs-note">{SOURCING_SUPPORT.note[locale]}</p>
            </div>
            <ul className="vs-checklist">
              {SOURCING_SUPPORT.items.map((item) => (
                <li key={item.en}>{item[locale]}</li>
              ))}
            </ul>
          </div>
        </section>

        <section id="process" className="vs-section">
          <div className="ds-container">
            <div className="vs-head">
              <h2>{SOURCING_PROCESS.title[locale]}</h2>
            </div>
            <ol className="vs-steps">
              {SOURCING_PROCESS.steps.map((step, index) => (
                <li key={step.en.title}>
                  <span className="vs-step-index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{step[locale].title}</h3>
                  <p>{step[locale].text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="categories" className="vs-section vs-section--soft">
          <div className="ds-container">
            <div className="vs-head">
              <h2>{SOURCING_CATEGORIES.title[locale]}</h2>
              <p>{SOURCING_CATEGORIES.lead[locale]}</p>
            </div>
            <ul className="vs-categories">
              {SOURCING_CATEGORIES.items.map((item) => (
                <li key={item.en}>{item[locale]}</li>
              ))}
            </ul>
            <p className="vs-note">{SOURCING_CATEGORIES.note[locale]}</p>
          </div>
        </section>

        <section id="assessment" className="vs-section">
          <div className="ds-container vs-split">
            <div>
              <h2>{SOURCING_ASSESSMENT.title[locale]}</h2>
              <p className="vs-lead">{SOURCING_ASSESSMENT.lead[locale]}</p>
              <p className="vs-note">{SOURCING_ASSESSMENT.note[locale]}</p>
            </div>
            <ul className="vs-checklist">
              {SOURCING_ASSESSMENT.items.map((item) => (
                <li key={item.en}>{item[locale]}</li>
              ))}
            </ul>
          </div>
        </section>

        <section id="faq" className="vs-section vs-section--soft">
          <div className="ds-container vs-narrow">
            <div className="vs-head">
              <h2>{locale === "en" ? "Frequently Asked Questions" : "Câu hỏi thường gặp"}</h2>
            </div>
            <div className="vs-faq">
              {SOURCING_FAQ.map((item) => (
                <details key={item.question.en}>
                  <summary>{item.question[locale]}</summary>
                  <p>{item.answer[locale]}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="sourcing-request" className="vs-request">
          <div className="ds-container vs-request-grid">
            <div>
              <h2>{locale === "en" ? "Submit Your Sourcing Request" : "Gửi yêu cầu tìm nguồn cung ứng"}</h2>
              <p className="vs-lead vs-lead--on-navy">
                {locale === "en"
                  ? "Tell us what you are looking for. Vexim reviews the requirements and follows up during business hours."
                  : "Cho chúng tôi biết bạn đang cần tìm gì. Vexim sẽ rà soát yêu cầu và liên hệ lại trong giờ làm việc."}
              </p>
              <dl className="vs-request-contact">
                <div>
                  <dt>Email</dt>
                  <dd>
                    <a href={`mailto:${PUBLIC_EMAIL}`}>{PUBLIC_EMAIL}</a>
                  </dd>
                </div>
                <div>
                  <dt>{locale === "en" ? "Phone / Zalo" : "Điện thoại / Zalo"}</dt>
                  <dd>
                    <a href={VEXIM_PHONE_TEL_URL}>{VEXIM_PHONE_DISPLAY}</a>
                  </dd>
                </div>
              </dl>
            </div>
            <div className="vs-request-form">
              <SourcingRequestForm locale={locale} />
            </div>
          </div>
        </section>
      </main>
      <HomepageFooter locale={locale} content={content} />
    </div>
  )
}

export function sourcingCanonical(locale: SourcingLocale) {
  return `${SITE_URL}${locale === "en" ? SOURCING_PAGE.enPath : SOURCING_PAGE.path}`
}
