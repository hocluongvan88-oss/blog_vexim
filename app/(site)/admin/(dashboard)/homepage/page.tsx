"use client"

import { useEffect, useId, useState } from "react"
import { DEFAULT_HOME_CONTENT, type EditableHomeContent, type HomepageItem, type HomepageSection, type HomepageSubLink } from "@/lib/homepage-content-defaults"
import type { HomeLocale } from "@/lib/home-page-content"

const SECTION_LABELS: Record<keyof EditableHomeContent["sections"], string> = {
  hero: "02 · Hero banner",
  values: "03 · Năng lực và giá trị",
  about: "04 · Giới thiệu Vexim",
  pillars: "05 · Ba lĩnh vực kinh doanh",
  clients: "06 · Doanh nghiệp đã đồng hành",
  expertise: "07 · Năng lực chuyên môn",
  projects: "08 · Dự án thực tế",
  process: "09 · Quy trình làm việc",
  testimonials: "10 · Phản hồi khách hàng",
  contact: "11 · CTA và tư vấn",
  knowledge: "12 · Kiến thức và cập nhật",
  footer: "13 · Footer và thông tin liên hệ",
  seo: "SEO metadata",
}

const SECTION_HELP: Partial<Record<keyof EditableHomeContent["sections"], string>> = {
  clients: "Chỉ giữ logo doanh nghiệp thật đã được xác nhận. URL ảnh có thể là đường dẫn trong thư viện media hiện tại.",
  projects: "Để trống hoặc tắt mục nếu chưa có dự án thực tế được phép công bố.",
  testimonials: "Để trống hoặc tắt mục nếu chưa có phản hồi thật và được phép sử dụng.",
  seo: "Tiêu đề, mô tả và từ khóa dùng cho trang chủ của ngôn ngữ đang chọn.",
}

const languageLabel: Record<HomeLocale, string> = { vi: "Tiếng Việt", en: "English" }
const clone = <T,>(value: T): T => JSON.parse(JSON.stringify(value)) as T

function Field({
  label, value, onChange, multiline = false, hint,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  multiline?: boolean
  hint?: string
}) {
  const id = useId()
  const className = "mt-1 w-full rounded border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
  return (
    <label htmlFor={id} className="block text-sm font-medium text-slate-800">
      {label}
      {multiline ? (
        <textarea id={id} rows={4} value={value} onChange={(event) => onChange(event.target.value)} className={className} />
      ) : (
        <input id={id} value={value} onChange={(event) => onChange(event.target.value)} className={className} />
      )}
      {hint && <span className="mt-1 block text-xs font-normal text-slate-500">{hint}</span>}
    </label>
  )
}

