import type { Metadata } from "next"
import { LocalizedHome } from "@/components/home/localized-home"
import { SITE_URL } from "@/lib/business-profile"
import { languageUrls } from "@/lib/locale-routes"
import { VI_HOME_META } from "@/lib/home-i18n"
import { getHomepageContent } from "@/lib/homepage-content-cms"
import VietnameseLayout from "@/components/home/vietnamese-font"
import "./landing.css"

/**
 * Trang chủ — tiếng Việt, ở URL gốc. Đây là ngôn ngữ mặc định của site, nên
 * `/` cũng là `x-default` trong hreflang. Bản tiếng Anh nằm ở `/en`.
 *
 * Title/description đọc từ CRM (`seoTitle` / `seoDescription`) để quản trị có
 * thể sửa metadata mà không đụng mã nguồn; thiếu dữ liệu thì rơi về mặc định
 * tập trung trong `VI_HOME_META`.
 */
const image = `${SITE_URL}/og-image-vi.jpg`

export async function generateMetadata(): Promise<Metadata> {
  const content = await getHomepageContent("vi")
  const title = content.seoTitle || VI_HOME_META.title
  const description = content.seoDescription || VI_HOME_META.description

  return {
    title: { absolute: title },
    description,
    keywords: ["tuân thủ xuất khẩu", "đăng ký FDA", "mã GACC", "MFDS", "MoCRA", "US Agent", "FSVP", "website xuất khẩu"],
    manifest: null, // The root manifest is for the separate admin dashboard.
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
