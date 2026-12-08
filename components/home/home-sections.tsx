import Link from "next/link"
import {
  CONSULTATION_OPTIONS,
  HOME_FOOTER_LINKS,
  HOME_CAPABILITY,
  HOME_CASE,
  HOME_CLIENTS,
  HOME_CLIENT_LOGOS,
  HOME_CONTACT,
  HOME_HERO,
  HOME_KNOWLEDGE,
  HOME_SERVICES,
  HOME_TRADE,
  SERVICE_GROUPS,
  type HomeLocale,
} from "@/lib/home-page-content"
import { ADDRESS, OPENING_HOURS_LABELS, PUBLIC_EMAIL } from "@/lib/business-profile"
import { VEXIM_PHONE_DISPLAY, VEXIM_PHONE_TEL_URL } from "@/lib/contact-info"
import { ConsultationLink, ConsultationForm } from "./consultation-form"
import { HOME_CLIENT_MESSAGES } from "@/lib/home-client-i18n"

/**
 * Nội dung trang chủ, mỗi khối một bố cục riêng.
 *
 * Nguyên tắc thị giác (Corporate B2B Editorial): đường kẻ và khoảng trắng tách
 * khối, không dùng card/badge/icon trang trí/số thứ tự/gradient/bóng đổ. Nhịp
 * điệu đến từ việc đổi bố cục giữa các khối — hero hai cột có ảnh tràn, khách
 * hàng là một hàng logo phẳng, dịch vụ là danh sách nhóm theo đường kẻ, dự án
 * là ba bước có ảnh, Vexim Trade là khối navy duy nhất, năng lực là cột chữ và
 * cột phạm vi, kiến thức là danh sách bài không khung, liên hệ là nền navy thứ
 * hai với biểu mẫu thật.
 */

interface Props {
  locale: HomeLocale
}

const loc = (locale: HomeLocale) => (locale === "en" ? "/en" : "")

/* ------------------------------------------------------------------ */
/* 1. Hero                                                             */
/* ------------------------------------------------------------------ */

