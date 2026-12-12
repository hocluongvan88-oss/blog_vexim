import { HOME_CLIENT_LOGOS, type HomeLocale } from "@/lib/home-page-content"
import { ADDRESS, PUBLIC_EMAIL } from "@/lib/business-profile"
import { VEXIM_PHONE_DISPLAY } from "@/lib/contact-info"

export type HomepageSubLink = { label: string; href: string }

export type HomepageItem = {
  title: string
  description: string
  imageUrl: string
  imageAlt: string
  href: string
  ctaLabel: string
  category: string
  features: string[]
  links: HomepageSubLink[]
}

export type HomepageSection = {
  enabled: boolean
  eyebrow: string
  title: string
  description: string
  imageUrl: string
  imageAlt: string
  primaryLabel: string
  primaryHref: string
  secondaryLabel: string
  secondaryHref: string
  keywords: string
  items: HomepageItem[]
}

export type EditableHomeContent = {
  // Original ten fields remain first-class and are read from legacy rows.
  heroTitle: string
  heroLead: string
  serviceTitle: string
  serviceIntro: string
  tradeTitle: string
  tradeText: string
  approachTitle: string
  approachLead: string
  knowledgeTitle: string
  knowledgeLead: string
  sections: {
    hero: HomepageSection
    values: HomepageSection
    about: HomepageSection
    pillars: HomepageSection
    clients: HomepageSection
    expertise: HomepageSection
    projects: HomepageSection
    process: HomepageSection
    testimonials: HomepageSection
    contact: HomepageSection
    knowledge: HomepageSection
    footer: HomepageSection
    seo: HomepageSection
  }
}

export const HOME_CONTENT_FIELDS: (keyof Omit<EditableHomeContent, "sections">)[] = [
  "heroTitle", "heroLead", "serviceTitle", "serviceIntro", "tradeTitle",
  "tradeText", "approachTitle", "approachLead", "knowledgeTitle", "knowledgeLead",
]

const emptyItem = (locale: HomeLocale): HomepageItem => ({
  title: "", description: "", imageUrl: "", imageAlt: "", href: "", ctaLabel: "",
  category: "", features: [], links: [],
})

function section(
  values: Partial<HomepageSection> & Pick<HomepageSection, "title" | "description">,
  enabled = true,
): HomepageSection {
  return {
    eyebrow: "", imageUrl: "", imageAlt: "", primaryLabel: "", primaryHref: "",
    secondaryLabel: "", secondaryHref: "", keywords: "", items: [], ...values, enabled,
  }
}

const clientLogos = HOME_CLIENT_LOGOS.map((logo) => ({
  title: logo.name, description: "", imageUrl: logo.src, imageAlt: logo.name,
  href: "", ctaLabel: "", category: "", features: [], links: [],
}))

