import { ArrowRight, ClipboardCheck, Factory, Globe2 } from "lucide-react"
import type { HomeLocale } from "@/lib/home-page-content"

const copy = {
  vi: {
    label: "Luồng kết nối giao thương trên Vexim Trade",
    nodes: [
      { title: "Nhà cung cấp", text: "Đăng hồ sơ nông sản theo quy cách ngành", icon: Factory },
      { title: "Vexim Trade", text: "Rà soát và xác minh hồ sơ từng bước", icon: ClipboardCheck },
      { title: "Người mua quốc tế", text: "Tìm sản phẩm và gửi yêu cầu báo giá", icon: Globe2 },
    ],
    caption: "Luồng từ hồ sơ nhà cung cấp đến yêu cầu báo giá của người mua.",
  },
  en: {
    label: "How Vexim Trade connects suppliers and buyers",
    nodes: [
      { title: "Supplier", text: "Create a product profile using category requirements", icon: Factory },
      { title: "Vexim Trade", text: "Review and verify profiles step by step", icon: ClipboardCheck },
      { title: "International buyer", text: "Find products and send a sourcing request", icon: Globe2 },
    ],
    caption: "From supplier profiles to buyer sourcing requests.",
  },
} as const

export function VeximTradeFlowDiagram({ locale }: { locale: HomeLocale }) {
  const t = copy[locale]
  return (
    <figure className="vc-trade-visual">
      <div className="vc-trade-flow" role="img" aria-label={t.label}>
        {t.nodes.map((node, index) => {
          const Icon = node.icon
          return (
            <div className="vc-trade-flow-part" key={node.title}>
              <div className="vc-trade-node">
                <span className="vc-trade-node-number">0{index + 1}</span>
                <span className="vc-trade-node-icon"><Icon aria-hidden="true" strokeWidth={1.7} /></span>
                <h3>{node.title}</h3>
                <p>{node.text}</p>
              </div>
              {index < t.nodes.length - 1 && <ArrowRight className="vc-trade-flow-arrow" aria-hidden="true" strokeWidth={1.7} />}
            </div>
          )
        })}
      </div>
      <figcaption className="vc-trade-flow-caption">{t.caption}</figcaption>
    </figure>
  )
}
