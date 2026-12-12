import { createStaticClient } from "@/lib/supabase/server"
import type { HomeLocale } from "@/lib/home-page-content"
import { DEFAULT_HOME_CONTENT, HOME_CONTENT_FIELDS, normalizeHomepageContent, type EditableHomeContent } from "@/lib/homepage-content-defaults"

export { DEFAULT_HOME_CONTENT, HOME_CONTENT_FIELDS, normalizeHomepageContent }
export type { EditableHomeContent }

export async function getHomepageContent(locale: HomeLocale): Promise<EditableHomeContent> {
  const supabase = createStaticClient()
  if (!supabase) return DEFAULT_HOME_CONTENT[locale]
  try {
    const { data, error } = await supabase
      .from("homepage_content")
      .select("content")
      .eq("locale", locale)
      .maybeSingle()
    if (error || !data) return DEFAULT_HOME_CONTENT[locale]
    return normalizeHomepageContent(data.content, locale)
  } catch {
    // Public pages remain available when the existing CMS is not configured.
    return DEFAULT_HOME_CONTENT[locale]
  }
}
