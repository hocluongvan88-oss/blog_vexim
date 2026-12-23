import {
  HOME_CAPABILITY,
  HOME_CLIENT_LOGOS,
  SERVICE_GROUPS,
  type HomeLocale,
} from "@/lib/home-page-content"

/**
 * Mô hình nội dung trang chủ (redesign 12/2026 theo brief chủ website) — nguồn
 * duy nhất cho ba nơi: frontend render, API quản trị và trang chỉnh sửa CRM.
 *
 * Quy tắc:
 * - Mọi trường thương mại đều có trong `EditableHomeContent`; component không
 *   hardcode copy thương mại, chỉ dùng fallback tập trung ở đây.
 * - Tương thích ngược: bản ghi CMS cũ vẫn đọc được — các trường cũ được GIỮ
 *   NGUYÊN TÊN và nạp lại nội dung mới (xem chú thích "Dùng lại trường cũ" ở
 *   từng nhóm). Trường mới phát sinh theo brief được bổ sung kèm giới hạn.
 * - Không số liệu thành tích, không đánh giá tự chế, không khẩu hiệu phóng đại.
 *   Bản VI và EN biên tập cùng nhau, không dịch máy.
 *
 * Hành trình trang (brief §5): hero → dịch vụ (01 FDA/GACC/Sourcing) →
 * Vietnam Sourcing → cách làm việc → giới thiệu → liên hệ → footer.
 */

export type HomeSectionId = "services" | "sourcing" | "approach" | "about" | "contact"

/** Thứ tự hiển thị các khối thân trang (hero và footer luôn cố định). */
export const HOME_SECTION_ORDER: HomeSectionId[] = [
  "services",
  "sourcing",
  "approach",
  "about",
  "contact",
]

