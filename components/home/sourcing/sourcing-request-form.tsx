"use client"

import { useId, useRef, useState, type FormEvent } from "react"

/**
 * Sourcing Request Form (brief §6) — gửi tới /api/sourcing-request (endpoint
 * thật, email qua pipeline SMTP hiện có). Tiếng Anh là ngôn ngữ chính của trang
 * /en/vietnam-sourcing; bản VI dùng nhãn tiếng Việt.
 */

const LABELS = {
  en: {
    name: "Full Name",
    company: "Company Name",
    email: "Business Email",
    phone: "Phone / WhatsApp (optional)",
    country: "Country",
    product: "Product Required",
    specifications: "Product Specifications",
    quantity: "Estimated Order Quantity",
    targetPrice: "Target Price (optional)",
    certifications: "Required Certifications (optional)",
    additional: "Additional Information",
    submit: "Submit Sourcing Request",
    submitted: "Request submitted",
    sending: "Sending...",
    sent: "Your sourcing request has been sent. Vexim will review the requirements and follow up using the contact details you provided.",
    again: "Send another request",
    failed: "Could not send your request online. Please email us at the address below or try again.",
    note: "Your details are sent privately to Vexim Global. Submitting a request does not create an order, guarantee supplier availability or guarantee export results.",
    required: "required",
  },
  vi: {
    name: "Họ và tên",
    company: "Tên công ty",
    email: "Email công việc",
    phone: "Điện thoại / WhatsApp (tuỳ chọn)",
    country: "Quốc gia",
    product: "Sản phẩm cần tìm",
    specifications: "Quy cách sản phẩm",
    quantity: "Số lượng đặt hàng dự kiến",
    targetPrice: "Giá mục tiêu (tuỳ chọn)",
    certifications: "Chứng nhận yêu cầu (tuỳ chọn)",
    additional: "Thông tin thêm",
    submit: "Gửi yêu cầu tìm nguồn cung ứng",
    submitted: "Đã gửi yêu cầu",
    sending: "Đang gửi...",
    sent: "Yêu cầu của bạn đã được gửi. Vexim sẽ rà soát nhu cầu và liên hệ lại qua thông tin bạn cung cấp.",
    again: "Gửi yêu cầu khác",
    failed: "Chưa thể gửi trực tuyến. Vui lòng gửi email cho chúng tôi theo địa chỉ bên dưới hoặc thử lại.",
    note: "Thông tin được gửi riêng đến Vexim Global. Gửi yêu cầu không đồng nghĩa với đặt hàng, không cam kết nhà cung cấp còn khả năng đáp ứng và không bảo đảm kết quả xuất khẩu.",
    required: "bắt buộc",
  },
} as const

type SourcingLocale = keyof typeof LABELS

const emptyForm = {
  name: "",
  company: "",
  email: "",
  phone: "",
  country: "",
  product: "",
  specifications: "",
  quantity: "",
  targetPrice: "",
  certifications: "",
  additional: "",
  honeypot: "",
}

