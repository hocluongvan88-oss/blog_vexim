import { cache } from "react"
import { createStaticClient } from "@/lib/supabase/server"
import type { HomeLocale } from "@/lib/home-page-content"
import {
  DEFAULT_HOME_CONTENT,
  HOME_SECTION_ORDER,
  HOME_STRING_FIELD_LIMITS,
  sanitizeHomeContent,
  type EditableHomeContent,
  type HomeSectionId,
} from "@/lib/homepage-content-defaults"

export { DEFAULT_HOME_CONTENT, HOME_SECTION_ORDER, HOME_STRING_FIELD_LIMITS, sanitizeHomeContent }
export type { EditableHomeContent, HomeSectionId }

/**
 * Đọc nội dung trang chủ từ CRM (bảng `homepage_content`).
 * Mọi đường đọc đều đi qua `sanitizeHomeContent` để dữ liệu cũ được ánh xạ sang
 * mô hình mới và mọi trường thiếu nhận fallback tập trung.
 * Bọc `cache` để metadata (generateMetadata) và body render dùng chung một
 * truy vấn trong cùng một lần render.
 */
export const getHomepageContent = cache(
  async (locale: HomeLocale): Promise<EditableHomeContent> => {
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
      return sanitizeHomeContent(data.content, locale)
    } catch {
      // Fallback keeps public pages available before/without the optional CMS migration.
      return fallback
    }
  },
)
