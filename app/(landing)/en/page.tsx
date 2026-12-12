import type { Metadata } from "next"
import { LocalizedHome } from "@/components/home/localized-home"
import { OG_IMAGE, OG_IMAGE_ALT, SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "@/lib/business-profile"
import { languageUrls } from "@/lib/locale-routes"
import { getHomepageContent } from "@/lib/homepage-content-cms"

const url = `${SITE_URL}/en`

export async function generateMetadata(): Promise<Metadata> {
  const content = await getHomepageContent("en")
  const seo = content.sections.seo
  const title = seo.title || SITE_TITLE
  const description = seo.description || SITE_DESCRIPTION
  const keywords = seo.keywords.split(",").map((value) => value.trim()).filter(Boolean)
  return {
    title: { absolute: title },
    description,
    keywords,
    manifest: null,
    alternates: { canonical: url, languages: languageUrls("home") },
    openGraph: {
      type: "website", locale: "en_US", url, siteName: "Vexim Global",
      title, description,
      images: [{ url: OG_IMAGE.url, width: OG_IMAGE.width, height: OG_IMAGE.height, alt: OG_IMAGE_ALT }],
    },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
  }
}

export default function EnglishHome() {
  return <LocalizedHome locale="en" />
}
