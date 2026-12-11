import type React from "react";
import type { Metadata } from "next";
import "./framo.css";

/**
 * Layout cho nhóm route clone giao diện Framo (Okler) — trang tham khảo,
 * KHÔNG thuộc site Vexim thật:
 *
 *   `/corporate`  →  clone `demo-corporate-3.html` (Corporate Services — Framo)
 *
 * Nhóm route này có CSS riêng (`framo.css`, thuần CSS, không dùng Tailwind) để
 * không kéo ~180 KB CSS của `globals.css` và cũng không đụng tới `landing.css`.
 *
 * `robots: noindex` — đây là bản sao giao diện để tham khảo/đóng khung layout,
 * không nên được Google index trùng với nội dung thật của veximglobal.com.
 */
export const metadata: Metadata = {
  metadataBase: new URL("https://www.veximglobal.com/"),
  title: {
    default: "Corporate Services — Framo",
    template: "%s | Framo",
  },
  description:
    "One partner for the whole back office. Finance, payroll, IT and compliance for companies of 20 to 2,000 people.",
  robots: { index: false, follow: false },
};

export default function FramoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
