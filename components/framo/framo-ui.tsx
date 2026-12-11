"use client";

import { useEffect, useState, type ImgHTMLAttributes } from "react";
import { FRAMO_DEMO, FRAMO_MEDIA } from "./media";

export { FRAMO_DEMO, FRAMO_MEDIA };

/** Ảnh có fallback: nếu host chặn hotlink thì ẩn <img>, nền gradient sẵn hiện ra. */
export function FramoImg({
  src,
  alt,
  className,
  ...rest
}: ImgHTMLAttributes<HTMLImageElement>) {
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      decoding="async"
      onError={(e) => {
        e.currentTarget.style.display = "none";
      }}
      {...rest}
    />
  );
}

/** Quan sát các [data-reveal] trên trang, thêm class khi cuộn tới. */
export function useReveal() {
  useEffect(() => {
    const els = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-revealed"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -48px 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/** Mount một lần ở đầu trang để bật hiệu ứng reveal khi cuộn. */
export function RevealInit() {
  useReveal();
  return null;
}

export function Stars() {
  return (
    <span className="frm-intro__stars" aria-hidden="true">
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </span>
  );
}

function ArrowRight() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

const NAV_LINKS: Array<[string, string]> = [
  ["Services", "#services"],
  ["Industries", "#industries"],
  ["How it works", "#onboarding"],
  ["Pricing", "#pricing"],
  ["Reviews", "#reviews"],
  ["Blog", "#blog"],
];

export function FramoNav() {
  const [open, setOpen] = useState(false);
  return (
    <header className={`frm-nav${open ? " is-open" : ""}`}>
      <div className="frm-wrap frm-nav__inner">
        <a className="frm-logo" href="#top">
          <span className="frm-logo__mark" aria-hidden="true">
            F
          </span>
          Framo
        </a>
        <nav className="frm-nav__links" aria-label="Main">
          {NAV_LINKS.map(([label, href]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <div className="frm-nav__actions">
          <a className="frm-btn frm-btn--accent" href="#quote">
            Get a Quote
          </a>
          <button
            type="button"
            className="frm-nav__burger"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
      <div className="frm-nav__mobile">
        {NAV_LINKS.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <a className="frm-btn frm-btn--accent" href="#quote" onClick={() => setOpen(false)}>
          Get a Quote
        </a>
      </div>
    </header>
  );
}

/** Nav cho bản trang chủ Vexim (giao diện Framo, nội dung Vexim). */
export function VeximNav({ locale }: { locale: "vi" | "en" }) {
  const [open, setOpen] = useState(false);
  const links: Array<[string, string]> =
    locale === "vi"
      ? [
          ["Giải pháp", "#services"],
          ["Đối tượng", "#audiences"],
          ["Quy trình", "#onboarding"],
          ["Kiến thức", "#blog"],
          ["Liên hệ", "#contact"],
        ]
      : [
          ["Solutions", "#services"],
          ["Who it's for", "#audiences"],
          ["Process", "#onboarding"],
          ["Insights", "#blog"],
          ["Contact", "#contact"],
        ];
  const cta = locale === "vi" ? "Nhận tư vấn" : "Get a consultation";
  const langHref = locale === "vi" ? "/en" : "/";
  const langLabel = locale === "vi" ? "EN" : "VI";
  return (
    <header className={`frm-nav${open ? " is-open" : ""}`}>
      <div className="frm-wrap frm-nav__inner">
        <a className="frm-logo" href="#top" aria-label="Vexim Global">
          <img
            className="frm-nav__logo-img"
            src="/brand/logo-320.webp"
            alt="Vexim Global"
            width={320}
            height={205}
            decoding="async"
          />
        </a>
        <nav className="frm-nav__links" aria-label="Main">
          {links.map(([label, href]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <div className="frm-nav__actions">
          <a
            className="frm-nav__lang"
            href={langHref}
            hrefLang={locale === "vi" ? "en" : "vi"}
          >
            {langLabel}
          </a>
          <a className="frm-btn frm-btn--accent" href="#contact">
            {cta}
          </a>
          <button
            type="button"
            className="frm-nav__burger"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
      <div className="frm-nav__mobile">
        {links.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <a className="frm-btn frm-btn--accent" href="#contact" onClick={() => setOpen(false)}>
          {cta}
        </a>
      </div>
    </header>
  );
}

export type HeroSlide = {
  num: string;
  label: string;
  caseText: string;
  img: string;
  alt: string;
};

const HERO_SLIDES: HeroSlide[] = [
  {
    num: "01",
    label: "IT & Security",
    caseText:
      "Copperline Studios reached SOC 2 Type I in 11 weeks.",
    img: `${FRAMO_DEMO}/cp3-hero-team.webp`,
    alt: "Framo specialists at the long oak desks of the Austin office, by the tall windows",
  },
  {
    num: "02",
    label: "Finance & Accounting",
    caseText: "Fieldstone Labs now closes its books in 5 days, not 18.",
    img: `${FRAMO_DEMO}/cp3-hero-finance.webp`,
    alt: "A Framo finance lead going through the monthly report with a client's founder",
  },
  {
    num: "03",
    label: "HR & Payroll",
    caseText: "Northway Logistics took payroll errors to zero in two quarters.",
    img: `${FRAMO_DEMO}/cp3-hero-meeting.webp`,
    alt: "The people services team planning a payroll migration in the meeting room",
  },
];

export function FramoHero({ slides = HERO_SLIDES }: { slides?: HeroSlide[] }) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % slides.length);
    }, 5500);
    return () => window.clearInterval(id);
  }, [slides.length]);

  return (
    <section className="frm-hero" aria-label="Client results">
      {slides.map((slide, i) => (
        <div
          key={slide.num}
          className={`frm-hero__slide${i === active ? " is-active" : ""}`}
          aria-hidden={i !== active}
        >
          <FramoImg
            className="frm-hero__img"
            src={slide.img}
            alt={slide.alt}
            loading={i === 0 ? "eager" : "lazy"}
          />
          <div className="frm-hero__caption">
            <div className="frm-wrap frm-hero__caption-inner">
              <span className="frm-hero__num">{slide.num}</span>
              <span className="frm-hero__meta">
                <span className="frm-hero__label">{slide.label}</span>
                <span className="frm-hero__case">{slide.caseText}</span>
              </span>
            </div>
          </div>
        </div>
      ))}
      <div className="frm-hero__dots" role="tablist" aria-label="Slides">
        {slides.map((slide, i) => (
          <button
            key={slide.num}
            type="button"
            role="tab"
            aria-label={`Slide ${slide.num}: ${slide.label}`}
            aria-selected={i === active}
            className={`frm-hero__dot${i === active ? " is-active" : ""}`}
            onClick={() => setActive(i)}
          />
        ))}
      </div>
      <span className="frm-hero__scroll" aria-hidden="true">
        Scroll
      </span>
    </section>
  );
}

export type TabItem = {
  num: string;
  name: string;
  short: string;
  desc: string;
  points: string[];
  statNum: string;
  statText: string;
  img: string;
  alt: string;
  href: string;
};

export function ServiceTabs({ items }: { items: TabItem[] }) {
  const [active, setActive] = useState(0);
  const item = items[active];
  return (
    <div className="frm-tabs">
      <div className="frm-tabs__list" role="tablist" aria-label="Services">
        {items.map((it, i) => (
          <button
            key={it.num}
            type="button"
            role="tab"
            aria-selected={i === active}
            className={`frm-tabs__btn${i === active ? " is-active" : ""}`}
            onClick={() => setActive(i)}
          >
            <b>{it.name}</b>
            <span>{it.short}</span>
          </button>
        ))}
      </div>
      <div className="frm-tabs__panel" role="tabpanel" key={item.num}>
        <div className="frm-tabs__media">
          <FramoImg src={item.img} alt={item.alt} />
        </div>
        <div className="frm-tabs__body">
          <span className="frm-tabs__num">{item.num}</span>
          <h3>{item.name}</h3>
          <p className="frm-tabs__desc">{item.desc}</p>
          <ul className="frm-tabs__points">
            {item.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <p className="frm-tabs__stat">
            <b>{item.statNum}</b>
            {item.statText}
          </p>
          <a className="frm-link" href={item.href}>
            Explore the Service <ArrowRight />
          </a>
        </div>
      </div>
    </div>
  );
}

const PRICE_PLANS = [
  {
    name: "Essentials",
    forText: "Up to 25 people · two services",
    monthly: 1490,
    yearly: 1341,
    features: [
      "Any two services",
      "Monthly reporting pack",
      "Shared specialist team",
      "Onboarding in 14 days",
    ],
    cta: "Choose Essentials",
    hot: false,
  },
  {
    name: "Growth",
    forText: "Up to 150 people · four services",
    monthly: 3900,
    yearly: 3510,
    features: [
      "Any four services",
      "A dedicated lead",
      "Quarterly business review",
      "Multi-state payroll",
      "Help desk, 7am–7pm CT",
    ],
    cta: "Choose Growth",
    hot: true,
  },
  {
    name: "Enterprise",
    forText: "150+ people · all five services",
    monthly: null,
    yearly: null,
    features: [
      "All five services",
      "A contracted SLA",
      "SOC 2 evidence pack",
      "On-site days in Austin, Dallas, Houston",
    ],
    cta: "Talk to Sales",
    hot: false,
  },
];

const money = (n: number) => `$${n.toLocaleString("en-US")}`;

export function PricingBlock() {
  const [yearly, setYearly] = useState(false);
  return (
    <>
      <div className="frm-price__toggle" role="group" aria-label="Billing period">
        <button
          type="button"
          className={!yearly ? "is-active" : ""}
          aria-pressed={!yearly}
          onClick={() => setYearly(false)}
        >
          Monthly
        </button>
        <button
          type="button"
          className={yearly ? "is-active" : ""}
          aria-pressed={yearly}
          onClick={() => setYearly(true)}
        >
          Yearly <span className="frm-price__save">Save 10%</span>
        </button>
      </div>
      <div className="frm-price__grid">
        {PRICE_PLANS.map((plan) => {
          const price = yearly ? plan.yearly : plan.monthly;
          return (
            <div
              key={plan.name}
              className={`frm-price__card${plan.hot ? " frm-price__card--hot" : ""}`}
            >
              {plan.hot && <span className="frm-price__badge">Most Popular</span>}
              <h3>{plan.name}</h3>
              <p className="frm-price__for">{plan.forText}</p>
              <p className="frm-price__amount">
                <b>{price === null ? "Custom" : money(price)}</b>
                {price !== null && <span>/ month</span>}
              </p>
              <hr className="frm-price__rule" />
              <ul className="frm-price__list">
                {plan.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <a
                className={`frm-btn ${plan.hot ? "frm-btn--light" : "frm-btn--primary"}`}
                href="#quote"
              >
                {plan.cta}
              </a>
            </div>
          );
        })}
      </div>
    </>
  );
}
