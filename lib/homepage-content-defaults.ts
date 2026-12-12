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
  /** Content schema generation. Legacy drafts are ignored until explicitly re-saved in Admin. */
  homepageVersion: 2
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
    homepageVersion: 2,
    heroTitle: "Đưa sản phẩm Việt đến đúng thị trường, đúng cách.",
    heroLead: "Mỗi thị trường có yêu cầu riêng. Vexim giúp doanh nghiệp nhìn rõ việc cần chuẩn bị — từ tuân thủ xuất khẩu đến hiện diện trực tuyến và kết nối người mua quốc tế.",
    serviceTitle: "Một hành trình xuất khẩu. Ba điểm tựa.",
    serviceIntro: "Chọn đúng điều doanh nghiệp cần lúc này. Vexim cùng bạn đi tiếp từng bước, không áp một khuôn mẫu cho mọi sản phẩm.",
    tradeTitle: "Kết nối giao thương",
    tradeText: "Vexim Trade mở một điểm gặp gỡ trực tuyến giữa nhà cung cấp Việt Nam và người mua quốc tế.",
    approachTitle: "Bắt đầu từ câu hỏi của doanh nghiệp bạn.",
    approachLead: "Sản phẩm nào? Thị trường nào? Doanh nghiệp đang ở bước nào? Câu trả lời sẽ định hình lộ trình phù hợp — để thời gian và nguồn lực được tập trung vào đúng việc.\n\nTừ chuẩn bị hồ sơ đến cách người mua tìm thấy và tìm hiểu về doanh nghiệp, Vexim kết nối các mảnh ghép thành một hướng đi rõ ràng.",
    knowledgeTitle: "Góc nhìn cho chặng đường tiếp theo",
    knowledgeLead: "Những cập nhật về quy định, thị trường và phát triển kinh doanh quốc tế.",
    sections: {
      hero: section({
        eyebrow: "VEXIM GLOBAL · CÙNG DOANH NGHIỆP VIỆT VƯƠN RA THẾ GIỚI", title: "Đưa sản phẩm Việt đến đúng thị trường, đúng cách.",
        description: "Mỗi thị trường có yêu cầu riêng. Vexim giúp doanh nghiệp nhìn rõ việc cần chuẩn bị — từ tuân thủ xuất khẩu đến hiện diện trực tuyến và kết nối người mua quốc tế.",
        imageUrl: "/home/vexim-home-hero.jpg", imageAlt: "Cảng biển Việt Nam kết nối với các thị trường trên bản đồ thế giới",
        primaryLabel: "Tìm hướng đi phù hợp", primaryHref: "#services",
        secondaryLabel: "Bắt đầu cuộc trao đổi", secondaryHref: "#contact",
      }),
      values: section({
        eyebrow: "MỘT LỘ TRÌNH RÕ RÀNG", title: "Không phải đi một mình trên thị trường mới.",
        description: "", items: [
          { ...emptyItem("vi"), title: "Hiểu yêu cầu trước khi bắt đầu", description: "" },
          { ...emptyItem("vi"), title: "Chuẩn bị đúng với thị trường mục tiêu", description: "" },
          { ...emptyItem("vi"), title: "Tạo điểm chạm với người mua quốc tế", description: "" },
        ],
      }),
      about: section({
        eyebrow: "CÁCH VEXIM ĐỒNG HÀNH", title: "Mọi hành trình tốt đều bắt đầu bằng việc lắng nghe.",
        description: "Doanh nghiệp không cần thêm một lời hứa chung chung. Điều cần trước tiên là hiểu rõ sản phẩm, thị trường hướng đến và khoảng cách từ hiện tại đến mục tiêu.\n\nTừ đó, Vexim cùng doanh nghiệp xác định đầu việc phù hợp — có trọng tâm, minh bạch về phạm vi và gắn với nhu cầu thực tế.",
        imageUrl: "/home/vietnam-factory-exterior.webp", imageAlt: "Cơ sở sản xuất tại Việt Nam chuẩn bị hàng hóa cho xuất khẩu",
        primaryLabel: "Tìm hiểu về Vexim", primaryHref: "/gioi-thieu",
      }),
      pillars: section({
        eyebrow: "NHỮNG ĐIỂM TỰA CHO XUẤT KHẨU", title: "Chọn điểm bắt đầu. Vexim sẽ cùng bạn nối tiếp.",
        description: "", items: [
          { ...emptyItem("vi"), title: "Tuân thủ thị trường", description: "Làm rõ các yêu cầu về hồ sơ và đăng ký trước khi sản phẩm đi vào thị trường mục tiêu.", imageUrl: "/home/quality-lab.webp", imageAlt: "Chuyên gia kiểm tra mẫu sản phẩm trong phòng thí nghiệm", href: "/services/fda", ctaLabel: "Xem giải pháp tuân thủ", links: [{ label: "FDA Hoa Kỳ", href: "/services/fda" }, { label: "GACC Trung Quốc", href: "/services/gacc" }, { label: "MFDS Hàn Quốc", href: "/services/mfds" }, { label: "FSVP", href: "/services/fsvp" }, { label: "US Agent", href: "/services/us-agent" }, { label: "MoCRA", href: "/services/cosmetics/mocra-registration" }, { label: "Tuân thủ nhãn", href: "/services/fda-label-check" }] },
          { ...emptyItem("vi"), title: "Kết nối giao thương", description: "Đưa hồ sơ nhà cung cấp Việt Nam đến nơi người mua quốc tế có thể tìm hiểu và kết nối.", imageUrl: "/home/export/veximtrade-marketplace.webp", imageAlt: "Giao diện nền tảng Vexim Trade kết nối nhà cung cấp và người mua", href: "/services/export-sales", ctaLabel: "Khám phá Vexim Trade", features: ["Nền tảng B2B dành cho nhà cung cấp Việt Nam"] },
          { ...emptyItem("vi"), title: "Hiện diện số", description: "Xây dựng website và nội dung đa ngôn ngữ để doanh nghiệp trình bày năng lực với thị trường quốc tế.", imageUrl: "/home/catalog-device-800.webp", imageAlt: "Website doanh nghiệp xuất khẩu hiển thị trên thiết bị số", href: "#contact", ctaLabel: "Trao đổi về website", features: ["Website doanh nghiệp", "Website đa ngôn ngữ", "SEO quốc tế"] },
        ],
      }),
      clients: section({
        eyebrow: "DOANH NGHIỆP ĐÃ ĐỒNG HÀNH", title: "Một số doanh nghiệp đã làm việc cùng Vexim Global",
        description: "", items: clientLogos,
      }),
      expertise: section({
        eyebrow: "ĐI ĐÚNG TỪ ĐIỂM BẮT ĐẦU", title: "Cùng nhìn rõ thị trường trước khi chọn hướng đi.",
        description: "Không có một công thức chung cho mọi sản phẩm. Điều quan trọng là làm rõ yêu cầu và thứ tự ưu tiên trước khi bắt tay triển khai.",
        imageUrl: "/home/global-buyer.webp", imageAlt: "Nhà xuất khẩu chuẩn bị thông tin sản phẩm để trao đổi với đối tác quốc tế",
        items: [
          { ...emptyItem("vi"), title: "Làm rõ mục tiêu", description: "Sản phẩm, thị trường và mục tiêu kinh doanh cần được hiểu cùng một cách." },
          { ...emptyItem("vi"), title: "Thống nhất phạm vi", description: "Xác định đầu việc phù hợp với yêu cầu thực tế và nguồn lực của doanh nghiệp." },
          { ...emptyItem("vi"), title: "Triển khai có định hướng", description: "Bắt đầu từ những việc đã thống nhất và theo dõi bước tiếp theo." },
        ],
      }),
      projects: section({ eyebrow: "DỰ ÁN", title: "Dự án và hoạt động thực tế", description: "", items: [] }, false),
      process: section({
        eyebrow: "BẮT ĐẦU ĐƠN GIẢN", title: "Một cuộc trao đổi để mở ra bước tiếp theo.",
        description: "", items: [
          { ...emptyItem("vi"), title: "Chia sẻ điều doanh nghiệp đang cần", description: "Sản phẩm, thị trường mục tiêu và điều đang khiến bạn băn khoăn." },
          { ...emptyItem("vi"), title: "Cùng xác định hướng phù hợp", description: "Vexim trao đổi về yêu cầu, phạm vi và những bước nên ưu tiên." },
          { ...emptyItem("vi"), title: "Thống nhất cách triển khai", description: "Nếu phù hợp, hai bên làm rõ đầu việc và cùng bắt đầu." },
        ],
      }),
      testimonials: section({ eyebrow: "PHẢN HỒI KHÁCH HÀNG", title: "Phản hồi từ khách hàng", description: "", items: [] }, false),
      contact: section({
        eyebrow: "HÃY BẮT ĐẦU TỪ ĐIỀU DOANH NGHIỆP ĐANG CẦN", title: "Kể Vexim nghe về thị trường bạn đang hướng tới.",
        description: "Chia sẻ vài thông tin ban đầu. Đội ngũ Vexim sẽ liên hệ để cùng bạn làm rõ nhu cầu và hướng trao đổi phù hợp.",
        primaryLabel: "Gửi thông tin để bắt đầu", primaryHref: "#contact-form",
      }),
      knowledge: section({
        eyebrow: "GÓC NHÌN THỊ TRƯỜNG", title: "Hiểu thêm trước khi đi bước tiếp theo.",
        description: "Những cập nhật về quy định, thị trường và phát triển kinh doanh quốc tế.",
        primaryLabel: "Đọc thêm kiến thức", primaryHref: "/blog",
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
      seo: section({ eyebrow: "SEO", title: "Đưa sản phẩm Việt ra thị trường quốc tế | Vexim Global", description: "Vexim đồng hành cùng doanh nghiệp Việt về tuân thủ xuất khẩu, hiện diện số và kết nối giao thương quốc tế.", keywords: "xuất khẩu, FDA, GACC, MFDS, MoCRA, FSVP, website xuất khẩu, Vexim Global" }),
    },
  },
  en: {
    homepageVersion: 2,
    heroTitle: "Take Vietnamese products to the right markets, the right way.",
    heroLead: "Every market has its own requirements. Vexim helps you see what needs to happen next — from export compliance to online presence and buyer connections.",
    serviceTitle: "One export journey. Three ways forward.",
    serviceIntro: "Start where your business needs support today. We help connect the next steps to your real goals.",
    tradeTitle: "Build meaningful trade connections",
    tradeText: "Vexim Trade gives Vietnamese suppliers a digital meeting point with international buyers.",
    approachTitle: "Start with the questions your business has.",
    approachLead: "What product? Which market? What stage are you at? The answers shape a path that fits — so time and resources stay focused on the right work.\n\nFrom preparing documentation to being found and understood by buyers, Vexim brings the pieces together into a clearer way forward.",
    knowledgeTitle: "A little more clarity for the road ahead",
    knowledgeLead: "Updates and perspectives on regulation, markets and international business development.",
    sections: {
      hero: section({
        eyebrow: "VEXIM GLOBAL · WITH VIETNAMESE BUSINESSES, BEYOND BORDERS", title: "Take Vietnamese products to the right markets, the right way.",
        description: "Every market has its own requirements. Vexim helps you see what needs to happen next — from export compliance to online presence and buyer connections.",
        imageUrl: "/home/vexim-home-hero.jpg", imageAlt: "Vietnamese port connected to markets around the world",
        primaryLabel: "Find your next step", primaryHref: "#services",
        secondaryLabel: "Start a conversation", secondaryHref: "#contact",
      }),
      values: section({
        eyebrow: "A CLEARER WAY FORWARD", title: "You don't have to navigate a new market alone.", description: "", items: [
          { ...emptyItem("en"), title: "Understand the requirements first", description: "" },
          { ...emptyItem("en"), title: "Prepare for your chosen market", description: "" },
          { ...emptyItem("en"), title: "Create meaningful buyer touchpoints", description: "" },
        ],
      }),
      about: section({
        eyebrow: "HOW VEXIM WORKS WITH YOU", title: "Every good journey begins by listening.",
        description: "Businesses don't need another broad promise. First, they need clarity about their product, target market and the distance between where they are and where they want to be.\n\nTogether, we identify the right work to focus on — with a clear scope and a practical connection to your needs.",
        imageUrl: "/home/vietnam-factory-exterior.webp", imageAlt: "A Vietnamese production facility preparing goods for export",
        primaryLabel: "Learn about Vexim", primaryHref: "/gioi-thieu",
      }),
      pillars: section({
        eyebrow: "THREE WAYS TO MOVE FORWARD", title: "Choose a starting point. We'll help connect the next steps.", description: "", items: [
          { ...emptyItem("en"), title: "Market compliance", description: "Clarify documentation and registration requirements before entering a target market.", imageUrl: "/home/quality-lab.webp", imageAlt: "A specialist reviewing a product sample in a laboratory", href: "/services/fda", ctaLabel: "Explore compliance support", links: [{ label: "US FDA", href: "/services/fda" }, { label: "China GACC", href: "/services/gacc" }, { label: "South Korea MFDS", href: "/services/mfds" }, { label: "FSVP", href: "/services/fsvp" }, { label: "US Agent", href: "/services/us-agent" }, { label: "MoCRA", href: "/services/cosmetics/mocra-registration" }, { label: "Product labelling", href: "/services/fda-label-check" }] },
          { ...emptyItem("en"), title: "Trade connections", description: "Bring Vietnamese supplier profiles to a place where international buyers can explore and connect.", imageUrl: "/home/export/veximtrade-marketplace.webp", imageAlt: "Vexim Trade marketplace connecting suppliers and buyers", href: "/services/export-sales", ctaLabel: "Discover Vexim Trade", features: ["A B2B platform for Vietnamese suppliers"] },
          { ...emptyItem("en"), title: "Digital presence", description: "Build multilingual websites and content that help international audiences understand your business.", imageUrl: "/home/catalog-device-800.webp", imageAlt: "An export business website shown across digital devices", href: "#contact", ctaLabel: "Discuss your website", features: ["Business websites", "Multilingual websites", "International SEO"] },
        ],
      }),
      clients: section({ eyebrow: "BUSINESSES WE HAVE WORKED WITH", title: "Businesses that have worked with Vexim Global", description: "", items: clientLogos }),
      expertise: section({
        eyebrow: "START WITH THE RIGHT QUESTIONS", title: "Understand the market before choosing the route.",
        description: "There is no single formula for every product. The first step is to clarify the requirements and priorities before moving into delivery.",
        imageUrl: "/home/global-buyer.webp", imageAlt: "An exporter preparing product information for an international buyer conversation",
        items: [
          { ...emptyItem("en"), title: "Clarify the goal", description: "Bring the product, target market and business objective into focus." },
          { ...emptyItem("en"), title: "Agree on the scope", description: "Identify work that fits the actual requirements and available resources." },
          { ...emptyItem("en"), title: "Move with direction", description: "Start with the agreed priorities and understand what comes next." },
        ],
      }),
      projects: section({ eyebrow: "PROJECTS", title: "Projects and practical work", description: "", items: [] }, false),
      process: section({
        eyebrow: "A SIMPLE FIRST STEP", title: "One conversation can make the next move clearer.", description: "", items: [
          { ...emptyItem("en"), title: "Share what your business needs", description: "Your product, target market and the questions on your mind." },
          { ...emptyItem("en"), title: "Explore a suitable direction", description: "Discuss requirements, scope and which steps deserve priority." },
          { ...emptyItem("en"), title: "Agree how to move forward", description: "If it is a fit, clarify the work and begin together." },
        ],
      }),
      testimonials: section({ eyebrow: "CLIENT FEEDBACK", title: "Feedback from clients", description: "", items: [] }, false),
      contact: section({
        eyebrow: "START WITH WHAT YOUR BUSINESS NEEDS", title: "Tell us about the market you're working toward.",
        description: "Share a few details to get started. The Vexim team will be in touch to understand your needs and find a useful way to talk them through.",
        primaryLabel: "Send an enquiry", primaryHref: "#contact-form",
      }),
      knowledge: section({ eyebrow: "MARKET PERSPECTIVES", title: "A little more clarity for the road ahead.", description: "Updates and perspectives on regulation, markets and international business development.", primaryLabel: "Explore the insights", primaryHref: "/blog" }),
      footer: section({
        eyebrow: "VEXIM GLOBAL", title: "", description: "Export compliance and international market development solutions for Vietnamese businesses.",
        items: [
          { ...emptyItem("en"), title: "Email", description: PUBLIC_EMAIL },
          { ...emptyItem("en"), title: "Phone", description: VEXIM_PHONE_DISPLAY },
          { ...emptyItem("en"), title: "Address", description: `${ADDRESS.streetAddress}, ${ADDRESS.addressLocality}` },
          { ...emptyItem("en"), title: "Office hours", description: "Mon - Fri: 8:00 - 18:00; Sat: 8:00 - 12:00" },
        ],
      }),
      seo: section({ eyebrow: "SEO", title: "Take Vietnamese Products to Global Markets | Vexim Global", description: "Vexim supports Vietnamese businesses with export compliance, digital presence and international trade connections — one clear step at a time.", keywords: "export, FDA, GACC, MFDS, MoCRA, FSVP, export website, Vexim Global" }),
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