export const HOME_SECTION_LABELS: Record<HomeLocale, Record<HomeSectionId, string>> = {
  vi: {
    services: "Dịch vụ",
    sourcing: "Tìm nguồn cung ứng",
    approach: "Cách làm việc",
    about: "Giới thiệu",
    contact: "Liên hệ",
  },
  en: {
    services: "Services",
    sourcing: "Vietnam Sourcing",
    approach: "How we work",
    about: "About",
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

  /* Khách hàng (dải logo thật trong khối Giới thiệu) */
  clientsLabel: string
  clients: HomeClientLogo[]

  /* Khối dịch vụ (brief §5C). Dùng lại trường cũ `areas*` / `area*`. */
  servicesTitle: string
  servicesIntro: string
  /* 01 — FDA & US Market Compliance (trước đây: lĩnh vực Tuân thủ xuất khẩu) */
  areaComplianceTitle: string
  areaComplianceText: string
  areaComplianceImage: string
  areaComplianceCtaLabel: string
  areaComplianceCtaHref: string
  serviceFdaItems: string[]
  /* 02 — GACC Registration (trước đây: lĩnh vực Website/SEO — tên trường cũ giữ nguyên) */
  areaDigitalTitle: string
  areaDigitalText: string
  areaDigitalImage: string
  areaDigitalCtaLabel: string
  areaDigitalCtaHref: string
  serviceGaccItems: string[]
  /* 03 — Vietnam Sourcing Assistance (trước đây: lĩnh vực Vexim Trade) */
  areaTradeTitle: string
  areaTradeText: string
  areaTradeImage: string
  areaTradeCtaLabel: string
  areaTradeCtaHref: string
  serviceSourcingItems: string[]

  /* Vietnam Sourcing (brief §5D). Dùng lại trường cũ `knowledge*`. */
  sourcingTitle: string
  sourcingLead: string
  sourcingCta: string
  sourcingImage: string
  sourcingSteps: HomeStep[]

  /* Cách làm việc (brief §5E). Dùng lại trường cũ `company*` + `steps`. */
  companyTitle: string
  companyLead: string
  steps: HomeStep[]

  /* Giới thiệu (brief §5F). Dùng lại trường cũ `companyImage`. */
  aboutTitle: string
  brandStatement: string
  aboutLead: string
  aboutImage: string
  aboutCta: string

  /* Liên hệ (brief §5G) */
  contactTitle: string
  contactLead: string
  contactPathBusinessTitle: string
  contactPathBusinessText: string
  contactPathBusinessCta: string
  contactPathBuyerTitle: string
  contactPathBuyerText: string
  contactPathBuyerCta: string

  /* Footer */
  footerDescription: string

  /* Trường cũ không còn hiển thị (giữ để không mất dữ liệu CMS đã lưu) */
  proofValue: string
  proofLabel: string
  scopeTitle: string
  scopeItems: string[]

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
  servicesTitle: 300,
  servicesIntro: 2000,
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
  sourcingTitle: 300,
  sourcingLead: 2000,
  sourcingCta: 160,
  sourcingImage: 300,
  companyTitle: 300,
  companyLead: 2000,
  aboutTitle: 300,
  brandStatement: 200,
  aboutLead: 2000,
  aboutImage: 300,
  aboutCta: 160,
  proofValue: 60,
  proofLabel: 300,
  scopeTitle: 200,
  contactTitle: 300,
  contactLead: 2000,
  contactPathBusinessTitle: 300,
  contactPathBusinessText: 600,
  contactPathBusinessCta: 160,
  contactPathBuyerTitle: 300,
  contactPathBuyerText: 600,
  contactPathBuyerCta: 160,
  footerDescription: 500,
}

/**
 * Ánh xạ trường cũ → trường mới. Bản ghi CMS trước redesign có các trường
 * phẳng cũ (`areasTitle`, `serviceTitle`, `knowledgeTitle`, `approachTitle`…);
 * đọc sang mô hình hiện tại vẫn giữ nguyên nội dung đã biên tập.
 */
const LEGACY_FIELD_ALIASES: Record<string, string[]> = {
  heroTitle: ["heroTitle"],
  heroLead: ["heroLead"],
  servicesTitle: ["servicesTitle", "areasTitle", "serviceTitle"],
  servicesIntro: ["servicesIntro", "areasIntro", "serviceIntro"],
  areaComplianceTitle: ["areaComplianceTitle"],
  areaComplianceText: ["areaComplianceText"],
  areaComplianceCtaLabel: ["areaComplianceCtaLabel"],
  areaComplianceCtaHref: ["areaComplianceCtaHref"],
  areaTradeTitle: ["areaTradeTitle", "tradeTitle"],
  areaTradeText: ["areaTradeText", "tradeText"],
  areaTradeCtaLabel: ["areaTradeCtaLabel"],
  areaTradeCtaHref: ["areaTradeCtaHref"],
  areaDigitalTitle: ["areaDigitalTitle"],
  areaDigitalText: ["areaDigitalText"],
  areaDigitalCtaLabel: ["areaDigitalCtaLabel"],
  areaDigitalCtaHref: ["areaDigitalCtaHref"],
  sourcingTitle: ["sourcingTitle", "knowledgeTitle"],
  sourcingLead: ["sourcingLead", "knowledgeLead"],
  sourcingCta: ["sourcingCta", "knowledgeCta"],
  companyTitle: ["companyTitle", "approachTitle"],
  companyLead: ["companyLead", "approachLead"],
  contactTitle: ["contactTitle"],
  contactLead: ["contactLead"],
}

const LONG_FIELDS = new Set([
  "heroLead",
  "servicesIntro",
  "areaComplianceText",
  "areaTradeText",
  "areaDigitalText",
  "sourcingLead",
  "companyLead",
  "aboutLead",
  "contactLead",
  "contactPathBusinessText",
  "contactPathBuyerText",
  "seoDescription",
])

const isHomeSectionId = (value: unknown): value is HomeSectionId =>
  typeof value === "string" && (HOME_SECTION_ORDER as string[]).includes(value)

/** Id khối cũ trong dữ liệu CMS → id hiện tại (khối không còn thì bỏ). */
const LEGACY_SECTION_ALIASES: Record<string, HomeSectionId | null> = {
  services: "services",
  sourcing: "sourcing",
  approach: "approach",
  about: "about",
  contact: "contact",
  areas: "services",
  company: "approach",
  clients: null,
  insights: null,
}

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

function readSteps(input: Record<string, unknown>, field: string, fallback: HomeStep[]): HomeStep[] {
  const value = input[field]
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
  const mapped = value
    .map((id) => (typeof id === "string" ? LEGACY_SECTION_ALIASES[id] : null))
    .filter((id): id is HomeSectionId => isHomeSectionId(id))
  const result: HomeSectionId[] = []
  for (const id of mapped) if (!result.includes(id)) result.push(id)
  // Khối mới trong mô hình hiện tại được chèn đúng vị trí tương đối của nó.
  for (const id of HOME_SECTION_ORDER) {
    if (result.includes(id)) continue
    const after = [...result]
      .reverse()
      .find((x) => HOME_SECTION_ORDER.indexOf(x) < HOME_SECTION_ORDER.indexOf(id))
    result.splice(after ? result.indexOf(after) + 1 : 0, 0, id)
  }
  return result
}

function readHidden(input: Record<string, unknown>): HomeSectionId[] {
  const value = input.sectionHidden
  if (!Array.isArray(value)) return []
  const hidden = value
    .map((id) => (typeof id === "string" ? LEGACY_SECTION_ALIASES[id] : null))
    .filter((id): id is HomeSectionId => isHomeSectionId(id))
  return HOME_SECTION_ORDER.filter((id) => hidden.includes(id))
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

    servicesTitle: readString(input, "servicesTitle", defaults.servicesTitle),
    servicesIntro: readString(input, "servicesIntro", defaults.servicesIntro),
    areaComplianceTitle: readString(input, "areaComplianceTitle", defaults.areaComplianceTitle),
    areaComplianceText: readString(input, "areaComplianceText", defaults.areaComplianceText),
    areaComplianceImage: readString(input, "areaComplianceImage", defaults.areaComplianceImage),
    areaComplianceCtaLabel: readString(input, "areaComplianceCtaLabel", defaults.areaComplianceCtaLabel),
    areaComplianceCtaHref: readString(input, "areaComplianceCtaHref", defaults.areaComplianceCtaHref),
    serviceFdaItems: readStringArray(input, "serviceFdaItems", defaults.serviceFdaItems, 8, 200),
    areaDigitalTitle: readString(input, "areaDigitalTitle", defaults.areaDigitalTitle),
    areaDigitalText: readString(input, "areaDigitalText", defaults.areaDigitalText),
    areaDigitalImage: readString(input, "areaDigitalImage", defaults.areaDigitalImage),
    areaDigitalCtaLabel: readString(input, "areaDigitalCtaLabel", defaults.areaDigitalCtaLabel),
    areaDigitalCtaHref: readString(input, "areaDigitalCtaHref", defaults.areaDigitalCtaHref),
    serviceGaccItems: readStringArray(input, "serviceGaccItems", defaults.serviceGaccItems, 8, 200),
    areaTradeTitle: readString(input, "areaTradeTitle", defaults.areaTradeTitle),
    areaTradeText: readString(input, "areaTradeText", defaults.areaTradeText),
    areaTradeImage: readString(input, "areaTradeImage", defaults.areaTradeImage),
    areaTradeCtaLabel: readString(input, "areaTradeCtaLabel", defaults.areaTradeCtaLabel),
    areaTradeCtaHref: readString(input, "areaTradeCtaHref", defaults.areaTradeCtaHref),
    serviceSourcingItems: readStringArray(input, "serviceSourcingItems", defaults.serviceSourcingItems, 8, 200),

    sourcingTitle: readString(input, "sourcingTitle", defaults.sourcingTitle),
    sourcingLead: readString(input, "sourcingLead", defaults.sourcingLead),
    sourcingCta: readString(input, "sourcingCta", defaults.sourcingCta),
    sourcingImage: readString(input, "sourcingImage", defaults.sourcingImage),
    sourcingSteps: readSteps(input, "sourcingSteps", defaults.sourcingSteps),

    companyTitle: readString(input, "companyTitle", defaults.companyTitle),
    companyLead: readString(input, "companyLead", defaults.companyLead),
    steps: readSteps(input, "steps", defaults.steps),

    aboutTitle: readString(input, "aboutTitle", defaults.aboutTitle),
    brandStatement: readString(input, "brandStatement", defaults.brandStatement),
    aboutLead: readString(input, "aboutLead", defaults.aboutLead),
    aboutImage: readString(input, "aboutImage", defaults.aboutImage),
    aboutCta: readString(input, "aboutCta", defaults.aboutCta),

    contactTitle: readString(input, "contactTitle", defaults.contactTitle),
    contactLead: readString(input, "contactLead", defaults.contactLead),
    contactPathBusinessTitle: readString(
      input,
      "contactPathBusinessTitle",
      defaults.contactPathBusinessTitle,
    ),
    contactPathBusinessText: readString(
      input,
      "contactPathBusinessText",
      defaults.contactPathBusinessText,
    ),
    contactPathBusinessCta: readString(
      input,
      "contactPathBusinessCta",
      defaults.contactPathBusinessCta,
    ),
    contactPathBuyerTitle: readString(input, "contactPathBuyerTitle", defaults.contactPathBuyerTitle),
    contactPathBuyerText: readString(input, "contactPathBuyerText", defaults.contactPathBuyerText),
    contactPathBuyerCta: readString(input, "contactPathBuyerCta", defaults.contactPathBuyerCta),

    footerDescription: readString(input, "footerDescription", defaults.footerDescription),

    proofValue: readString(input, "proofValue", defaults.proofValue),
    proofLabel: readString(input, "proofLabel", defaults.proofLabel),
    scopeTitle: readString(input, "scopeTitle", defaults.scopeTitle),
    scopeItems: readStringArray(input, "scopeItems", defaults.scopeItems, 12, 300),

    sectionOrder: readOrder(input),
    sectionHidden: readHidden(input),
  }
}

