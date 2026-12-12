"use client"

import { useEffect } from "react"

/**
 * Kích hoạt hiệu ứng xuất hiện khi cuộn cho các khối đánh dấu `data-reveal`.
 *
 * Lớp ẩn chỉ được thêm sau khi JavaScript chạy (`.vg-js` trên <html>), nên nếu
 * JS lỗi hoặc bị chặn, nội dung vẫn hiển thị bình thường. Người dùng bật
 * "giảm chuyển động" không nhận hiệu ứng nào cả.
 */
export function RevealManager() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const root = document.documentElement
    root.classList.add("vg-js")

    const items = document.querySelectorAll<HTMLElement>("[data-reveal]")
    if (items.length === 0 || !("IntersectionObserver" in window)) {
      root.classList.remove("vg-js")
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("vg-in")
            observer.unobserve(entry.target)
          }
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.12 },
    )
    items.forEach((item) => observer.observe(item))

    return () => {
      observer.disconnect()
      root.classList.remove("vg-js")
    }
  }, [])

  return null
}
