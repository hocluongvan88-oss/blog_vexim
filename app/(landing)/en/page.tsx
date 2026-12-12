import type { Metadata } from "next"
import { LocalizedHome } from "@/components/home/localized-home"
import { OG_IMAGE, OG_IMAGE_ALT, SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "@/lib/business-profile"
import { languageUrls } from "@/lib/locale-routes"
import { getHomepageContent } from "@/lib/homepage-content-cms"

/**
 * English homepage at `/en`. Vietnamese is the site default and lives at `/`;
 * this page is the reviewed English counterpart, not a machine translation.
 *
 * Title/description come from the CRM (`seoTitle` / `seoDescription`) with the
 * central defaults as fallback, same as the Vietnamese homepage.
 */
const url = `${SITE_URL}/en`

export async function generateMetadata(): Promise<Metadata> {
  const content = await getHomepageContent("en")
  const title = content.seoTitle || SITE_TITLE
  const description = content.seoDescription || SITE_DESCRIPTION

  return {
    title: { absolute: title },
    description,
    keywords: ["export compliance", "FDA food facility registration", "GACC registration", "MFDS", "MoCRA", "US Agent", "FSVP", "export website"],
    manifest: null, // The root manifest is for the separate admin dashboard.
    alternates: { canonical: url, languages: languageUrls("home") },
    openGraph: {
      type: "website", locale: "en_US", url, siteName: "Vexim Global",
      title, description,
      images: [{ url: OG_IMAGE.url, width: OG_IMAGE.width, height: OG_IMAGE.height, alt: OG_IMAGE_ALT }],
    },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
  }
}

export default function Home() {
  return <LocalizedHome locale="en" />
}
