import {
  HOME_CAPABILITY,
  HOME_CLIENT_LOGOS,
  HOME_CONTACT,
  HOME_HERO,
  HOME_KNOWLEDGE,
  SERVICE_GROUPS,
  type HomeLocale,
} from "@/lib/home-page-content"
import { SITE_DESCRIPTION, SITE_TITLE } from "@/lib/business-profile"
import { VI_HOME_META } from "@/lib/home-i18n"

/**
 * Mô hình nội dung trang chủ mới (redesign) — nguồn duy nhất cho ba nơi:
 * frontend render, API quản trị và trang chỉnh sửa trong CRM.
 *
 * Quy tắc:
 * - Mọi trường thương mại đều có trong `EditableHomeContent`; component không
 *   được hardcode copy thương mại, chỉ dùng fallback tập trung ở đây.
 * - Tương thích ngược: bản ghi CMS cũ (10 trường phẳng) vẫn đọc được nhờ ánh xạ
 *   `LEGACY_FIELD_ALIASES` — dữ liệu đã lưu được chuyển sang trường mới thay vì
 *   bị ghi đè hay xoá.
 * - Cấu trúc (id neo, danh mục dịch vụ, biểu mẫu) lấy từ `home-page-content`
 *   và `home-client-i18n` — trùng nguồn với menu đầu trang nên không thể lệch.
 */

export type HomeSectionId = "clients" | "areas" | "company" | "insights" | "contact"

/** Thứ tự hiển thị các khối thân trang (hero và footer luôn cố định). */
export const HOME_SECTION_ORDER: HomeSectionId[] = [
  "clients",
  "areas",
  "company",
  "insights",
  "contact",
]

export const HOME_SECTION_LABELS: Record<HomeLocale, Record<HomeSectionId, string>> = {
  vi: {
    clients: "Khách hàng",
    areas: "Ba lĩnh vực hoạt động",
    company: "Giới thiệu & cách làm việc",
    insights: "Kiến thức xuất khẩu",
    contact: "Liên hệ tư vấn",
  },
  en: {
    clients: "Client logos",
    areas: "Three business areas",
    company: "About & how we work",
    insights: "Export knowledge",
    contact: "Contact",
  },
}

export type HomeClientLogo = { name: string; src: string; visible: boolean }
export type HomeStep = { title: string; text: string }

export type EditableHomeContent = {
  /* SEO */
  seoTitle: string
  seoDescription: string

  /* Hero */
  heroTitle: string
  heroLead: string
  heroImage: string
  heroPrimaryCta: string
  heroSecondaryCta: string

  /* Khách hàng */
  clientsLabel: string
  clients: HomeClientLogo[]

  /* Ba lĩnh vực */
  areasTitle: string
  areasIntro: string
  areaComplianceTitle: string
  areaComplianceText: string
  areaComplianceImage: string
  areaComplianceCtaLabel: string
  areaComplianceCtaHref: string
  areaTradeTitle: string
  areaTradeText: string
  areaTradeImage: string
  areaTradeCtaLabel: string
  areaTradeCtaHref: string
  areaDigitalTitle: string
  areaDigitalText: string
  areaDigitalImage: string
  areaDigitalCtaLabel: string
  areaDigitalCtaHref: string

  /* Giới thiệu & cách làm việc */
  companyTitle: string
  companyLead: string
  companyImage: string
  proofValue: string
  proofLabel: string
  steps: HomeStep[]
  scopeTitle: string
  scopeItems: string[]

  /* Kiến thức */
  knowledgeTitle: string
  knowledgeLead: string
  knowledgeCta: string

  /* Liên hệ */
  contactTitle: string
  contactLead: string

  /* Footer */
  footerDescription: string

  /* Cấu trúc hiển thị */
  sectionOrder: HomeSectionId[]
  sectionHidden: HomeSectionId[]
}

