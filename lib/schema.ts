/**
 * Shared schema builders. Business facts come from business-profile.ts.
 * JSON-LD blocks on the same page can link through matching absolute @ids;
 * they do not need to be in the same <script>. Never duplicate business entities.
 */
import {
  ADDRESS,
  AREA_SERVED,
  AVAILABLE_LANGUAGES,
  BRAND_SLOGAN,
  HOME_SERVICE_ID,
  LOGO,
  LOGO_ID,
  OG_IMAGE,
  OPENING_HOURS,
  ORGANIZATION_DESCRIPTION,
  ORGANIZATION_ID,
  ORGANIZATION_NAME,
  PHONE_E164,
  PUBLIC_EMAIL,
  SAME_AS,
  SERVICE_CATALOG,
  SITE_DESCRIPTION,
  SITE_TITLE,
  SITE_URL,
  WEBSITE_ID,
  serviceId,
  type ServiceCatalogItem,
} from "./business-profile"

import { TRADE, TRADE_CATEGORIES, buildTradeOrganization } from "./vexim-trade-content"
import { HOME_HERO, SERVICE_GROUPS } from "./home-page-content"
import { VI_HOME_META } from "./home-i18n"

const HOME_PAGE_ID = `${SITE_URL}/#webpage`
const HOME_IMAGE_ID = `${SITE_URL}/#primaryimage`

export const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: ADDRESS.streetAddress,
  addressLocality: ADDRESS.addressLocality,
  addressCountry: ADDRESS.addressCountry,
} as const

export const logoImage = {
  "@type": "ImageObject",
  "@id": LOGO_ID,
  url: LOGO.url,
  contentUrl: LOGO.url,
  width: LOGO.width,
  height: LOGO.height,
  caption: ORGANIZATION_NAME,
} as const

const servedCountries = () => AREA_SERVED.map((code) => ({
  "@type": "Country",
  name: code === "VN" ? "Việt Nam" : "Hoa Kỳ",
  identifier: code,
}))

export const openingHoursSpecification = OPENING_HOURS.map((slot) => ({
  "@type": "OpeningHoursSpecification",
  dayOfWeek: slot.days.map((day) => `https://schema.org/${day}`),
  opens: slot.opens,
  closes: slot.closes,
}))

export const contactPoint = [{
  "@type": "ContactPoint",
  contactType: "customer support",
  telephone: PHONE_E164,
  email: PUBLIC_EMAIL,
  areaServed: [...AREA_SERVED],
  availableLanguage: [...AVAILABLE_LANGUAGES],
}]

/**
 * One business entity, not separate Organization and business nodes.
 * LocalBusiness is a subtype of Organization and Place, so opening hours are valid.
 * Do not use deprecated ProfessionalService or invent a price range/coordinates.
 */
export function buildSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "LocalBusiness"],
        "@id": ORGANIZATION_ID,
        name: ORGANIZATION_NAME,
        alternateName: "Vexim",
        url: SITE_URL,
        slogan: BRAND_SLOGAN,
        logo: { "@id": LOGO_ID },
        image: { "@id": LOGO_ID },
        description: ORGANIZATION_DESCRIPTION,
        telephone: PHONE_E164,
        email: PUBLIC_EMAIL,
        address: postalAddress,
        openingHoursSpecification,
        contactPoint,
        areaServed: servedCountries(),
        sameAs: SAME_AS,
      },
      logoImage,
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        name: ORGANIZATION_NAME,
        url: SITE_URL,
        inLanguage: ["en", "vi-VN"],
        publisher: { "@id": ORGANIZATION_ID },
      },
    ],
  }
}

/**
 * Dịch vụ hiển thị trên trang chủ, kèm URL riêng cho từng ngôn ngữ.
 *
 * `itemListElement` KHÔNG còn là ba "gói" trade/seo/website: trang chủ nay mô
 * tả dịch vụ tuân thủ xuất khẩu là năng lực chính, nên catalog schema phải
 * khớp đúng những nhóm mà khách nhìn thấy. Mỗi mục dẫn tới landing page thật
 * (`/services/...`), không dùng anchor `#` giả.
 */
