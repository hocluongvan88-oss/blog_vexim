import Link from "next/link"
import {
  CONSULTATION_OPTIONS,
  HOME_CAPABILITY,
  HOME_CASE,
  HOME_CLIENT_LOGOS,
  HOME_CONTACT,
  HOME_FOOTER,
  HOME_HERO,
  HOME_KNOWLEDGE,
  HOME_SERVICES,
  HOME_TRADE,
  MARKET_OPTIONS,
  type HomeLocale,
} from "@/lib/home-page-content"
import { ADDRESS, PUBLIC_EMAIL } from "@/lib/business-profile"
import { VEXIM_PHONE_DISPLAY, VEXIM_PHONE_TEL_URL } from "@/lib/contact-info"
import { ConsultationForm } from "./consultation-form"

/**
 * Trang chủ — chín khối, bám đúng bản thiết kế đã duyệt.
 *
 * Nhịp điệu thị giác đến từ việc đổi nền giữa các khối: hero ảnh tràn có dải
 * khách hàng, khối dịch vụ hai hàng ảnh ↔ thẻ xen kẽ, khối dự án ba thẻ trên
 * nền trắng, dải navy Vexim Trade, khối năng lực hai cột có đường kẻ dọc, khối
 * kiến thức ba thẻ ảnh, dải navy liên hệ với biểu mẫu trắng, footer sáng.
 *
 * Mọi ảnh đều là tệp có thật trong `public/home` hoặc chứng nhận Libra đã công
 * bố ở `/services/fda`; không có ảnh minh họa tự dựng.
 */

interface Props {
  locale: HomeLocale
}

const base = (locale: HomeLocale) => (locale === "en" ? "/en" : "")

/**
 * Neo `/#website`, `/#seo` chỉ đúng trên bản tiếng Việt. Trên `/en` phải trỏ về
 * `/en#…`, nếu không khách tiếng Anh bị đẩy ngược về trang tiếng Việt.
 */
const href = (locale: HomeLocale, target: string) =>
  locale === "en" && target.startsWith("/#") ? `/en${target.slice(1)}` : target

/* ------------------------------------------------------------------ */
/* 1. Hero — ảnh nhà máy toàn chiều rộng + dải logo khách hàng         */
/* ------------------------------------------------------------------ */

