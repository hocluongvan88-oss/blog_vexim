import { CONSULTATION_OPTIONS } from "@/lib/home-page-content"
import { HOME_CLIENT_MESSAGES } from "@/lib/home-client-i18n"
import { ADDRESS, OPENING_HOURS_LABELS, PUBLIC_EMAIL } from "@/lib/business-profile"
import { VEXIM_PHONE_DISPLAY, VEXIM_PHONE_TEL_URL } from "@/lib/contact-info"
import type { HomeLocale } from "@/lib/home-page-content"
import type { EditableHomeContent } from "@/lib/homepage-content-defaults"
import { ConsultationForm } from "../consultation-form"

const LABELS = {
  vi: {
    phone: "Hotline / Zalo",
    email: "Email",
    address: "Địa chỉ",
    hours: "Giờ làm việc",
  },
  en: {
    phone: "Phone / Zalo",
    email: "Email",
    address: "Address",
    hours: "Office hours",
  },
} as const

/**
 * Liên hệ: dải navy đóng trang — cột trái thông tin liên hệ thật, cột phải
 * biểu mẫu tư vấn hiện có (giữ nguyên hợp đồng POST /api/digital-audit).
 */
export function ContactSection({
  locale,
  content,
}: {
  locale: HomeLocale
  content: EditableHomeContent
}) {
  const t = HOME_CLIENT_MESSAGES[locale]
  const labels = LABELS[locale]

  return (
    <section id="contact" className="vg-contact">
      <div className="ds-container vg-contact-grid">
        <div className="vg-contact-info" data-reveal>
          <h2>{content.contactTitle}</h2>
          <p className="vg-contact-lead">{content.contactLead}</p>
          <dl>
            <div>
              <dt>{labels.phone}</dt>
              <dd>
                <a href={VEXIM_PHONE_TEL_URL}>{VEXIM_PHONE_DISPLAY}</a>
              </dd>
            </div>
            <div>
              <dt>{labels.email}</dt>
              <dd>
                <a href={`mailto:${PUBLIC_EMAIL}`}>{PUBLIC_EMAIL}</a>
              </dd>
            </div>
            <div>
              <dt>{labels.address}</dt>
              <dd>
                {ADDRESS.streetAddress}, {ADDRESS.addressLocality}
              </dd>
            </div>
            <div>
              <dt>{labels.hours}</dt>
              <dd className="vg-contact-hours">
                {OPENING_HOURS_LABELS.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </dd>
            </div>
          </dl>
        </div>

        <div className="vg-contact-form" data-reveal>
          <ConsultationForm
            locale={locale}
            options={CONSULTATION_OPTIONS[locale]}
            labels={{
              company: t.form.company,
              companyHint: t.form.companyHint,
              phone: t.form.phone,
              email: t.form.email,
              website: t.form.website,
              service: t.form.service,
              choose: t.form.choose,
              markets: t.form.markets,
              marketsHint: t.form.marketsHint,
              submit: t.form.submit,
            }}
          />
        </div>
      </div>
    </section>
  )
}
