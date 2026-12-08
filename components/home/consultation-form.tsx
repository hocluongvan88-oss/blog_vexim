"use client"

import { useState, type FormEvent } from "react"
import { PUBLIC_EMAIL } from "@/lib/business-profile"
import { validateDigitalAudit } from "@/lib/digital-audit"
import { HOME_CLIENT_MESSAGES, VI_AUDIT_ERRORS } from "@/lib/home-client-i18n"
import type { HomeLocale } from "@/lib/home-page-content"

/**
 * Biểu mẫu liên hệ duy nhất của trang chủ.
 *
 * Hợp đồng với `POST /api/digital-audit` giữ nguyên: `company`, `phone`,
 * `email`, `website`, `markets`, `scope` (tên dịch vụ) và `message`. Chỉ phần
 * trình bày đổi theo bản thiết kế: thẻ trắng trên nền navy, nhãn nằm trên ô
 * nhập, ô nhập vuông vức, nút navy.
 */

/** Mũi tên chỉ dẫn của <select>, đặt đè lên mép phải ô nhập. */
function ChevronDown() {
  return (
    <svg
      aria-hidden="true"
      width="12"
      height="8"
      viewBox="0 0 12 8"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      className="pointer-events-none absolute right-3 top-[calc(50%+3px)] -translate-y-1/2 text-[color:var(--ds-ink-faint)]"
    >
      <path d="M1 1.5 6 6.5l5-5" />
    </svg>
  )
}

