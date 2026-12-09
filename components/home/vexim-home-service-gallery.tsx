"use client"

import { useCallback, useEffect, useRef, useState } from "react"

type ServiceCard = {
  pillar: string
  name: string
  summary: string
  image: string
  alt: string
  href: string
}

export function VeximHomeServiceGallery({
  cards,
  locale,
}: {
  cards: readonly ServiceCard[]
  locale: "vi" | "en"
}) {
  const track = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const updateActive = useCallback(() => {
    const node = track.current
    if (!node) return
    const slides = Array.from(node.querySelectorAll<HTMLElement>("[data-vc-slide]"))
    const center = node.getBoundingClientRect().left + node.clientWidth / 2
    let nearest = 0
    let nearestDistance = Number.POSITIVE_INFINITY
    slides.forEach((slide, index) => {
      const slideCenter = slide.getBoundingClientRect().left + slide.clientWidth / 2
      const distance = Math.abs(center - slideCenter)
      if (distance < nearestDistance) {
        nearest = index
        nearestDistance = distance
      }
    })
    setActive(nearest)
  }, [])

  useEffect(() => {
    const node = track.current
    if (!node) return
    node.addEventListener("scroll", updateActive, { passive: true })
    window.addEventListener("resize", updateActive)
    updateActive()
    return () => {
      node.removeEventListener("scroll", updateActive)
      window.removeEventListener("resize", updateActive)
    }
  }, [updateActive])

  const goTo = (index: number) => {
    const target = track.current?.querySelectorAll<HTMLElement>("[data-vc-slide]")[index]
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    target?.scrollIntoView({ behavior: reduceMotion ? "instant" : "smooth", block: "nearest", inline: "center" })
  }

  return (
    <>
      <div className="vc-service-track" ref={track} aria-label={locale === "en" ? "Export services" : "Dịch vụ xuất khẩu"}>
        {cards.map((service) => (
          <article className="vc-service-card" data-vc-slide key={service.name}>
            <img src={service.image} alt={service.alt} loading="lazy" decoding="async" />
            <a className="vc-service-overlay" href={service.href} aria-label={`${service.name} — ${locale === "en" ? "view service" : "xem dịch vụ"}`}>
              <div className="vc-service-panel">
                <p className="vc-service-pillar">{service.pillar}</p>
                <h3>{service.name}</h3>
                <p>{service.summary}</p>
                <span className="vc-card-link">{locale === "en" ? "View service" : "Xem dịch vụ"}<span aria-hidden="true">↗</span></span>
              </div>
            </a>
          </article>
        ))}
      </div>
      <div className="vc-service-dots" role="group" aria-label={locale === "en" ? "Choose a service" : "Chọn dịch vụ"}>
        {cards.map((service, index) => (
          <button type="button" key={service.name} aria-label={`${index + 1}. ${service.name}`} aria-current={active === index ? "true" : undefined} className={active === index ? "is-active" : undefined} onClick={() => goTo(index)} />
        ))}
      </div>
    </>
  )
}
