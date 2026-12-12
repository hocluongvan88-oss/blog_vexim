import { JsonLd } from "@/components/json-ld"
import { buildHomePageSchema, buildVietnameseHomePageSchema } from "@/lib/schema"
import type { HomeLocale } from "@/lib/locale-routes"
import { getHomepageContent } from "@/lib/homepage-content-cms"
import { VeximHomeRedesign } from "./vexim-home-redesign"
import "./vexim-home-redesign.css"

export async function LocalizedHome({ locale }: { locale: HomeLocale }) {
  const content = await getHomepageContent(locale)
  return (
    <>
      <JsonLd
        id="home-page-schema"
        data={locale === "en" ? buildHomePageSchema() : buildVietnameseHomePageSchema()}
      />
      <VeximHomeRedesign locale={locale} content={content} />
    </>
  )
}
