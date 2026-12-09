import { HOME_CAPABILITY, HOME_HERO, HOME_KNOWLEDGE, HOME_TRADE, type HomeLocale } from "@/lib/home-page-content"

export type EditableHomeContent = {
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
}

export const HOME_CONTENT_FIELDS: (keyof EditableHomeContent)[] = [
  "heroTitle", "heroLead", "serviceTitle", "serviceIntro", "tradeTitle",
  "tradeText", "approachTitle", "approachLead", "knowledgeTitle", "knowledgeLead",
]

export const DEFAULT_HOME_CONTENT: Record<HomeLocale, EditableHomeContent> = {
  vi: {
    heroTitle: HOME_HERO.vi.h1,
    heroLead: HOME_HERO.vi.lead,
    serviceTitle: "Giải pháp theo thị trường và nhu cầu xuất khẩu",
    serviceIntro: "Bắt đầu từ thị trường bạn dự định tiếp cận. Mỗi dịch vụ có trang riêng mô tả phạm vi, hồ sơ cần chuẩn bị và quy trình thực hiện.",
    tradeTitle: HOME_TRADE.vi.title,
    tradeText: HOME_TRADE.vi.text,
    approachTitle: "Từng bước từ yêu cầu đến bàn giao",
    approachLead: HOME_CAPABILITY.vi.lead,
    knowledgeTitle: HOME_KNOWLEDGE.vi.title,
    knowledgeLead: HOME_KNOWLEDGE.vi.lead,
  },
  en: {
    heroTitle: HOME_HERO.en.h1,
    heroLead: HOME_HERO.en.lead,
    serviceTitle: "Support by destination market and export need",
    serviceIntro: "Start with the market you plan to enter. Each service page explains its scope, required documents and process.",
    tradeTitle: HOME_TRADE.en.title,
    tradeText: HOME_TRADE.en.text,
    approachTitle: "From requirements to handover, step by step",
    approachLead: HOME_CAPABILITY.en.lead,
    knowledgeTitle: HOME_KNOWLEDGE.en.title,
    knowledgeLead: HOME_KNOWLEDGE.en.lead,
  },
}
