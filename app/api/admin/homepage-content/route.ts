import { NextResponse } from "next/server"
import { revalidatePath } from "next/cache"
import { requireAdmin } from "@/lib/require-admin"
import { createAdminClient } from "@/lib/supabase-admin"
import {
  HOME_STRING_FIELD_LIMITS,
  sanitizeHomeContent,
  type EditableHomeContent,
} from "@/lib/homepage-content-defaults"

export const dynamic = "force-dynamic"

/** Các trường chuỗi được phép để trống (CTA ẩn khi không cần). */
const OPTIONAL_STRING_FIELDS = new Set(["areaTradeCtaLabel", "areaTradeCtaHref"])

const isLocale = (value: unknown): value is "vi" | "en" => value === "vi" || value === "en"

/**
 * GET: trả nội dung hai locale đã chuẩn hoá. Dữ liệu cũ được ánh xạ sang mô hình
 * mới trước khi về trang chỉnh sửa, nên admin luôn thấy đúng những gì trang chủ
 * sẽ hiển thị.
 */
export async function GET() {
  const auth = await requireAdmin()
  if (!auth.ok) return auth.response

  const { data, error } = await auth.supabase
    .from("homepage_content")
    .select("locale, content, updated_at")
  if (error) {
    console.error("[homepage-cms] Read failed:", error)
    return NextResponse.json({ error: "Không đọc được nội dung. Hãy chạy migration CMS homepage trước." }, { status: 503 })
  }
  const rows = (data ?? [])
    .filter((row) => isLocale(row.locale))
    .map((row) => ({
      ...row,
      content: sanitizeHomeContent(row.content, row.locale as "vi" | "en"),
    }))
  return NextResponse.json({ rows })
}

/**
 * PUT: nhận thay đổi của MỘT locale. Trường thiếu được giữ theo dữ liệu hiện
 * có (không rơi về mặc định), nên lưu một phần không bao giờ xoá nội dung của
 * phần còn lại. Mảng được kiểm tra dạng và chuẩn hoá cùng luật với frontend.
 */
export async function PUT(request: Request) {
  const auth = await requireAdmin()
  if (!auth.ok) return auth.response

  let body: { locale?: unknown; content?: unknown }
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "Dữ liệu gửi lên không hợp lệ." }, { status: 400 })
  }
  if (!isLocale(body.locale)) {
    return NextResponse.json({ error: "Ngôn ngữ không hợp lệ." }, { status: 400 })
  }
  if (!body.content || typeof body.content !== "object" || Array.isArray(body.content)) {
    return NextResponse.json({ error: "Nội dung không hợp lệ." }, { status: 400 })
  }
  const locale = body.locale
  const input = body.content as Record<string, unknown>
  const provided: Record<string, unknown> = {}

  for (const [key, value] of Object.entries(input)) {
    if (key in HOME_STRING_FIELD_LIMITS) {
      const max = HOME_STRING_FIELD_LIMITS[key]
      if (typeof value !== "string") {
        return NextResponse.json({ error: `Trường ${key} phải là chuỗi ký tự.` }, { status: 400 })
      }
      const trimmed = value.trim()
      if (!trimmed && !OPTIONAL_STRING_FIELDS.has(key)) {
        return NextResponse.json({ error: `Trường ${key} cần có nội dung.` }, { status: 400 })
      }
      if (trimmed.length > max) {
        return NextResponse.json({ error: `Trường ${key} tối đa ${max} ký tự.` }, { status: 400 })
      }
      provided[key] = trimmed
      continue
    }

    if (key === "clients") {
      const error = validateClients(value)
      if (error) return NextResponse.json({ error }, { status: 400 })
      provided[key] = value
      continue
    }
    if (key === "steps") {
      const error = validateSteps(value)
      if (error) return NextResponse.json({ error }, { status: 400 })
      provided[key] = value
      continue
    }
    if (key === "scopeItems") {
      if (!Array.isArray(value) || value.some((item) => typeof item !== "string")) {
        return NextResponse.json({ error: "Danh sách phạm vi công việc không hợp lệ." }, { status: 400 })
      }
      provided[key] = value
      continue
    }
    if (key === "sectionOrder" || key === "sectionHidden") {
      if (!Array.isArray(value) || value.some((item) => typeof item !== "string")) {
        return NextResponse.json({ error: `Trường ${key} phải là danh sách ký tự.` }, { status: 400 })
      }
      provided[key] = value
      continue
    }

    // Trường lạ: bỏ qua để client cũ không làm hỏng bản ghi.
  }

  try {
    const supabase = createAdminClient()
    const { data: existing, error: readError } = await supabase
      .from("homepage_content")
      .select("content")
      .eq("locale", locale)
      .maybeSingle()
    if (readError) {
      console.error("[homepage-cms] Read before save failed:", readError)
      return NextResponse.json({ error: "Không đọc được nội dung hiện tại." }, { status: 500 })
    }

    // Chuẩn hoá giá trị admin vừa gửi (cắt độ dài, sắp xếp lại thứ tự khối),
    // rồi ghép lên dữ liệu hiện có theo đúng những trường có mặt trong payload.
    const normalizedProvided = sanitizeHomeContent(provided, locale)
    const base = sanitizeHomeContent(existing?.content, locale) as EditableHomeContent
    const merged: Record<string, unknown> = { ...base }
    for (const key of Object.keys(provided)) {
      merged[key] = (normalizedProvided as unknown as Record<string, unknown>)[key]
    }
    const content = sanitizeHomeContent(merged, locale)

    const { error } = await supabase.from("homepage_content").upsert({
      locale,
      content,
      updated_by: auth.email,
      updated_at: new Date().toISOString(),
    }, { onConflict: "locale" })
    if (error) {
      console.error("[homepage-cms] Save failed:", error)
      return NextResponse.json({ error: "Không lưu được nội dung homepage." }, { status: 500 })
    }
  } catch (error) {
    console.error("[homepage-cms] Service client unavailable:", error)
    return NextResponse.json({ error: "Thiếu cấu hình lưu trữ CMS trên máy chủ." }, { status: 503 })
  }

  revalidatePath("/", "page")
  revalidatePath("/en", "page")
  return NextResponse.json({ success: true })
}

function validateClients(value: unknown): string | null {
  if (!Array.isArray(value)) return "Danh sách logo phải là mảng."
  if (value.length > 12) return "Tối đa 12 logo."
  for (const item of value) {
    if (!item || typeof item !== "object" || Array.isArray(item)) return "Logo không hợp lệ."
    const record = item as Record<string, unknown>
    if (typeof record.name !== "string" || !record.name.trim()) return "Mỗi logo cần có tên."
    if (typeof record.src !== "string" || !record.src.trim().startsWith("/"))
      return "Ảnh logo phải là đường dẫn nội bộ bắt đầu bằng dấu /."
    if (record.visible !== undefined && typeof record.visible !== "boolean")
      return "Trạng thái hiển thị logo không hợp lệ."
  }
  return null
}

function validateSteps(value: unknown): string | null {
  if (!Array.isArray(value)) return "Danh sách bước thực hiện phải là mảng."
  if (value.length > 6) return "Tối đa 6 bước."
  for (const item of value) {
    if (!item || typeof item !== "object" || Array.isArray(item)) return "Bước thực hiện không hợp lệ."
    const record = item as Record<string, unknown>
    if (typeof record.title !== "string" || !record.title.trim())
      return "Mỗi bước cần có tiêu đề."
    if (typeof record.text !== "string" || !record.text.trim())
      return "Mỗi bước cần có mô tả."
  }
  return null
}
