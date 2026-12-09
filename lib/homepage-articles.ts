import { createStaticClient } from "@/lib/supabase/server"

export type HomepageArticle = {
  id: string | number
  title: string
  slug: string
  excerpt: string | null
  category: string | null
  featured_image: string | null
  published_at: string | null
}

/** Read the latest real published blog posts for the homepage. Never substitute category links or sample posts. */
export async function getHomepageArticles(): Promise<HomepageArticle[]> {
  const supabase = createStaticClient()
  if (!supabase) return []

  try {
    const { data, error } = await supabase
      .from("posts")
      .select("id, title, slug, excerpt, category, featured_image, published_at")
      .eq("status", "published")
      .order("published_at", { ascending: false })
      .limit(3)

    if (error) {
      console.error("[homepage] Could not load published articles:", error)
      return []
    }
    return (data ?? []) as HomepageArticle[]
  } catch (error) {
    console.error("[homepage] Article query failed:", error)
    return []
  }
}
