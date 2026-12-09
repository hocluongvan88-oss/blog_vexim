"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { ConsultationDialog } from "@/components/consultation-dialog";
import { HOME_CLIENT_MESSAGES } from "@/lib/home-client-i18n";
import {
  LOCALIZED_PATHS,
  homePath,
  type HomeLocale,
  type HomePageKind,
} from "@/lib/locale-routes";
import { SERVICE_GROUPS } from "@/lib/home-page-content";
import { VEXIM_PHONE_DISPLAY, VEXIM_PHONE_TEL_URL } from "@/lib/contact-info";

/**
 * Header duy nhất của toàn site.
 *
 * Cấu trúc theo NHÓM NGHIỆP VỤ, không chia toàn bộ menu cấp cao nhất theo thị
 * trường: Giới thiệu · Tuân thủ xuất khẩu · Phát triển thị trường · Vexim Trade
 * · Kiến thức · Liên hệ tư vấn. Chỉ nhóm "Tuân thủ xuất khẩu" mới chia tiếp
 * theo thị trường, vì đó là cách khách hàng thực sự tìm dịch vụ.
 *
 * Vì sao nhóm dịch vụ là <details>/<summary> chứ không phải dropdown hover:
 * bàn phím, trình đọc màn hình và cảm ứng đều dùng được mà không cần thêm
 * JavaScript; nội dung menu vẫn nằm trong HTML nên crawler thấy liên kết.
 * Trang chủ (CSS tối giản) và các trang dịch vụ dùng chung component này, nên
 * class ở đây là utility Tailwind có trong cả hai entry CSS.
 *
 * Logo: dùng `public/brand/logo.png` — đúng tệp gốc `public/logo.png`, chỉ cắt
 * phần trong suốt thừa quanh viền; không vẽ lại, không đổi tỉ lệ, không đổi màu.
 */