export function HomeHero({ locale }: Props) {
  const t = HOME_HERO[locale]
  const base = loc(locale)
  return (
    <section className="border-b border-rule">
      <div className="ds-container grid items-center gap-10 py-12 md:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.02fr)] lg:gap-14">
        <div>
          <h1 className="max-w-[19ch] text-[2.1rem] font-semibold leading-[1.14] tracking-[-0.02em] text-ink sm:text-5xl lg:text-[3.25rem]">
            {t.h1}
          </h1>
          <p className="mt-5 max-w-[54ch] text-[17px] leading-[1.65] text-ink-muted md:text-[19px]">
            {t.lead}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="ds-btn ds-btn--primary" href={`${base}#services`}>
              {t.primaryCta}
            </a>
            <ConsultationLink className="ds-btn ds-btn--secondary" service="">
              {t.secondaryCta}
            </ConsultationLink>
          </div>
        </div>
        <figure className="lg:-mr-[max(24px,calc((100vw-1200px)/2))]">
          <img
            src={t.image.src}
            alt={t.image.alt}
            width={t.image.width}
            height={t.image.height}
            className="h-auto w-full object-cover lg:h-[420px]"
            fetchPriority="high"
            decoding="async"
          />
        </figure>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 2. Khách hàng — một hàng logo phẳng, không khung                    */
/* ------------------------------------------------------------------ */

export function HomeClients({ locale }: Props) {
  const t = HOME_CLIENTS[locale]
  return (
    <section id="clients" aria-labelledby="clients-title" className="border-b border-rule">
      <div className="ds-container py-10 md:py-12">
        <div className="grid gap-6 md:grid-cols-[minmax(0,300px)_minmax(0,1fr)] md:items-center md:gap-12">
          <div>
            <h2
              id="clients-title"
              className="text-lg font-semibold leading-snug text-ink"
            >
              {t.title}
            </h2>
            <p className="mt-2 max-w-[46ch] text-[14px] leading-relaxed text-ink-faint">
              {t.lead}
            </p>
            <Link className="mt-3 inline-block text-[14px] text-brand underline underline-offset-4 hover:text-primary" href={t.caseLink.href}>
              {t.caseLink.label} <span aria-hidden="true">→</span>
            </Link>
          </div>
          <ul className="flex flex-wrap items-center gap-x-8 gap-y-5 md:justify-end md:gap-x-10">
            {HOME_CLIENT_LOGOS.map((logo) => (
              <li key={logo.name}>
                <img
                  src={logo.src}
                  alt={logo.name}
                  width={logo.width}
                  height={logo.height}
                  className="h-7 w-auto max-w-[124px] object-contain md:h-8"
                  loading="lazy"
                  decoding="async"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 3. Dịch vụ — danh sách nhóm theo đường kẻ                           */
/* ------------------------------------------------------------------ */

export function HomeServices({ locale }: Props) {
  const t = HOME_SERVICES[locale]
  const groups = SERVICE_GROUPS[locale]
  return (
    <section id="services" className="ds-section border-b border-rule">
      {/*
        Neo tương thích cho các liên kết cũ. `#solutions` và `#the-gap` từng là
        hai khối riêng trên trang chủ cũ, cách SEO/website là các mục `#seo`,
        `#website`. Nội dung tương ứng nay nằm trong khối dịch vụ, nên các id cũ
        vẫn được giữ để liên kết ngoài, bài blog và thanh điều hướng cũ không
        rơi vào khoảng không. Không tạo thêm nội dung, chỉ giữ đích.
      */}
      <span id="solutions" />
      <span id="the-gap" />
      <div className="ds-container">
        <div className="grid gap-6 md:grid-cols-[minmax(0,340px)_minmax(0,1fr)] md:gap-14">
          <h2 className="text-[1.7rem] font-semibold leading-tight text-ink md:text-[2.1rem]">
            {t.title}
          </h2>
          <p className="max-w-[62ch] self-end text-[16px] leading-[1.7] text-ink-muted">
            {t.lead}
          </p>
        </div>

        <div className="mt-12 space-y-10">
          {groups.map((group) => (
            <article
              key={group.id}
              className="grid gap-5 border-t border-rule-strong pt-6 md:grid-cols-[minmax(0,340px)_minmax(0,1fr)] md:gap-14"
            >
              <div>
                <h3 className="text-[1.25rem] font-semibold text-ink">
                  {group.id === "trade" ? (
                    <Link className="hover:text-brand" href="/services/export-sales">
                      {group.name}
                    </Link>
                  ) : (
                    group.name
                  )}
                </h3>
                <p className="mt-2 max-w-[40ch] text-[15px] leading-relaxed text-ink-muted">
                  {group.summary}
                </p>
              </div>
              <div className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
                {group.markets.map((market) => (
                  <div key={market.id}>
                    {/* Neo tương thích: các liên kết cũ `/#website` và `/#seo`
                        (header cũ, blog, liên kết ngoài) vẫn có đích. */}
                    {market.id === "market-dev" && (
                      <>
                        <span id="website" />
                        <span id="seo" />
                      </>
                    )}
                    <p className="text-[13px] font-medium text-ink-faint">
                      {market.name}
                    </p>
                    <ul className="mt-2 space-y-1.5">
                      {market.links.map((link) => (
                        <li key={link.href}>
                          <Link
                            className="text-[15px] text-ink hover:text-brand hover:underline underline-offset-4"
                            href={link.href}
                          >
                            {link.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 4. Dự án đã triển khai — ba bước có ảnh                             */
/* ------------------------------------------------------------------ */

export function HomeCase({ locale }: Props) {
  const t = HOME_CASE[locale]
  return (
    <section id="projects" className="ds-section border-b border-rule">
      <div className="ds-container">
        <h2 className="max-w-[24ch] text-[1.7rem] font-semibold leading-tight text-ink md:text-[2.1rem]">
          {t.title}
        </h2>
        <p className="mt-4 max-w-[68ch] text-[16px] leading-[1.7] text-ink-muted">
          {t.lead}
        </p>

        <ol className="mt-10 grid gap-8 md:grid-cols-3 md:gap-6">
          {t.steps.map((step) => (
            <li key={step.title}>
              <img
                src={step.image}
                srcSet={step.srcSet}
                sizes="(max-width: 767px) 92vw, 33vw"
                alt={step.alt}
                className="aspect-[3/2] w-full object-cover"
                loading="lazy"
                decoding="async"
              />
              <h3 className="mt-4 text-[1.05rem] font-semibold text-ink">
                {step.title}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">
                {step.text}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-10 border-t border-rule pt-5">
          <ul className="space-y-1 text-[14px] leading-relaxed text-ink-faint">
            {t.disclaimers.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <Link
            className="mt-3 inline-block text-[15px] text-brand underline underline-offset-4 hover:text-primary"
            href={t.link.href}
          >
            {t.link.label} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 5. Vexim Trade — khối navy duy nhất ở thân trang                    */
/* ------------------------------------------------------------------ */

export function HomeTrade({ locale }: Props) {
  const t = HOME_TRADE[locale]
  return (
    <section id="trade" className="bg-primary text-white">
      <div className="ds-container grid items-center gap-10 py-14 md:py-20 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="max-w-[26ch] text-[1.6rem] font-semibold leading-tight md:text-[2rem]">
            {t.title}
          </h2>
          <p className="mt-4 max-w-[58ch] text-[16px] leading-[1.7] text-[color:var(--ds-on-navy-muted)]">
            {t.text}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link className="ds-btn ds-btn--on-navy" href={t.primary.href}>
              {t.primary.label}
            </Link>
            <a
              className="ds-btn ds-btn--quiet-on-navy"
              href={t.secondary.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.secondary.label} <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <figure>
          <a href={t.image.href} target="_blank" rel="noopener noreferrer">
            <img
              src={t.image.src}
              alt={t.image.alt}
              width={t.image.width}
              height={t.image.height}
              className="h-auto w-full"
              loading="lazy"
              decoding="async"
            />
          </a>
          <figcaption className="mt-2 text-[13px] text-[color:var(--ds-on-navy-muted)]">
            {t.caption}
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 6. Năng lực & kinh nghiệm                                           */
/* ------------------------------------------------------------------ */

export function HomeCapability({ locale }: Props) {
  const t = HOME_CAPABILITY[locale]
  return (
    <section className="ds-section border-b border-rule">
      <div className="ds-container grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <h2 className="text-[1.7rem] font-semibold leading-tight text-ink md:text-[2.1rem]">
            {t.title}
          </h2>
          <p className="mt-4 max-w-[62ch] text-[16px] leading-[1.7] text-ink-muted">
            {t.lead}
          </p>

          <ol className="mt-8 divide-y divide-rule border-y border-rule">
            {t.steps.map((step) => (
              <li
                key={step.title}
                className="grid gap-1 py-4 sm:grid-cols-[minmax(0,240px)_minmax(0,1fr)] sm:gap-8"
              >
                <h3 className="text-[15px] font-semibold text-ink">
                  {step.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-ink-muted">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <aside className="lg:border-l lg:border-rule lg:pl-12">
          <div className="border-b border-rule pb-6">
            <p className="text-[2.6rem] font-semibold leading-none tracking-tight text-primary">
              {t.proof.value}
            </p>
            <p className="mt-2 max-w-[30ch] text-[15px] leading-relaxed text-ink-muted">
              {t.proof.label}
            </p>
          </div>
          <h3 className="mt-6 text-[15px] font-semibold text-ink">
            {t.scope.title}
          </h3>
          <ul className="mt-3 space-y-2">
            {t.scope.items.map((item) => (
              <li
                key={item}
                className="border-b border-rule pb-2 text-[15px] leading-relaxed text-ink-muted last:border-0"
              >
                {item}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 7. Kiến thức — danh sách bài, không khung card                      */
/* ------------------------------------------------------------------ */

export function HomeKnowledge({ locale }: Props) {
  const t = HOME_KNOWLEDGE[locale]
  return (
    <section id="insights" className="ds-section border-b border-rule">
      <div className="ds-container grid gap-8 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)] lg:gap-16">
        <div>
          <h2 className="text-[1.4rem] font-semibold leading-snug text-ink md:text-[1.7rem]">
            {t.title}
          </h2>
          <p className="mt-3 max-w-[38ch] text-[15px] leading-relaxed text-ink-muted">
            {t.lead}
          </p>
          <Link
            className="mt-4 inline-block text-[15px] text-brand underline underline-offset-4 hover:text-primary"
            href={t.all.href}
          >
            {t.all.label} <span aria-hidden="true">→</span>
          </Link>
        </div>
        <ul className="divide-y divide-rule border-y border-rule">
          {t.topics.map((topic) => (
            <li key={topic.href}>
              <Link className="group grid gap-1 py-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] sm:gap-6" href={topic.href}>
                <h3 className="text-[17px] font-medium leading-snug text-ink group-hover:text-brand">
                  {topic.name}
                </h3>
                <p className="text-[14px] leading-relaxed text-ink-faint">
                  {topic.note}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 8. Liên hệ — nền navy thứ hai, biểu mẫu thật                        */
/* ------------------------------------------------------------------ */

export function HomeContact({ locale }: Props) {
  const t = HOME_CONTACT[locale]
  const form = HOME_CLIENT_MESSAGES[locale].form
  return (
    <section id="contact" className="bg-primary text-white">
      <div className="ds-container grid gap-10 py-14 md:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,520px)] lg:gap-16">
        <div>
          <h2 className="max-w-[22ch] text-[1.6rem] font-semibold leading-tight md:text-[2rem]">
            {t.title}
          </h2>
          <p className="mt-4 max-w-[52ch] text-[16px] leading-[1.7] text-[color:var(--ds-on-navy-muted)]">
            {t.lead}
          </p>
          <dl className="mt-8 space-y-3 border-t border-white/25 pt-6 text-[15px]">
            <div>
              <dt className="text-[13px] text-[color:var(--ds-on-navy-muted)]">
                Hotline / Zalo
              </dt>
              <dd>
                <a className="underline underline-offset-4" href={VEXIM_PHONE_TEL_URL}>
                  {VEXIM_PHONE_DISPLAY}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[13px] text-[color:var(--ds-on-navy-muted)]">
                Email
              </dt>
              <dd>
                <a className="underline underline-offset-4" href={`mailto:${PUBLIC_EMAIL}`}>
                  {PUBLIC_EMAIL}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[13px] text-[color:var(--ds-on-navy-muted)]">
                Địa chỉ
              </dt>
              <dd>
                {ADDRESS.streetAddress}, {ADDRESS.addressLocality}
              </dd>
            </div>
            <div>
              <dt className="text-[13px] text-[color:var(--ds-on-navy-muted)]">
                Giờ làm việc
              </dt>
              <dd className="space-y-0.5">
                {OPENING_HOURS_LABELS.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </div>
        <div>
          <ConsultationForm
            locale={locale}
            options={CONSULTATION_OPTIONS[locale]}
            labels={{
              company: form.company,
              companyHint: form.companyHint,
              phone: form.phone,
              email: form.email,
              website: form.website,
              service: form.service,
              choose: form.choose,
              markets: form.markets,
              marketsHint: form.marketsHint,
              submit: form.submit,
            }}
          />
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 9. Footer                                                           */
/* ------------------------------------------------------------------ */

export function HomeFooter({ locale }: Props) {
  const t = HOME_CLIENT_MESSAGES[locale]
  return (
    <footer className="bg-white">
      <div className="ds-container py-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <img
              src="/brand/logo-320.webp"
              alt="Vexim Global"
              width={320}
              height={205}
              className="h-9 w-auto"
              loading="lazy"
            />
            <p className="mt-4 max-w-[34ch] text-[14px] leading-relaxed text-ink-muted">
              {locale === "en"
                ? "Export compliance and international market development for Vietnamese manufacturers."
                : "Tuân thủ xuất khẩu và phát triển thị trường quốc tế cho doanh nghiệp sản xuất Việt Nam."}
            </p>
            <p className="mt-4 text-[14px] leading-relaxed text-ink-faint">
              {ADDRESS.streetAddress}, {ADDRESS.addressLocality}
            </p>
          </div>

          <nav aria-label={t.nav.services}>
            <p className="text-[13px] font-medium text-ink-faint">
              {t.nav.services}
            </p>
            <ul className="mt-3 space-y-1.5">
              {HOME_FOOTER_LINKS[locale].map((link) => (
                <li key={link.href}>
                  <Link
                    className="text-[14px] text-ink-muted hover:text-brand hover:underline underline-offset-4"
                    href={link.href}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={t.nav.news}>
            <p className="text-[13px] font-medium text-ink-faint">{t.nav.news}</p>
            <ul className="mt-3 space-y-1.5">
              <li>
                <Link className="text-[14px] text-ink-muted hover:text-brand" href="/blog">
                  {locale === "en" ? "All articles" : "Tất cả bài viết"}
                </Link>
              </li>
              <li>
                <Link className="text-[14px] text-ink-muted hover:text-brand" href="/gioi-thieu">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link className="text-[14px] text-ink-muted hover:text-brand" href="/client-portal">
                  {t.nav.loginClient}
                </Link>
              </li>
              <li>
                <Link className="text-[14px] text-ink-muted hover:text-brand" href="/admin/login">
                  {t.nav.loginAdmin}
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <p className="text-[13px] font-medium text-ink-faint">
              {locale === "en" ? "Contact" : "Liên hệ"}
            </p>
            <ul className="mt-3 space-y-1.5 text-[14px] text-ink-muted">
              <li>
                <a className="hover:text-brand" href={VEXIM_PHONE_TEL_URL}>
                  {VEXIM_PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a className="hover:text-brand" href={`mailto:${PUBLIC_EMAIL}`}>
                  {PUBLIC_EMAIL}
                </a>
              </li>
              {OPENING_HOURS_LABELS.map((line) => (
                <li key={line} className="text-ink-faint">
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-rule pt-6 text-[13px] text-ink-faint sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Công ty TNHH Vexim Global
          </p>
          <div className="flex flex-wrap gap-4">
            <Link className="hover:text-ink" href={locale === "en" ? "/en/privacy" : "/privacy"}>
              {locale === "en" ? "Privacy" : "Chính sách bảo mật"}
            </Link>
            <a
              className="hover:text-ink"
              href="https://zalo.me/0373685634"
              target="_blank"
              rel="noopener noreferrer"
            >
              Zalo OA
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
