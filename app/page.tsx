import type { Metadata } from "next"
import { LocalizedHome } from "@/components/home/localized-home"
import { SITE_URL } from "@/lib/business-profile"
import { languageUrls } from "@/lib/locale-routes"
import { VI_HOME_META } from "@/lib/home-i18n"
import { getHomepageContent } from "@/lib/homepage-content-cms"
import VietnameseLayout from "@/components/home/vietnamese-font"
import "./landing.css"

/** Vietnamese homepage at `/`; existing canonical, hreflang and social image are preserved. */
const image = `${SITE_URL}/og-image-vi.jpg`

export async function generateMetadata(): Promise<Metadata> {
  const content = await getHomepageContent("vi")
  const seo = content.sections.seo
  const title = seo.title || VI_HOME_META.title
  const description = seo.description || VI_HOME_META.description
  const keywords = seo.keywords.split(",").map((value) => value.trim()).filter(Boolean)
  return {
    title: { absolute: title },
    description,
    keywords,
    manifest: null,
    alternates: { canonical: SITE_URL, languages: languageUrls("home") },
    openGraph: {
      type: "website", locale: "vi_VN", url: SITE_URL, siteName: "Vexim Global",
      title, description,
      images: [{ url: image, width: 1200, height: 630, alt: VI_HOME_META.ogAlt }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  }
}

export default function Home() {
  return (
    <VietnameseLayout>
      <LocalizedHome locale="vi" />
    </VietnameseLayout>
  )
}
