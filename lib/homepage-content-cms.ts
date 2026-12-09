import { createStaticClient } from "@/lib/supabase/server"
import type { HomeLocale } from "@/lib/home-page-content"
import { DEFAULT_HOME_CONTENT, HOME_CONTENT_FIELDS, type EditableHomeContent } from "@/lib/homepage-content-defaults"

export { DEFAULT_HOME_CONTENT, HOME_CONTENT_FIELDS }
export type { EditableHomeContent }

function sanitizeContent(value: unknown, locale: HomeLocale): EditableHomeContent {
  const defaults = DEFAULT_HOME_CONTENT[locale]
  if (!value || typeof value !== "object" || Array.isArray(value)) return defaults
  const input = value as Record<string, unknown>
  return Object.fromEntries(HOME_CONTENT_FIELDS.map((field) => [
    field,
    typeof input[field] === "string" && input[field].trim()
      ? input[field].trim().slice(0, field.endsWith("Lead") || field.endsWith("Intro") || field === "tradeText" ? 2000 : 300)
      : defaults[field],
  ])) as EditableHomeContent
}

export async function getHomepageContent(locale: HomeLocale): Promise<EditableHomeContent> {
  const fallback = DEFAULT_HOME_CONTENT[locale]
  const supabase = createStaticClient()
  if (!supabase) return fallback
  try {
    const { data, error } = await supabase
      .from("homepage_content")
      .select("content")
      .eq("locale", locale)
      .maybeSingle()
    if (error || !data) return fallback
    return sanitizeContent(data.content, locale)
  } catch {
    // Fallback keeps public pages available before/without the optional CMS migration.
    return fallback
  }
}
