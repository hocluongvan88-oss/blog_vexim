import { JsonLd } from "@/components/json-ld"
import { buildHomePageSchema, buildVietnameseHomePageSchema } from "@/lib/schema"
import type { HomeLocale } from "@/lib/locale-routes"
import { getHomepageContent } from "@/lib/homepage-content-cms"
import { getHomepageArticles } from "@/lib/homepage-articles"
import { VeximComplianceHome } from "./vexim-compliance-home"
import "./vexim-compliance-home.css"

export async function LocalizedHome({ locale }: { locale: HomeLocale }) {
  const [content, articles] = await Promise.all([
    getHomepageContent(locale),
    getHomepageArticles(),
  ])
  return (
    <>
      <JsonLd
        id="home-page-schema"
        data={locale === "en" ? buildHomePageSchema() : buildVietnameseHomePageSchema()}
      />
      <VeximComplianceHome locale={locale} content={content} articles={articles} />
    </>
  )
}
