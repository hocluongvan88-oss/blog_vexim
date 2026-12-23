"use client"

import { useEffect, useState } from "react"
import {
  ArrowDown,
  ArrowUp,
  Eye,
  EyeOff,
  Image as ImageIcon,
  Info,
  Plus,
  RefreshCw,
  Save,
  Trash2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  DEFAULT_HOME_CONTENT,
  HOME_SECTION_LABELS,
  HOME_SECTION_ORDER,
  HOME_STRING_FIELD_LIMITS,
  type EditableHomeContent,
  type HomeClientLogo,
  type HomeSectionId,
  type HomeStep,
} from "@/lib/homepage-content-defaults"
import { HOME_IMAGE_LIBRARY, type HomeImageOption } from "@/lib/homepage-image-library"
import type { HomeLocale } from "@/lib/home-page-content"

/**
 * Trang quản trị nội dung trang chủ — chỉnh theo đúng các section mà homepage
 * mới hiển thị. Không JSON, không HTML, không CSS: mọi trường thương mại đều có
 * nhãn tiếng Việt, có giới hạn ký tự và ảnh chọn từ thư viện trong repo.
 * Thứ tự và trạng thái hiển thị của các khối thân trang điều khiển ở mục
 * "Cấu trúc trang".
 */

const localeCopy: Record<HomeLocale, { title: string; description: string }> = {
  vi: { title: "Tiếng Việt", description: "Nội dung hiển thị tại trang chủ /" },
  en: { title: "English", description: "Content shown on the /en homepage" },
}

const areaFields = [
  {
    key: "compliance" as const,
    label: "Dịch vụ 01 — FDA & Hoa Kỳ",
    titleKey: "areaComplianceTitle",
    textKey: "areaComplianceText",
    imageKey: "areaComplianceImage",
    ctaLabelKey: "areaComplianceCtaLabel",
    ctaHrefKey: "areaComplianceCtaHref",
  },
  {
    key: "digital" as const,
    label: "Dịch vụ 02 — GACC (Trung Quốc)",
    titleKey: "areaDigitalTitle",
    textKey: "areaDigitalText",
    imageKey: "areaDigitalImage",
    ctaLabelKey: "areaDigitalCtaLabel",
    ctaHrefKey: "areaDigitalCtaHref",
  },
  {
    key: "trade" as const,
    label: "Dịch vụ 03 — Tìm nguồn cung ứng",
    titleKey: "areaTradeTitle",
    textKey: "areaTradeText",
    imageKey: "areaTradeImage",
    ctaLabelKey: "areaTradeCtaLabel",
    ctaHrefKey: "areaTradeCtaHref",
  },
] as const

/* ------------------------------------------------------------------ */
/* Component phục vụ chung                                             */
/* ------------------------------------------------------------------ */

function Field({
  id,
  label,
  value,
  onChange,
  hint,
  multiline,
  rows = 4,
}: {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  hint?: string
  multiline?: boolean
  rows?: number
}) {
  const max = HOME_STRING_FIELD_LIMITS[id] ?? 300
  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between gap-3">
        <Label htmlFor={id}>{label}</Label>
        <span className="text-xs text-muted-foreground">
          {value.length}/{max}
        </span>
      </div>
      {multiline ? (
        <Textarea id={id} rows={rows} maxLength={max} value={value} onChange={(event) => onChange(event.target.value)} />
      ) : (
        <Input id={id} maxLength={max} value={value} onChange={(event) => onChange(event.target.value)} />
      )}
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  )
}