export function buildHomeServiceSchema(locale: "en" | "vi" = "en") {
  const url = locale === "vi" ? SITE_URL : `${SITE_URL}/en`
  const prefix = locale === "vi" ? `${SITE_URL}/` : url
  const hero = HOME_HERO[locale]
  const groups = SERVICE_GROUPS[locale]
  const offers = groups.flatMap((group) =>
    group.markets.flatMap((market) =>
      market.links.map((link) => ({
        "@type": "Offer",
        url: link.href.startsWith("http") ? link.href : `${SITE_URL}${link.href}`,
        itemOffered: {
          "@type": "Service",
          /* `@id` phải duy nhất: hai dịch vụ cùng trỏ về một khối (#website,
             #seo) vẫn cần hai danh tính riêng, nên dùng tên dịch vụ làm khóa. */
          "@id": `${prefix}#offer-${group.id}-${link.name
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/đ/gi, "d")
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, "")}`,
          name: link.name,
          url: link.href.startsWith("http") ? link.href : `${SITE_URL}${link.href}`,
          category: group.name,
          provider: { "@id": ORGANIZATION_ID },
        },
      })),
    ),
  )
  return {
    "@context": "https://schema.org", "@type": "Service",
    "@id": locale === "vi" ? HOME_SERVICE_ID : `${url}#service`,
    name: hero.h1,
    description: hero.lead,
    url,
    provider: { "@id": ORGANIZATION_ID },
    mainEntityOfPage: { "@id": `${prefix}#webpage` },
    areaServed: servedCountries(),
    hasOfferCatalog: {
      "@type": "OfferCatalog", "@id": `${prefix}#offer-catalog`,
      name: locale === "vi" ? "Dịch vụ tuân thủ và phát triển thị trường" : "Compliance and market development services",
      itemListElement: offers,
    },
  }
}

/** Stable service identity for existing Vietnamese service landing pages. */
export function buildServiceNode(service: ServiceCatalogItem) {
  return {
    "@type": "Service",
    "@id": serviceId(service.key),
    name: service.name,
    serviceType: service.serviceType,
    description: service.description,
    url: `${SITE_URL}${service.path}`,
    provider: service.key === "export-sales" ? { "@id": TRADE.organizationId } : { "@id": ORGANIZATION_ID },
    areaServed: service.key === "export-sales" ? "VN" : servedCountries(),
    ...(service.key === "export-sales" ? {
      audience: { "@type": "BusinessAudience", audienceType: "Doanh nghiệp sản xuất, xuất khẩu nông sản Việt Nam" },
      hasOfferCatalog: { "@type": "OfferCatalog", name: "Danh mục đang mở", itemListElement: TRADE_CATEGORIES.map(category => ({ "@type": "OfferCatalog", name: category.name })) },
      potentialAction: { "@type": "RegisterAction", target: TRADE.register, name: "Đăng ký nhà cung cấp" },
    } : {}),
  }
}

/** A standalone JSON-LD script must declare its own context. */
export function buildServiceSchema(service: ServiceCatalogItem) {
  return { "@context": "https://schema.org", ...buildServiceNode(service) }
}

/** Organization/Logo/WebSite are emitted once by the root layout. */
function localizedHomeGraph(locale: "en" | "vi") {
  const vi = locale === "vi"
  const { "@context": _context, ...service } = buildHomeServiceSchema(locale)
  const { "@context": _pageContext, ...page } = buildWebPageSchema({
    path: vi ? "/" : "/en", name: vi ? VI_HOME_META.title : SITE_TITLE,
    description: vi ? VI_HOME_META.description : SITE_DESCRIPTION, inLanguage: vi ? "vi-VN" : "en",
  })
  const imageId = vi ? HOME_IMAGE_ID : `${SITE_URL}/en#primaryimage`
  const imageUrl = vi ? `${SITE_URL}/og-image-vi.jpg` : OG_IMAGE.url
  return {
    "@context": "https://schema.org",
    "@graph": [
      { ...page, mainEntity: { "@id": service["@id"] }, primaryImageOfPage: { "@id": imageId } },
      { "@type": "ImageObject", "@id": imageId, url: imageUrl, contentUrl: imageUrl, width: OG_IMAGE.width, height: OG_IMAGE.height },
      buildTradeOrganization(ORGANIZATION_ID), service,
    ],
  }
}

export function buildHomePageSchema() { return localizedHomeGraph("en") }
export function buildVietnameseHomePageSchema() { return localizedHomeGraph("vi") }

/** Standalone export of exactly the two graphs emitted on the English homepage. */
export function buildCompleteHomeSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [...buildSiteSchema()["@graph"], ...buildHomePageSchema()["@graph"]],
  }
}

export function buildWebPageSchema(options: {
  path: string
  name: string
  description?: string
  inLanguage?: string
}) {
  const url = options.path === "/" ? SITE_URL : `${SITE_URL}${options.path}`
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": url === SITE_URL ? HOME_PAGE_ID : `${url}#webpage`,
    url,
    name: options.name,
    description: options.description,
    inLanguage: options.inLanguage ?? "vi-VN",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORGANIZATION_ID },
    publisher: { "@id": ORGANIZATION_ID },
  }
}

export function buildBreadcrumbSchema(items: Array<{ name: string; path: string }>): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path === "/" ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  }
}

export const ogImage = OG_IMAGE
