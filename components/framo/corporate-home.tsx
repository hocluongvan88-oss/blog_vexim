import type React from "react";
import {
  FramoHero,
  FramoImg,
  FramoNav,
  PricingBlock,
  RevealInit,
  ServiceTabs,
  Stars,
  type TabItem,
} from "./framo-ui";
import { FRAMO_DEMO, FRAMO_MEDIA } from "./media";

/* ------------------------------------------------------------------ data */

const QUICK_SERVICES: Array<{
  icon: React.ReactNode;
  name: string;
  desc: string;
}> = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" />
        <path d="M3 5v14a2 2 0 0 0 2 2h16v-5" />
        <path d="M18 12a2 2 0 0 0 0 4h4v-4Z" />
      </svg>
    ),
    name: "Finance & Accounting",
    desc: "Books, close, FP&A and a fractional CFO.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    name: "HR & Payroll",
    desc: "Payroll in 50 states, benefits, HR advice.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1Z" />
      </svg>
    ),
    name: "IT & Security",
    desc: "Managed IT, devices and SOC 2 readiness.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
        <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
        <path d="M7 21h10" />
        <path d="M12 3v18" />
        <path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" />
      </svg>
    ),
    name: "Legal & Compliance",
    desc: "Entities, contracts and annual filings.",
  },
];

const TABS: TabItem[] = [
  {
    num: "01",
    name: "Finance & Accounting",
    short: "Books, close, FP&A, CFO",
    desc: "Daily bookkeeping, a month-end close you can set a clock by, board-ready reporting — and a fractional CFO when the questions get bigger.",
    points: [
      "Month-end close in 5 business days",
      "FP&A and 13-week cash forecasts",
      "Fractional CFO from 4 days a month",
    ],
    statNum: "5 days",
    statText: "average month-end close",
    img: `${FRAMO_DEMO}/cp3-svc-finance.webp`,
    alt: "A finance lead walking a client's founder through the monthly board pack",
    href: "#quote",
  },
  {
    num: "02",
    name: "HR & Payroll",
    short: "Payroll, benefits, HR advice",
    desc: "Payroll that runs on time in every state you hire in, benefits your team understands, and HR advice from people who have seen your question before.",
    points: [
      "Multi-state payroll and tax filings",
      "Benefits enrollment and renewals",
      "Handbooks, onboarding and HR advice",
    ],
    statNum: "50 states",
    statText: "payroll and tax filings",
    img: `${FRAMO_DEMO}/cp3-svc-people.webp`,
    alt: "The people services team at their weekly table review",
    href: "#quote",
  },
  {
    num: "03",
    name: "IT & Security",
    short: "Devices, help desk, SOC 2",
    desc: "Laptops that arrive ready on day one, a help desk that answers in minutes, and the policies and evidence your customers' security reviews ask for.",
    points: [
      "Device setup and management",
      "Help desk, 7am–7pm CT",
      "SOC 2 readiness and audit support",
    ],
    statNum: "11 weeks",
    statText: "to SOC 2 Type I for Copperline Studios",
    img: `${FRAMO_DEMO}/cp3-svc-it.webp`,
    alt: "An IT specialist preparing a client's new laptops in the Austin office",
    href: "#quote",
  },
  {
    num: "04",
    name: "Legal & Compliance",
    short: "Entities, contracts, filings",
    desc: "Entity formation, contract reviews, a registered agent in every state and an annual-filings calendar that never slips.",
    points: [
      "Formation and registered agent",
      "Contract templates and reviews",
      "Annual reports and state filings",
    ],
    statNum: "1,800+",
    statText: "companies kept in good standing",
    img: `${FRAMO_DEMO}/cp3-svc-legal.webp`,
    alt: "A compliance specialist going through a client's annual filings calendar",
    href: "#quote",
  },
  {
    num: "05",
    name: "Workplace & Procurement",
    short: "Offices, vendors, purchasing",
    desc: "A new office or new hires in a new city: we find the space, set it up, negotiate the vendors and keep the purchasing tidy.",
    points: [
      "Office setup and moves",
      "Vendor negotiation and contracts",
      "Purchasing and spend control",
    ],
    statNum: "12%",
    statText: "average saving on renegotiated vendors (client-reported, 2024–2026)",
    img: `${FRAMO_DEMO}/cp3-svc-workplace.webp`,
    alt: "Two workplace specialists setting up a client's newly furnished office floor",
    href: "#quote",
  },
];