/** Trường chuỗi và độ dài tối đa — API quản trị dùng đúng bảng này khi kiểm tra. */
export const HOME_STRING_FIELD_LIMITS: Record<string, number> = {
  seoTitle: 200,
  seoDescription: 400,
  heroTitle: 300,
  heroLead: 2000,
  heroImage: 300,
  heroPrimaryCta: 120,
  heroSecondaryCta: 120,
  clientsLabel: 200,
  areasTitle: 300,
  areasIntro: 2000,
  areaComplianceTitle: 200,
  areaComplianceText: 2000,
  areaComplianceImage: 300,
  areaComplianceCtaLabel: 160,
  areaComplianceCtaHref: 300,
  areaTradeTitle: 200,
  areaTradeText: 2000,
  areaTradeImage: 300,
  areaTradeCtaLabel: 160,
  areaTradeCtaHref: 300,
  areaDigitalTitle: 200,
  areaDigitalText: 2000,
  areaDigitalImage: 300,
  areaDigitalCtaLabel: 160,
  areaDigitalCtaHref: 300,
  companyTitle: 300,
  companyLead: 2000,
  companyImage: 300,
  proofValue: 60,
  proofLabel: 300,
  scopeTitle: 200,
  knowledgeTitle: 300,
  knowledgeLead: 2000,
  knowledgeCta: 120,
  contactTitle: 300,
  contactLead: 2000,
  footerDescription: 500,
}

/**
 * Ánh xạ trường cũ → trường mới. Bản ghi CMS trước redesign có 10 trường
 * phẳng; đọc sang mô hình mới vẫn giữ nguyên nội dung đã biên tập.
 */
const LEGACY_FIELD_ALIASES: Record<string, string[]> = {
  heroTitle: ["heroTitle"],
  heroLead: ["heroLead"],
  areasTitle: ["areasTitle", "serviceTitle"],
  areasIntro: ["areasIntro", "serviceIntro"],
  areaTradeTitle: ["areaTradeTitle", "tradeTitle"],
  areaTradeText: ["areaTradeText", "tradeText"],
  companyTitle: ["companyTitle", "approachTitle"],
  companyLead: ["companyLead", "approachLead"],
  knowledgeTitle: ["knowledgeTitle"],
  knowledgeLead: ["knowledgeLead"],
}

const LONG_FIELDS = new Set([
  "heroLead",
  "areasIntro",
  "areaComplianceText",
  "areaTradeText",
  "areaDigitalText",
  "companyLead",
  "knowledgeLead",
  "contactLead",
  "seoDescription",
])

const isHomeSectionId = (value: unknown): value is HomeSectionId =>
  typeof value === "string" && (HOME_SECTION_ORDER as string[]).includes(value)

function readString(
  input: Record<string, unknown>,
  field: string,
  fallback: string,
): string {
  const keys = LEGACY_FIELD_ALIASES[field] ?? [field]
  const max = HOME_STRING_FIELD_LIMITS[field] ?? 300
  for (const key of keys) {
    const value = input[key]
    if (typeof value === "string" && value.trim()) {
      // Trường đoạn văn dài giữ giới hạn 2000 ký tự như mô hình cũ.
      const limit = LONG_FIELDS.has(field) ? Math.max(max, 2000) : max
      return value.trim().slice(0, limit)
    }
  }
  return fallback
}

function readStringArray(
  input: Record<string, unknown>,
  field: string,
  fallback: string[],
  maxItems: number,
  maxLength: number,
): string[] {
  const value = input[field]
  if (!Array.isArray(value)) return fallback
  // Mảng rỗng là lựa chọn có chủ đích (admin xoá hết) — chỉ rơi về mặc định
  // khi giá trị không phải mảng hoặc không còn phần tử hợp lệ nào.
  if (value.length === 0) return []
  const items = value
    .filter((item): item is string => typeof item === "string" && !!item.trim())
    .map((item) => item.trim().slice(0, maxLength))
    .slice(0, maxItems)
  return items.length ? items : fallback
}

function readSteps(input: Record<string, unknown>, fallback: HomeStep[]): HomeStep[] {
  const value = input.steps
  if (!Array.isArray(value)) return fallback
  if (value.length === 0) return []
  const steps = value
    .filter(
      (item): item is Record<string, unknown> =>
        !!item && typeof item === "object" && !Array.isArray(item),
    )
    .map((item) => ({
      title: typeof item.title === "string" ? item.title.trim().slice(0, 200) : "",
      text: typeof item.text === "string" ? item.text.trim().slice(0, 1000) : "",
    }))
    .filter((step) => step.title && step.text)
    .slice(0, 6)
  return steps.length ? steps : fallback
}

