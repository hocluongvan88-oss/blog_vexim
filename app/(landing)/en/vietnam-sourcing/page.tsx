import type { Metadata } from "next"
import { languageUrls } from "@/lib/locale-routes"
import { SOURCING_PAGE } from "@/lib/vietnam-sourcing-content"
import { VietnamSourcing, sourcingCanonical } from "@/components/home/sourcing/vietnam-sourcing"

/**
 * Vietnam Sourcing landing page for international buyers at `/en/vietnam-sourcing`.
 * English is the primary language of this page; the reviewed Vietnamese
 * counterpart lives at `/vietnam-sourcing`.
 */

const meta = SOURCING_PAGE.meta.en

export const metadata: Metadata = {
  title: { absolute: meta.title },
  description: meta.description,
  manifest: null,
  alternates: { canonical: sourcingCanonical("en"), languages: languageUrls("sourcing") },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: sourcingCanonical("en"),
    siteName: "Vexim Global",
    title: meta.title,
    description: meta.description,
  },
}

export default function VietnamSourcingEnPage() {
  return <VietnamSourcing locale="en" />
}
