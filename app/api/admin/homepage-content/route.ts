import { NextResponse } from "next/server"
import { revalidatePath } from "next/cache"
import { requireAdmin } from "@/lib/require-admin"
import { createAdminClient } from "@/lib/supabase-admin"
import { HOME_CONTENT_FIELDS, type EditableHomeContent } from "@/lib/homepage-content-defaults"

export const dynamic = "force-dynamic"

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
  return NextResponse.json({ rows: data ?? [] })
}

export async function PUT(request: Request) {
  const auth = await requireAdmin()
  if (!auth.ok) return auth.response

  let body: { locale?: unknown; content?: unknown }
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "Dữ liệu gửi lên không hợp lệ." }, { status: 400 })
  }
  if (body.locale !== "vi" && body.locale !== "en") {
    return NextResponse.json({ error: "Ngôn ngữ không hợp lệ." }, { status: 400 })
  }
  if (!body.content || typeof body.content !== "object" || Array.isArray(body.content)) {
    return NextResponse.json({ error: "Nội dung không hợp lệ." }, { status: 400 })
  }

  const raw = body.content as Record<string, unknown>
  const content: EditableHomeContent = {} as EditableHomeContent
  for (const field of HOME_CONTENT_FIELDS) {
    const value = raw[field]
    const maxLength = field.endsWith("Lead") || field.endsWith("Intro") || field === "tradeText" ? 2000 : 300
    if (typeof value !== "string" || !value.trim() || value.trim().length > maxLength) {
      return NextResponse.json({ error: `Trường ${field} cần có nội dung và tối đa ${maxLength} ký tự.` }, { status: 400 })
    }
    content[field] = value.trim()
  }

  try {
    const supabase = createAdminClient()
    const { error } = await supabase.from("homepage_content").upsert({
      locale: body.locale,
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
