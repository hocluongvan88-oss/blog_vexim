"use client"

import { createContext, useContext, useState, type FormEvent, type ReactNode } from "react"
import { PUBLIC_EMAIL } from "@/lib/business-profile"
import { validateDigitalAudit } from "@/lib/digital-audit"
import { HOME_CLIENT_MESSAGES, VI_AUDIT_ERRORS } from "@/lib/home-client-i18n"
import type { HomeLocale } from "@/lib/home-page-content"

/**
 * Biểu mẫu liên hệ duy nhất của trang chủ.
 *
 * Giữ nguyên hợp đồng với `POST /api/digital-audit`: cùng bộ trường, cùng tên
 * trường, cùng giá trị `scope` được gửi lên (chuỗi tên dịch vụ), nên email nội
 * bộ và bảng quản trị không phải sửa gì. Phần trình bày chuyển sang hệ nhận
 * diện mới: góc vuông, viền 1px, không bóng đổ, không nền gradient.
 */

type Scope = string

const Context = createContext<{ scope: Scope; choose: (s: Scope) => void }>({
  scope: "",
  choose: () => {},
})

export function ConsultationProvider({ children }: { children: ReactNode }) {
  const [scope, choose] = useState<Scope>("")
  return <Context.Provider value={{ scope, choose }}>{children}</Context.Provider>
}

/** Liên kết thường vẫn chạy trước khi hydrate; nó chỉ chọn sẵn dịch vụ. */
export function ConsultationLink({
  children,
  service,
  className,
}: {
  children: ReactNode
  service: Scope
  className: string
}) {
  const { choose } = useContext(Context)
  return (
    <a href="#contact" className={className} onClick={() => choose(service)}>
      {children}
    </a>
  )
}

export function ConsultationForm({
  locale,
  options,
  labels,
}: {
  locale: HomeLocale
  options: readonly { id: string; name: string }[]
  /** Nhãn hiển thị lấy từ home-client-i18n để giữ đúng giọng VI/EN. */
  labels: {
    company: string
    companyHint: string
    phone: string
    email: string
    website: string
    service: string
    choose: string
    markets: string
    marketsHint: string
    submit: string
  }
}) {
  const f = HOME_CLIENT_MESSAGES[locale].form
  const { scope, choose } = useContext(Context)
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
        ]
          .filter(Boolean)
          .join("\n"),
      )
    } finally {
      setBusy(false)
    }
  }

  /* Biểu mẫu tự đặt màu chữ vì đặt trên nền navy: `text-*` của Tailwind chỉ áp
     cho phần khung, còn các ô nhập dùng token của design system. */
  const label = "block text-[13px] font-medium text-[color:var(--ds-on-navy-muted)]"
  const input =
    "mt-1 block w-full rounded-[2px] border border-white/25 bg-white px-3 py-2.5 text-[15px] text-ink outline-none placeholder:text-ink-faint focus:border-white focus:ring-2 focus:ring-white/40"

  if (sent) {
    return (
      <div className="border border-white/25 p-6" role="status">
        <p className="text-[15px] leading-relaxed text-white">{f.sent}</p>
        <button
          type="button"
          className="ds-btn ds-btn--on-navy mt-4"
          onClick={() => {
            setSent(false)
            choose("")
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
      className="border border-white/25 p-5 md:p-6"
    >
      <fieldset disabled={busy} className="grid gap-4">
        <label className={label}>
          {labels.company}
          <input
            name="company"
            id="audit-company"
            required
            autoComplete="organization"
            maxLength={160}
            placeholder={labels.companyHint}
            className={input}
          />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className={label}>
            {labels.phone}
            <input
              name="phone"
              type="tel"
              autoComplete="tel"
              maxLength={32}
              placeholder="+84…"
              className={input}
            />
          </label>
          <label className={label}>
            {labels.email}
            <input
              name="email"
              id="audit-email"
              type="email"
              required
              autoComplete="email"
              maxLength={254}
              placeholder="name@company.com"
              className={input}
            />
          </label>
        </div>
        <label className={label}>
          {labels.website}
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
        <label className={label}>
          {labels.service}
          <select
            name="scope"
            value={scope}
            onChange={(e) => choose(e.target.value)}
            className={input}
          >
            <option value="">{labels.choose}</option>
            {options.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </label>
        <label className={label}>
          {labels.markets}
          <textarea
            name="markets"
            id="audit-markets"
            required
            maxLength={300}
            rows={2}
            placeholder={labels.marketsHint}
            className={input}
          />
        </label>
        {/* Honeypot giữ nguyên tên trường để máy chủ nhận diện. */}
        <label hidden aria-hidden="true">
          Fax
          <input tabIndex={-1} name="fax" autoComplete="off" />
        </label>
        <button className="ds-btn ds-btn--on-navy w-full" type="submit">
          {busy ? f.sending : f.submit}{" "}
          <span aria-hidden="true">→</span>
        </button>
      </fieldset>
      <p className="mt-3 text-[13px] leading-relaxed text-[color:var(--ds-on-navy-muted)]">
        {f.note}
      </p>
      {error && (
        <p
          role="alert"
          className="mt-3 border-l-2 border-[color:var(--ds-danger-line)] pl-3 text-[13px] leading-relaxed text-white"
        >
          {error}
        </p>
      )}
      {draft && (
        <div className="mt-3 flex flex-wrap items-center gap-3 text-[13px]">
          <a
            className="text-white underline underline-offset-4"
            href={`mailto:${PUBLIC_EMAIL}?subject=${encodeURIComponent(f.subject)}&body=${encodeURIComponent(draft)}`}
          >
            {f.draft} ↗
          </a>
          <button
            type="button"
            className="text-[color:var(--ds-on-navy-muted)] underline underline-offset-4"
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
