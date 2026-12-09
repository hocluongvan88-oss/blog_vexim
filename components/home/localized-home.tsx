import { JsonLd } from "@/components/json-ld"
import { buildHomePageSchema, buildVietnameseHomePageSchema } from "@/lib/schema"
import { createClient } from "@/lib/supabase/server"
import type { HomeLocale } from "@/lib/locale-routes"
import { ConsultationProvider } from "./consultation-form"
import { HomeFooter } from "./home-sections"
import { EditorialHome, type HomeArticle } from "./editorial-home"

/** Fetch only public, published article fields; the homepage never uses demo content. */
async function getLatestArticles(): Promise<HomeArticle[]> {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from("posts")
      .select("id, slug, title, excerpt, category, featured_image, published_at")
      .eq("status", "published")
      .order("published_at", { ascending: false })
      .limit(3)

    if (error || !data) return []
    return data as HomeArticle[]
  } catch {
    // Keep the public homepage available when CMS configuration is unavailable.
    return []
  }
}

export async function LocalizedHome({ locale }: { locale: HomeLocale }) {
  const articles = await getLatestArticles()

  return (
    <>
      <JsonLd
        id="home-page-schema"
        data={locale === "en" ? buildHomePageSchema() : buildVietnameseHomePageSchema()}
      />
      <div lang={locale} data-vexim-homepage>
        <ConsultationProvider>
          <EditorialHome locale={locale} articles={articles} />
        </ConsultationProvider>
        <HomeFooter locale={locale} />
      </div>
    </>
  )
}