function readClients(
  input: Record<string, unknown>,
  fallback: HomeClientLogo[],
): HomeClientLogo[] {
  const value = input.clients
  if (!Array.isArray(value)) return fallback
  if (value.length === 0) return []
  const logos = value
    .filter(
      (item): item is Record<string, unknown> =>
        !!item && typeof item === "object" && !Array.isArray(item),
    )
    .map((item) => ({
      name: typeof item.name === "string" ? item.name.trim().slice(0, 120) : "",
      // Chỉ nhận đường dẫn nội bộ bắt đầu bằng "/": không cho URL ngoài chèn
      // vào trang công khai qua CRM.
      src: typeof item.src === "string" && item.src.trim().startsWith("/")
        ? item.src.trim().slice(0, 300)
        : "",
      visible: item.visible !== false,
    }))
    .filter((logo) => logo.name && logo.src)
    .slice(0, 12)
  return logos.length ? logos : fallback
}

function readOrder(input: Record<string, unknown>): HomeSectionId[] {
  const value = input.sectionOrder
  if (!Array.isArray(value)) return [...HOME_SECTION_ORDER]
  const ordered = value.filter(isHomeSectionId)
  const seen = new Set(ordered)
  // Trường mới xuất hiện ở bản lưu cũ được đưa về đúng vị trí mặc định.
  const result = [...ordered]
  for (const id of HOME_SECTION_ORDER) {
    if (!seen.has(id)) {
      result.push(id)
      seen.add(id)
    }
  }
  return result
}

function readHidden(input: Record<string, unknown>): HomeSectionId[] {
  const value = input.sectionHidden
  if (!Array.isArray(value)) return []
  return HOME_SECTION_ORDER.filter((id) => value.includes(id))
}

/** Chuẩn hoá mọi dữ liệu CMS (cũ hoặc mới) về mô hình hiện tại. */
export function sanitizeHomeContent(
  value: unknown,
  locale: HomeLocale,
): EditableHomeContent {
  const defaults = DEFAULT_HOME_CONTENT[locale]
  if (!value || typeof value !== "object" || Array.isArray(value)) return defaults
  const input = value as Record<string, unknown>

  return {
    seoTitle: readString(input, "seoTitle", defaults.seoTitle),
    seoDescription: readString(input, "seoDescription", defaults.seoDescription),

    heroTitle: readString(input, "heroTitle", defaults.heroTitle),
    heroLead: readString(input, "heroLead", defaults.heroLead),
    heroImage: readString(input, "heroImage", defaults.heroImage),
    heroPrimaryCta: readString(input, "heroPrimaryCta", defaults.heroPrimaryCta),
    heroSecondaryCta: readString(input, "heroSecondaryCta", defaults.heroSecondaryCta),

    clientsLabel: readString(input, "clientsLabel", defaults.clientsLabel),
    clients: readClients(input, defaults.clients),

    areasTitle: readString(input, "areasTitle", defaults.areasTitle),
    areasIntro: readString(input, "areasIntro", defaults.areasIntro),
    areaComplianceTitle: readString(input, "areaComplianceTitle", defaults.areaComplianceTitle),
    areaComplianceText: readString(input, "areaComplianceText", defaults.areaComplianceText),
    areaComplianceImage: readString(input, "areaComplianceImage", defaults.areaComplianceImage),
    areaComplianceCtaLabel: readString(input, "areaComplianceCtaLabel", defaults.areaComplianceCtaLabel),
    areaComplianceCtaHref: readString(input, "areaComplianceCtaHref", defaults.areaComplianceCtaHref),
    areaTradeTitle: readString(input, "areaTradeTitle", defaults.areaTradeTitle),
    areaTradeText: readString(input, "areaTradeText", defaults.areaTradeText),
    areaTradeImage: readString(input, "areaTradeImage", defaults.areaTradeImage),
    areaTradeCtaLabel: readString(input, "areaTradeCtaLabel", defaults.areaTradeCtaLabel),
    areaTradeCtaHref: readString(input, "areaTradeCtaHref", defaults.areaTradeCtaHref),
    areaDigitalTitle: readString(input, "areaDigitalTitle", defaults.areaDigitalTitle),
    areaDigitalText: readString(input, "areaDigitalText", defaults.areaDigitalText),
    areaDigitalImage: readString(input, "areaDigitalImage", defaults.areaDigitalImage),
    areaDigitalCtaLabel: readString(input, "areaDigitalCtaLabel", defaults.areaDigitalCtaLabel),
    areaDigitalCtaHref: readString(input, "areaDigitalCtaHref", defaults.areaDigitalCtaHref),

    companyTitle: readString(input, "companyTitle", defaults.companyTitle),
    companyLead: readString(input, "companyLead", defaults.companyLead),
    companyImage: readString(input, "companyImage", defaults.companyImage),
    proofValue: readString(input, "proofValue", defaults.proofValue),
    proofLabel: readString(input, "proofLabel", defaults.proofLabel),
    steps: readSteps(input, defaults.steps),
    scopeTitle: readString(input, "scopeTitle", defaults.scopeTitle),
    scopeItems: readStringArray(input, "scopeItems", defaults.scopeItems, 12, 300),

    knowledgeTitle: readString(input, "knowledgeTitle", defaults.knowledgeTitle),
    knowledgeLead: readString(input, "knowledgeLead", defaults.knowledgeLead),
    knowledgeCta: readString(input, "knowledgeCta", defaults.knowledgeCta),

    contactTitle: readString(input, "contactTitle", defaults.contactTitle),
    contactLead: readString(input, "contactLead", defaults.contactLead),

    footerDescription: readString(input, "footerDescription", defaults.footerDescription),

    sectionOrder: readOrder(input),
    sectionHidden: readHidden(input),
  }
}

