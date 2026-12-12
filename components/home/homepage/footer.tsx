import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { HOME_CLIENT_MESSAGES } from "@/lib/home-client-i18n"
import {
  ADDRESS,
  ORGANIZATION_NAME,
  PUBLIC_EMAIL,
  SOCIAL_PROFILES,
} from "@/lib/business-profile"
import { VEXIM_PHONE_DISPLAY, VEXIM_PHONE_TEL_URL } from "@/lib/contact-info"
import type { HomeLocale } from "@/lib/home-page-content"
import {
  homeFooterColumns,
  type EditableHomeContent,
} from "@/lib/homepage-content-defaults"

/**
 * Footer riêng của trang chủ (các trang khác giữ footer hiện có).
 * Cột điều hướng lấy từ `SERVICE_GROUPS` cùng nguồn với menu đầu trang;
 * mô tả doanh nghiệp lấy từ CRM.
 */
export function HomepageFooter({
  locale,
  content,
}: {
  locale: HomeLocale
  content: EditableHomeContent
}) {
  const t = HOME_CLIENT_MESSAGES[locale]
  const columns = homeFooterColumns(locale)
  const privacyHref = locale === "en" ? "/en/privacy" : "/privacy"
  const privacyLabel = locale === "en" ? "Privacy" : "Chính sách bảo mật"

  return (
    <footer className="vg-footer">
      <div className="ds-container">
        <div className="vg-footer-grid">
          <div className="vg-footer-brand">
            <img
              src="/brand/logo-320.webp"
              alt="Vexim Global"
              width={320}
              height={205}
              loading="lazy"
              decoding="async"
            />
            <p className="vg-footer-desc">{content.footerDescription}</p>
            <ul className="vg-footer-lines">
              <li>
                <a href={VEXIM_PHONE_TEL_URL}>{VEXIM_PHONE_DISPLAY}</a>
              </li>
              <li>
                <a href={`mailto:${PUBLIC_EMAIL}`}>{PUBLIC_EMAIL}</a>
              </li>
              <li>
                {ADDRESS.streetAddress}, {ADDRESS.addressLocality}
              </li>
            </ul>
            <ul className="vg-footer-social">
              <li>
                <a href={SOCIAL_PROFILES.facebook} target="_blank" rel="noopener noreferrer">
                  Facebook
                </a>
              </li>
              <li>
                <a href={SOCIAL_PROFILES.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={SOCIAL_PROFILES.zalo} target="_blank" rel="noopener noreferrer">
                  Zalo OA
                </a>
              </li>
            </ul>
          </div>

          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <p className="vg-footer-title">{column.title}</p>
              <ul>
                {column.links.map((link) => (
                  <li key={link.href + link.label}>
                    <a
                      href={link.href}
                      {...(link.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                    >
                      {link.label}
                      {link.external && (
                        <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="vg-footer-base">
          <p>
            © {new Date().getFullYear()} {ORGANIZATION_NAME}
          </p>
          <nav aria-label={t.nav.main}>
            <Link href={privacyHref}>{privacyLabel}</Link>
            <a href="/client-portal">{t.nav.loginClient}</a>
            <a href="/admin/login">{t.nav.loginAdmin}</a>
          </nav>
        </div>
      </div>
    </footer>
  )
}
