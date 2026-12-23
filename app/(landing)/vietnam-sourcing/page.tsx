import type { Metadata } from "next"
import { languageUrls } from "@/lib/locale-routes"
import { SOURCING_PAGE } from "@/lib/vietnam-sourcing-content"
import { VietnamSourcing, sourcingCanonical } from "@/components/home/sourcing/vietnam-sourcing"
import VietnameseLayout from "@/components/home/vietnamese-font"

/**
 * Trang Vietnam Sourcing — tiếng Việt, tại `/vietnam-sourcing`.
 * Khách quốc tế dùng trình duyệt tiếng Anh được middleware chuyển sang
 * `/en/vietnam-sourcing` (ngôn ngữ chính của trang là tiếng Anh).
 */

const meta = SOURCING_PAGE.meta.vi

export const metadata: Metadata = {
  title: { absolute: meta.title },
  description: meta.description,
  manifest: null,
  alternates: { canonical: sourcingCanonical("vi"), languages: languageUrls("sourcing") },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: sourcingCanonical("vi"),
    siteName: "Vexim Global",
    title: meta.title,
    description: meta.description,
  },
}

export default function VietnamSourcingViPage() {
  return (
    <VietnameseLayout>
      <VietnamSourcing locale="vi" />
    </VietnameseLayout>
  )
}