export default function HomepageEditorPage() {
  const [locale, setLocale] = useState<HomeLocale>("vi")
  const [content, setContent] = useState<Record<HomeLocale, EditableHomeContent>>({
    vi: clone(DEFAULT_HOME_CONTENT.vi), en: clone(DEFAULT_HOME_CONTENT.en),
  })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState("")
  const [savedMessage, setSavedMessage] = useState("")

  useEffect(() => {
    let active = true
    fetch("/api/admin/homepage-content", { cache: "no-store" })
      .then(async (response) => {
        const result: { rows?: { locale: string; content?: EditableHomeContent }[]; error?: string } = await response.json()
        if (!response.ok) throw new Error(result.error || "Không tải được nội dung.")
        if (!active) return
        setContent((current) => {
          const next = { ...current }
          for (const row of result.rows ?? []) {
            if ((row.locale === "vi" || row.locale === "en") && row.content) {
              next[row.locale] = clone(row.content)
            }
          }
          return next
        })
      })
      .catch((reason: Error) => { if (active) setError(reason.message) })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])

  const updateSection = (key: keyof EditableHomeContent["sections"], patch: Partial<HomepageSection>) => {
    setContent((current) => ({
      ...current,
      [locale]: {
        ...current[locale],
        sections: {
          ...current[locale].sections,
          [key]: { ...current[locale].sections[key], ...patch },
        },
      },
    }))
  }

  const updateItem = (key: keyof EditableHomeContent["sections"], index: number, patch: Partial<HomepageItem>) => {
    const items = [...content[locale].sections[key].items]
    items[index] = { ...items[index], ...patch }
    updateSection(key, { items })
  }

  const addItem = (key: keyof EditableHomeContent["sections"]) => {
    const items = [...content[locale].sections[key].items, {
      title: "", description: "", imageUrl: "", imageAlt: "", href: "", ctaLabel: "", category: "", features: [],
    }]
    updateSection(key, { items })
  }

  const removeItem = (key: keyof EditableHomeContent["sections"], index: number) => {
    updateSection(key, { items: content[locale].sections[key].items.filter((_, itemIndex) => itemIndex !== index) })
  }

  const moveItem = (key: keyof EditableHomeContent["sections"], index: number, direction: -1 | 1) => {
    const items = [...content[locale].sections[key].items]
    const target = index + direction
    if (target < 0 || target >= items.length) return
    ;[items[index], items[target]] = [items[target], items[index]]
    updateSection(key, { items })
  }

  const updateSubLink = (itemIndex: number, linkIndex: number, patch: Partial<HomepageSubLink>) => {
    const item = content[locale].sections.pillars.items[itemIndex]
    const links = [...item.links]
    links[linkIndex] = { ...links[linkIndex], ...patch }
    updateItem("pillars", itemIndex, { links })
  }

  const addSubLink = (itemIndex: number) => {
    const item = content[locale].sections.pillars.items[itemIndex]
    updateItem("pillars", itemIndex, { links: [...item.links, { label: "", href: "" }] })
  }

  const removeSubLink = (itemIndex: number, linkIndex: number) => {
    const item = content[locale].sections.pillars.items[itemIndex]
    updateItem("pillars", itemIndex, { links: item.links.filter((_, index) => index !== linkIndex) })
  }

  const moveSubLink = (itemIndex: number, linkIndex: number, direction: -1 | 1) => {
    const item = content[locale].sections.pillars.items[itemIndex]
    const links = [...item.links]
    const target = linkIndex + direction
    if (target < 0 || target >= links.length) return
    ;[links[linkIndex], links[target]] = [links[target], links[linkIndex]]
    updateItem("pillars", itemIndex, { links })
  }

  const save = async () => {
    setSaving(true)
    setError("")
    setSavedMessage("")
    try {
      const response = await fetch("/api/admin/homepage-content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ locale, content: content[locale] }),
      })
      const result = await response.json()
      if (!response.ok) throw new Error(result.error || "Không thể lưu nội dung.")
      setSavedMessage("Đã lưu. Trang chủ sẽ nhận nội dung mới sau khi cache được làm mới.")
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Không thể lưu nội dung.")
    } finally {
      setSaving(false)
    }
  }

  const reset = () => {
    setContent((current) => ({ ...current, [locale]: clone(DEFAULT_HOME_CONTENT[locale]) }))
    setSavedMessage("")
  }

  const sectionKeys = Object.keys(SECTION_LABELS) as (keyof EditableHomeContent["sections"])[]
  const renderItem = (key: keyof EditableHomeContent["sections"], item: HomepageItem, index: number) => {
    const isLogo = key === "clients"
    const isProcess = key === "process" || key === "values" || key === "expertise"
    const isTestimonial = key === "testimonials"
    const isFooter = key === "footer"
    const isSeo = key === "seo"
    return (
      <div key={`${key}-${index}`} className="grid gap-3 border-t border-slate-200 py-5 md:grid-cols-2">
        <div className="flex items-center justify-between md:col-span-2">
          <h4 className="text-sm font-semibold text-slate-800">{isLogo ? `Logo ${index + 1}` : isFooter ? `Thông tin ${index + 1}` : isSeo ? `Từ khóa ${index + 1}` : `${isTestimonial ? "Phản hồi" : isProcess ? "Nội dung" : "Mục"} ${index + 1}`}</h4>
          <div className="flex items-center gap-3">
            <button type="button" onClick={() => moveItem(key, index, -1)} disabled={index === 0} className="text-sm text-slate-700 underline underline-offset-2 disabled:opacity-40">Lên</button>
            <button type="button" onClick={() => moveItem(key, index, 1)} disabled={index === content[locale].sections[key].items.length - 1} className="text-sm text-slate-700 underline underline-offset-2 disabled:opacity-40">Xuống</button>
            <button type="button" onClick={() => removeItem(key, index)} className="text-sm text-red-700 underline underline-offset-2">Xóa mục</button>
          </div>
        </div>
        <Field label={isFooter ? "Nhãn" : isTestimonial ? "Tên / tiêu đề" : isSeo ? "Từ khóa" : "Tiêu đề"} value={item.title} onChange={(value) => updateItem(key, index, { title: value })} />
        {!isSeo && <Field label={isFooter ? "Giá trị" : isTestimonial ? "Nội dung phản hồi" : isLogo ? "Ghi chú (không bắt buộc)" : "Mô tả"} value={item.description} multiline={!isLogo && !isFooter} onChange={(value) => updateItem(key, index, { description: value })} />}
        {key === "pillars" && <Field label="Nội dung trong nhóm (mỗi dòng một mục)" value={item.features.join("\n")} multiline onChange={(value) => updateItem(key, index, { features: value.split("\n").map((line) => line.trim()).filter(Boolean) })} />}
        {key === "pillars" && <div className="space-y-3 border-t border-slate-200 pt-4 md:col-span-2">
          <div><h5 className="text-sm font-semibold text-slate-800">Liên kết dịch vụ con</h5><p className="text-xs text-slate-500">Dùng cho dịch vụ nằm trong một lĩnh vực, không tạo thêm nhóm kinh doanh ngang cấp.</p></div>
          {item.links.map((link, linkIndex) => <div key={`sub-link-${linkIndex}`} className="grid items-end gap-3 border-b border-slate-100 pb-3 md:grid-cols-[1fr_1.3fr_auto]">
            <Field label="Tên liên kết" value={link.label} onChange={(value) => updateSubLink(index, linkIndex, { label: value })} />
            <Field label="URL" value={link.href} onChange={(value) => updateSubLink(index, linkIndex, { href: value })} />
            <div className="flex gap-3 pb-2"><button type="button" onClick={() => moveSubLink(index, linkIndex, -1)} disabled={linkIndex === 0} className="text-sm text-slate-700 underline disabled:opacity-40">Lên</button><button type="button" onClick={() => moveSubLink(index, linkIndex, 1)} disabled={linkIndex === item.links.length - 1} className="text-sm text-slate-700 underline disabled:opacity-40">Xuống</button><button type="button" onClick={() => removeSubLink(index, linkIndex)} className="text-sm text-red-700 underline">Xóa</button></div>
          </div>)}
          <button type="button" onClick={() => addSubLink(index)} className="border border-slate-300 px-3 py-2 text-xs text-slate-800">Thêm liên kết dịch vụ</button>
        </div>}
        {!isFooter && !isSeo && <Field label={isLogo ? "Đường dẫn logo" : isTestimonial ? "Ảnh đại diện / ảnh" : "Đường dẫn hình ảnh"} value={item.imageUrl} onChange={(value) => updateItem(key, index, { imageUrl: value })} hint="Nhập đường dẫn ảnh trong thư viện media (ví dụ /home/...)." />}
        {!isFooter && !isSeo && <Field label="Alt text" value={item.imageAlt} onChange={(value) => updateItem(key, index, { imageAlt: value })} />}
        {!isLogo && !isFooter && !isSeo && <Field label={isTestimonial ? "Chức danh / ngữ cảnh" : "Danh mục"} value={item.category} onChange={(value) => updateItem(key, index, { category: value })} />}
        {!isProcess && !isLogo && !isFooter && !isSeo && <Field label="Nhãn CTA" value={item.ctaLabel} onChange={(value) => updateItem(key, index, { ctaLabel: value })} />}
        {!isProcess && !isLogo && !isFooter && !isSeo && <Field label="Liên kết" value={item.href} onChange={(value) => updateItem(key, index, { href: value })} />}
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-6xl p-4 sm:p-8">
      <header className="mb-7 border-b border-slate-200 pb-6">
        <p className="mb-2 text-sm font-semibold text-blue-800">Quản trị nội dung</p>
        <h1 className="text-3xl font-semibold tracking-tight text-slate-950">Homepage Vexim Global</h1>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">Chỉnh sửa nội dung, hình ảnh, liên kết và trạng thái hiển thị theo từng ngôn ngữ. Bố cục và thiết kế được quản lý trong frontend.</p>
      </header>

      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border border-slate-200 bg-white p-4">
        <div><p className="font-semibold text-slate-900">Ngôn ngữ nội dung</p><p className="text-sm text-slate-600">Bản đang chỉnh sửa: {languageLabel[locale]}</p></div>
        <div className="flex gap-2" role="group" aria-label="Ngôn ngữ homepage">
          {(["vi", "en"] as const).map((item) => (
            <button key={item} type="button" aria-pressed={locale === item} onClick={() => { setLocale(item); setSavedMessage("") }} className={`border px-4 py-2 text-sm ${locale === item ? "border-slate-900 bg-slate-900 text-white" : "border-slate-300 bg-white text-slate-800"}`}>
              {languageLabel[item]}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-6 border-l-4 border-blue-800 bg-blue-50 p-4 text-sm leading-6 text-blue-950">
        Nội dung được lưu trong bảng hiện tại <code>homepage_content</code> (JSONB) theo locale. Lưu vẫn dùng xác thực Admin và cơ chế revalidate hiện có; không cần migration hoặc nhập JSON/HTML.
      </div>

      {loading ? <p className="py-12 text-center text-sm text-slate-600">Đang tải nội dung...</p> : (
        <div className="space-y-5">
          {error && <div role="alert" className="border border-red-300 bg-red-50 p-4 text-sm text-red-900">{error}</div>}
          {savedMessage && <div role="status" className="border border-green-300 bg-green-50 p-4 text-sm text-green-900">{savedMessage} <a className="ml-2 underline" href={locale === "en" ? "/en" : "/"} target="_blank" rel="noreferrer">Xem trang</a></div>}

          {sectionKeys.map((key) => {
            const section = content[locale].sections[key]
            return (
              <section key={key} className="border border-slate-200 bg-white">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4">
                  <h2 className="text-lg font-semibold text-slate-950">{SECTION_LABELS[key]}</h2>
                  <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-700">
                    <input type="checkbox" checked={section.enabled} onChange={(event) => updateSection(key, { enabled: event.target.checked })} />
                    Hiển thị section
                  </label>
                </div>
                <div className="space-y-4 p-5">
                  {SECTION_HELP[key] && <p className="text-sm leading-6 text-slate-600">{SECTION_HELP[key]}</p>}
                  <div className="grid gap-4 md:grid-cols-2">
                    {key !== "seo" && <Field label="Nhãn nhỏ / eyebrow" value={section.eyebrow} onChange={(value) => updateSection(key, { eyebrow: value })} />}
                    {key !== "footer" && <Field label={key === "seo" ? "SEO title" : "Tiêu đề section"} value={section.title} onChange={(value) => updateSection(key, { title: value })} />}
                    <Field label={key === "seo" ? "SEO description" : "Mô tả section"} value={section.description} multiline onChange={(value) => updateSection(key, { description: value })} />
                    {key === "seo" && <Field label="SEO keywords (phân tách bằng dấu phẩy)" value={section.keywords} multiline onChange={(value) => updateSection(key, { keywords: value })} />}
                    {key === "hero" || key === "about" || key === "expertise" ? <>
                      <Field label="Đường dẫn hình ảnh" value={section.imageUrl} onChange={(value) => updateSection(key, { imageUrl: value })} hint="Đường dẫn nội bộ hoặc URL https của ảnh đã được phép sử dụng." />
                      <Field label="Alt text hình ảnh" value={section.imageAlt} onChange={(value) => updateSection(key, { imageAlt: value })} />
                    </> : null}
                    {key === "hero" || key === "about" || key === "contact" || key === "knowledge" ? <>
                      <Field label="CTA chính" value={section.primaryLabel} onChange={(value) => updateSection(key, { primaryLabel: value })} />
                      <Field label="Liên kết CTA chính" value={section.primaryHref} onChange={(value) => updateSection(key, { primaryHref: value })} />
                    </> : null}
                    {key === "hero" ? <>
                      <Field label="CTA phụ" value={section.secondaryLabel} onChange={(value) => updateSection(key, { secondaryLabel: value })} />
                      <Field label="Liên kết CTA phụ" value={section.secondaryHref} onChange={(value) => updateSection(key, { secondaryHref: value })} />
                    </> : null}
                  </div>
                  {section.items.length > 0 && <div className="mt-5 border-t border-slate-200 pt-2">
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <h3 className="font-semibold text-slate-900">Danh sách mục ({section.items.length})</h3>
                      {key === "pillars" && <span className="text-xs text-slate-500">Ba lĩnh vực được xếp ngang cấp, theo thứ tự đã thống nhất.</span>}
                    </div>
                    {section.items.map((item, index) => renderItem(key, item, index))}
                  </div>}
                  <button type="button" onClick={() => addItem(key)} className="border border-slate-300 px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50">
                    {key === "clients" ? "Thêm logo khách hàng" : key === "projects" ? "Thêm dự án thực tế" : key === "testimonials" ? "Thêm phản hồi được phép sử dụng" : key === "footer" ? "Thêm thông tin liên hệ" : key === "seo" ? "Thêm từ khóa" : "Thêm mục nội dung"}
                  </button>
                </div>
              </section>
            )
          })}

          <div className="sticky bottom-0 flex flex-wrap justify-between gap-3 border border-slate-200 bg-white p-4">
            <button type="button" onClick={reset} className="border border-slate-300 px-4 py-2.5 text-sm text-slate-800">Khôi phục mặc định ngôn ngữ này</button>
            <button type="button" onClick={save} disabled={saving} className="bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-60">{saving ? "Đang lưu..." : "Lưu nội dung"}</button>
          </div>
        </div>
      )}
    </div>
  )
}