export function SourcingRequestForm({ locale = "en" }: { locale?: SourcingLocale }) {
  const id = useId()
  const t = LABELS[locale]
  const [data, setData] = useState(emptyForm)
  const [status, setStatus] = useState<"idle" | "pending" | "success" | "error">("idle")
  const [message, setMessage] = useState("")
  const busy = status === "pending"
  const done = status === "success"

  const control =
    "mt-2 w-full rounded-[2px] border border-rule bg-white px-3.5 py-3 text-[15px] text-ink placeholder:text-ink-faint/60 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/15 disabled:opacity-60"
  const label = "block text-sm font-medium text-ink"

  function change(key: keyof typeof emptyForm, value: string) {
    setData((current) => ({ ...current, [key]: value }))
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy || done) return
    setStatus("pending")
    setMessage("")
    try {
      const response = await fetch("/api/sourcing-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, honeypot: data.honeypot }),
      })
      const result = await response.json().catch(() => null)
      if (!response.ok || result?.success !== true) {
        setStatus("error")
        setMessage(typeof result?.error === "string" ? result.error : t.failed)
        return
      }
      setStatus("success")
      setMessage(t.sent)
    } catch {
      setStatus("error")
      setMessage(t.failed)
    }
  }

  function reset() {
    setData(emptyForm)
    setMessage("")
    setStatus("idle")
  }

  return (
    <form onSubmit={submit} data-testid="sourcing-request-form" className="vs-form">
      <fieldset disabled={busy || done} className="vs-form-grid">
        <legend className="sr-only">Sourcing request</legend>
        <div aria-hidden="true" className="absolute -left-[10000px]">
          <label htmlFor={`${id}-website`}>Website</label>
          <input
            id={`${id}-website`}
            name="website"
            value={data.honeypot}
            onChange={(event) => change("honeypot", event.target.value)}
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <label className={label} htmlFor={`${id}-name`}>
          {t.name} <span className="text-red-700">*</span>
          <input id={`${id}-name`} name="name" required maxLength={100} autoComplete="name"
            value={data.name} onChange={(event) => change("name", event.target.value)}
            className={control} placeholder="Jane Smith" />
        </label>
        <label className={label} htmlFor={`${id}-company`}>
          {t.company} <span className="text-red-700">*</span>
          <input id={`${id}-company`} name="company" required maxLength={180} autoComplete="organization"
            value={data.company} onChange={(event) => change("company", event.target.value)}
            className={control} placeholder="Company Ltd." />
        </label>
        <label className={label} htmlFor={`${id}-email`}>
          {t.email} <span className="text-red-700">*</span>
          <input id={`${id}-email`} name="email" type="email" required maxLength={254} autoComplete="email"
            value={data.email} onChange={(event) => change("email", event.target.value)}
            className={control} placeholder="name@company.com" />
        </label>
        <label className={label} htmlFor={`${id}-phone`}>
          {t.phone}
          <input id={`${id}-phone`} name="phone" type="tel" inputMode="tel" maxLength={25} autoComplete="tel"
            value={data.phone} onChange={(event) => change("phone", event.target.value)}
            className={control} placeholder="+1 555 000 0000" />
        </label>
        <label className={label} htmlFor={`${id}-country`}>
          {t.country} <span className="text-red-700">*</span>
          <input id={`${id}-country`} name="country" required maxLength={100} autoComplete="country-name"
            value={data.country} onChange={(event) => change("country", event.target.value)}
            className={control} placeholder="United States" />
        </label>
        <label className={label} htmlFor={`${id}-product`}>
          {t.product} <span className="text-red-700">*</span>
          <input id={`${id}-product`} name="product" required maxLength={200}
            value={data.product} onChange={(event) => change("product", event.target.value)}
            className={control} placeholder="Cashew nuts, coffee, frozen fruit..." />
        </label>
        <label className={`${label} vs-form-wide`} htmlFor={`${id}-specifications`}>
          {t.specifications}
          <textarea id={`${id}-specifications`} name="specifications" rows={3} maxLength={1500}
            value={data.specifications} onChange={(event) => change("specifications", event.target.value)}
            className={`${control} resize-y`} placeholder="Grade, size, packaging, shelf life, labelling..." />
        </label>
        <label className={label} htmlFor={`${id}-quantity`}>
          {t.quantity}
          <input id={`${id}-quantity`} name="quantity" maxLength={200}
            value={data.quantity} onChange={(event) => change("quantity", event.target.value)}
            className={control} placeholder="e.g. 20 ft container per month" />
        </label>
        <label className={label} htmlFor={`${id}-targetPrice`}>
          {t.targetPrice}
          <input id={`${id}-targetPrice`} name="targetPrice" maxLength={200}
            value={data.targetPrice} onChange={(event) => change("targetPrice", event.target.value)}
            className={control} placeholder="USD / kg, FOB..." />
        </label>
        <label className={`${label} vs-form-wide`} htmlFor={`${id}-certifications`}>
          {t.certifications}
          <input id={`${id}-certifications`} name="certifications" maxLength={300}
            value={data.certifications} onChange={(event) => change("certifications", event.target.value)}
            className={control} placeholder="HACCP, ISO 22000, FDA registered, organic..." />
        </label>
        <label className={`${label} vs-form-wide`} htmlFor={`${id}-additional`}>
          {t.additional}
          <textarea id={`${id}-additional`} name="additional" rows={3} maxLength={1500}
            value={data.additional} onChange={(event) => change("additional", event.target.value)}
            className={`${control} resize-y`} placeholder="..." />
        </label>
      </fieldset>

      {message && (
        <div
          role="status"
          aria-live="polite"
          className={`vs-form-status ${done ? "vs-form-status--ok" : "vs-form-status--error"}`}
        >
          {message}
          {status === "error" && (
            <button type="button" onClick={reset} className="vs-form-retry">
              {t.again}
            </button>
          )}
        </div>
      )}

      <div className="vs-form-actions">
        <button type="submit" disabled={busy || done} className="ds-btn ds-btn--primary">
          {busy ? t.sending : done ? t.submitted : t.submit}
        </button>
        {(done || status === "error") && (
          <button type="button" onClick={reset} className="ds-btn ds-btn--secondary">
            {t.again}
          </button>
        )}
      </div>
      <p className="vs-form-note">{t.note}</p>
    </form>
  )
}