function ImagePicker({
  id,
  label,
  value,
  options,
  onChange,
}: {
  id: string
  label: string
  value: string
  options: readonly HomeImageOption[]
  onChange: (value: string) => void
}) {
  const known = options.some((option) => option.src === value)
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <div className="flex flex-wrap items-start gap-4">
        <div className="relative h-20 w-32 shrink-0 overflow-hidden border border-border bg-muted">
          <img src={value} alt="" className="h-full w-full object-cover" />
          <ImageIcon className="absolute bottom-1 right-1 h-3.5 w-3.5 text-white drop-shadow" aria-hidden="true" />
        </div>
        <select
          id={id}
          value={known ? value : ""}
          onChange={(event) => onChange(event.target.value)}
          className="h-10 flex-1 min-w-[220px] rounded-md border border-input bg-background px-3 text-sm"
        >
          {!known && <option value="" disabled>Ảnh hiện tại: {value}</option>}
          {options.map((option) => (
            <option key={option.src} value={option.src}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Trang                                                               */
/* ------------------------------------------------------------------ */

export default function HomepageEditorPage() {
  const [locale, setLocale] = useState<HomeLocale>("vi")
  const [content, setContent] = useState<Record<HomeLocale, EditableHomeContent>>({
    vi: { ...DEFAULT_HOME_CONTENT.vi },
    en: { ...DEFAULT_HOME_CONTENT.en },
  })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState("")
  const [savedMessage, setSavedMessage] = useState("")

  const value = content[locale]

  useEffect(() => {
    let active = true
    fetch("/api/admin/homepage-content", { cache: "no-store" })
      .then(async (response) => {
        const result: { rows?: { locale: string; content?: Partial<EditableHomeContent> }[]; error?: string } =
          await response.json()
        if (!response.ok) throw new Error(result.error || "Không tải được nội dung.")
        if (!active) return
        setContent((current) => {
          const next = { ...current }
          for (const row of result.rows ?? []) {
            if ((row.locale === "vi" || row.locale === "en") && row.content) {
              next[row.locale] = { ...next[row.locale], ...row.content }
            }
          }
          return next
        })
      })
      .catch((reason: Error) => {
        if (active) setError(reason.message)
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  const update = (patch: Partial<EditableHomeContent>) => {
    setSavedMessage("")
    setContent((current) => ({ ...current, [locale]: { ...current[locale], ...patch } }))
  }

  const save = async () => {
    setSaving(true)
    setError("")
    setSavedMessage("")
    try {
      const payload: EditableHomeContent = {
        ...content[locale],
        steps: content[locale].steps.filter((step) => step.title.trim() && step.text.trim()),
        scopeItems: content[locale].scopeItems.map((item) => item.trim()).filter(Boolean),
      }
      const response = await fetch("/api/admin/homepage-content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ locale, content: payload }),
      })
      const result = await response.json()
      if (!response.ok) throw new Error(result.error || "Không thể lưu nội dung.")
      setSavedMessage("Đã lưu. Nội dung sẽ được cập nhật trên homepage ngay sau khi tải lại trang.")
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Không thể lưu nội dung.")
    } finally {
      setSaving(false)
    }
  }

  const reset = () => {
    setSavedMessage("")
    setContent((current) => ({ ...current, [locale]: { ...DEFAULT_HOME_CONTENT[locale] } }))
  }

  const setLogos = (logos: HomeClientLogo[]) => update({ clients: logos })
  const setSteps = (steps: HomeStep[]) => update({ steps })

  const toggleSection = (id: HomeSectionId) => {
    const hidden = new Set(value.sectionHidden)
    if (hidden.has(id)) hidden.delete(id)
    else hidden.add(id)
    update({ sectionHidden: HOME_SECTION_ORDER.filter((item) => hidden.has(item)) })
  }

  const moveSection = (index: number, direction: -1 | 1) => {
    const order = [...value.sectionOrder]
    const target = index + direction
    if (target < 0 || target >= order.length) return
    ;[order[index], order[target]] = [order[target], order[index]]
    update({ sectionOrder: order })
  }

  if (loading) {
    return (
      <div className="flex min-h-40 items-center justify-center">
        <RefreshCw className="h-6 w-6 animate-spin" />
      </div>
    )
  }

  const sectionAnchors: { id: string; label: string }[] = [
    { id: "seo", label: "SEO" },
    { id: "hero", label: "Hero" },
    { id: "clients", label: "Logo khách hàng" },
    { id: "areas", label: "Dịch vụ" },
    { id: "company", label: "Cách làm việc & giới thiệu" },
    { id: "insights", label: "Tìm nguồn cung ứng" },
    { id: "contact", label: "Liên hệ" },
    { id: "footer", label: "Footer" },
    { id: "structure", label: "Cấu trúc trang" },
  ]

  return (
    <div className="mx-auto max-w-5xl p-4 sm:p-8">
      <header className="mb-6">
        <p className="mb-2 text-sm font-medium text-primary">Quản trị nội dung</p>
        <h1 className="text-3xl font-bold text-primary">Chỉnh sửa homepage</h1>
        <p className="mt-2 text-muted-foreground">
          Toàn bộ nội dung thương mại của trang chủ được sửa tại đây, theo đúng từng section đang hiển thị.
          Không cần sửa mã nguồn.
        </p>
        <nav aria-label="Mục nội dung" className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
          {sectionAnchors.map((anchor) => (
            <a key={anchor.id} href={`#${anchor.id}`} className="text-sm text-primary underline underline-offset-4">
              {anchor.label}
            </a>
          ))}
        </nav>
      </header>

      <Card className="mb-6 flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <RefreshCw className="mt-1 h-5 w-5 text-primary" aria-hidden="true" />
          <div>
            <p className="font-semibold">{localeCopy[locale].title}</p>
            <p className="text-sm text-muted-foreground">{localeCopy[locale].description}</p>
          </div>
        </div>
        <div className="flex gap-2" role="group" aria-label="Ngôn ngữ homepage">
          {(["vi", "en"] as const).map((item) => (
            <Button
              key={item}
              type="button"
              variant={locale === item ? "default" : "outline"}
              onClick={() => {
                setLocale(item)
                setSavedMessage("")
                setError("")
              }}
            >
              {item === "vi" ? "Tiếng Việt" : "English"}
            </Button>
          ))}
        </div>
      </Card>

      <div className="mb-6 flex gap-3 rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm text-blue-950">
        <Info className="h-5 w-5 shrink-0" aria-hidden="true" />
        <p>
          Thay đổi lưu riêng cho từng ngôn ngữ. Thứ tự và việc ẩn/hiện các khối giữa trang nằm ở mục
          &ldquo;Cấu trúc trang&rdquo;; ảnh chọn từ thư viện ảnh của trang chủ. Biểu mẫu liên hệ, menu đầu trang
          và SEO kỹ thuật (canonical, hreflang, schema) vẫn do hệ thống quản lý.
        </p>
      </div>

      {error && (
        <div role="alert" className="mb-6 rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-800">
          {error}
        </div>
      )}
      {savedMessage && (
        <div role="status" className="mb-6 rounded-md border border-green-200 bg-green-50 p-3 text-sm text-green-800">
          {savedMessage}{" "}
          <a className="ml-1 underline" href={locale === "en" ? "/en" : "/"} target="_blank" rel="noreferrer">
            Xem trang
          </a>
        </div>
      )}

      <div className="space-y-6">
        {/* SEO */}
        <Card id="seo" className="space-y-5 p-5 sm:p-6">
          <div>
            <h2 className="text-xl font-semibold">SEO</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Tiêu đề và mô tả hiển thị trên kết quả tìm kiếm và khi chia sẻ liên kết.
            </p>
          </div>
          <Field id="seoTitle" label="Tiêu đề trang (title)" value={value.seoTitle} onChange={(v) => update({ seoTitle: v })} />
          <Field
            id="seoDescription"
            label="Mô tả trang (meta description)"
            value={value.seoDescription}
            onChange={(v) => update({ seoDescription: v })}
            multiline
            rows={3}
          />
        </Card>

        {/* Hero */}
        <Card id="hero" className="space-y-5 p-5 sm:p-6">
          <div>
            <h2 className="text-xl font-semibold">Hero</h2>
            <p className="mt-1 text-sm text-muted-foreground">Khối mở đầu toàn chiều rộng của trang chủ.</p>
          </div>
          <Field id="heroTitle" label="Tiêu đề chính" value={value.heroTitle} onChange={(v) => update({ heroTitle: v })} />
          <Field
            id="heroLead"
            label="Mô tả dưới tiêu đề"
            value={value.heroLead}
            onChange={(v) => update({ heroLead: v })}
            multiline
            rows={3}
          />
          <ImagePicker
            id="heroImage"
            label="Ảnh nền"
            value={value.heroImage}
            options={HOME_IMAGE_LIBRARY.hero}
            onChange={(v) => update({ heroImage: v })}
          />
          <div className="grid gap-5 sm:grid-cols-2">
            <Field
              id="heroPrimaryCta"
              label="Nút chính"
              value={value.heroPrimaryCta}
              onChange={(v) => update({ heroPrimaryCta: v })}
            />
            <Field
              id="heroSecondaryCta"
              label="Liên kết phụ"
              value={value.heroSecondaryCta}
              onChange={(v) => update({ heroSecondaryCta: v })}
            />
          </div>
        </Card>

        {/* Khách hàng */}
        <Card id="clients" className="space-y-5 p-5 sm:p-6">
          <div>
            <h2 className="text-xl font-semibold">Khách hàng</h2>
            <p className="mt-1 text-sm text-muted-foreground">Nhãn và dải logo ngay dưới hero.</p>
          </div>
          <Field
            id="clientsLabel"
            label="Nhãn của dải logo"
            value={value.clientsLabel}
            onChange={(v) => update({ clientsLabel: v })}
          />
          <div className="space-y-3">
            <Label>Danh sách logo ({value.clients.length}/12)</Label>
            {value.clients.map((logo, index) => (
              <div key={index} className="flex flex-wrap items-end gap-3 border border-border p-3">
                <div className="space-y-1.5">
                  <Label htmlFor={`logo-name-${index}`}>Tên logo</Label>
                  <Input
                    id={`logo-name-${index}`}
                    value={logo.name}
                    maxLength={120}
                    className="w-44"
                    onChange={(event) => {
                      const next = [...value.clients]
                      next[index] = { ...logo, name: event.target.value }
                      setLogos(next)
                    }}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor={`logo-src-${index}`}>Ảnh</Label>
                  <select
                    id={`logo-src-${index}`}
                    value={logo.src}
                    onChange={(event) => {
                      const next = [...value.clients]
                      next[index] = { ...logo, src: event.target.value }
                      setLogos(next)
                    }}
                    className="h-10 w-56 rounded-md border border-input bg-background px-3 text-sm"
                  >
                    {[
                      { src: "/home/clients/libra.webp", label: "Libra" },
                      { src: "/home/clients/green-foods.webp", label: "Green Foods" },
                      { src: "/home/clients/bimifoods.webp", label: "BimiFoods" },
                      { src: "/home/clients/dann-food.webp", label: "Dann Food" },
                      { src: "/home/clients/pham-gia.webp", label: "Pham Gia" },
                    ].map((option) => (
                      <option key={option.src} value={option.src}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex items-center gap-2 pb-2">
                  <button
                    type="button"
                    className="inline-flex h-9 items-center gap-1.5 rounded-md border border-input px-3 text-sm"
                    aria-pressed={logo.visible}
                    onClick={() => {
                      const next = [...value.clients]
                      next[index] = { ...logo, visible: !logo.visible }
                      setLogos(next)
                    }}
                  >
                    {logo.visible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                    {logo.visible ? "Đang hiện" : "Đã ẩn"}
                  </button>
                  <button
                    type="button"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-input text-muted-foreground hover:text-destructive"
                    aria-label={`Xoá logo ${logo.name || index + 1}`}
                    onClick={() => setLogos(value.clients.filter((_, i) => i !== index))}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
            <Button
              type="button"
              variant="outline"
              disabled={value.clients.length >= 12}
              onClick={() =>
                setLogos([
                  ...value.clients,
                  { name: "", src: "/home/clients/libra.webp", visible: true },
                ])
              }
            >
              <Plus className="mr-2 h-4 w-4" /> Thêm logo
            </Button>
          </div>
        </Card>

        {/* Ba lĩnh vực */}
        <Card id="areas" className="space-y-5 p-5 sm:p-6">
          <div>
            <h2 className="text-xl font-semibold">Dịch vụ</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Khối trọng tâm của trang chủ: tiêu đề chung và ba dải dịch vụ (mỗi dải có ảnh, mô tả, CTA).
              Danh mục công việc bên trong mỗi dải nằm trong dữ liệu cấu hình trang.
            </p>
          </div>
          <Field id="servicesTitle" label="Tiêu đề khối" value={value.servicesTitle} onChange={(v) => update({ servicesTitle: v })} />
          <Field
            id="servicesIntro"
            label="Mô tả mở đầu"
            value={value.servicesIntro}
            onChange={(v) => update({ servicesIntro: v })}
            multiline
            rows={3}
          />
          {areaFields.map((area) => (
            <div key={area.key} className="space-y-4 border-t border-border pt-5">
              <p className="text-sm font-semibold text-primary">{area.label}</p>
              <Field
                id={area.titleKey}
                label="Tên lĩnh vực"
                value={value[area.titleKey]}
                onChange={(v) => update({ [area.titleKey]: v } as Partial<EditableHomeContent>)}
              />
              <Field
                id={area.textKey}
                label="Mô tả"
                value={value[area.textKey]}
                onChange={(v) => update({ [area.textKey]: v } as Partial<EditableHomeContent>)}
                multiline
                rows={4}
              />
              <ImagePicker
                id={area.imageKey}
                label="Ảnh minh họa"
                value={value[area.imageKey]}
                options={HOME_IMAGE_LIBRARY.area}
                onChange={(v) => update({ [area.imageKey]: v })}
              />
              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  id={area.ctaLabelKey}
                  label="Nhãn CTA"
                  value={value[area.ctaLabelKey]}
                  onChange={(v) => update({ [area.ctaLabelKey]: v } as Partial<EditableHomeContent>)}
                  hint="Để trống nếu không hiển thị CTA cho lĩnh vực này."
                />
                <Field
                  id={area.ctaHrefKey}
                  label="Liên kết CTA"
                  value={value[area.ctaHrefKey]}
                  onChange={(v) => update({ [area.ctaHrefKey]: v } as Partial<EditableHomeContent>)}
                  hint="Ví dụ: #contact, /services/fda, https://…"
                />
              </div>
            </div>
          ))}
        </Card>

        {/* Giới thiệu & cách làm việc */}
        <Card id="company" className="space-y-5 p-5 sm:p-6">
          <div>
            <h2 className="text-xl font-semibold">Giới thiệu & cách làm việc</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Khối nền giấy mềm: ảnh toàn chiều rộng, tiêu đề, số liệu thực tế, phạm vi công việc và quy trình.
            </p>
          </div>
          <Field id="companyTitle" label="Tiêu đề" value={value.companyTitle} onChange={(v) => update({ companyTitle: v })} />
          <Field
            id="companyLead"
            label="Mô tả giới thiệu"
            value={value.companyLead}
            onChange={(v) => update({ companyLead: v })}
            multiline
            rows={3}
          />
          <ImagePicker
            id="aboutImage"
            label="Ảnh toàn chiều rộng"
            value={value.aboutImage}
            options={HOME_IMAGE_LIBRARY.company}
            onChange={(v) => update({ aboutImage: v })}
          />
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="proofValue" label="Số liệu (ví dụ: 500+)" value={value.proofValue} onChange={(v) => update({ proofValue: v })} />
            <Field
              id="proofLabel"
              label="Giải thích số liệu"
              value={value.proofLabel}
              onChange={(v) => update({ proofLabel: v })}
              hint="Chỉ dùng số liệu đã được doanh nghiệp xác nhận."
            />
          </div>

          <div className="space-y-3 border-t border-border pt-5">
            <div className="flex items-center justify-between">
              <Label>Quy trình các bước ({value.steps.length}/6)</Label>
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={value.steps.length >= 6}
                onClick={() => setSteps([...value.steps, { title: "", text: "" }])}
              >
                <Plus className="mr-1.5 h-4 w-4" /> Thêm bước
              </Button>
            </div>
            {value.steps.map((step, index) => (
              <div key={index} className="space-y-3 border border-border p-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Bước {index + 1}</span>
                  <button
                    type="button"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-input text-muted-foreground hover:text-destructive"
                    aria-label={`Xoá bước ${index + 1}`}
                    disabled={value.steps.length <= 1}
                    onClick={() => setSteps(value.steps.filter((_, i) => i !== index))}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <Input
                  placeholder="Tiêu đề bước"
                  value={step.title}
                  maxLength={200}
                  onChange={(event) => {
                    const next = [...value.steps]
                    next[index] = { ...step, title: event.target.value }
                    setSteps(next)
                  }}
                />
                <Textarea
                  placeholder="Mô tả bước"
                  rows={2}
                  value={step.text}
                  maxLength={1000}
                  onChange={(event) => {
                    const next = [...value.steps]
                    next[index] = { ...step, text: event.target.value }
                    setSteps(next)
                  }}
                />
              </div>
            ))}
          </div>

          <div className="space-y-2 border-t border-border pt-5">
            <Field id="scopeTitle" label="Tiêu đề phạm vi công việc" value={value.scopeTitle} onChange={(v) => update({ scopeTitle: v })} />
            <div className="space-y-2">
              <Label htmlFor="scopeItems">Danh sách phạm vi (mỗi dòng một mục)</Label>
              <Textarea
                id="scopeItems"
                rows={6}
                value={value.scopeItems.join("\n")}
                onChange={(event) =>
                  update({
                    scopeItems: event.target.value.split("\n").map((line) => line.trim()),
                  })
                }
              />
              <p className="text-xs text-muted-foreground">{value.scopeItems.filter(Boolean).length}/12 mục</p>
            </div>
          </div>
        </Card>

        {/* Tìm nguồn cung ứng */}
        <Card id="insights" className="space-y-5 p-5 sm:p-6">
          <div>
            <h2 className="text-xl font-semibold">Tìm nguồn cung ứng</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Khối Vietnam Sourcing cho nhà mua quốc tế: tiêu đề, mô tả và nhãn CTA dẫn sang trang
              /vietnam-sourcing.
            </p>
          </div>
          <Field
            id="sourcingTitle"
            label="Tiêu đề khối"
            value={value.sourcingTitle}
            onChange={(v) => update({ sourcingTitle: v })}
          />
          <Field
            id="sourcingLead"
            label="Mô tả"
            value={value.sourcingLead}
            onChange={(v) => update({ sourcingLead: v })}
            multiline
            rows={3}
          />
          <Field
            id="sourcingCta"
            label="Nhãn CTA sang trang tìm nguồn cung ứng"
            value={value.sourcingCta}
            onChange={(v) => update({ sourcingCta: v })}
          />
        </Card>

        {/* Liên hệ */}
        <Card id="contact" className="space-y-5 p-5 sm:p-6">
          <div>
            <h2 className="text-xl font-semibold">Liên hệ tư vấn</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Khối navy cuối trang. Thông tin hotline, email, địa chỉ và biểu mẫu lấy từ hệ thống, không sửa ở đây.
            </p>
          </div>
          <Field id="contactTitle" label="Tiêu đề" value={value.contactTitle} onChange={(v) => update({ contactTitle: v })} />
          <Field
            id="contactLead"
            label="Mô tả"
            value={value.contactLead}
            onChange={(v) => update({ contactLead: v })}
            multiline
            rows={3}
          />
        </Card>

        {/* Footer */}
        <Card id="footer" className="space-y-5 p-5 sm:p-6">
          <div>
            <h2 className="text-xl font-semibold">Footer</h2>
            <p className="mt-1 text-sm text-muted-foreground">Cột thương hiệu trong footer của trang chủ.</p>
          </div>
          <Field
            id="footerDescription"
            label="Mô tả doanh nghiệp"
            value={value.footerDescription}
            onChange={(v) => update({ footerDescription: v })}
            multiline
            rows={3}
          />
        </Card>

        {/* Cấu trúc trang */}
        <Card id="structure" className="space-y-5 p-5 sm:p-6">
          <div>
            <h2 className="text-xl font-semibold">Cấu trúc trang</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Sắp xếp thứ tự và ẩn/hiện các khối giữa trang. Hero và footer luôn hiển thị.
            </p>
          </div>
          <ul className="divide-y divide-border border-y border-border">
            {value.sectionOrder.map((id, index) => {
              const visible = !value.sectionHidden.includes(id)
              return (
                <li key={id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                  <div className="flex items-center gap-3">
                    <span className="w-6 text-sm text-muted-foreground">{index + 1}</span>
                    <span className={`text-sm font-medium ${visible ? "" : "text-muted-foreground line-through"}`}>
                      {HOME_SECTION_LABELS[locale][id]}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-input"
                      aria-label={`Lên: ${HOME_SECTION_LABELS[locale][id]}`}
                      disabled={index === 0}
                      onClick={() => moveSection(index, -1)}
                    >
                      <ArrowUp className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-input"
                      aria-label={`Xuống: ${HOME_SECTION_LABELS[locale][id]}`}
                      disabled={index === value.sectionOrder.length - 1}
                      onClick={() => moveSection(index, 1)}
                    >
                      <ArrowDown className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      className="inline-flex h-9 items-center gap-1.5 rounded-md border border-input px-3 text-sm"
                      aria-pressed={visible}
                      onClick={() => toggleSection(id)}
                    >
                      {visible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                      {visible ? "Đang hiện" : "Đã ẩn"}
                    </button>
                  </div>
                </li>
              )
            })}
          </ul>
        </Card>

        <div className="sticky bottom-4 z-10 flex flex-col-reverse justify-between gap-3 rounded-md border border-border bg-background/95 p-3 sm:flex-row">
          <Button type="button" variant="outline" onClick={reset}>
            Khôi phục nội dung mặc định
          </Button>
          <Button type="button" onClick={save} disabled={saving}>
            {saving ? <RefreshCw className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
            {saving ? "Đang lưu..." : "Lưu nội dung"}
          </Button>
        </div>
      </div>
    </div>
  )
}
