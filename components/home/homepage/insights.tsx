import Link from "next/link"
import { ArrowRight } from "lucide-react"
import type { HomeLocale } from "@/lib/home-page-content"
import type { EditableHomeContent } from "@/lib/homepage-content-defaults"
import type { HomepageArticle } from "@/lib/homepage-articles"

/** Ảnh dự phòng khi bài chưa có ảnh riêng — chọn theo chủ đề xuất khẩu. */
const FALLBACK_IMAGES = [
  "/home/area-compliance-inspection.jpg",
  "/home/quality-lab.webp",
  "/home/area-trade-agriculture.jpg",
  "/home/area-digital-workspace.jpg",
]

/**
 * Kiến thức xuất khẩu: tối đa bốn bài đã xuất bản gần nhất, dạng lưới biên tập
 * (ảnh + ngày + tiêu đề), không khung card. Không có bài thì chỉ giữ tiêu đề
 * và liên kết để mục `#insights` luôn có đích.
 */
export function InsightsSection({
  locale,
  content,
  articles,
}: {
  locale: HomeLocale
  content: EditableHomeContent
  articles: HomepageArticle[]
}) {
  const items = articles.slice(0, 4)

  const formatDate = (value: string | null) => {
    if (!value) return null
    const date = new Date(value)
    if (Number.isNaN(date.getTime())) return null
    return date.toLocaleDateString(locale === "en" ? "en-GB" : "vi-VN", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  return (
    <section id="insights" className="vg-insights">
      <div className="ds-container">
        <header className="vg-insights-head" data-reveal>
          <div>
            <h2>{content.knowledgeTitle}</h2>
            <p>{content.knowledgeLead}</p>
          </div>
          <Link className="vg-text-cta" href="/blog">
            {content.knowledgeCta}
            <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
          </Link>
        </header>

        {items.length > 0 && (
          <ul className="vg-insights-grid">
            {items.map((article, index) => {
              const href = `/blog/${article.slug}`
              const date = formatDate(article.published_at)
              const image = article.featured_image || FALLBACK_IMAGES[index % FALLBACK_IMAGES.length]
              return (
                <li key={article.id} data-reveal>
                  <article>
                    <Link className="vg-insight-media" href={href} tabIndex={-1} aria-hidden="true">
                      <img src={image} alt="" loading="lazy" decoding="async" />
                    </Link>
                    {(date || article.category) && (
                      <p className="vg-insight-meta">
                        {date && <time dateTime={article.published_at ?? undefined}>{date}</time>}
                        {article.category && <span>{article.category}</span>}
                      </p>
                    )}
                    <h3>
                      <Link href={href}>{article.title}</Link>
                    </h3>
                    {article.excerpt && <p className="vg-insight-excerpt">{article.excerpt}</p>}
                  </article>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </section>
  )
}
