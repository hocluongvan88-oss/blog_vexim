"use client"

import { useEffect, useState } from "react"
import { Save, RefreshCw, Languages, Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { DEFAULT_HOME_CONTENT, type EditableHomeContent } from "@/lib/homepage-content-defaults"
import type { HomeLocale } from "@/lib/home-page-content"

const fieldDefinitions: { key: keyof EditableHomeContent; label: string; section: string; multiline?: boolean }[] = [
  { key: "heroTitle", label: "Tiêu đề chính", section: "Giới thiệu" },
  { key: "heroLead", label: "Mô tả chính", section: "Giới thiệu", multiline: true },
  { key: "serviceTitle", label: "Tiêu đề khối dịch vụ", section: "Dịch vụ" },
  { key: "serviceIntro", label: "Mô tả khối dịch vụ", section: "Dịch vụ", multiline: true },
  { key: "tradeTitle", label: "Tiêu đề Vexim Trade", section: "Vexim Trade" },
  { key: "tradeText", label: "Mô tả Vexim Trade", section: "Vexim Trade", multiline: true },
  { key: "approachTitle", label: "Tiêu đề cách làm việc", section: "Cách làm việc" },
  { key: "approachLead", label: "Mô tả cách làm việc", section: "Cách làm việc", multiline: true },
  { key: "knowledgeTitle", label: "Tiêu đề kiến thức", section: "Kiến thức" },
  { key: "knowledgeLead", label: "Mô tả kiến thức", section: "Kiến thức", multiline: true },
]

const localeCopy: Record<HomeLocale, { title: string; description: string }> = {
  vi: { title: "Tiếng Việt", description: "Chỉnh nội dung hiển thị tại trang chủ /" },
  en: { title: "English", description: "Edit the content shown on the /en homepage" },
}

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

  useEffect(() => {
    let active = true
    fetch("/api/admin/homepage-content", { cache: "no-store" })
      .then(async (response) => {
        const result: { rows?: { locale: string; content?: Partial<EditableHomeContent> }[]; error?: string } = await response.json()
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
      .catch((reason: Error) => { if (active) setError(reason.message) })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])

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
      setSavedMessage("Đã lưu. Nội dung sẽ được cập nhật trên homepage.")
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Không thể lưu nội dung.")
    } finally {
      setSaving(false)
    }
  }

  const reset = () => setContent((current) => ({ ...current, [locale]: { ...DEFAULT_HOME_CONTENT[locale] } }))
  const sections = [...new Set(fieldDefinitions.map((field) => field.section))]

  return (
    <div className="mx-auto max-w-5xl p-4 sm:p-8">
      <header className="mb-7">
        <p className="mb-2 text-sm font-medium text-primary">Quản trị nội dung</p>
        <h1 className="text-3xl font-bold text-primary">Chỉnh sửa homepage</h1>
        <p className="mt-2 text-muted-foreground">Thay đổi nội dung tiếng Việt và tiếng Anh mà không cần sửa mã nguồn.</p>
      </header>

      <Card className="mb-6 flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <Languages className="mt-1 h-5 w-5 text-primary" />
          <div><p className="font-semibold">{localeCopy[locale].title}</p><p className="text-sm text-muted-foreground">{localeCopy[locale].description}</p></div>
        </div>
        <div className="flex gap-2" role="group" aria-label="Ngôn ngữ homepage">
          {(["vi", "en"] as const).map((item) => <Button key={item} type="button" variant={locale === item ? "default" : "outline"} onClick={() => { setLocale(item); setSavedMessage("") }}>{item === "vi" ? "Tiếng Việt" : "English"}</Button>)}
        </div>
      </Card>

      <div className="mb-6 flex gap-3 rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm text-blue-950">
        <Info className="h-5 w-5 shrink-0" /><p>Hiện có thể sửa tiêu đề và đoạn mô tả của các khối chính. Bố cục, dịch vụ/liên kết, hình ảnh, biểu mẫu liên hệ và SEO vẫn được giữ nguyên. Nội dung lưu sẽ hiển thị công khai ngay trên homepage tương ứng.</p>
      </div>

      {loading ? <div className="flex min-h-40 items-center justify-center"><RefreshCw className="h-6 w-6 animate-spin" /></div> : (
        <div className="space-y-6">
          {error && <div role="alert" className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-800">{error}</div>}
          {savedMessage && <div role="status" className="rounded-md border border-green-200 bg-green-50 p-3 text-sm text-green-800">{savedMessage} <a className="ml-1 underline" href={locale === "en" ? "/en" : "/"} target="_blank" rel="noreferrer">Xem trang</a></div>}
          {sections.map((section) => (
            <Card key={section} className="space-y-5 p-5 sm:p-6">
              <h2 className="text-xl font-semibold">{section}</h2>
              {fieldDefinitions.filter((field) => field.section === section).map((field) => {
                const value = content[locale][field.key]
                const maxLength = field.multiline ? 2000 : 300
                return <div key={field.key} className="space-y-2">
                  <Label htmlFor={field.key}>{field.label}</Label>
                  {field.multiline ? <Textarea id={field.key} rows={4} maxLength={maxLength} value={value} onChange={(event) => setContent((current) => ({ ...current, [locale]: { ...current[locale], [field.key]: event.target.value } }))} /> : <Input id={field.key} maxLength={maxLength} value={value} onChange={(event) => setContent((current) => ({ ...current, [locale]: { ...current[locale], [field.key]: event.target.value } }))} />}
                  <p className="text-right text-xs text-muted-foreground">{value.length}/{maxLength}</p>
                </div>
              })}
            </Card>
          ))}
          <div className="flex flex-col-reverse justify-between gap-3 pb-8 sm:flex-row">
            <Button type="button" variant="outline" onClick={reset}>Khôi phục nội dung mặc định</Button>
            <Button type="button" onClick={save} disabled={saving || Object.values(content[locale]).some((value) => !value.trim())}>
              {saving ? <RefreshCw className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}{saving ? "Đang lưu..." : "Lưu nội dung"}
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