/* ------------------------------------------------------------------ */
/* Nội dung mặc định (fallback tập trung)                              */
/* ------------------------------------------------------------------ */

export const DEFAULT_HOME_CONTENT: Record<HomeLocale, EditableHomeContent> = {
  vi: {
    seoTitle: "Vexim Global | Tuân thủ xuất khẩu và tìm nguồn cung ứng Việt Nam",
    seoDescription:
      "Vexim Global hỗ trợ đăng ký FDA, GACC, MoCRA, US Agent và dịch vụ tìm nguồn cung ứng tại Việt Nam cho doanh nghiệp xuất khẩu và nhà mua quốc tế.",

    heroTitle: "Tuân thủ xuất khẩu và tìm nguồn cung ứng tại Việt Nam",
    heroLead:
      "Vexim hỗ trợ doanh nghiệp Việt Nam đáp ứng yêu cầu của thị trường nhập khẩu và giúp nhà mua quốc tế tìm kiếm, kết nối với nhà cung cấp phù hợp tại Việt Nam.",
    heroImage: "/home/hero-food-factory.jpg",
    heroPrimaryCta: "Xem dịch vụ",
    heroSecondaryCta: "Gửi yêu cầu tìm nguồn cung ứng",

    clientsLabel: "Doanh nghiệp đã làm việc cùng Vexim Global",
    clients: HOME_CLIENT_LOGOS.map((logo) => ({
      name: logo.name,
      src: logo.src,
      visible: true,
    })),

    servicesTitle: "Dịch vụ của chúng tôi",
    servicesIntro:
      "Ba nhóm dịch vụ cho doanh nghiệp Việt Nam và nhà mua quốc tế: tuân thủ tại thị trường nhập khẩu và kết nối cung ứng thực tế.",

    areaComplianceTitle: "FDA và tuân thủ thị trường Hoa Kỳ",
    areaComplianceText:
      "Hỗ trợ thực tế về quy định cho doanh nghiệp thực phẩm và mỹ phẩm Việt Nam chuẩn bị đưa hàng vào thị trường Hoa Kỳ. Phạm vi hồ sơ được thống nhất trước khi bắt đầu.",
    areaComplianceImage: "/home/area-compliance-inspection.jpg",
    areaComplianceCtaLabel: "Xem dịch vụ FDA",
    areaComplianceCtaHref: "/services/fda",
    serviceFdaItems: [
      "Đăng ký cơ sở thực phẩm FDA",
      "US Agent",
      "Hỗ trợ tuân thủ MoCRA",
      "Tư vấn quy định liên quan",
    ],

    areaDigitalTitle: "Đăng ký GACC",
    areaDigitalText:
      "Hỗ trợ đăng ký cho nhà sản xuất thực phẩm Việt Nam đáp ứng yêu cầu đăng ký cơ sở thực phẩm nước ngoài của Trung Quốc.",
    areaDigitalImage: "/home/area-trade-agriculture.jpg",
    areaDigitalCtaLabel: "Xem dịch vụ GACC",
    areaDigitalCtaHref: "/services/gacc",
    serviceGaccItems: [
      "Đánh giá điều kiện",
      "Chuẩn bị hồ sơ",
      "Hỗ trợ nộp đơn",
      "Theo dõi đăng ký",
    ],

    areaTradeTitle: "Hỗ trợ tìm nguồn cung ứng Việt Nam",
    areaTradeText:
      "Giúp nhà mua quốc tế tìm kiếm, đánh giá và kết nối với nhà sản xuất, nhà cung cấp phù hợp tại Việt Nam. Đây là hỗ trợ tìm nguồn có cấu trúc, không phải danh sách liên hệ bán sẵn.",
    areaTradeImage: "/home/sourcing-agriculture.jpg",
    areaTradeCtaLabel: "Tìm hiểu dịch vụ",
    areaTradeCtaHref: "/vietnam-sourcing",
    serviceSourcingItems: [
      "Tìm nhà cung cấp phù hợp",
      "Sàng lọc nhà cung cấp",
      "Đánh giá sản phẩm và năng lực",
      "Kết nối trực tiếp",
    ],

    sourcingTitle: "Tìm đúng nhà cung cấp tại Việt Nam",
    sourcingLead:
      "Tìm đúng đối tác sản xuất cần nhiều hơn một danh sách nhà cung cấp. Vexim giúp nhà mua hiểu thị trường cung ứng Việt Nam, xác định nhà cung cấp tiềm năng và thiết lập kết nối kinh doanh trực tiếp.",
    sourcingCta: "Gửi yêu cầu tìm nguồn cung ứng",
    sourcingImage: "/home/sourcing-packaging.jpg",
    sourcingSteps: [
      {
        title: "Yêu cầu của nhà mua",
        text: "Tìm hiểu quy cách sản phẩm, kỳ vọng chất lượng, giá mục tiêu và số lượng đặt hàng.",
      },
      {
        title: "Nghiên cứu nhà cung cấp",
        text: "Xác định nhà sản xuất và nhà cung cấp phù hợp với yêu cầu của nhà mua.",
      },
      {
        title: "Sàng lọc ban đầu",
        text: "Rà soát thông tin doanh nghiệp, năng lực sản xuất và tài liệu liên quan.",
      },
      {
        title: "Kết nối trực tiếp",
        text: "Giới thiệu nhà cung cấp phù hợp và hỗ trợ liên hệ ban đầu giữa hai bên.",
      },
    ],

    companyTitle: "Cách làm việc rõ ràng và thực tế",
    companyLead:
      "Bốn bước từ liên hệ đầu tiên đến triển khai và theo dõi. Phạm vi đầu việc được thống nhất trước khi bắt đầu.",
    steps: [
      {
        title: "Tư vấn ban đầu",
        text: "Trao đổi về sản phẩm, thị trường mục tiêu và yêu cầu hiện tại của doanh nghiệp.",
      },
      {
        title: "Đánh giá yêu cầu",
        text: "Rà soát thông tin cần thiết và xác nhận thủ tục áp dụng cho từng trường hợp.",
      },
      {
        title: "Đề xuất dịch vụ",
        text: "Thống nhất phạm vi công việc, kết quả bàn giao và tiến độ trước khi thực hiện.",
      },
      {
        title: "Triển khai & theo dõi",
        text: "Thực hiện công việc đã thống nhất và cập nhật tiến độ cho doanh nghiệp.",
      },
    ],

    aboutTitle: "Giới thiệu Vexim Global",
    brandStatement: "Kết nối Việt Nam với thị trường thế giới.",
    aboutLead:
      "Vexim Global là công ty có trụ sở tại Việt Nam, cung cấp tư vấn tuân thủ xuất khẩu và hỗ trợ tìm nguồn cung ứng cho doanh nghiệp hoạt động trên thị trường quốc tế. Chúng tôi làm việc cùng nhà sản xuất Việt Nam và nhà mua quốc tế để giải quyết các yêu cầu thương mại thực tế, tìm đối tác phù hợp và thiết lập kết nối kinh doanh xuyên biên giới. Cách làm việc của Vexim dựa trên minh bạch, triển khai thực tế và giao tiếp rõ ràng.",
    aboutImage: "/home/about-documents.jpg",
    aboutCta: "Tìm hiểu về Vexim",

    contactTitle: "Trao đổi về nhu cầu kinh doanh của bạn",
    contactLead:
      "Cho chúng tôi biết bạn đang cần gì, đội ngũ phù hợp sẽ liên hệ lại trong giờ làm việc.",
    contactPathBusinessTitle: "Bạn cần hỗ trợ FDA, GACC hoặc tuân thủ xuất khẩu?",
    contactPathBusinessText:
      "Dành cho nhà sản xuất và doanh nghiệp xuất khẩu Việt Nam chuẩn bị vào thị trường quốc tế.",
    contactPathBusinessCta: "Liên hệ đội ngũ Vexim",
    contactPathBuyerTitle: "Bạn đang tìm nhà sản xuất hoặc sản phẩm từ Việt Nam?",
    contactPathBuyerText:
      "Dành cho nhà mua quốc tế tìm thực phẩm và nông sản từ Việt Nam.",
    contactPathBuyerCta: "Gửi yêu cầu tìm nguồn cung ứng",

    footerDescription:
      "Tuân thủ xuất khẩu và hỗ trợ tìm nguồn cung ứng cho doanh nghiệp hoạt động trên thị trường quốc tế.",

    proofValue: HOME_CAPABILITY.vi.proof.value,
    proofLabel: HOME_CAPABILITY.vi.proof.label,
    scopeTitle: HOME_CAPABILITY.vi.scope.title,
    scopeItems: [...HOME_CAPABILITY.vi.scope.items],

    sectionOrder: [...HOME_SECTION_ORDER],
    sectionHidden: [],
  },
  en: {
    seoTitle: "Vexim Global | Export Compliance & Vietnam Sourcing Support",
    seoDescription:
      "Export compliance (FDA, GACC, MoCRA, US Agent) and Vietnam sourcing assistance for Vietnamese businesses and international buyers.",

    heroTitle: "Export Compliance & Sourcing Support in Vietnam",
    heroLead:
      "We support Vietnamese businesses with international market requirements and help global buyers identify and connect with suitable suppliers in Vietnam.",
    heroImage: "/home/hero-food-factory.jpg",
    heroPrimaryCta: "Explore Our Services",
    heroSecondaryCta: "Submit a Sourcing Request",

    clientsLabel: "Businesses that have worked with Vexim Global",
    clients: HOME_CLIENT_LOGOS.map((logo) => ({
      name: logo.name,
      src: logo.src,
      visible: true,
    })),

    servicesTitle: "Our Services",
    servicesIntro:
      "Three service lines for Vietnamese businesses and international buyers: market-entry compliance and practical sourcing connections.",

    areaComplianceTitle: "FDA & US Market Compliance",
    areaComplianceText:
      "Practical regulatory support for Vietnamese food and cosmetic businesses preparing to access the US market. The filing scope is agreed before work starts.",
    areaComplianceImage: "/home/area-compliance-inspection.jpg",
    areaComplianceCtaLabel: "View FDA services",
    areaComplianceCtaHref: "/services/fda",
    serviceFdaItems: [
      "FDA Food Facility Registration",
      "US Agent",
      "MoCRA compliance support",
      "Related regulatory consulting",
    ],

    areaDigitalTitle: "GACC Registration",
    areaDigitalText:
      "Registration support for Vietnamese food manufacturers seeking to meet China's overseas food establishment registration requirements.",
    areaDigitalImage: "/home/area-trade-agriculture.jpg",
    areaDigitalCtaLabel: "View GACC registration",
    areaDigitalCtaHref: "/services/gacc",
    serviceGaccItems: [
      "Eligibility assessment",
      "Documentation preparation",
      "Application support",
      "Registration follow-up",
    ],

    areaTradeTitle: "Vietnam Sourcing Assistance",
    areaTradeText:
      "Helping international buyers identify, assess and connect with suitable manufacturers and suppliers in Vietnam. Structured sourcing assistance, not a ready-made contact list.",
    areaTradeImage: "/home/sourcing-agriculture.jpg",
    areaTradeCtaLabel: "Explore sourcing support",
    areaTradeCtaHref: "/vietnam-sourcing",
    serviceSourcingItems: [
      "Supplier identification",
      "Supplier screening",
      "Product and capability assessment",
      "Direct introductions",
    ],

    sourcingTitle: "Find the Right Suppliers in Vietnam",
    sourcingLead:
      "Finding the right manufacturing partner requires more than a supplier list. Vexim helps buyers understand the Vietnamese supply market, identify potential suppliers and establish direct business connections.",
    sourcingCta: "Submit Your Sourcing Request",
    sourcingImage: "/home/sourcing-packaging.jpg",
    sourcingSteps: [
      {
        title: "Buyer Requirements",
        text: "Understand product specifications, quality expectations, target prices and order quantities.",
      },
      {
        title: "Supplier Research",
        text: "Identify manufacturers and suppliers matching the buyer's requirements.",
      },
      {
        title: "Initial Screening",
        text: "Review available company information, production capabilities and relevant documentation.",
      },
      {
        title: "Direct Introduction",
        text: "Introduce suitable suppliers to buyers and facilitate initial communication.",
      },
    ],

    companyTitle: "A Clear and Practical Approach",
    companyLead:
      "Four steps from first contact to delivery and follow-up. The scope of work is agreed before anything starts.",
    steps: [
      {
        title: "Initial Consultation",
        text: "Discuss your products, target markets and current requirements.",
      },
      {
        title: "Requirement Assessment",
        text: "Review the information needed and confirm the applicable procedures for each case.",
      },
      {
        title: "Service Proposal",
        text: "Confirm the scope of work, deliverables and timeline before starting.",
      },
      {
        title: "Implementation & Follow-up",
        text: "Carry out the agreed work and keep you updated through completion.",
      },
    ],

    aboutTitle: "About Vexim Global",
    brandStatement: "Connecting Vietnam to Global Markets.",
    aboutLead:
      "Vexim Global is a Vietnam-based company providing export compliance consulting and sourcing assistance to businesses operating in international markets. We work with Vietnamese manufacturers and international buyers to address practical trade requirements, identify suitable business partners and facilitate cross-border business connections. Our approach is built around transparency, practical execution and clear communication.",
    aboutImage: "/home/about-documents.jpg",
    aboutCta: "Learn More About Vexim",

    contactTitle: "Let's Discuss Your Business Requirements",
    contactLead:
      "Tell us what you are working on and the right team will follow up during business hours.",
    contactPathBusinessTitle: "Looking for FDA, GACC or export compliance support?",
    contactPathBusinessText:
      "For Vietnamese manufacturers and exporters preparing for international markets.",
    contactPathBusinessCta: "Contact Our Team",
    contactPathBuyerTitle: "Looking for manufacturers or products from Vietnam?",
    contactPathBuyerText:
      "For international buyers sourcing food and agricultural products from Vietnam.",
    contactPathBuyerCta: "Submit a Sourcing Request",

    footerDescription:
      "Export compliance and sourcing support for businesses operating across international markets.",

    proofValue: HOME_CAPABILITY.en.proof.value,
    proofLabel: HOME_CAPABILITY.en.proof.label,
    scopeTitle: HOME_CAPABILITY.en.scope.title,
    scopeItems: [...HOME_CAPABILITY.en.scope.items],

    sectionOrder: [...HOME_SECTION_ORDER],
    sectionHidden: [],
  },
}

/* ------------------------------------------------------------------ */
/* Liên kết footer — lấy từ menu dịch vụ, một nguồn duy nhất           */
/* ------------------------------------------------------------------ */

export type HomeAreaLink = {
  /** Nhãn chính của dòng liên kết. */
  label: string
  /** Mô tả bên phải, bỏ trống nếu không cần. */
  detail?: string
  href: string
  external?: boolean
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
    {
      label: locale === "en" ? "Vietnam Sourcing" : "Tìm nguồn cung ứng Việt Nam",
      href: locale === "en" ? "/en/vietnam-sourcing" : "/vietnam-sourcing",
    },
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
    {
      title: locale === "en" ? "Market development" : "Phát triển thị trường",
      links: developmentLinks,
    },
    { title: trade?.name ?? "", links: tradeLinks },
  ]
}
