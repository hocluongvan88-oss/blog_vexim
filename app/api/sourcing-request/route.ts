import { PUBLIC_EMAIL } from "@/lib/business-profile"
import { NextResponse } from "next/server"
import nodemailer from "nodemailer"
import {
  getConsultationCustomerHTML,
  getConsultationAdminHTML,
} from "@/lib/email-consultation"

/**
 * Yêu cầu tìm nguồn cung ứng (Vietnam Sourcing) — brief §6.
 *
 * Endpoint thật, dùng chung pipeline email với /api/consultation nhưng dành
 * cho nhà mua quốc tế: không ép định dạng số điện thoại Việt Nam, thu thập
 * thông tin sản phẩm/số lượng/chứng nhận phục vụ đối chiếu nhà cung cấp.
 * Không hứa hẹn kết quả đơn hàng trong mọi phản hồi.
 */

// Rate limiting: lưu IP và thời gian submit
const submissionTracker = new Map<string, number[]>()

function checkRateLimit(ip: string): boolean {
  const now = Date.now()
  const submissions = submissionTracker.get(ip) || []
  const recentSubmissions = submissions.filter((time) => now - time < 3600000)
  if (recentSubmissions.length >= 3) return false
  recentSubmissions.push(now)
  submissionTracker.set(ip, recentSubmissions)
  return true
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_REGEX = /^[0-9+()\-\s.]{5,25}$/

function clean(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : ""
}

export async function POST(request: Request) {
  try {
    const ip = request.headers.get("x-forwarded-for") || request.headers.get("x-real-ip") || "unknown"
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 },
      )
    }

    const body = await request.json()
    const honeypot = clean(body.honeypot, 100)
    if (honeypot) return NextResponse.json({ success: true })

    const name = clean(body.name, 100)
    const company = clean(body.company, 180)
    const email = clean(body.email, 254)
    const phone = clean(body.phone, 25)
    const country = clean(body.country, 100)
    const product = clean(body.product, 200)
    const specifications = clean(body.specifications, 1500)
    const quantity = clean(body.quantity, 200)
    const targetPrice = clean(body.targetPrice, 200)
    const certifications = clean(body.certifications, 300)
    const additional = clean(body.additional, 1500)

    if (!name || !company || !email || !country || !product) {
      return NextResponse.json(
        { error: "Please complete all required fields." },
        { status: 400 },
      )
    }
    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json({ error: "Please enter a valid business email." }, { status: 400 })
    }
    if (phone && !PHONE_REGEX.test(phone)) {
      return NextResponse.json({ error: "Please enter a valid phone number." }, { status: 400 })
    }

    if (!process.env.MAIL_USERNAME || !process.env.MAIL_PASSWORD) {
      console.error("[sourcing-request] Missing email credentials")
      return NextResponse.json(
        { error: "Online submission is currently unavailable. Please contact us by email or phone." },
        { status: 500 },
      )
    }

    const transporter = nodemailer.createTransport({
      host: process.env.MAIL_HOST || "smtp.zoho.com",
      port: Number.parseInt(process.env.MAIL_PORT || "587"),
      secure: false,
      auth: { user: process.env.MAIL_USERNAME, pass: process.env.MAIL_PASSWORD },
      tls: { rejectUnauthorized: false },
    })

    const description = [
      `Doanh nghiệp: ${company}`,
      `Quốc gia: ${country}`,
      specifications ? `Quy cách sản phẩm: ${specifications}` : "",
      quantity ? `Số lượng dự kiến: ${quantity}` : "",
      targetPrice ? `Giá mục tiêu: ${targetPrice}` : "",
      certifications ? `Chứng nhận yêu cầu: ${certifications}` : "",
      additional ? `Thông tin thêm: ${additional}` : "",
    ]
      .filter(Boolean)
      .join("\n")

    const consultationParams = {
      name,
      phone: phone || "Không cung cấp",
      email,
      serviceName: "Vietnam Sourcing — Yêu cầu tìm nguồn cung ứng",
      product,
      description,
    }

    await transporter.sendMail({
      from: `"${process.env.MAIL_FROM_NAME || "Vexim Global"}" <${process.env.MAIL_FROM_ADDRESS || process.env.MAIL_USERNAME}>`,
      to: email,
      replyTo: PUBLIC_EMAIL,
      subject: "Sourcing request received - Vexim Global",
      html: getConsultationCustomerHTML(consultationParams),
    })

    await transporter.sendMail({
      from: `"Vexim Website" <${process.env.MAIL_FROM_ADDRESS || process.env.MAIL_USERNAME}>`,
      to: process.env.ADMIN_EMAIL || process.env.MAIL_USERNAME,
      subject: `Yêu cầu tìm nguồn cung ứng mới: ${name} (${company})`,
      html: getConsultationAdminHTML(consultationParams),
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[sourcing-request] Error:", error)
    return NextResponse.json(
      { error: "Could not send your request. Please try again or contact us directly." },
      { status: 500 },
    )
  }
}