const CMP_BAD = [
  "Five contracts and five renewal dates",
  "Nobody sees the whole picture",
  "You reconcile payroll against the books",
  "Security questions bounce between vendors",
  "Months to switch anything",
];
const CMP_GOOD = [
  "One contract, one monthly invoice",
  "One lead who knows every part",
  "Payroll and books reconciled for you",
  "One SOC 2 evidence pack",
  "Live in 14 days",
];
const CMP_STATS: Array<[string, string]> = [
  ["1,800+", "client companies"],
  ["96%", "renew every year"],
  ["210", "specialists in-house"],
  ["14 days", "average onboarding"],
];

const INDUSTRIES = [
  {
    range: "20–50 people",
    name: "Startups",
    desc: "Clean books, payroll and laptops from your first hire.",
    plan: "Plan: Essentials",
    img: `${FRAMO_DEMO}/cp3-size-startups.webp`,
    alt: "A founder and her first two hires going through payroll setup",
  },
  {
    range: "50–150 people",
    name: "Growing Teams",
    desc: "A dedicated lead as new departments appear.",
    plan: "Plan: Growth",
    img: `${FRAMO_DEMO}/cp3-size-growing.webp`,
    alt: "A growing team reviewing its first quarterly report with its Framo lead",
  },
  {
    range: "150–500 people",
    name: "Mid-Market",
    desc: "Multi-state payroll, audits and SOC 2.",
    plan: "Plan: Growth or Enterprise",
    img: `${FRAMO_DEMO}/cp3-size-midmarket.webp`,
    alt: "A mid-market client's managers at an all-hands on the new benefits plan",
  },
  {
    range: "500–2,000 people",
    name: "Enterprise",
    desc: "Every service under one contracted SLA.",
    plan: "Plan: Enterprise",
    img: `${FRAMO_DEMO}/cp3-size-enterprise.webp`,
    alt: "The lit entrance of an enterprise client's headquarters at dusk",
  },
];

const STEPS = [
  {
    num: "01",
    when: "Day 1",
    name: "Talk",
    desc: "A 30-minute call about how your back office runs today — and what keeps you up at night.",
  },
  {
    num: "02",
    when: "Days 2–5",
    name: "Plan",
    desc: "A written plan, a fixed monthly price and the name of the lead who will run it.",
  },
  {
    num: "03",
    when: "Days 6–14",
    name: "Onboard",
    desc: "Systems, data, devices and people moved over — without a missed payroll.",
  },
  {
    num: "04",
    when: "Every month",
    name: "Run",
    desc: "Monthly reporting, and a review with your lead every quarter.",
  },
];

const REVIEWS = [
  {
    quote:
      "We used to close the books in 18 days and argue about the numbers for another week. Now the close takes five, and the board pack is ready before I ask.",
    result: "Month-end close: 18 → 5 days",
    avatar: `${FRAMO_MEDIA}/avatars/avatar-12-sm.webp`,
    name: "Kate Rowland",
    role: "CFO, Fieldstone Labs",
  },
  {
    quote:
      "Payroll across six states was our most stressful week of the month. Two quarters after moving to Framo, the error count is zero.",
    result: "Payroll errors: zero in two quarters",
    avatar: `${FRAMO_MEDIA}/avatars/avatar-15-sm.webp`,
    name: "Ryan Holt",
    role: "COO, Northway Logistics",
  },
  {
    quote:
      "Our first enterprise customer asked for SOC 2. Framo had the policies, the devices and the evidence in place, and we passed Type I in eleven weeks.",
    result: "SOC 2 Type I in 11 weeks",
    avatar: `${FRAMO_MEDIA}/avatars/avatar-16-sm.webp`,
    name: "Megan Shaw",
    role: "Founder, Copperline Studios",
  },
  {
    quote:
      "Opening in Dallas meant a new entity, a new payroll state and a new office network. One call, one plan, and the doors opened on schedule.",
    result: "Dallas office live in 14 days",
    avatar: `${FRAMO_MEDIA}/avatars/avatar-01-sm.webp`,
    name: "Nathan Pierce",
    role: "Managing Partner, Halverson & Price",
  },
];