export function HomeHero({ locale }: Props) {
  const t = HOME_HERO[locale]
  return (
    <section className="relative isolate overflow-hidden bg-[color:var(--ds-navy-900)]">
      <img
        src={t.image.src}
        alt={t.image.alt}
        width={t.image.width}
        height={t.image.height}
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
        fetchPriority="high"
        decoding="async"
      />
      {/* Lớp phủ navy: đậm ở cột chữ để chữ trắng đạt tương phản, loãng dần sang phải. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(8,26,54,0.95)_0%,rgba(9,27,56,0.88)_38%,rgba(10,30,60,0.45)_62%,rgba(10,30,60,0.25)_100%)]"
      />
      <div className="ds-container ds-container--wide">
        <div className="pb-8 pt-14 md:pb-10 md:pt-[74px] lg:pt-[84px]">
          <h1 className="max-w-[21ch] text-[2.1rem] font-bold leading-[1.16] tracking-[-0.01em] text-white sm:text-[2.7rem] lg:text-[3.2rem]">
            {t.h1}
          </h1>
          <p className="mt-4 max-w-[46ch] text-[14px] leading-[1.6] text-white/90 md:text-[15px]">
            {t.lead}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a className="ds-btn ds-btn--on-navy" href={`${base(locale)}#services`}>
              {t.primaryCta} <span aria-hidden="true">→</span>
            </a>
            <a
              className="ds-btn ds-btn--quiet-on-navy"
              href={`${base(locale)}#contact`}
            >
              {t.secondaryCta}
            </a>
          </div>
        </div>

        {/* Dải khách hàng nằm trong hero, ngăn bằng đường kẻ mảnh. */}
        <div className="flex flex-col gap-4 border-t border-white/25 py-4 sm:flex-row sm:items-center sm:gap-8 sm:py-5">
          <p className="shrink-0 text-[13px] font-medium text-white/85">
            {t.clientsLabel}
          </p>
          <span aria-hidden="true" className="hidden h-6 w-px bg-white/30 sm:block" />
          <ul className="flex flex-wrap items-center gap-x-7 gap-y-4 md:gap-x-10">
            {HOME_CLIENT_LOGOS.map((logo) => (
              <li key={logo.name} className="flex items-center">
                <img
                  src={logo.src.replace(".webp", "-white.webp")}
                  alt={logo.name}
                  width={logo.width}
                  height={logo.height}
                  className="h-6 w-auto max-w-[112px] object-contain opacity-95 md:h-[26px]"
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
/* 2. Dịch vụ — hai hàng ảnh ↔ thẻ xen kẽ                              */
/* ------------------------------------------------------------------ */

export function HomeServices({ locale }: Props) {
  const t = HOME_SERVICES[locale]
  return (
    <section id="services" className="ds-section--tight bg-white">
      {/*
        Neo tương thích cho các liên kết cũ. `#solutions`, `#the-gap`, `#seo`
        và `#website` từng là các khối riêng trên trang chủ; nội dung tương ứng
        nay nằm trong khối dịch vụ, nên các id cũ vẫn được giữ để liên kết ngoài
        và bài blog không rơi vào khoảng không.
      */}
      <span id="solutions" />
      <span id="the-gap" />
      <span id="seo" />
      <span id="website" />
      <div className="ds-container ds-container--wide">
        <div className="max-w-[64ch]">
          <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[color:var(--ds-navy-700)]">
            {t.eyebrow}
          </p>
          <h2 className="mt-2 text-[1.9rem] font-bold leading-[1.12] text-[color:var(--ds-navy-900)] md:text-[2.5rem]">
            {t.title}
          </h2>
          <p className="mt-3 text-[13px] leading-[1.65] text-ink-muted md:text-[14px]">
            {t.lead}
          </p>
        </div>

        <div className="mt-8 space-y-5">
          {t.rows.map((row) => (
            <div
              key={row.id}
              className={`grid items-stretch gap-4 md:gap-5 ${
                row.tone === "image-left"
                  ? "md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]"
                  : "md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]"
              }`}
            >
              <figure className={row.tone === "image-right" ? "md:order-1" : ""}>
                <img
                  src={row.image.src}
                  {...("srcSet" in row.image ? { srcSet: row.image.srcSet } : {})}
                  sizes="(max-width: 767px) 92vw, 40vw"
                  alt={row.image.alt}
                  className="h-[190px] w-full rounded-[10px] object-cover sm:h-[240px] md:h-full md:min-h-[260px]"
                  loading="lazy"
                  decoding="async"
                />
              </figure>
              <div
                className={`rounded-[10px] bg-[color:var(--ds-brand-soft)] p-5 md:px-7 md:py-6 ${
                  row.tone === "image-right" ? "md:order-2" : ""
                }`}
              >
                <div className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[7px] bg-white text-[color:var(--ds-navy-700)]"
                  >
                    {row.id === "compliance" ? <IconDocument /> : <IconChart />}
                  </span>
                  <h3 className="text-[1.2rem] font-bold leading-snug text-[color:var(--ds-navy-900)] md:text-[1.42rem]">
                    {row.title}
                  </h3>
                </div>
                <p className="mt-2.5 text-[13px] leading-[1.65] text-ink-muted md:text-[13.5px]">
                  {row.text}
                </p>
                <ul className="mt-4 grid gap-x-6 sm:grid-cols-2">
                  {row.links.map((link) => (
                    <li key={link.href} className="border-b border-[color:var(--ds-line)]">
                      <Link
                        className="flex items-center justify-between gap-3 py-2.5 text-[13.5px] font-medium text-[color:var(--ds-navy-900)] hover:text-[color:var(--ds-blue-600)] md:text-[14px]"
                        href={href(locale, link.href)}
                      >
                        {link.name}
                        <span aria-hidden="true" className="text-[color:var(--ds-blue-600)]">
                          →
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                {row.all && (
                  <Link
                    className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[color:var(--ds-blue-600)] underline underline-offset-4 hover:text-[color:var(--ds-navy-900)]"
                    href={href(locale, row.all.href)}
                  >
                    {row.all.label} <span aria-hidden="true">→</span>
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 3. Dự án tiêu biểu — Libra Việt Nam, ba thẻ ảnh                     */
/* ------------------------------------------------------------------ */

export function HomeCase({ locale }: Props) {
  const t = HOME_CASE[locale]
  return (
    <section id="projects" className="ds-section--tight bg-white">
      <div className="ds-container ds-container--wide">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-10">
          <div className="max-w-[64ch]">
            <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[color:var(--ds-navy-700)]">
              {t.eyebrow}
            </p>
            <h2 className="mt-2 text-[1.9rem] font-bold leading-[1.12] text-[color:var(--ds-navy-900)] md:text-[2.5rem]">
              {t.title}
            </h2>
            <p className="mt-3 text-[13px] leading-[1.65] text-ink-muted md:text-[14px]">
              {t.lead}
            </p>
          </div>
          <Link
            className="shrink-0 text-[13.5px] font-semibold text-[color:var(--ds-blue-600)] underline underline-offset-4 hover:text-[color:var(--ds-navy-900)]"
            href={t.link.href}
          >
            {t.link.label} <span aria-hidden="true">→</span>
          </Link>
        </div>

        <ol className="mt-8 grid gap-6 md:grid-cols-3 md:gap-5">
          {t.steps.map((step) => (
            <li key={step.title}>
              <img
                src={step.image}
                {...("srcSet" in step ? { srcSet: step.srcSet } : {})}
                sizes="(max-width: 767px) 92vw, 30vw"
                alt={step.alt}
                className="aspect-[7/5] w-full rounded-[10px] object-cover object-top"
                loading="lazy"
                decoding="async"
              />
              <h3 className="mt-3 text-[15px] font-bold leading-snug text-[color:var(--ds-navy-900)] md:text-[16.5px]">
                {step.title}
              </h3>
              <p className="mt-1 text-[13px] leading-[1.6] text-ink-muted">
                {step.text}
              </p>
            </li>
          ))}
        </ol>

        <p className="mt-6 text-[12.5px] leading-relaxed text-ink-faint">
          {t.disclaimers[0]}
        </p>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 4. Vexim Trade — dải navy                                          */
/* ------------------------------------------------------------------ */

export function HomeTrade({ locale }: Props) {
  const t = HOME_TRADE[locale]
  return (
    <section
      id="trade"
      className="bg-[color:var(--ds-navy-900)] text-white"
    >
      <div className="ds-container ds-container--wide grid items-center gap-8 py-11 md:py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-12">
        <div>
          <h2 className="max-w-[20ch] text-[1.9rem] font-bold leading-[1.16] md:text-[2.35rem]">
            {t.title}
          </h2>
          <p className="mt-4 max-w-[46ch] text-[14px] leading-[1.75] text-[color:var(--ds-on-navy-muted)] md:text-[15px]">
            {t.text}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link className="ds-btn ds-btn--on-navy" href={t.primary.href}>
              {t.primary.label} <span aria-hidden="true">→</span>
            </Link>
            <a
              className="ds-btn ds-btn--quiet-on-navy"
              href={t.secondary.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.secondary.label}
            </a>
          </div>
        </div>
        <figure>
          <a
            className="block overflow-hidden rounded-[10px] border border-white/20"
            href={t.image.href}
            target="_blank"
            rel="noopener noreferrer"
          >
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
        </figure>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 5. Năng lực và kinh nghiệm — hai cột, đường kẻ dọc                  */
/* ------------------------------------------------------------------ */

export function HomeCapability({ locale }: Props) {
  const t = HOME_CAPABILITY[locale]
  return (
    <section className="bg-[color:var(--ds-brand-soft)]">
      <div className="ds-container ds-container--wide grid gap-8 py-11 md:py-12 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:gap-0">
        <div className="lg:pr-10">
          <h2 className="text-[1.9rem] font-bold leading-[1.14] text-[color:var(--ds-navy-900)] md:text-[2.35rem]">
            {t.title}
          </h2>
          <p className="mt-3 max-w-[56ch] text-[14px] leading-[1.75] text-ink-muted md:text-[15px]">
            {t.lead}
          </p>
          <ul className="mt-6 space-y-4">
            {t.items.map((item) => (
              <li key={item.title} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-[color:var(--ds-navy-700)]"
                >
                  {item.icon === "shield" ? (
                    <IconShield />
                  ) : item.icon === "layers" ? (
                    <IconLayers />
                  ) : (
                    <IconSupport />
                  )}
                </span>
                <div>
                  <h3 className="text-[15px] font-bold leading-snug text-[color:var(--ds-navy-900)]">
                    {item.title}
                  </h3>
                  <p className="mt-1 max-w-[44ch] text-[13.5px] leading-[1.7] text-ink-muted">
                    {item.text}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <aside className="border-t border-[color:var(--ds-line-strong)] pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
          <p className="text-[2.4rem] font-bold leading-none tracking-tight text-[color:var(--ds-navy-900)]">
            {t.proof.value}
          </p>
          <p className="mt-2 max-w-[26ch] text-[14px] font-medium leading-snug text-[color:var(--ds-navy-900)]">
            {t.proof.label}
          </p>
          <h3 className="mt-7 border-t border-[color:var(--ds-line-strong)] pt-5 text-[15px] font-bold text-[color:var(--ds-navy-900)]">
            {t.scope.title}
          </h3>
          <ul className="mt-3 space-y-2">
            {t.scope.items.map((item) => (
              <li key={item} className="flex gap-2.5 text-[13.5px] leading-[1.6] text-ink-muted">
                <span aria-hidden="true" className="shrink-0 font-semibold text-[color:var(--ds-navy-900)]">
                  ✓
                </span>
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
/* 6. Kiến thức — ba thẻ ảnh                                          */
/* ------------------------------------------------------------------ */

export function HomeKnowledge({ locale }: Props) {
  const t = HOME_KNOWLEDGE[locale]
  return (
    <section id="insights" className="ds-section--tight bg-white">
      <div className="ds-container ds-container--wide">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-10">
          <div>
            <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[color:var(--ds-navy-700)]">
              {t.eyebrow}
            </p>
            <h2 className="mt-2 text-[1.9rem] font-bold leading-[1.12] text-[color:var(--ds-navy-900)] md:text-[2.5rem]">
              {t.title}
            </h2>
          </div>
          <Link
            className="shrink-0 text-[13.5px] font-semibold text-[color:var(--ds-blue-600)] underline underline-offset-4 hover:text-[color:var(--ds-navy-900)]"
            href={t.all.href}
          >
            {t.all.label} <span aria-hidden="true">→</span>
          </Link>
        </div>

        <ul className="mt-7 grid gap-6 md:grid-cols-3 md:gap-5">
          {t.articles.map((article) => (
            <li key={article.href}>
              <Link className="group block" href={article.href}>
                <img
                  src={article.image}
                  srcSet={article.srcSet}
                  sizes="(max-width: 767px) 92vw, 30vw"
                  alt={article.alt}
                  className="h-[175px] w-full rounded-[10px] object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <h3 className="mt-3.5 text-[15px] font-bold leading-snug text-[color:var(--ds-navy-900)] group-hover:text-[color:var(--ds-blue-600)] md:text-[16px]">
                  {article.title}
                </h3>
                <p className="mt-1 text-[13px] leading-[1.6] text-ink-muted">
                  {article.text}
                </p>
                <span className="mt-2.5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[color:var(--ds-blue-600)] underline underline-offset-4">
                  {t.readMore} <span aria-hidden="true">→</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 7. Liên hệ — dải navy + thẻ biểu mẫu trắng                          */
/* ------------------------------------------------------------------ */

export function HomeContact({ locale }: Props) {
  const t = HOME_CONTACT[locale]
  return (
    <section id="contact" className="bg-[color:var(--ds-navy-900)] text-white">
      <div className="ds-container ds-container--wide grid gap-8 py-11 md:py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] lg:gap-12">
        <div>
          <h2 className="text-[1.9rem] font-bold leading-[1.14] md:text-[2.35rem]">
            {t.title}
          </h2>
          <p className="mt-3 max-w-[46ch] text-[14px] leading-[1.75] text-[color:var(--ds-on-navy-muted)] md:text-[15px]">
            {t.lead}
          </p>
          <dl className="mt-7 space-y-4 text-[14px] leading-snug">
            <div className="flex gap-3">
              <span aria-hidden="true" className="mt-0.5 shrink-0 text-white/70">
                <IconPhone />
              </span>
              <div>
                <dt className="text-[12.5px] text-[color:var(--ds-on-navy-muted)]">
                  Hotline / Zalo
                </dt>
                <dd className="font-medium">
                  <a
                    className="underline decoration-white/40 underline-offset-4 hover:decoration-white"
                    href={VEXIM_PHONE_TEL_URL}
                  >
                    {VEXIM_PHONE_DISPLAY}
                  </a>
                </dd>
              </div>
            </div>
            <div className="flex gap-3">
              <span aria-hidden="true" className="mt-0.5 shrink-0 text-white/70">
                <IconMail />
              </span>
              <div>
                <dt className="text-[12.5px] text-[color:var(--ds-on-navy-muted)]">Email</dt>
                <dd className="font-medium">
                  <a
                    className="underline decoration-white/40 underline-offset-4 hover:decoration-white"
                    href={`mailto:${PUBLIC_EMAIL}`}
                  >
                    {PUBLIC_EMAIL}
                  </a>
                </dd>
              </div>
            </div>
            <div className="flex gap-3">
              <span aria-hidden="true" className="mt-0.5 shrink-0 text-white/70">
                <IconPin />
              </span>
              <div>
                <dt className="text-[12.5px] text-[color:var(--ds-on-navy-muted)]">
                  Địa chỉ
                </dt>
                <dd className="font-medium">
                  {ADDRESS.streetAddress}, {ADDRESS.addressLocality}
                </dd>
              </div>
            </div>
            <div className="flex gap-3">
              <span aria-hidden="true" className="mt-0.5 shrink-0 text-white/70">
                <IconClock />
              </span>
              <div>
                <dt className="text-[12.5px] text-[color:var(--ds-on-navy-muted)]">
                  {t.hoursLabel}
                </dt>
                <dd className="font-medium">
                  <span className="block">Thứ 2 – Thứ 6: 8:00 – 18:00</span>
                  <span className="block">Thứ 7: 8:00 – 12:00</span>
                  <span className="block">Chủ nhật: Nghỉ</span>
                </dd>
              </div>
            </div>
          </dl>
        </div>

        <div className="rounded-[10px] bg-white p-5 text-ink md:p-6">
          <ConsultationForm
            locale={locale}
            options={CONSULTATION_OPTIONS[locale]}
            markets={MARKET_OPTIONS[locale]}
          />
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 8. Footer — bốn cột trên nền sáng                                   */
/* ------------------------------------------------------------------ */

export function HomeFooter({ locale }: Props) {
  const t = HOME_FOOTER[locale]
  const home = base(locale)
  return (
    <footer className="border-t border-[color:var(--ds-line)] bg-white">
      <div className="ds-container ds-container--wide py-10 md:py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-10">
          <div>
            <Link className="inline-flex" href={home || "/"} aria-label="Vexim Global">
              <img
                src="/brand/logo-320.webp"
                alt="Vexim Global"
                width={320}
                height={205}
                className="h-10 w-auto"
                loading="lazy"
              />
            </Link>
            <p className="mt-4 max-w-[38ch] text-[13px] leading-[1.7] text-ink-muted">
              {t.description}
            </p>
          </div>

          <nav aria-label={t.servicesTitle}>
            <p className="text-[13.5px] font-bold text-[color:var(--ds-navy-900)]">
              {t.servicesTitle}
            </p>
            <ul className="mt-3 space-y-1.5">
              {t.services.map((link) => (
                <li key={`${link.href}-${link.name}`}>
                  <Link
                    className="text-[13px] leading-snug text-ink-muted hover:text-[color:var(--ds-blue-600)] hover:underline underline-offset-4"
                    href={href(locale, link.href)}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={t.knowledgeTitle}>
            <p className="text-[13.5px] font-bold text-[color:var(--ds-navy-900)]">
              {t.knowledgeTitle}
            </p>
            <ul className="mt-3 space-y-1.5">
              {t.knowledge.map((link) => (
                <li key={`${link.href}-${link.name}`}>
                  <Link
                    className="text-[13px] leading-snug text-ink-muted hover:text-[color:var(--ds-blue-600)] hover:underline underline-offset-4"
                    href={href(locale, link.href)}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-[13.5px] font-bold text-[color:var(--ds-navy-900)]">
              {t.contactTitle}
            </p>
            <ul className="mt-3 space-y-2 text-[13px] text-ink-muted">
              <li className="flex items-center gap-2">
                <span aria-hidden="true" className="text-[color:var(--ds-navy-900)]">
                  <IconPhone size={14} />
                </span>
                <a className="hover:text-[color:var(--ds-blue-600)]" href={VEXIM_PHONE_TEL_URL}>
                  {VEXIM_PHONE_DISPLAY}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <span aria-hidden="true" className="text-[color:var(--ds-navy-900)]">
                  <IconMail size={14} />
                </span>
                <a className="hover:text-[color:var(--ds-blue-600)]" href={`mailto:${PUBLIC_EMAIL}`}>
                  {PUBLIC_EMAIL}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <span aria-hidden="true" className="mt-0.5 text-[color:var(--ds-navy-900)]">
                  <IconPin size={14} />
                </span>
                <span>
                  {ADDRESS.streetAddress}, {ADDRESS.addressLocality}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span aria-hidden="true" className="mt-0.5 text-[color:var(--ds-navy-900)]">
                  <IconClock size={14} />
                </span>
                <span>
                  {t.hours.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-[color:var(--ds-line)] pt-4 text-[12.5px] text-ink-faint sm:flex-row sm:items-center sm:justify-between">
          <p>{t.copyright}</p>
          <div className="flex flex-wrap items-center gap-4">
            {t.legal.map((item) => (
              <Link
                key={item.name}
                className="hover:text-ink"
                href={item.href}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

/* ------------------------------------------------------------------ */
/* Icon — nét mảnh 1.6px, cùng một bộ để các khối không lệch nhau       */
/* ------------------------------------------------------------------ */

function IconDocument() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
      <path d="M14 3v5h5M9 13h6M9 17h4" />
    </svg>
  )
}

function IconChart() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 20V10M10 20V5M16 20v-7M22 20H2" />
    </svg>
  )
}

function IconShield() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z" />
      <path d="M9.5 12l1.8 1.8L15 10" />
    </svg>
  )
}

function IconLayers() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3l9 5-9 5-9-5z" />
      <path d="M3 13l9 5 9-5" />
    </svg>
  )
}

function IconSupport() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="9" cy="8" r="2.6" />
      <path d="M3.5 19c0-3 2.5-4.6 5.5-4.6s5.5 1.6 5.5 4.6" />
      <path d="M16 6.2a2.6 2.6 0 0 1 0 5M18 14.8c1.6.6 2.5 2 2.5 4.2" />
    </svg>
  )
}

function IconPhone({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6.5 3h-2A1.5 1.5 0 0 0 3 4.6C3 13 11 21 19.4 21A1.5 1.5 0 0 0 21 19.5v-2l-4.2-1.6-2 2A15.5 15.5 0 0 1 8.1 9.2l2-2z" />
    </svg>
  )
}

function IconMail({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="1.5" />
      <path d="M3.5 6.5 12 13l8.5-6.5" />
    </svg>
  )
}

function IconPin({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.6" />
    </svg>
  )
}

function IconClock({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5.2l3.4 2" />
    </svg>
  )
}