/* ------------------------------------------------------------------ */
/* Nội dung mặc định (fallback tập trung)                              */
/* ------------------------------------------------------------------ */

export const DEFAULT_HOME_CONTENT: Record<HomeLocale, EditableHomeContent> = {
  vi: {
    seoTitle: VI_HOME_META.title,
    seoDescription: VI_HOME_META.description,

    heroTitle: HOME_HERO.vi.h1,
    heroLead: HOME_HERO.vi.lead,
    heroImage: "/home/hero-terminal-bluehour.jpg",
    heroPrimaryCta: HOME_HERO.vi.primaryCta,
    heroSecondaryCta: HOME_HERO.vi.secondaryCta,

    clientsLabel: "Doanh nghiệp đã làm việc cùng Vexim Global",
    clients: HOME_CLIENT_LOGOS.map((logo) => ({
      name: logo.name,
      src: logo.src,
      visible: true,
    })),

    areasTitle: "Ba lĩnh vực hoạt động",
    areasIntro:
      "Ba lĩnh vực phục vụ cùng một nhóm khách hàng: doanh nghiệp Việt Nam đưa hàng ra thị trường quốc tế. Tuân thủ xuất khẩu là lĩnh vực nền tảng, mở đường cho hai lĩnh vực còn lại.",
    areaComplianceTitle: "Tuân thủ xuất khẩu",
    areaComplianceText:
      "Hỗ trợ doanh nghiệp đáp ứng yêu cầu pháp lý tại thị trường nhập khẩu. Với Hoa Kỳ: đăng ký cơ sở thực phẩm, US Agent, FSVP, hồ sơ pháp lý liên quan. Với Trung Quốc: mã GACC. Với Hàn Quốc: chứng nhận MFDS. Mỹ phẩm vào Hoa Kỳ thực hiện theo yêu cầu MoCRA. Phạm vi hồ sơ được thống nhất trước khi bắt đầu.",
    areaComplianceImage: "/home/area-compliance-inspection.jpg",
    areaComplianceCtaLabel: "Trao đổi về hồ sơ của bạn",
    areaComplianceCtaHref: "#contact",
    areaTradeTitle: "Sàn giao thương B2B",
    areaTradeText:
      "Vexim Trade kết nối nhà sản xuất và nhà cung cấp Việt Nam với nhà mua hàng quốc tế: hồ sơ sản phẩm theo quy cách ngành, xác minh từng bước và yêu cầu báo giá chuyển thẳng đến doanh nghiệp.",
    areaTradeImage: "/home/area-trade-agriculture.jpg",
    areaTradeCtaLabel: "",
    areaTradeCtaHref: "",
    areaDigitalTitle: "Website doanh nghiệp và SEO",
    areaDigitalText:
      "Xây dựng website doanh nghiệp và phát triển hiện diện tìm kiếm, giúp nhà mua hàng quốc tế tìm thấy doanh nghiệp Việt Nam: nội dung theo thị trường đích, ngôn ngữ phù hợp người mua và vận hành ổn định sau khi đưa vào sử dụng.",
    areaDigitalImage: "/home/area-digital-workspace.jpg",
    areaDigitalCtaLabel: "Nhận tư vấn website và SEO",
    areaDigitalCtaHref: "#contact",

    companyTitle: HOME_CAPABILITY.vi.title,
    companyLead:
      "Vexim Global làm việc trực tiếp với đội ngũ xuất khẩu của doanh nghiệp. Phạm vi đầu việc được thống nhất trước khi bắt đầu, doanh nghiệp luôn biết hồ sơ đang ở bước nào và phần nào do mình cung cấp.",
    companyImage: "/home/factory-floor.webp",
    proofValue: HOME_CAPABILITY.vi.proof.value,
    proofLabel: HOME_CAPABILITY.vi.proof.label,
    steps: HOME_CAPABILITY.vi.steps.map((step) => ({ ...step })),
    scopeTitle: HOME_CAPABILITY.vi.scope.title,
    scopeItems: [...HOME_CAPABILITY.vi.scope.items],

    knowledgeTitle: HOME_KNOWLEDGE.vi.title,
    knowledgeLead: HOME_KNOWLEDGE.vi.lead,
    knowledgeCta: HOME_KNOWLEDGE.vi.all.label,

    contactTitle: HOME_CONTACT.vi.title,
    contactLead: HOME_CONTACT.vi.lead,

    footerDescription:
      "Tuân thủ xuất khẩu và phát triển thị trường quốc tế cho doanh nghiệp sản xuất Việt Nam.",

    sectionOrder: [...HOME_SECTION_ORDER],
    sectionHidden: [],
  },
  en: {
    seoTitle: SITE_TITLE,
    seoDescription: SITE_DESCRIPTION,

    heroTitle: HOME_HERO.en.h1,
    heroLead: HOME_HERO.en.lead,
    heroImage: "/home/hero-terminal-bluehour.jpg",
    heroPrimaryCta: HOME_HERO.en.primaryCta,
    heroSecondaryCta: HOME_HERO.en.secondaryCta,

    clientsLabel: "Businesses that have worked with Vexim Global",
    clients: HOME_CLIENT_LOGOS.map((logo) => ({
      name: logo.name,
      src: logo.src,
      visible: true,
    })),

    areasTitle: "Three business areas",
    areasIntro:
      "The three areas serve one group of customers: Vietnamese businesses taking products to international markets. Export compliance is the foundation the other two build on.",
    areaComplianceTitle: "Export compliance",
    areaComplianceText:
      "Support for meeting the legal requirements of the importing market. For the United States: food facility registration, US Agent, FSVP and related legal filings. For China: the GACC registration code. For South Korea: MFDS certification. Cosmetics entering the United States follow MoCRA. The filing scope is agreed before work starts.",
    areaComplianceImage: "/home/area-compliance-inspection.jpg",
    areaComplianceCtaLabel: "Discuss your filing",
    areaComplianceCtaHref: "#contact",
    areaTradeTitle: "B2B trade platform",
    areaTradeText:
      "Vexim Trade connects Vietnamese manufacturers and suppliers with international buyers: product profiles in the industry's format, verification step by step, and quote requests delivered straight to the business.",
    areaTradeImage: "/home/area-trade-agriculture.jpg",
    areaTradeCtaLabel: "",
    areaTradeCtaHref: "",
    areaDigitalTitle: "Business websites and SEO",
    areaDigitalText:
      "Building company websites and a search presence so international buyers can find Vietnamese businesses: content shaped for the target market, language that suits buyers, and stable operation after launch.",
    areaDigitalImage: "/home/area-digital-workspace.jpg",
    areaDigitalCtaLabel: "Discuss a website or SEO",
    areaDigitalCtaHref: "#contact",

    companyTitle: HOME_CAPABILITY.en.title,
    companyLead:
      "Vexim Global works directly with your export team. The task list is agreed before work starts, so you always know where a filing stands and which parts your business supplies.",
    companyImage: "/home/factory-floor.webp",
    proofValue: HOME_CAPABILITY.en.proof.value,
    proofLabel: HOME_CAPABILITY.en.proof.label,
    steps: HOME_CAPABILITY.en.steps.map((step) => ({ ...step })),
    scopeTitle: HOME_CAPABILITY.en.scope.title,
    scopeItems: [...HOME_CAPABILITY.en.scope.items],

    knowledgeTitle: HOME_KNOWLEDGE.en.title,
    knowledgeLead: HOME_KNOWLEDGE.en.lead,
    knowledgeCta: HOME_KNOWLEDGE.en.all.label,

    contactTitle: HOME_CONTACT.en.title,
    contactLead: HOME_CONTACT.en.lead,

    footerDescription:
      "Export compliance and international market development for Vietnamese manufacturers.",

    sectionOrder: [...HOME_SECTION_ORDER],
    sectionHidden: [],
  },
}

