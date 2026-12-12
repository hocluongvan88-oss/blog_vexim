import { NextResponse } from "next/server"
import { revalidatePath } from "next/cache"
import { requireAdmin } from "@/lib/require-admin"
import { createAdminClient } from "@/lib/supabase-admin"
import { HOME_CONTENT_FIELDS, normalizeHomepageContent, type EditableHomeContent } from "@/lib/homepage-content-defaults"

export const dynamic = "force-dynamic"

export async function GET() {
  const auth = await requireAdmin()
  if (!auth.ok) return auth.response

  const { data, error } = await auth.supabase
    .from("homepage_content")
    .select("locale, content, updated_at")
  if (error) {
    console.error("[homepage-cms] Read failed:", error)
    return NextResponse.json({ error: "Không đọc được nội dung. Hãy kiểm tra cấu hình CMS homepage." }, { status: 503 })
  }
  const rows = (data ?? []).map((row) => {
    const locale = row.locale === "en" ? "en" : "vi"
    const stored = row.content && typeof row.content === "object" && !Array.isArray(row.content)
      ? row.content as Record<string, unknown>
      : {}
    return {
      ...row,
      // Show the new authored baseline for legacy draft rows; do not delete or mutate stored data on read.
      content: stored.homepageVersion === 2
        ? normalizeHomepageContent(stored, locale)
        : normalizeHomepageContent(null, locale),
    }
  })
  return NextResponse.json({ rows })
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

  const locale = body.locale
  const submitted = body.content as Record<string, unknown>
  for (const field of HOME_CONTENT_FIELDS) {
    const value = submitted[field]
    if (typeof value !== "string" || value.length > 5000) {
      return NextResponse.json({ error: `Trường ${field} không hợp lệ hoặc vượt quá giới hạn.` }, { status: 400 })
    }
  }

  try {
    const supabase = createAdminClient()
    const { data: current, error: readError } = await supabase
      .from("homepage_content")
      .select("content")
      .eq("locale", locale)
      .maybeSingle()
    if (readError) throw readError

    const oldContent = current?.content && typeof current.content === "object" && !Array.isArray(current.content)
      ? current.content as Record<string, unknown>
      : {}
    const oldSections = oldContent.sections && typeof oldContent.sections === "object" && !Array.isArray(oldContent.sections)
      ? oldContent.sections as Record<string, unknown>
      : {}
    const submittedSections = submitted.sections && typeof submitted.sections === "object" && !Array.isArray(submitted.sections)
      ? submitted.sections as Record<string, unknown>
      : {}

    // Merge by locale and section so unknown/legacy JSON keys are not discarded.
    // The table already stores JSONB; no destructive schema migration is needed.
    const merged = {
      ...oldContent,
      ...submitted,
      sections: { ...oldSections, ...submittedSections },
    }
    const normalized = normalizeHomepageContent(merged, locale)
    const content: EditableHomeContent & Record<string, unknown> = {
      ...oldContent,
      homepageVersion: 2,
      ...normalized,
      heroTitle: normalized.sections.hero.title,
      heroLead: normalized.sections.hero.description,
      serviceTitle: normalized.sections.pillars.title,
      serviceIntro: normalized.sections.pillars.description,
      tradeTitle: normalized.sections.pillars.items[1]?.title || normalized.tradeTitle,
      tradeText: normalized.sections.pillars.items[1]?.description || normalized.tradeText,
      approachTitle: normalized.sections.about.title,
      approachLead: normalized.sections.about.description,
      knowledgeTitle: normalized.sections.knowledge.title,
      knowledgeLead: normalized.sections.knowledge.description,
      sections: { ...oldSections, ...normalized.sections },
    }

    const { error } = await supabase.from("homepage_content").upsert({
      locale,
      content,
      updated_by: auth.email,
      updated_at: new Date().toISOString(),
    }, { onConflict: "locale" })
    if (error) throw error
  } catch (error) {
    console.error("[homepage-cms] Save failed:", error)
    return NextResponse.json({ error: "Không lưu được nội dung homepage. Dữ liệu hiện tại chưa bị thay đổi." }, { status: 500 })
  }

  revalidatePath("/", "page")
  revalidatePath("/en", "page")
  return NextResponse.json({ success: true })
}