export const DEFAULT_HOME_CONTENT: Record<HomeLocale, EditableHomeContent> = {
  vi: {
    heroTitle: "Tuân thủ xuất khẩu và phát triển thị trường quốc tế",
    heroLead: "Vexim Global hỗ trợ doanh nghiệp Việt Nam đáp ứng yêu cầu pháp lý tại thị trường nhập khẩu, xây dựng hiện diện trực tuyến và kết nối với nhà mua hàng quốc tế.",
    serviceTitle: "Ba lĩnh vực đồng hành cùng doanh nghiệp xuất khẩu",
    serviceIntro: "Từ tuân thủ tại thị trường nhập khẩu đến hiện diện trực tuyến và kết nối giao thương.",
    tradeTitle: "Sàn giao thương B2B",
    tradeText: "Vexim Trade là nền tảng kết nối nhà cung cấp Việt Nam với nhà mua hàng quốc tế.",
    approachTitle: "Đồng hành cùng doanh nghiệp Việt Nam trên hành trình xuất khẩu",
    approachLead: "Vexim Global khởi đầu từ lĩnh vực tư vấn tuân thủ xuất khẩu, hỗ trợ doanh nghiệp đáp ứng các yêu cầu tại thị trường nhập khẩu.\n\nTừ nền tảng chuyên môn này, Vexim phát triển thêm các giải pháp website và kết nối giao thương quốc tế, giúp doanh nghiệp chủ động hơn trong việc tiếp cận thị trường.",
    knowledgeTitle: "Kiến thức và cập nhật thị trường",
    knowledgeLead: "Thông tin về tuân thủ xuất khẩu và phát triển thị trường quốc tế.",
    sections: {
      hero: section({
        eyebrow: "VEXIM GLOBAL", title: "Tuân thủ xuất khẩu và phát triển thị trường quốc tế",
        description: "Vexim Global hỗ trợ doanh nghiệp Việt Nam đáp ứng yêu cầu pháp lý tại thị trường nhập khẩu, xây dựng hiện diện trực tuyến và kết nối với nhà mua hàng quốc tế.",
        imageUrl: "/home/port-logistics.webp", imageAlt: "Cảng biển và hoạt động logistics xuất khẩu",
        primaryLabel: "Khám phá dịch vụ", primaryHref: "#services",
        secondaryLabel: "Liên hệ tư vấn", secondaryHref: "#contact",
      }),
      values: section({
        eyebrow: "NĂNG LỰC VÀ GIÁ TRỊ", title: "Năng lực và giá trị",
        description: "", items: [
          { ...emptyItem("vi"), title: "Chuyên môn về tuân thủ xuất khẩu", description: "" },
          { ...emptyItem("vi"), title: "Am hiểu yêu cầu thị trường nhập khẩu", description: "" },
          { ...emptyItem("vi"), title: "Giải pháp phát triển hiện diện quốc tế", description: "" },
        ],
      }),
      about: section({
        eyebrow: "GIỚI THIỆU VEXIM", title: "Đồng hành cùng doanh nghiệp Việt Nam trên hành trình xuất khẩu",
        description: "Vexim Global khởi đầu từ lĩnh vực tư vấn tuân thủ xuất khẩu, hỗ trợ doanh nghiệp đáp ứng các yêu cầu tại thị trường nhập khẩu.\n\nTừ nền tảng chuyên môn này, Vexim phát triển thêm các giải pháp website và kết nối giao thương quốc tế, giúp doanh nghiệp chủ động hơn trong việc tiếp cận thị trường.",
        imageUrl: "/home/vietnam-factory-exterior.webp", imageAlt: "Nhà máy tại Việt Nam",
        primaryLabel: "Tìm hiểu về Vexim", primaryHref: "/gioi-thieu",
      }),
      pillars: section({
        eyebrow: "LĨNH VỰC KINH DOANH", title: "Ba lĩnh vực kinh doanh chính",
        description: "", items: [
          { ...emptyItem("vi"), title: "Tuân thủ xuất khẩu", description: "Hỗ trợ doanh nghiệp đáp ứng các yêu cầu pháp lý tại thị trường nhập khẩu.", imageUrl: "/fda-food-safety-inspection-laboratory-professional.jpg", imageAlt: "Kiểm tra tuân thủ và an toàn thực phẩm", href: "/services/fda", ctaLabel: "Tìm hiểu dịch vụ", links: [{ label: "FDA Hoa Kỳ", href: "/services/fda" }, { label: "GACC Trung Quốc", href: "/services/gacc" }, { label: "MFDS Hàn Quốc", href: "/services/mfds" }, { label: "FSVP", href: "/services/fsvp" }, { label: "US Agent", href: "/services/us-agent" }, { label: "MoCRA", href: "/services/cosmetics/mocra-registration" }, { label: "Tuân thủ nhãn", href: "/services/fda-label-check" }] },
          { ...emptyItem("vi"), title: "Sàn giao thương B2B", description: "Kết nối nhà sản xuất và doanh nghiệp xuất khẩu Việt Nam với nhà mua hàng quốc tế thông qua Vexim Trade.", imageUrl: "/home/export/veximtrade-marketplace.webp", imageAlt: "Nền tảng Vexim Trade", href: "/services/export-sales", ctaLabel: "Khám phá Vexim Trade", features: ["Vexim Trade kết nối nhà cung cấp Việt Nam với nhà mua hàng quốc tế"] },
          { ...emptyItem("vi"), title: "Website doanh nghiệp", description: "Xây dựng website đa ngôn ngữ, tối ưu SEO và phát triển hiện diện trực tuyến cho doanh nghiệp xuất khẩu.", imageUrl: "/home/catalog-device-800.webp", imageAlt: "Website doanh nghiệp trên thiết bị số", href: "#contact", ctaLabel: "Tìm hiểu giải pháp", features: ["Website doanh nghiệp xuất khẩu", "Website đa ngôn ngữ", "Website giới thiệu sản phẩm", "SEO quốc tế", "Quản trị và phát triển hiện diện trực tuyến"] },
        ],
      }),
      clients: section({
        eyebrow: "DOANH NGHIỆP ĐÃ ĐỒNG HÀNH", title: "Một số doanh nghiệp đã làm việc cùng Vexim Global",
        description: "", items: clientLogos,
      }),
      expertise: section({
        eyebrow: "NĂNG LỰC CHUYÊN MÔN", title: "Năng lực chuyên môn",
        description: "Tập trung vào các yêu cầu tuân thủ xuất khẩu và những giải pháp giúp doanh nghiệp Việt Nam tiếp cận thị trường quốc tế.",
        imageUrl: "/home/quality-lab.webp", imageAlt: "Hoạt động kiểm tra chất lượng sản phẩm",
        items: [
          { ...emptyItem("vi"), title: "Tuân thủ theo thị trường", description: "FDA Hoa Kỳ, GACC Trung Quốc, FSVP, US Agent, MoCRA và tuân thủ nhãn sản phẩm." },
          { ...emptyItem("vi"), title: "Hiện diện trực tuyến", description: "Website doanh nghiệp, website đa ngôn ngữ, giới thiệu sản phẩm và SEO quốc tế." },
          { ...emptyItem("vi"), title: "Kết nối giao thương", description: "Vexim Trade kết nối nhà cung cấp Việt Nam với nhà mua hàng quốc tế." },
        ],
      }),
      projects: section({ eyebrow: "DỰ ÁN", title: "Dự án và hoạt động thực tế", description: "", items: [] }, false),
      process: section({
        eyebrow: "QUY TRÌNH LÀM VIỆC", title: "Từ nhu cầu đến bàn giao, theo từng bước",
        description: "", items: [
          { ...emptyItem("vi"), title: "Tiếp nhận nhu cầu", description: "Tìm hiểu sản phẩm, thị trường và nhu cầu của doanh nghiệp." },
          { ...emptyItem("vi"), title: "Đánh giá và đề xuất", description: "Xác định phạm vi công việc và giải pháp phù hợp." },
          { ...emptyItem("vi"), title: "Triển khai", description: "Thực hiện công việc theo phạm vi đã thống nhất." },
          { ...emptyItem("vi"), title: "Bàn giao và hỗ trợ", description: "Bàn giao kết quả và hỗ trợ theo phạm vi dịch vụ." },
        ],
      }),
      testimonials: section({ eyebrow: "PHẢN HỒI KHÁCH HÀNG", title: "Phản hồi từ khách hàng", description: "", items: [] }, false),
      contact: section({
        eyebrow: "LIÊN HỆ TƯ VẤN", title: "Trao đổi với Vexim về nhu cầu xuất khẩu của doanh nghiệp bạn",
        description: "Chia sẻ thông tin về sản phẩm, thị trường hoặc nhu cầu phát triển kinh doanh để đội ngũ Vexim có thể tư vấn giải pháp phù hợp.",
        primaryLabel: "Liên hệ tư vấn", primaryHref: "#contact-form",
      }),
      knowledge: section({
        eyebrow: "KIẾN THỨC VÀ CẬP NHẬT THỊ TRƯỜNG", title: "Kiến thức và cập nhật thị trường",
        description: "Thông tin về tuân thủ xuất khẩu và phát triển thị trường quốc tế.",
        primaryLabel: "Xem tất cả bài viết", primaryHref: "/blog",
      }),
      footer: section({
        eyebrow: "VEXIM GLOBAL", title: "", description: "Giải pháp tuân thủ xuất khẩu và phát triển thị trường quốc tế cho doanh nghiệp Việt Nam.",
        items: [
          { ...emptyItem("vi"), title: "Email", description: PUBLIC_EMAIL },
          { ...emptyItem("vi"), title: "Điện thoại", description: VEXIM_PHONE_DISPLAY },
          { ...emptyItem("vi"), title: "Địa chỉ", description: `${ADDRESS.streetAddress}, ${ADDRESS.addressLocality}` },
          { ...emptyItem("vi"), title: "Giờ làm việc", description: "Thứ 2 - Thứ 6: 8:00 - 18:00; Thứ 7: 8:00 - 12:00" },
        ],
      }),
      seo: section({ eyebrow: "SEO", title: "Tuân thủ xuất khẩu và phát triển thị trường quốc tế | Vexim Global", description: "Vexim Global hỗ trợ doanh nghiệp Việt Nam về tuân thủ xuất khẩu, FDA, GACC, website xuất khẩu và kết nối giao thương quốc tế.", keywords: "tuân thủ xuất khẩu, FDA, GACC, MoCRA, FSVP, website xuất khẩu, Vexim Global" }),
    },
  },
  en: {
    heroTitle: "Export compliance and international market development",
    heroLead: "Vexim Global helps Vietnamese businesses meet destination-market legal requirements, build an online presence and connect with international buyers.",
    serviceTitle: "Three areas supporting export businesses",
    serviceIntro: "From destination-market compliance to online presence and international trade connections.",
    tradeTitle: "B2B trade marketplace",
    tradeText: "Vexim Trade connects Vietnamese suppliers with international buyers.",
    approachTitle: "Supporting Vietnamese businesses on their export journey",
    approachLead: "Vexim Global began with export compliance consulting, helping businesses meet requirements in destination markets.\n\nBuilding on this expertise, Vexim has expanded into business websites and international trade connections, helping businesses take a more active approach to reaching new markets.",
    knowledgeTitle: "Market knowledge and updates",
    knowledgeLead: "Information on export compliance and international market development.",
    sections: {
      hero: section({
        eyebrow: "VEXIM GLOBAL", title: "Export compliance and international market development",
        description: "Vexim Global helps Vietnamese businesses meet destination-market legal requirements, build an online presence and connect with international buyers.",
        imageUrl: "/home/port-logistics.webp", imageAlt: "Seaport and export logistics activity",
        primaryLabel: "Explore services", primaryHref: "#services",
        secondaryLabel: "Contact a consultant", secondaryHref: "#contact",
      }),
      values: section({
        eyebrow: "CAPABILITIES AND VALUE", title: "Capabilities and value", description: "", items: [
          { ...emptyItem("en"), title: "Export compliance expertise", description: "" },
          { ...emptyItem("en"), title: "Understanding of destination-market requirements", description: "" },
          { ...emptyItem("en"), title: "Solutions for international presence", description: "" },
        ],
      }),
      about: section({
        eyebrow: "ABOUT VEXIM", title: "Supporting Vietnamese businesses on their export journey",
        description: "Vexim Global began with export compliance consulting, helping businesses meet requirements in destination markets.\n\nBuilding on this expertise, Vexim has expanded into business websites and international trade connections, helping businesses take a more active approach to reaching new markets.",
        imageUrl: "/home/vietnam-factory-exterior.webp", imageAlt: "A factory in Vietnam",
        primaryLabel: "Learn about Vexim", primaryHref: "/gioi-thieu",
      }),
      pillars: section({
        eyebrow: "WHAT WE DO", title: "Three main business areas", description: "", items: [
          { ...emptyItem("en"), title: "Export compliance", description: "Helping businesses meet legal requirements in destination markets.", imageUrl: "/fda-food-safety-inspection-laboratory-professional.jpg", imageAlt: "Food safety and compliance inspection", href: "/services/fda", ctaLabel: "Explore services", links: [{ label: "US FDA", href: "/services/fda" }, { label: "China GACC", href: "/services/gacc" }, { label: "South Korea MFDS", href: "/services/mfds" }, { label: "FSVP", href: "/services/fsvp" }, { label: "US Agent", href: "/services/us-agent" }, { label: "MoCRA", href: "/services/cosmetics/mocra-registration" }, { label: "Product labelling", href: "/services/fda-label-check" }] },
          { ...emptyItem("en"), title: "B2B trade marketplace", description: "Connecting Vietnamese manufacturers and exporters with international buyers through Vexim Trade.", imageUrl: "/home/export/veximtrade-marketplace.webp", imageAlt: "Vexim Trade platform", href: "/services/export-sales", ctaLabel: "Explore Vexim Trade", features: ["Vexim Trade connects Vietnamese suppliers with international buyers"] },
          { ...emptyItem("en"), title: "Business websites", description: "Building multilingual websites, international SEO and online presence for export businesses.", imageUrl: "/home/catalog-device-800.webp", imageAlt: "A business website on digital devices", href: "#contact", ctaLabel: "Explore the solution", features: ["Export business websites", "Multilingual websites", "Product showcase websites", "International SEO", "Online presence management and development"] },
        ],
      }),
      clients: section({ eyebrow: "BUSINESSES WE HAVE WORKED WITH", title: "Businesses that have worked with Vexim Global", description: "", items: clientLogos }),
      expertise: section({
        eyebrow: "OUR EXPERTISE", title: "Professional expertise",
        description: "Focused on export compliance requirements and solutions that help Vietnamese businesses reach international markets.",
        imageUrl: "/home/quality-lab.webp", imageAlt: "Product quality inspection activity",
        items: [
          { ...emptyItem("en"), title: "Destination-market compliance", description: "US FDA, China GACC, FSVP, US Agent, MoCRA and product labelling compliance." },
          { ...emptyItem("en"), title: "Online presence", description: "Business websites, multilingual websites, product information and international SEO." },
          { ...emptyItem("en"), title: "Trade connections", description: "Vexim Trade connects Vietnamese suppliers with international buyers." },
        ],
      }),
      projects: section({ eyebrow: "PROJECTS", title: "Projects and practical work", description: "", items: [] }, false),
      process: section({
        eyebrow: "HOW WE WORK", title: "From requirements to handover, step by step", description: "", items: [
          { ...emptyItem("en"), title: "Understand the need", description: "Learn about the product, target market and business requirements." },
          { ...emptyItem("en"), title: "Assess and recommend", description: "Define the scope of work and a suitable solution." },
          { ...emptyItem("en"), title: "Deliver", description: "Carry out the work within the agreed scope." },
          { ...emptyItem("en"), title: "Handover and support", description: "Hand over the outcome and provide support within the service scope." },
        ],
      }),
      testimonials: section({ eyebrow: "CLIENT FEEDBACK", title: "Feedback from clients", description: "", items: [] }, false),
      contact: section({
        eyebrow: "CONTACT A CONSULTANT", title: "Discuss your export needs with Vexim",
        description: "Share information about your products, target markets or business development needs so the Vexim team can discuss a suitable solution.",
        primaryLabel: "Contact a consultant", primaryHref: "#contact-form",
      }),
      knowledge: section({ eyebrow: "KNOWLEDGE AND MARKET UPDATES", title: "Market knowledge and updates", description: "Information on export compliance and international market development.", primaryLabel: "All articles", primaryHref: "/blog" }),
      footer: section({
        eyebrow: "VEXIM GLOBAL", title: "", description: "Export compliance and international market development solutions for Vietnamese businesses.",
        items: [
          { ...emptyItem("en"), title: "Email", description: PUBLIC_EMAIL },
          { ...emptyItem("en"), title: "Phone", description: VEXIM_PHONE_DISPLAY },
          { ...emptyItem("en"), title: "Address", description: `${ADDRESS.streetAddress}, ${ADDRESS.addressLocality}` },
          { ...emptyItem("en"), title: "Office hours", description: "Mon - Fri: 8:00 - 18:00; Sat: 8:00 - 12:00" },
        ],
      }),
      seo: section({ eyebrow: "SEO", title: "Export compliance and international market development | Vexim Global", description: "Vexim Global helps Vietnamese businesses with export compliance, FDA, GACC, export websites and international trade connections.", keywords: "export compliance, FDA, GACC, MoCRA, FSVP, export website, Vexim Global" }),
    },
  },
}