/* ------------------------------------------------------------------ */
/* Liên kết theo lĩnh vực — lấy từ menu dịch vụ, một nguồn duy nhất    */
/* ------------------------------------------------------------------ */

export type HomeAreaLink = {
  /** Nhãn chính của dòng liên kết. */
  label: string
  /** Mô tả bên phải, bỏ trống nếu không cần. */
  detail?: string
  href: string
  external?: boolean
}

/**
 * Liệt kê dịch vụ nổi bật của từng lĩnh vực. Lấy trực tiếp từ `SERVICE_GROUPS`
 * (nguồn của menu đầu trang) nên không thể có liên kết lỗi hoặc lệch nội dung.
 */
export function homeAreaLinks(locale: HomeLocale): {
  compliance: HomeAreaLink[]
  trade: HomeAreaLink[]
} {
  const groups = SERVICE_GROUPS[locale]
  const complianceGroup = groups.find((group) => group.id === "export-compliance")
  const tradeGroup = groups.find((group) => group.id === "trade")
  return {
    compliance: (complianceGroup?.markets ?? []).map((market) => {
      const link = market.links[0]
      return { label: market.name, detail: link.name, href: link.href }
    }),
    trade: (tradeGroup?.markets[0]?.links ?? []).map((link) => ({
      label: link.name,
      href: link.href,
      external: link.href.startsWith("http"),
    })),
  }
}