const POSTS = [
  {
    cat: "Finance",
    read: "6 min read",
    title: "What a five-day month-end close actually takes",
    img: `${FRAMO_DEMO}/cp3-post-close.webp`,
    alt: "A laptop open on the month-end reporting pack beside a coffee",
  },
  {
    cat: "HR & Payroll",
    read: "5 min read",
    title: "Hiring in a new state: the payroll checklist",
    img: `${FRAMO_DEMO}/cp3-post-new-state.webp`,
    alt: "A newly hired team at lunch in their first week",
  },
  {
    cat: "IT & Security",
    read: "7 min read",
    title: "SOC 2 Type I in a quarter: a realistic timeline",
    img: `${FRAMO_DEMO}/cp3-post-soc2.webp`,
    alt: "A security review mapped out on the whiteboard",
  },
];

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

const TICK_TEXT = "Finance · People · IT · Compliance — since 2006";

function Ticker() {
  const half = (
    <>
      {Array.from({ length: 4 }, (_, i) => (
        <span className="frm-ticker__item" key={i}>
          {TICK_TEXT}
        </span>
      ))}
    </>
  );
  return (
    <div className="frm-ticker" aria-hidden="true">
      <div className="frm-ticker__track">
        {half}
        {half}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- page */

export function CorporateHome() {
  return (
    <div className="frm-page" id="top">
      <RevealInit />
      <FramoNav />
      <FramoHero />
      <Ticker />

      {/* ---------------------------------------------------------- intro */}
      <section className="frm-intro frm-wrap">
        <span className="frm-intro__eyebrow" data-reveal>
          Corporate services for 1,800+ companies
        </span>
        <h1 data-reveal>
          One partner for the whole back office.
        </h1>
        <p className="frm-intro__sub" data-reveal>
          Finance, payroll, IT and compliance for companies of 20 to 2,000
          people — run by 210 specialists, <strong>live in 14 days</strong>.
        </p>
        <div className="frm-intro__actions" data-reveal>
          <a className="frm-btn frm-btn--primary" href="#quote">
            Get a Quote
          </a>
          <a className="frm-btn frm-btn--ghost" href="#pricing">
            See Plans
          </a>
        </div>
        <p className="frm-intro__rating" data-reveal>
          <Stars />
          <span>
            <strong>4.9</strong> out of 5 from 2,300 reviews
          </span>
        </p>
      </section>

      {/* ------------------------------------------------- quick services */}
      <section className="frm-qs frm-wrap" aria-label="Services overview">
        <div className="frm-qs__grid">
          {QUICK_SERVICES.map((s) => (
            <a
              key={s.name}
              className="frm-qs__card"
              href="#services"
              data-reveal
            >
              <span className="frm-qs__icon">{s.icon}</span>
              <h3>{s.name}</h3>
              <p>{s.desc}</p>
              <span className="frm-link">
                Explore <ArrowRight />
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* ----------------------------------------------------------- about */}
      <section className="frm-section frm-section--sand">
        <div className="frm-wrap frm-about">
          <div className="frm-about__media" data-reveal>
            <figure className="frm-about__fig frm-about__fig--main">
              <FramoImg
                src={`${FRAMO_DEMO}/cp3-about-whiteboard.webp`}
                alt="Two Framo leads and a client mapping a month-end close on the whiteboard"
              />
            </figure>
            <figure className="frm-about__fig frm-about__fig--sub">
              <FramoImg
                src={`${FRAMO_DEMO}/cp3-about-review.webp`}
                alt="A payroll specialist and a client's office manager at a review in the Austin office"
              />
            </figure>
            <div className="frm-about__stat">
              <b>96%</b>
              <span>
                <strong>Renewal rate</strong>
                Clients who stay, year after year
              </span>
            </div>
          </div>
          <div data-reveal>
            <span className="frm-eyebrow">About Framo · Since 2006</span>
            <h2 className="frm-h2">The team behind 1,800 back offices.</h2>
            <p className="frm-about__text">
              We started in Austin with a bookkeeping desk and three clients.
              Today <strong>210 specialists</strong> run finance, payroll, IT
              and compliance for companies of 20 to 2,000 people — under one
              contract, with one lead who knows your business.
            </p>
            <ul className="frm-about__list">
              <li>One contract, one invoice</li>
              <li>A named lead for every client</li>
              <li>Live in 14 days on average</li>
              <li>Payroll in all 50 states</li>
            </ul>
            <div className="frm-about__foot">
              <div className="frm-avatars">
                <span className="frm-avatars__imgs">
                  {["avatar-04", "avatar-17", "avatar-22", "avatar-27"].map(
                    (a) => (
                      <FramoImg
                        key={a}
                        src={`${FRAMO_MEDIA}/avatars/${a}-sm.webp`}
                        alt=""
                      />
                    ),
                  )}
                </span>
                <span className="frm-avatars__label">
                  <strong>1,800+ companies</strong>
                  run their back office on Framo
                </span>
              </div>
              <a className="frm-btn frm-btn--ghost" href="#services">
                About Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ tabs */}
      <section className="frm-section" id="services">
        <div className="frm-wrap">
          <div className="frm-head" data-reveal>
            <div>
              <span className="frm-eyebrow">What we run for you</span>
              <h2 className="frm-h2">Five teams. One contract.</h2>
              <p className="frm-sub">
                Pick the services you need today and add the rest as you grow —
                the same lead, the same invoice.
              </p>
            </div>
          </div>
          <div data-reveal>
            <ServiceTabs items={TABS} />
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------ comparison */}
      <section className="frm-section frm-section--sand">
        <div className="frm-wrap">
          <div className="frm-head" data-reveal>
            <div>
              <span className="frm-eyebrow">Why one partner</span>
              <h2 className="frm-h2">
                Five vendors, five invoices.
                <br />
                Or one partner.
              </h2>
            </div>
          </div>
          <div className="frm-cmp__grid" data-reveal>
            <div className="frm-cmp__card">
              <span className="frm-cmp__tag">Five separate vendors</span>
              <h3>The usual setup</h3>
              <ul className="frm-cmp__list">
                {CMP_BAD.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <span className="frm-cmp__vs" aria-hidden="true">
              vs
            </span>
            <div className="frm-cmp__card frm-cmp__card--win">
              <span className="frm-cmp__tag">Framo Business Group</span>
              <h3>One partner</h3>
              <ul className="frm-cmp__list">
                {CMP_GOOD.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="frm-cmp__stats" data-reveal>
            {CMP_STATS.map(([n, label]) => (
              <div key={label} className="frm-cmp__stat">
                <b>{n}</b>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------ industries */}
      <section className="frm-section" id="industries">
        <div className="frm-wrap">
          <div className="frm-head" data-reveal>
            <div>
              <span className="frm-eyebrow">Who we work with</span>
              <h2 className="frm-h2">
                Built for 20 people.
                <br />
                Ready for 2,000.
              </h2>
              <p className="frm-sub">
                The services stay the same as you grow; what changes is the
                team around you and how often we sit down together.
              </p>
            </div>
          </div>
          <div className="frm-ind__grid">
            {INDUSTRIES.map((ind) => (
              <article key={ind.name} className="frm-ind__card" data-reveal>
                <div className="frm-ind__media">
                  <FramoImg src={ind.img} alt={ind.alt} />
                </div>
                <div className="frm-ind__body">
                  <span className="frm-ind__range">{ind.range}</span>
                  <h3>
                    <a href="#quote">{ind.name}</a>
                  </h3>
                  <p>{ind.desc}</p>
                  <span className="frm-ind__plan">{ind.plan}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------ onboarding */}
      <section className="frm-section frm-section--sand" id="onboarding">
        <div className="frm-wrap">
          <div className="frm-head" data-reveal>
            <div>
              <span className="frm-eyebrow">How onboarding works</span>
              <h2 className="frm-h2">
                Live in 14 days.
                <br />
                Without the scramble.
              </h2>
            </div>
          </div>
          <div className="frm-onb__grid">
            {STEPS.map((s) => (
              <div key={s.num} className="frm-onb__step" data-reveal>
                <div className="frm-onb__meta">
                  <span className="frm-onb__num">{s.num}</span>
                  <span className="frm-onb__when">{s.when}</span>
                </div>
                <h3>{s.name}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="frm-onb__note" data-reveal>
            <p>
              <strong>Switching from another provider?</strong> We handle the
              handover with them, file by file.
            </p>
            <a className="frm-btn frm-btn--accent" href="#quote">
              Book the Free Review
            </a>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------- pricing */}
      <section className="frm-section" id="pricing">
        <div className="frm-wrap">
          <div className="frm-head" data-reveal>
            <div>
              <span className="frm-eyebrow">Pricing</span>
              <h2 className="frm-h2">
                One monthly price.
                <br />
                Every service included.
              </h2>
            </div>
          </div>
          <div data-reveal>
            <PricingBlock />
          </div>
          <div className="frm-price__trust" data-reveal>
            <span>No setup fee</span>
            <span>Cancel with 30 days&rsquo; notice</span>
            <span>US-based team</span>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ band */}
      <section className="frm-band" id="quote">
        <FramoImg
          className="frm-band__img"
          src={`${FRAMO_DEMO}/cp3-band-dusk.webp`}
          alt=""
        />
        <div className="frm-wrap frm-band__inner" data-reveal>
          <h2>
            Your <em>finance</em>, <em>payroll</em>, <em>IT</em> &amp;{" "}
            <em>compliance</em>, handled.
          </h2>
          <p>
            So the hours go back to the work only your team can do.
          </p>
          <a className="frm-btn frm-btn--light" href="#pricing">
            Get a Quote
          </a>
        </div>
      </section>

      {/* ----------------------------------------------------- testimonials */}
      <section className="frm-section" id="reviews">
        <div className="frm-wrap">
          <div className="frm-head" data-reveal>
            <div>
              <span className="frm-eyebrow">Client reviews</span>
              <h2 className="frm-h2">
                Clients who stopped thinking
                <br />
                about the back office.
              </h2>
              <p className="frm-tst__rating">
                <Stars />
                <span>
                  <strong>4.9</strong> out of 5, from 2,300 reviews
                </span>
              </p>
            </div>
          </div>
          <div className="frm-tst__grid">
            {REVIEWS.map((r) => (
              <figure key={r.name} className="frm-tst__card" data-reveal>
                <blockquote className="frm-tst__quote">{r.quote}</blockquote>
                <span className="frm-tst__result">{r.result}</span>
                <figcaption className="frm-tst__who">
                  <FramoImg src={r.avatar} alt="" />
                  <span>
                    <b>{r.name}</b>
                    <span>{r.role}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ blog */}
      <section className="frm-section frm-section--sand" id="blog">
        <div className="frm-wrap">
          <div className="frm-head" data-reveal>
            <div>
              <span className="frm-eyebrow">From the Blog</span>
              <h2 className="frm-h2">
                Back-office notes
                <br />
                from the people who run them.
              </h2>
            </div>
            <a className="frm-btn frm-btn--ghost" href="#blog">
              All Articles
            </a>
          </div>
          <div className="frm-blog__grid">
            {POSTS.map((p) => (
              <article key={p.title} className="frm-blog__card" data-reveal>
                <div className="frm-blog__media">
                  <FramoImg src={p.img} alt={p.alt} />
                </div>
                <div className="frm-blog__body">
                  <span className="frm-blog__meta">
                    {p.cat} · {p.read}
                  </span>
                  <h3>
                    <a href="#blog">{p.title}</a>
                  </h3>
                  <span className="frm-link">
                    Read the Article <ArrowRight />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- footer */}
      <footer className="frm-footer">
        <div className="frm-wrap">
          <div className="frm-footer__top">
            <div>
              <span className="frm-logo">
                <span className="frm-logo__mark" aria-hidden="true">
                  F
                </span>
                Framo
              </span>
              <p className="frm-footer__about">
                Finance, payroll, IT and compliance for companies of 20 to
                2,000 people. One contract, one lead, live in 14 days.
              </p>
            </div>
            <div className="frm-footer__col">
              <h4>Services</h4>
              <ul>
                <li><a href="#services">Finance &amp; Accounting</a></li>
                <li><a href="#services">HR &amp; Payroll</a></li>
                <li><a href="#services">IT &amp; Security</a></li>
                <li><a href="#services">Legal &amp; Compliance</a></li>
                <li><a href="#services">Workplace &amp; Procurement</a></li>
              </ul>
            </div>
            <div className="frm-footer__col">
              <h4>Company</h4>
              <ul>
                <li><a href="#services">About Us</a></li>
                <li><a href="#industries">Industries</a></li>
                <li><a href="#pricing">Pricing</a></li>
                <li><a href="#blog">Blog</a></li>
                <li><a href="#quote">Contact</a></li>
              </ul>
            </div>
            <div className="frm-footer__col">
              <h4>Contact</h4>
              <ul>
                <li><a href="#quote">hello@framo.example</a></li>
                <li><a href="#quote">+1 (512) 555-0146</a></li>
                <li><a href="#quote">Austin, Dallas, Houston</a></li>
              </ul>
            </div>
          </div>
          <div className="frm-footer__bottom">
            <span>© 2026 Framo Business Group. All rights reserved.</span>
            <span>
              <b>Finance · People · IT · Compliance</b> — since 2006
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