function safeLink(value: unknown, fallback: string) {
  if (typeof value !== "string") return fallback
  const trimmed = value.trim().slice(0, 1000)
  if (/^(https?:\/\/|mailto:|tel:|#|\/)/i.test(trimmed) && !/^\/\//.test(trimmed)) return trimmed
  return fallback
}

function safeImage(value: unknown, fallback: string) {
  return safeLink(value, fallback)
}

function cleanString(value: unknown, fallback: string, max = 2000) {
  return typeof value === "string" && value.trim() ? value.trim().slice(0, max) : fallback
}

function sanitizeItem(value: unknown, fallback: HomepageItem): HomepageItem {
  if (!value || typeof value !== "object" || Array.isArray(value)) return fallback
  const input = value as Record<string, unknown>
  return {
    title: cleanString(input.title, fallback.title, 300),
    description: cleanString(input.description, fallback.description, 3000),
    imageUrl: safeImage(input.imageUrl, fallback.imageUrl),
    imageAlt: cleanString(input.imageAlt, fallback.imageAlt, 500),
    href: safeLink(input.href, fallback.href),
    ctaLabel: cleanString(input.ctaLabel, fallback.ctaLabel, 200),
    category: cleanString(input.category, fallback.category, 200),
    features: Array.isArray(input.features)
      ? input.features.slice(0, 30).map((feature) => cleanString(feature, "", 300)).filter(Boolean)
      : fallback.features,
    links: Array.isArray(input.links)
      ? input.links.slice(0, 30).map((link) => {
          const entry = link && typeof link === "object" && !Array.isArray(link) ? link as Record<string, unknown> : {}
          return { label: cleanString(entry.label, "", 200), href: safeLink(entry.href, "") }
        }).filter((link) => link.label && link.href)
      : fallback.links,
  }
}

function sanitizeSection(value: unknown, fallback: HomepageSection): HomepageSection {
  if (!value || typeof value !== "object" || Array.isArray(value)) return fallback
  const input = value as Record<string, unknown>
  const fields: (keyof Omit<HomepageSection, "enabled" | "items">)[] = [
    "eyebrow", "title", "description", "imageUrl", "imageAlt", "primaryLabel", "primaryHref", "secondaryLabel", "secondaryHref", "keywords",
  ]
  const output = { ...fallback, enabled: typeof input.enabled === "boolean" ? input.enabled : fallback.enabled }
  for (const field of fields) {
    const original = fallback[field]
    output[field] = field.endsWith("Href")
      ? safeLink(input[field], original as string)
      : field === "imageUrl"
        ? safeImage(input[field], original as string)
        : cleanString(input[field], original as string, field === "description" ? 5000 : 1000)
  }
  output.items = Array.isArray(input.items)
    ? input.items.slice(0, 24).map((item, index) => sanitizeItem(item, fallback.items[index] ?? emptyItem("vi")))
    : fallback.items
  return output
}

/** Normalize both original ten-field CMS rows and expanded structured content. */
export function normalizeHomepageContent(value: unknown, locale: HomeLocale): EditableHomeContent {
  const defaults = DEFAULT_HOME_CONTENT[locale]
  const input = value && typeof value === "object" && !Array.isArray(value) ? value as Record<string, unknown> : {}
  const output = { ...defaults }
  for (const field of HOME_CONTENT_FIELDS) {
    const fallback = defaults[field]
    const val = input[field]
    if (typeof val === "string" && val.trim()) output[field] = val.trim().slice(0, field.endsWith("Lead") || field.endsWith("Intro") || field === "tradeText" ? 5000 : 1000)
  }
  const sections = input.sections && typeof input.sections === "object" && !Array.isArray(input.sections)
    ? input.sections as Record<string, unknown>
    : {}
  output.sections = { ...defaults.sections }
  for (const key of Object.keys(defaults.sections) as (keyof EditableHomeContent["sections"])[]) {
    output.sections[key] = sanitizeSection(sections[key], defaults.sections[key])
  }
  // Preserve legacy editing semantics if an older row overrides the original copy fields.
  if (!sections.hero) {
    output.sections.hero.title = output.heroTitle
    output.sections.hero.description = output.heroLead
  }
  if (!sections.pillars) {
    output.sections.pillars.title = output.serviceTitle
    output.sections.pillars.description = output.serviceIntro
    if (output.sections.pillars.items[1]) {
      output.sections.pillars.items[1].title = cleanString(input.tradeTitle, output.sections.pillars.items[1].title, 300)
      output.sections.pillars.items[1].description = cleanString(input.tradeText, output.sections.pillars.items[1].description, 3000)
    }
  }
  if (!sections.about) {
    output.sections.about.title = output.approachTitle
    output.sections.about.description = output.approachLead
  }
  if (!sections.knowledge) {
    output.sections.knowledge.title = output.knowledgeTitle
    output.sections.knowledge.description = output.knowledgeLead
  }
  return output
}