/** Cột liên kết footer cho trang chủ. */
export function homeFooterColumns(locale: HomeLocale): {
  title: string
  links: HomeAreaLink[]
}[] {
  const groups = SERVICE_GROUPS[locale]
  const compliance = groups.find((group) => group.id === "export-compliance")
  const development = groups.find((group) => group.id === "market-development")
  const trade = groups.find((group) => group.id === "trade")

  const complianceLinks = (compliance?.markets ?? []).flatMap((market) =>
    market.links.slice(0, 2).map((link) => ({ label: link.name, href: link.href })),
  )
  const developmentLinks = [
    ...(development?.markets.flatMap((market) => market.links) ?? []).map((link) => ({
      label: link.name,
      href: link.href,
      external: link.href.startsWith("http"),
    })),
    { label: locale === "en" ? "About Vexim Global" : "Giới thiệu Vexim Global", href: "/gioi-thieu" },
    { label: locale === "en" ? "Insights" : "Kiến thức xuất khẩu", href: "/blog" },
  ]
  const tradeLinks = (trade?.markets[0]?.links ?? []).map((link) => ({
    label: link.name,
    href: link.href,
    external: link.href.startsWith("http"),
  }))

  return [
    { title: compliance?.name ?? "", links: complianceLinks },
    { title: locale === "en" ? "Market development" : "Phát triển thị trường", links: developmentLinks },
    { title: trade?.name ?? "", links: tradeLinks },
  ]
}