export function ConsultationForm({
  locale,
  options,
  markets,
}: {
  locale: HomeLocale
  options: readonly { id: string; name: string }[]
  markets: readonly string[]
}) {
  const f = HOME_CLIENT_MESSAGES[locale].form
  const [scope, setScope] = useState("")
  const [busy, setBusy] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState("")
  const [draft, setDraft] = useState("")
  const [copied, setCopied] = useState(false)
  const reset = () => {
    setError("")
    setDraft("")
    setCopied(false)
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy) return
    reset()
    const form = new FormData(event.currentTarget)
    const result = validateDigitalAudit({
      ...Object.fromEntries(form),
      scope: options.find((s) => s.id === scope)?.name || "",
    })
    if (!result.ok) {
      setError(locale === "vi" ? VI_AUDIT_ERRORS[result.error] || f.failed : result.error)
      return
    }
    setBusy(true)
    const data = result.data
    try {
      const response = await fetch("/api/digital-audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, fax: form.get("fax") }),
      })
      if (!response.ok || (await response.json()).success !== true) throw new Error("Not delivered")
      setSent(true)
    } catch {
      setError(f.failed)
      setDraft(
        [
          f.greeting,
          "",
          `${f.company}: ${data.company}`,
          `${f.email}: ${data.email}`,
          data.website,
          data.phone,
          `${f.markets}: ${data.markets}`,
          data.scope,
          data.message,
        ]
          .filter(Boolean)
          .join("\n"),
      )
    } finally {
      setBusy(false)
    }
  }

  const label = "block text-[12.5px] font-semibold text-[color:var(--ds-navy-900)]"
  const required = (
    <span aria-hidden="true" className="text-[color:var(--ds-danger-ink)]">
      {" "}
      *
    </span>
  )
  const input =
    "mt-1.5 block w-full rounded-[4px] border border-[color:var(--ds-line-strong)] bg-white px-3 py-2 text-[13.5px] text-ink outline-none placeholder:text-[color:var(--ds-ink-faint)] focus:border-[color:var(--ds-blue-600)] focus:ring-2 focus:ring-[color:var(--ds-blue-600)]/25"
  /* Mũi tên của <select> vẽ bằng một lớp phủ tuyệt đối, không dùng data URI:
     thuộc tính background-image của Tailwind không nhận được chuỗi SVG có dấu
     ngoặc kép, nên mũi tên từng không hiển thị. */
  const select =
    "mt-1.5 block w-full appearance-none rounded-[4px] border border-[color:var(--ds-line-strong)] bg-white px-3 py-2 pr-8 text-[13.5px] text-ink outline-none focus:border-[color:var(--ds-blue-600)] focus:ring-2 focus:ring-[color:var(--ds-blue-600)]/25"

  if (sent) {
    return (
      <div role="status" className="py-6">
        <p className="text-[14px] leading-relaxed text-ink">{f.sent}</p>
        <button
          type="button"
          className="ds-btn ds-btn--primary mt-5"
          onClick={() => {
            setSent(false)
            setScope("")
            reset()
          }}
        >
          {f.again}
        </button>
      </div>
    )
  }

  return (
    <form
      onSubmit={submit}
      onChange={reset}
      aria-label={HOME_CLIENT_MESSAGES[locale].nav.consult}
    >
      <fieldset disabled={busy} className="grid gap-3.5">
        <label className={label}>
          {f.company}
          {required}
          <input
            name="company"
            id="audit-company"
            required
            autoComplete="organization"
            maxLength={160}
            placeholder={locale === "vi" ? "Nhập tên công ty" : "Your company name"}
            className={input}
          />
        </label>
        <div className="grid gap-3.5 sm:grid-cols-2">
          <label className={label}>
            {f.phone}
            {required}
            <input
              name="phone"
              id="audit-phone"
              type="tel"
              required
              autoComplete="tel"
              maxLength={32}
              placeholder={locale === "vi" ? "Nhập số điện thoại" : "Your phone number"}
              className={input}
            />
          </label>
          <label className={label}>
            {f.email}
            {required}
            <input
              name="email"
              id="audit-email"
              type="email"
              required
              autoComplete="email"
              maxLength={254}
              placeholder={locale === "vi" ? "Nhập email công việc" : "Your work email"}
              className={input}
            />
          </label>
        </div>
        <label className={label}>
          {f.website}
          <input
            name="website"
            id="audit-website"
            type="url"
            autoComplete="url"
            maxLength={2048}
            placeholder="https://"
            className={input}
          />
        </label>
        <div className="grid gap-3.5 sm:grid-cols-2">
          <label className={label}>
            {f.service}
            {required}
            <span className="relative block">
              <select
                name="scope"
                id="audit-scope"
                required
                value={scope}
                onChange={(e) => setScope(e.target.value)}
                className={select}
              >
                <option value="">{f.choose}</option>
                {options.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
              <ChevronDown />
            </span>
          </label>
          <label className={label}>
            {f.markets}
            {required}
            <span className="relative block">
              <select
                name="markets"
                id="audit-markets"
                required
                defaultValue=""
                className={select}
              >
                <option value="">{f.chooseMarket}</option>
                {markets.map((market) => (
                  <option key={market} value={market}>
                    {market}
                  </option>
                ))}
              </select>
              <ChevronDown />
            </span>
          </label>
        </div>
        <label className={label}>
          {f.message}
          <textarea
            name="message"
            id="audit-message"
            rows={3}
            maxLength={1000}
            placeholder={f.messageHint}
            className={input}
          />
        </label>
        {/* Honeypot giữ nguyên tên trường để máy chủ nhận diện. */}
        <label hidden aria-hidden="true">
          Fax
          <input tabIndex={-1} name="fax" autoComplete="off" />
        </label>
        <button className="ds-btn ds-btn--primary w-full" type="submit">
          {busy ? f.sending : f.submit} <span aria-hidden="true">→</span>
        </button>
      </fieldset>
      <p className="mt-2.5 text-[12px] leading-relaxed text-ink-faint">{f.note}</p>
      {error && (
        <p
          role="alert"
          className="mt-2.5 border-l-2 border-[color:var(--ds-danger-line)] pl-3 text-[12.5px] leading-relaxed text-[color:var(--ds-danger-ink)]"
        >
          {error}
        </p>
      )}
      {draft && (
        <div className="mt-2.5 flex flex-wrap items-center gap-3 text-[12.5px]">
          <a
            className="font-medium text-[color:var(--ds-blue-600)] underline underline-offset-4"
            href={`mailto:${PUBLIC_EMAIL}?subject=${encodeURIComponent(f.subject)}&body=${encodeURIComponent(draft)}`}
          >
            {f.draft} ↗
          </a>
          <button
            type="button"
            className="text-ink-faint underline underline-offset-4"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(draft)
                setCopied(true)
              } catch {
                setError(f.copyFailed)
              }
            }}
          >
            {copied ? f.copied : f.copy}
          </button>
        </div>
      )}
    </form>
  )
}