export function SiteHeader({
  locale,
  page,
}: {
  locale?: HomeLocale;
  page?: HomePageKind;
} = {}) {
  const [expanded, setExpanded] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const account = useRef<HTMLDetailsElement>(null);
  const services = useRef<HTMLDetailsElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const text = HOME_CLIENT_MESSAGES[locale ?? "vi"];
  const base = homePath(locale ?? "vi");
  const groups = SERVICE_GROUPS[locale ?? "vi"];
  const featureHref = page === "home" ? `${base}#approach` : `${base}#projects`;
  const featureLabel = page === "home" ? (locale === "en" ? "How we work" : "Cách làm việc") : text.nav.projects;

  useEffect(() => {
    if (!expanded) return;
    const outside = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setExpanded(false);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setExpanded(false);
        toggle.current?.focus();
      }
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [expanded]);

  // `<details>` không tự đóng khi bấm ra ngoài: đóng giúp menu không bị treo mở.
  useEffect(() => {
    const close = (e: PointerEvent) => {
      for (const ref of [account, services]) {
        if (!ref.current?.open) continue;
        if (!ref.current.contains(e.target as Node)) ref.current.open = false;
      }
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, []);

  // Đóng menu khi chuyển trang bằng điều hướng phía client.
  useEffect(() => {
    const close = () => setExpanded(false);
    window.addEventListener("popstate", close);
    return () => window.removeEventListener("popstate", close);
  }, []);

  return (
    <div className="sticky top-0 z-50" data-site-header>
      <a className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-50 focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:text-ink" href="#main-content">
        {text.nav.skip}
      </a>

      {/* Dải tiện ích được giữ nguyên trên các trang nội dung; trang chủ dùng một hàng điều hướng gọn. */}
      {!(locale && page === "home") && (
        <div data-home-utility={locale ? "" : undefined} className="border-b border-rule bg-white">
          <div className="ds-container flex h-9 items-center justify-between gap-4 text-[13px] text-ink-faint">
            <span className="hidden truncate md:block">{text.top}</span>
            <div className="flex items-center gap-4">
              <a className="hover:text-ink" href={VEXIM_PHONE_TEL_URL}>
                <span className="hidden sm:inline">Hotline/Zalo: </span>
                <b className="font-medium text-ink">{VEXIM_PHONE_DISPLAY}</b>
              </a>
              <a
                className="hidden items-center gap-1 hover:text-ink sm:inline-flex"
                href="https://veximtrade.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                {text.platform} <span aria-hidden="true">↗</span>
              </a>
              {locale && page && (
                <nav
                  aria-label={text.language}
                  className="flex items-center gap-2 border-l border-rule pl-4"
                  data-language-switcher
                >
                  {(["vi", "en"] as const).map((lang) => (
                    <a
                      key={lang}
                      href={`${LOCALIZED_PATHS[page][lang]}?lang=${lang}`}
                      lang={lang}
                      aria-label={lang === "vi" ? "Tiếng Việt" : "English"}
                      aria-current={locale === lang ? "page" : undefined}
                      className={
                        locale === lang
                          ? "font-semibold text-ink"
                          : "text-ink-faint hover:text-ink"
                      }
                    >
                      {lang.toUpperCase()}
                    </a>
                  ))}
                </nav>
              )}
            </div>
          </div>
        </div>
      )}

      <header ref={header} data-home-header={locale ? "" : undefined} className="border-b border-rule bg-white">
        <div className="ds-container flex h-16 items-center justify-between gap-6 md:h-[76px]">
          <a className="flex shrink-0 items-center" href={base} aria-label="Vexim Global">
            {/* Tệp gốc public/logo.png, chỉ cắt khoảng trong suốt thừa. */}
            <img
              src="/brand/logo-320.webp"
              alt="Vexim Global"
              width={320}
              height={205}
              className="h-[42px] w-auto md:h-[48px]"
            />
          </a>

          <nav
            data-home-main-nav={locale ? "" : undefined}
            className="hidden items-center gap-6 lg:flex"
            aria-label={text.nav.main}
          >
            <a className="text-[15px] text-ink hover:text-brand" href="/gioi-thieu">
              {text.nav.about}
            </a>
            <details ref={services} className="relative">
              <summary className="flex cursor-pointer list-none items-center gap-1 text-[15px] text-ink hover:text-brand [&::-webkit-details-marker]:hidden">
                {text.nav.services}
                <ChevronDown size={14} aria-hidden="true" />
              </summary>
              {/* Bảng menu: chỉ mở khi người dùng yêu cầu, không tự bung. */}
              <div className="absolute left-0 top-[calc(100%+14px)] w-[min(880px,calc(100vw-48px))] border border-rule bg-white p-6 shadow-none">
                <div className="grid gap-8 md:grid-cols-[1.35fr_1fr]">
                  <div>
                    <p className="text-[15px] font-semibold text-ink">
                      {groups[0].name}
                    </p>
                    <p className="mt-1 text-[13px] leading-relaxed text-ink-faint">
                      {groups[0].summary}
                    </p>
                    <div className="mt-4 grid gap-5 sm:grid-cols-2">
                      {groups[0].markets.map((market) => (
                        <div key={market.id}>
                          <p className="border-b border-rule pb-1 text-[13px] font-medium text-ink-muted">
                            {market.name}
                          </p>
                          <ul className="mt-2 space-y-1.5">
                            {market.links.map((link) => (
                              <li key={link.href}>
                                <a
                                  className="text-[14px] text-ink-muted hover:text-brand hover:underline"
                                  href={link.href}
                                >
                                  {link.name}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-6 border-t border-rule pt-5 md:border-l md:border-t-0 md:pl-8 md:pt-0">
                    {groups.slice(1).map((group) => (
                      <div key={group.id}>
                        <p className="text-[15px] font-semibold text-ink">
                          {group.name}
                        </p>
                        <p className="mt-1 text-[13px] leading-relaxed text-ink-faint">
                          {group.summary}
                        </p>
                        <ul className="mt-2 space-y-1.5">
                          {group.markets[0].links.map((link) => (
                            <li key={link.href}>
                              <a
                                className="text-[14px] text-ink-muted hover:text-brand hover:underline"
                                href={link.href}
                                {...(link.href.startsWith("http")
                                  ? { target: "_blank", rel: "noopener noreferrer" }
                                  : {})}
                              >
                                {link.name}
                                {link.href.startsWith("http") ? " ↗" : ""}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </details>
            <a
              className="text-[15px] text-ink hover:text-brand"
              href={featureHref}
            >
              {featureLabel}
            </a>
            <a className="text-[15px] text-ink hover:text-brand" href="/blog">
              {text.nav.news}
            </a>
            {locale && page === "home" && (
              <div
                aria-label={text.language}
                className="flex h-11 items-center gap-2 border-l border-rule pl-5 text-[13px]"
                data-language-switcher
                data-home-language-switcher
              >
                {(["vi", "en"] as const).map((lang) => (
                  <a
                    key={lang}
                    href={`${LOCALIZED_PATHS[page][lang]}?lang=${lang}`}
                    lang={lang}
                    aria-label={lang === "vi" ? "Tiếng Việt" : "English"}
                    aria-current={locale === lang ? "page" : undefined}
                    className={
                      locale === lang
                        ? "font-semibold text-ink"
                        : "text-ink-faint hover:text-ink"
                    }
                  >
                    {lang.toUpperCase()}
                  </a>
                ))}
              </div>
            )}
          </nav>

          <div className="flex items-center gap-2">
            <details ref={account} className="relative hidden md:block">
              <summary
                className="flex cursor-pointer list-none items-center gap-1 px-2 py-2 text-[15px] text-ink hover:text-brand [&::-webkit-details-marker]:hidden"
                aria-label={text.nav.login}
              >
                <span>{text.nav.login}</span>
                <ChevronDown size={14} aria-hidden="true" />
              </summary>
              <div className="absolute right-0 top-[calc(100%+10px)] w-64 border border-rule bg-white p-2">
                <a className="block px-3 py-2 hover:bg-paper-soft" href="/client-portal">
                  <b className="block text-sm font-medium text-ink">
                    {text.nav.loginClient}
                  </b>
                  <small className="text-[13px] text-ink-faint">
                    {text.nav.loginClientHint}
                  </small>
                </a>
                <a className="block px-3 py-2 hover:bg-paper-soft" href="/admin/login">
                  <b className="block text-sm font-medium text-ink">
                    {text.nav.loginAdmin}
                  </b>
                  <small className="text-[13px] text-ink-faint">
                    {text.nav.loginAdminHint}
                  </small>
                </a>
              </div>
            </details>
            {/*
              Bọc nút trong <div> thay vì đặt `hidden` lên chính .ds-btn: .ds-btn
              là CSS không layer nên `display: inline-flex` của nó thắng utility
              `hidden` có layer của Tailwind, khiến nút vẫn chiếm chỗ trên mobile
              và ép nút menu co lại dưới 44px.
            */}
            <div className="hidden lg:block">
              <button
                type="button"
                className="ds-btn ds-btn--primary h-10 min-h-0 px-4 text-sm"
                onClick={() => setDialogOpen(true)}
                aria-haspopup="dialog"
              >
                {text.nav.consult}
              </button>
            </div>
            <button
              ref={toggle}
              type="button"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-rule text-ink lg:hidden"
              aria-label={expanded ? text.nav.close : text.nav.open}
              aria-expanded={expanded}
              aria-controls="home-mobile-nav"
              onClick={() => setExpanded(!expanded)}
            >
              {expanded ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Menu di động: nhóm dịch vụ là accordion, không phải dropdown bay. */}
        <nav
          id="home-mobile-nav"
          hidden={!expanded}
          className="max-h-[calc(100dvh-112px)] overflow-y-auto border-t border-rule bg-white lg:hidden"
          aria-label={text.nav.mobile}
        >
          <div className="ds-container py-4">
            <ul className="divide-y divide-rule">
              <li>
                <a className="block py-3 text-base text-ink" href="/gioi-thieu" onClick={() => setExpanded(false)}>
                  {text.nav.about}
                </a>
              </li>
              {groups.map((group) => (
                <li key={group.id}>
                  <details>
                    <summary className="flex cursor-pointer list-none items-center justify-between py-3 text-base text-ink [&::-webkit-details-marker]:hidden">
                      {group.name}
                      <ChevronDown size={16} aria-hidden="true" />
                    </summary>
                    <div className="pb-3">
                      {group.markets.map((market) => (
                        <div key={market.id} className="mt-3 first:mt-0">
                          <p className="text-[13px] font-medium text-ink-faint">
                            {market.name}
                          </p>
                          <ul className="mt-1 space-y-1">
                            {market.links.map((link) => (
                              <li key={link.href}>
                                <a
                                  className="block py-1.5 pl-3 text-[15px] text-ink-muted"
                                  href={link.href}
                                  onClick={() => setExpanded(false)}
                                >
                                  {link.name}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </details>
                </li>
              ))}
              <li>
                <a
                  className="block py-3 text-base text-ink"
                  href={featureHref}
                  onClick={() => setExpanded(false)}
                >
                  {featureLabel}
                </a>
              </li>
              <li>
                <a className="block py-3 text-base text-ink" href="/blog" onClick={() => setExpanded(false)}>
                  {text.nav.news}
                </a>
              </li>
              <li>
                <a
                  className="block py-3 text-base text-ink"
                  href="/client-portal"
                  onClick={() => setExpanded(false)}
                >
                  {text.nav.loginClient}
                </a>
              </li>
              {locale && page === "home" && (
                <li>
                  <div className="flex items-center justify-between py-3 text-sm" aria-label={text.language} data-language-switcher>
                    <span className="text-ink-faint">{text.language}</span>
                    <div className="flex items-center gap-4">
                      {(["vi", "en"] as const).map((lang) => (
                        <a
                          key={lang}
                          href={`${LOCALIZED_PATHS[page][lang]}?lang=${lang}`}
                          lang={lang}
                          aria-label={lang === "vi" ? "Tiếng Việt" : "English"}
                          aria-current={locale === lang ? "page" : undefined}
                          className={locale === lang ? "font-semibold text-ink" : "text-ink-faint"}
                        >
                          {lang.toUpperCase()}
                        </a>
                      ))}
                    </div>
                  </div>
                </li>
              )}
            </ul>
            <a
              className="ds-btn ds-btn--primary mt-4 w-full"
              href={`${base}#contact`}
              onClick={() => setExpanded(false)}
            >
              {text.nav.consult}
            </a>
          </div>
        </nav>
      </header>

      <ConsultationDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        trackingSource="site_header"
      />
    </div>
  );
}

export default SiteHeader;
