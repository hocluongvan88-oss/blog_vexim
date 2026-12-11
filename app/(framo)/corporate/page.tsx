import type { Metadata } from "next";
import { CorporateHome } from "@/components/framo/corporate-home";

/**
 * Clone giao diện `demo-corporate-3.html` (Framo — Corporate Services).
 * Nội dung, cấu trúc section và các số liệu bám theo trang gốc của Okler;
 * ảnh dùng hotlink từ trang preview gốc (xem chú thích trong framo.css).
 */
export const metadata: Metadata = {
  title: { absolute: "Corporate Services — Framo" },
  description:
    "Finance, payroll, IT and compliance for companies of 20 to 2,000 people — run by 210 specialists, live in 14 days.",
  alternates: { canonical: "/corporate" },
  openGraph: {
    type: "website",
    title: "Corporate Services — Framo",
    description:
      "One partner for the whole back office — finance, payroll, IT and compliance.",
    url: "/corporate",
  },
};

export default function CorporatePage() {
  return <CorporateHome />;
}
