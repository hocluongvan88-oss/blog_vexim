import type React from "react";
import Link from "next/link";
import {
  FramoHero,
  FramoImg,
  RevealInit,
  ServiceTabs,
  VeximNav,
  type HeroSlide,
  type TabItem,
} from "./framo-ui";
import {
  ConsultationForm,
  ConsultationProvider,
} from "@/components/home/consultation-form";
import {
  CONSULTATION_OPTIONS,
  HOME_CAPABILITY,
  HOME_CASE,
  HOME_CLIENT_LOGOS,
} from "@/lib/home-page-content";
import { HOME_CLIENT_MESSAGES } from "@/lib/home-client-i18n";
import { HOME_MESSAGES } from "@/lib/home-i18n";
import {
  ADDRESS,
  BRAND_SLOGAN,
  OPENING_HOURS_LABELS,
  PUBLIC_EMAIL,
} from "@/lib/business-profile";
import {
  VEXIM_PHONE_DISPLAY,
  VEXIM_PHONE_TEL_URL,
  VEXIM_ZALO_URL,
} from "@/lib/contact-info";
import type { EditableHomeContent } from "@/lib/homepage-content-defaults";
import type { HomepageArticle } from "@/lib/homepage-articles";

type Locale = "vi" | "en";

/* ------------------------------------------------------------------ copy */

const copy = {
  vi: {
    ticker: "Tuân thủ xuất khẩu · FDA · GACC · MFDS · MoCRA · Vexim Trade · Website & SEO",
    introEyebrow: "Vexim Global · Tuân thủ & phát triển thị trường",
    introCta1: "Xem giải pháp",
    introCta2: "Tư vấn miễn phí",
    pillars: [
      "Tuân thủ theo yêu cầu của thị trường nhập khẩu",
      "Phạm vi đầu việc thống nhất trước khi làm",
      "Hỗ trợ bằng tiếng Việt và tiếng Anh",
    ],
    qsEyebrow: "Thị trường nhập khẩu",
    qsTitle: "Bắt đầu từ thị trường bạn muốn vào",
    qsCta: "Xem dịch vụ",
    aboutEyebrow: "Về Vexim Global",
    aboutTitle: "Một đầu mối cho toàn bộ kế hoạch xuất khẩu.",
    aboutText:
      "Vexim Global đồng hành cùng doanh nghiệp sản xuất Việt Nam: chuẩn bị hồ sơ tuân thủ cho thị trường đích, rồi xây dựng website và hiện diện tìm kiếm để nhà mua hàng quốc tế tìm thấy doanh nghiệp. Làm việc bằng tiếng Việt và tiếng Anh, từ khảo sát đến bàn giao.",
    aboutLogos: "doanh nghiệp Việt Nam đã làm việc cùng Vexim Global",
    aboutCta: "Tìm hiểu dịch vụ",
    tabsEyebrow: "Giải pháp",
    tabsTitle: "Dịch vụ theo thị trường và nhu cầu xuất khẩu",
    tabsSub:
      "Bắt đầu từ thị trường bạn dự định tiếp cận. Mỗi dịch vụ có trang riêng mô tả phạm vi, hồ sơ cần chuẩn bị và quy trình thực hiện.",
    tabsExplore: "Xem chi tiết dịch vụ",
    cmpEyebrow: "Vì sao chọn Vexim",
    cmpTitle: "Mỗi thị trường một đầu mối. Hoặc một đối tác.",
    cmpLeftTag: "Tự lo từng thủ tục",
    cmpLeftTitle: "Cách thông thường",
    cmpLeft: [
      "Mỗi thị trường một đầu mối riêng",
      "Quy định thay đổi phải tự cập nhật",
      "Hồ sơ lặp lại giữa các thị trường",
      "Hạn gia hạn dễ bị bỏ sót",
      "Khó đối chiếu tiến độ chung",
    ],
    cmpRightTag: "Vexim Global",
    cmpRightTitle: "Một đầu mối",
    cmpRight: [
      "Một kế hoạch cho mọi thị trường",
      "Phạm vi đầu việc thống nhất trước",
      "Theo dõi hạn gia hạn định kỳ",
      "Làm việc bằng tiếng Việt và tiếng Anh",
      "Báo cáo tiến độ theo từng bước",
    ],
    audEyebrow: "Đối tượng phù hợp",
    audTitle: "Doanh nghiệp nào phù hợp với Vexim?",
    audSub:
      "Từ nhà máy mới bắt đầu xuất khẩu đến doanh nghiệp đã có website nhưng ít nhận yêu cầu báo giá.",
    audPlans: ["Sản xuất · Chế biến", "Thương mại · Xuất khẩu", "Đã có website", "Chuẩn bị hội出售"],
    onbEyebrow: "Quy trình triển khai",
    onbTitle: "Từng bước từ yêu cầu đến bàn giao",
    onbNoteLead: "Cần tư vấn thêm?",
    onbNoteTail: "Gọi hotline/Zalo để trao đổi trực tiếp với chuyên viên.",
    onbCta: "Nhận tư vấn",
    caseEyebrow: "Case study · Libra Việt Nam",
    caseCta: "Xem hồ sơ dự án",
    caseDisclaimer: "Lưu ý phạm vi:",
    bandTitleA: "Tuân thủ xuất khẩu,",
    bandTitleB: "phát triển thị trường",
    bandTitleC: "— cùng một đối tác.",
    bandText:
      "Đăng ký FDA, GACC, MFDS, MoCRA — rồi website, SEO và gian hàng Vexim Trade. Một đầu mối cho toàn bộ kế hoạch.",
    bandCta: "Nhận tư vấn miễn phí",
    whyEyebrow: "Lý do lựa chọn",
    whyTitle: "Lý do doanh nghiệp lựa chọn Vexim Global",
    blogEyebrow: "Tin tức & kiến thức",
    blogCta: "Xem tất cả bài viết",
    blogRead: "Đọc bài viết",
    blogFallback: "/blog",
    contactEyebrow: "Đăng ký tư vấn",
    contactFormTitle: "Nhận tư vấn và báo giá",
    phoneLabel: "Hotline / Zalo",
    emailLabel: "Email",
    addressLabel: "Địa chỉ",
    hoursLabel: "Giờ làm việc",
    footerAbout:
      "Tuân thủ xuất khẩu và phát triển thị trường quốc tế cho doanh nghiệp sản xuất Việt Nam.",
    footerServices: "Dịch vụ",
    footerCompany: "Công ty",
    footerContact: "Liên hệ",
    footerPrivacy: "Chính sách bảo mật",
    footerAll: "Giải pháp",
    footerProcess: "Quy trình",
    footerCase: "Dự án tiêu biểu",
    footerBlog: "Kiến thức xuất khẩu",
    rights: "Bảo lưu mọi quyền.",
  },
  en: {
    ticker: "Export compliance · FDA · GACC · MFDS · MoCRA · Vexim Trade · Website & SEO",
    introEyebrow: "Vexim Global · Compliance & market development",
    introCta1: "See our services",
    introCta2: "Free consultation",
    pillars: [
      "Compliance based on the destination market",
      "Agree the filing scope before work starts",
      "Support in Vietnamese and English",
    ],
    qsEyebrow: "Destination markets",
    qsTitle: "Start with the market you plan to enter",
    qsCta: "View services",
    aboutEyebrow: "About Vexim Global",
    aboutTitle: "One partner for the whole export plan.",
    aboutText:
      "Vexim Global works with Vietnamese manufacturers: prepare compliance documents for the destination market, then build the website and search presence international buyers use to check suppliers. Working in Vietnamese and English, from the first review to the handover.",
    aboutLogos: "Vietnamese businesses have worked with Vexim Global",
    aboutCta: "Explore services",
    tabsEyebrow: "Solutions",
    tabsTitle: "Support by destination market and export need",
    tabsSub:
      "Start with the market you plan to enter. Each service page explains its scope, required documents and process.",
    tabsExplore: "View service details",
    cmpEyebrow: "Why Vexim",
    cmpTitle: "One contact per market. Or one partner.",
    cmpLeftTag: "Handling it yourself",
    cmpLeftTitle: "The usual way",
    cmpLeft: [
      "A different contact for each market",
      "Regulation changes to track alone",
      "Repeated paperwork across markets",
      "Renewal deadlines easy to miss",
      "No single view of progress",
    ],
    cmpRightTag: "Vexim Global",
    cmpRightTitle: "One partner",
    cmpRight: [
      "One plan for every market",
      "Scope agreed before work starts",
      "Renewal dates tracked on schedule",
      "Vietnamese and English support",
      "Progress reported step by step",
    ],
    audEyebrow: "Who it's for",
    audTitle: "Which businesses fit Vexim Global?",
    audSub:
      "From a factory starting its first export to a company whose website attracts few enquiries.",
    audPlans: ["Manufacturing", "Trading · Export", "Has a website", "Trade fair ready"],
    onbEyebrow: "Our process",
    onbTitle: "From requirements to handover, step by step",
    onbNoteLead: "Need more help?",
    onbNoteTail: "Call or message us on Zalo to speak with an adviser.",
    onbCta: "Get advice",
    caseEyebrow: "Case study · Libra Vietnam",
    caseCta: "View the case file",
    caseDisclaimer: "Scope note:",
    bandTitleA: "Export compliance,",
    bandTitleB: "market development",
    bandTitleC: "— one partner.",
    bandText:
      "FDA, GACC, MFDS, MoCRA registration — then website, SEO and a Vexim Trade storefront. One point of contact for the whole plan.",
    bandCta: "Free consultation",
    whyEyebrow: "Why Vexim",
    whyTitle: "Why exporters choose Vexim Global",
    blogEyebrow: "Insights",
    blogCta: "View all articles",
    blogRead: "Read article",
    blogFallback: "/en",
    contactEyebrow: "Talk to our team",
    contactFormTitle: "Get a consultation and quotation",
    phoneLabel: "Phone / Zalo",
    emailLabel: "Email",
    addressLabel: "Address",
    hoursLabel: "Office hours",
    footerAbout:
      "Export compliance and international market development for Vietnamese manufacturers.",
    footerServices: "Services",
    footerCompany: "Company",
    footerContact: "Contact",
    footerPrivacy: "Privacy & data requests",
    footerAll: "Solutions",
    footerProcess: "Process",
    footerCase: "Case study",
    footerBlog: "Export insights",
    rights: "All rights reserved.",
  },
} as const;

const QUICK = {
  vi: [
    {
      name: "Hoa Kỳ: FDA",
      summary:
        "Đăng ký cơ sở thực phẩm và các thủ tục liên quan cho doanh nghiệp xuất khẩu sang Hoa Kỳ.",
      image: "/fda-food-safety-inspection-laboratory-professional.jpg",
      alt: "Kiểm tra an toàn thực phẩm",
      href: "/services/fda",
    },
    {
      name: "Trung Quốc: GACC",
      summary:
        "Hỗ trợ đăng ký mã doanh nghiệp xuất khẩu theo yêu cầu của Hải quan Trung Quốc.",
      image: "/china-customs-port-container-shipping-trade.jpg",
      alt: "Cảng container trong hoạt động thương mại quốc tế",
      href: "/services/gacc",
    },
    {
      name: "Hàn Quốc: MFDS",
      summary:
        "Tư vấn hồ sơ theo nhóm sản phẩm và yêu cầu chứng nhận tại Hàn Quốc.",
      image: "/korean-cosmetics-health-products-laboratory-qualit.jpg",
      alt: "Rà soát chất lượng sản phẩm",
      href: "/services/mfds",
    },
    {
      name: "Mỹ phẩm: MoCRA",
      summary:
        "Đăng ký cơ sở, liệt kê sản phẩm và các đầu việc tuân thủ mỹ phẩm vào Hoa Kỳ.",
      image: "/mocra-cosmetics-fda-registration.jpg",
      alt: "Rà soát sản phẩm mỹ phẩm",
      href: "/services/cosmetics/mocra-registration",
    },
  ],
  en: [
    {
      name: "United States: FDA",
      summary:
        "Food facility registration and related filing work for businesses exporting to the United States.",
      image: "/fda-food-safety-inspection-laboratory-professional.jpg",
      alt: "Food safety inspection",
      href: "/services/fda",
    },
    {
      name: "China: GACC",
      summary:
        "Support with exporter registration codes under China Customs requirements.",
      image: "/china-customs-port-container-shipping-trade.jpg",
      alt: "Container port in international trade",
      href: "/services/gacc",
    },
    {
      name: "South Korea: MFDS",
      summary:
        "Guidance on documentation by product group and certification requirements in South Korea.",
      image: "/korean-cosmetics-health-products-laboratory-qualit.jpg",
      alt: "Product quality review",
      href: "/services/mfds",
    },
    {
      name: "Cosmetics: MoCRA",
      summary:
        "Facility registration, product listing and related compliance tasks for cosmetics entering the United States.",
      image: "/mocra-cosmetics-fda-registration.jpg",
      alt: "Cosmetics product review",
      href: "/services/cosmetics/mocra-registration",
    },
  ],
} as const;

const AUDIENCES: Record<Locale, Array<{ tag: string; name: string; desc: string; img: string; alt: string }>> = {
  vi: [
    {
      tag: "Sản xuất · Chế biến",
      name: "Nhà máy sản xuất, chế biến thực phẩm",
      desc: "Có năng lực cung ứng và muốn mở rộng kênh tìm khách nhập khẩu.",
      img: "/home/export/food-processing-team.webp",
      alt: "Công nhân phân loại nông sản tại bàn chế biến",
    },
    {
      tag: "Thương mại · Xuất khẩu",
      name: "Doanh nghiệp thương mại, xuất khẩu",
      desc: "Muốn trao đổi trực tiếp với nhà nhập khẩu, giảm phụ thuộc vào trung gian.",
      img: "/home/port-logistics-800.webp",
      alt: "Hoạt động logistics cảng cho hàng xuất khẩu",
    },
    {
      tag: "Đã có website",
      name: "Doanh nghiệp đã có website",
      desc: "Website đang hoạt động nhưng ít nhận được yêu cầu báo giá quốc tế.",
      img: "/home/catalog-device-800.webp",
      alt: "Giao diện website doanh nghiệp trên thiết bị số",
    },
    {
      tag: "Chuẩn bị hội chợ",
      name: "Doanh nghiệp chuẩn bị tham gia hội chợ",
      desc: "Cần hồ sơ trực tuyến để đối tác có thể kiểm tra sau cuộc gặp.",
      img: "/home/buyer-meeting-800.webp",
      alt: "Cuộc gặp giữa nhà cung cấp và người mua",
    },
  ],
  en: [
    {
      tag: "Manufacturing",
      name: "Food manufacturers and processors",
      desc: "Producers with supply capacity looking to reach more importers.",
      img: "/home/export/food-processing-team.webp",
      alt: "Workers sorting produce at a processing table",
    },
    {
      tag: "Trading · Export",
      name: "Trading companies and exporters",
      desc: "Teams that want direct contact with buyers rather than relying on intermediaries.",
      img: "/home/port-logistics-800.webp",
      alt: "Port logistics activity for export cargo",
    },
    {
      tag: "Has a website",
      name: "Businesses with a website",
      desc: "Exporters whose sites are online but attract few international enquiries.",
      img: "/home/catalog-device-800.webp",
      alt: "A company website shown on digital devices",
    },
    {
      tag: "Trade fair ready",
      name: "Trade fair exhibitors",
      desc: "Businesses that need a profile buyers can check after the first meeting.",
      img: "/home/buyer-meeting-800.webp",
      alt: "A meeting between a supplier and a buyer",
    },
  ],
};

const WHY_ICONS: React.ReactNode[] = [
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" key="1">
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1Z" />
    <path d="m9 12 2 2 4-4" />
  </svg>,
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" key="2">
    <path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7" />
    <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
    <path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4" />
    <path d="M2 7h20" />
  </svg>,
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" key="3">
    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
    <path d="M14 2v5h5" />
    <path d="m9 15 2 2 4-4" />
  </svg>,
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" key="4">
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="m16 11 2 2 4-4" />
  </svg>,
];

const STATIC_POST_IMAGES = [
  "/fda-food-safety-inspection-laboratory-professional.jpg",
  "/china-customs-port-container-shipping-trade.jpg",
  "/korean-cosmetics-health-products-laboratory-qualit.jpg",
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

function buildHeroSlides(locale: Locale): HeroSlide[] {
  return locale === "vi"
    ? [
        {
          num: "01",
          label: "Hoa Kỳ · FDA",
          caseText:
            "Đăng ký cơ sở thực phẩm và các thủ tục liên quan cho doanh nghiệp xuất khẩu sang Hoa Kỳ.",
          img: "/fda-food-safety-inspection-laboratory-professional.jpg",
          alt: "Kiểm tra an toàn thực phẩm trong phòng laboratory",
        },
        {
          num: "02",
          label: "Trung Quốc · GACC",
          caseText:
            "Đăng ký mã doanh nghiệp xuất khẩu theo yêu cầu của Hải quan Trung Quốc.",
          img: "/china-customs-port-container-shipping-trade.jpg",
          alt: "Cảng container trong hoạt động thương mại quốc tế",
        },
        {
          num: "03",
          label: "Phát triển thị trường",
          caseText:
            "Website xuất khẩu và hiện diện tìm kiếm để nhà mua hàng quốc tế tìm thấy doanh nghiệp.",
          img: "/home/vexim-home-hero.jpg",
          alt: "Doanh nghiệp Việt Nam trao đổi về hoạt động xuất khẩu tại cơ sở sản xuất thực phẩm",
        },
      ]
    : [
        {
          num: "01",
          label: "United States · FDA",
          caseText:
            "Food facility registration and related filing work for businesses exporting to the United States.",
          img: "/fda-food-safety-inspection-laboratory-professional.jpg",
          alt: "Food safety inspection in a laboratory",
        },
        {
          num: "02",
          label: "China · GACC",
          caseText:
            "Support with exporter registration codes under China Customs requirements.",
          img: "/china-customs-port-container-shipping-trade.jpg",
          alt: "Container port in international trade",
        },
        {
          num: "03",
          label: "Market development",
          caseText:
            "An export website and search presence so international buyers can find your business.",
          img: "/home/vexim-home-hero.jpg",
          alt: "Vietnamese businesses discussing export operations at a food production facility",
        },
      ];
}

function buildTabs(locale: Locale): TabItem[] {
  if (locale === "vi") {
    return [
      {
        num: "01",
        name: "Hoa Kỳ · FDA",
        short: "Đăng ký cơ sở, US Agent, FSVP",
        desc: "Đăng ký cơ sở thực phẩm FDA và gia hạn định kỳ, US Agent cho cơ sở không có địa chỉ tại Mỹ, FSVP cho nhà nhập khẩu và các hồ sơ liên quan khác.",
        points: [
          "Đăng ký và gia hạn cơ sở thực phẩm",
          "US Agent cho cơ sở tại Việt Nam",
          "FSVP Importer & FSVP Plan",
          "LLC & EIN, nhãn FDA, Prior Notice",
        ],
        statNum: "2 năm",
        statText: "chu kỳ gia hạn đăng ký cơ sở thực phẩm (năm chẵn)",
        img: "/fda-food-safety-inspection-laboratory-professional.jpg",
        alt: "Kiểm tra an toàn thực phẩm cho hàng xuất khẩu sang Hoa Kỳ",
        href: "/services/fda",
      },
      {
        num: "02",
        name: "Trung Quốc · GACC",
        short: "Mã doanh nghiệp xuất khẩu",
        desc: "Hỗ trợ đăng ký mã doanh nghiệp xuất khẩu theo yêu cầu của Hải quan Trung Quốc cho hàng nông, thủy sản và thực phẩm.",
        points: [
          "Đăng ký mã doanh nghiệp xuất khẩu",
          "Hướng dẫn hồ sơ theo nhóm hàng",
          "Cập nhật thông tin khi thay đổi",
          "Hỗ trợ bằng tiếng Việt",
        ],
        statNum: "1 mã",
        statText: "cho nhóm hàng đăng ký xuất khẩu sang Trung Quốc",
        img: "/china-customs-port-container-shipping-trade.jpg",
        alt: "Cảng container cho hàng xuất khẩu sang Trung Quốc",
        href: "/services/gacc",
      },
      {
        num: "03",
        name: "Hàn Quốc · MFDS",
        short: "Chứng nhận theo nhóm sản phẩm",
        desc: "Tư vấn hồ sơ theo nhóm sản phẩm và các yêu cầu chứng nhận tại Hàn Quốc theo quy định của Cơ quan quản lý dược phẩm và thực phẩm (MFDS).",
        points: [
          "Tư vấn theo nhóm sản phẩm",
          "Chuẩn bị hồ sơ chứng nhận",
          "Đối chiếu yêu cầu của thị trường Hàn Quốc",
          "Hỗ trợ tiếng Việt và tiếng Anh",
        ],
        statNum: "Theo nhóm hàng",
        statText: "hồ sơ chứng nhận phân theo loại sản phẩm",
        img: "/korean-cosmetics-health-products-laboratory-qualit.jpg",
        alt: "Rà soát chất lượng sản phẩm xuất khẩu sang Hàn Quốc",
        href: "/services/mfds",
      },
      {
        num: "04",
        name: "Mỹ phẩm · MoCRA",
        short: "Cơ sở & liệt kê sản phẩm",
        desc: "Đăng ký cơ sở sản xuất mỹ phẩm và liệt kê sản phẩm lên FDA theo Đạo luật MoCRA 2022, kèm Responsible Person, rà soát thành phần và nhãn.",
        points: [
          "Đăng ký cơ sở mỹ phẩm",
          "Liệt kê sản phẩm (Product Listing)",
          "Responsible Person tại Mỹ",
          "Rà soát thành phần và nhãn",
        ],
        statNum: "2022",
        statText: "MoCRA có hiệu lực — cơ sở và liệt kê sản phẩm",
        img: "/mocra-cosmetics-fda-registration.jpg",
        alt: "Rà soát sản phẩm mỹ phẩm theo quy định MoCRA",
        href: "/services/cosmetics/mocra-registration",
      },
      {
        num: "05",
        name: "Kết nối · Vexim Trade & Số hóa",
        short: "Gian hàng, website, SEO",
        desc: "Sau khi hồ sơ hoàn tất: gian hàng nhà cung cấp trên Vexim Trade, website xuất khẩu và hiện diện tìm kiếm để nhà mua tìm thấy doanh nghiệp.",
        points: [
          "Gian hàng trên Vexim Trade",
          "Website xuất khẩu đa ngôn ngữ",
          "SEO & GEO quốc tế",
          "Yêu cầu báo giá gửi thẳng đến doanh nghiệp",
        ],
        statNum: "3 bước",
        statText: "đăng ký, hoàn thiện gian hàng, nhận yêu cầu báo giá",
        img: "/home/export/veximtrade-marketplace.webp",
        alt: "Giao diện sàn Vexim Trade",
        href: "/services/export-sales",
      },
    ];
  }
  return [
    {
      num: "01",
      name: "United States · FDA",
      short: "Registration, US Agent, FSVP",
      desc: "FDA food facility registration and periodic renewal, a US Agent for facilities without a US address, FSVP for importers and related filings.",
      points: [
        "Food facility registration and renewal",
        "US Agent for facilities in Vietnam",
        "FSVP Importer & FSVP Plan",
        "LLC & EIN, FDA labels, Prior Notice",
      ],
      statNum: "2 years",
      statText: "renewal cycle for food facility registration (even years)",
      img: "/fda-food-safety-inspection-laboratory-professional.jpg",
      alt: "Food safety inspection for exports to the United States",
      href: "/services/fda",
    },
    {
      num: "02",
      name: "China · GACC",
      short: "Exporter registration code",
      desc: "Support with exporter registration codes under China Customs requirements for agricultural, aquatic and food products.",
      points: [
        "Exporter registration code",
        "Guidance by product group",
        "Updates when details change",
        "Support in Vietnamese",
      ],
      statNum: "1 code",
      statText: "for the registered export product groups",
      img: "/china-customs-port-container-shipping-trade.jpg",
      alt: "Container port for exports to China",
      href: "/services/gacc",
    },
    {
      num: "03",
      name: "South Korea · MFDS",
      short: "Certification by product group",
      desc: "Guidance on documentation and certification requirements in South Korea under the Ministry of Food and Drug Safety (MFDS).",
      points: [
        "Guidance by product group",
        "Preparing certification records",
        "Checking against Korean requirements",
        "Vietnamese and English support",
      ],
      statNum: "By product group",
      statText: "documentation structured per product type",
      img: "/korean-cosmetics-health-products-laboratory-qualit.jpg",
      alt: "Product quality review for exports to South Korea",
      href: "/services/mfds",
    },
    {
      num: "04",
      name: "Cosmetics · MoCRA",
      short: "Facility & product listing",
      desc: "Cosmetic facility registration and product listing with the FDA under MoCRA 2022, plus Responsible Person, ingredient and label reviews.",
      points: [
        "Cosmetic facility registration",
        "Product listing",
        "Responsible Person in the US",
        "Ingredient and label review",
      ],
      statNum: "2022",
      statText: "MoCRA in force — facilities and product listing",
      img: "/mocra-cosmetics-fda-registration.jpg",
      alt: "Cosmetics product review under MoCRA",
      href: "/services/cosmetics/mocra-registration",
    },
    {
      num: "05",
      name: "Connect · Vexim Trade & Digital",
      short: "Storefront, website, SEO",
      desc: "Once the filings are done: a supplier storefront on Vexim Trade, an export website and a search presence so buyers can find you.",
      points: [
        "Storefront on Vexim Trade",
        "Multilingual export website",
        "International SEO & GEO",
        "Quote requests sent to your team",
      ],
      statNum: "3 steps",
      statText: "register, build the storefront, receive quote requests",
      img: "/home/export/veximtrade-marketplace.webp",
      alt: "The Vexim Trade marketplace interface",
      href: "/services/export-sales",
    },
  ];
}

function Ticker({ text }: { text: string }) {
  const half = (
    <>
      {Array.from({ length: 4 }, (_, i) => (
        <span className="frm-ticker__item" key={i}>
          {text}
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

/* ------------------------------------------------------------------ page */

export function VeximFramoHome({
  locale,
  content,
  articles = [],
}: {
  locale: Locale;
  content: EditableHomeContent;
  articles?: HomepageArticle[];
}) {
  const t = copy[locale];
  const msg = HOME_MESSAGES[locale];
  const form = HOME_CLIENT_MESSAGES[locale].form;
  const capability = HOME_CAPABILITY[locale];
  const caseStudy = HOME_CASE[locale];
  const isVi = locale === "vi";

  const cmpStats: Array<[string, string]> = [
    ["500+", isVi ? "doanh nghiệp đã làm việc cùng Vexim" : "businesses worked with Vexim"],
    ["4", isVi ? "nhóm thủ tục: FDA · GACC · MFDS · MoCRA" : "filing groups: FDA · GACC · MFDS · MoCRA"],
    ["VI/EN", isVi ? "làm việc song ngữ" : "working languages"],
    ["T2–T7", isVi ? "giờ làm việc tại Hà Nội" : "office hours in Hanoi"],
  ];

  const staticNews = msg.news.cards.map(([cat, title], i) => ({
    cat,
    title,
    href: "/blog",
    img: STATIC_POST_IMAGES[i % STATIC_POST_IMAGES.length],
    alt: title,
  }));

  return (
    <div className="frm-page" lang={locale} id="top">
      <a className="frm-skip" href="#main-content">
        {isVi ? "Bỏ qua đến nội dung chính" : "Skip to main content"}
      </a>
      <RevealInit />
      <VeximNav locale={locale} />
      <ConsultationProvider>
        <main id="main-content">
          <FramoHero slides={buildHeroSlides(locale)} />
          <Ticker text={t.ticker} />

          {/* ------------------------------------------------------ intro */}
          <section className="frm-intro frm-wrap">
            <span className="frm-intro__eyebrow" data-reveal>
              {t.introEyebrow}
            </span>
            <h1 data-reveal>{content.heroTitle}</h1>
            <p className="frm-intro__sub" data-reveal>
              {content.heroLead}
            </p>
            <div className="frm-intro__actions" data-reveal>
              <a className="frm-btn frm-btn--primary" href="#services">
                {t.introCta1}
              </a>
              <a className="frm-btn frm-btn--ghost" href="#contact">
                {t.introCta2}
              </a>
            </div>
            <ul className="frm-intro__pillars" data-reveal>
              {t.pillars.map((p) => (
                <li key={p}>
                  <span aria-hidden="true">✓</span>
                  {p}
                </li>
              ))}
            </ul>
          </section>

          {/* ------------------------------------------------ quick services */}
          <section className="frm-qs frm-wrap" id="services" aria-label={t.qsEyebrow}>
            <div className="frm-head" data-reveal>
              <div>
                <span className="frm-eyebrow">{t.qsEyebrow}</span>
                <h2 className="frm-h2">{t.qsTitle}</h2>
              </div>
            </div>
            <div className="frm-qs__grid">
              {QUICK[locale].map((s) => (
                <a key={s.name} className="frm-qs__card" href={s.href} data-reveal>
                  <span className="frm-qs__icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 22h16" />
                      <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7Z" />
                      <circle cx="12" cy="9" r="2.5" />
                    </svg>
                  </span>
                  <h3>{s.name}</h3>
                  <p>{s.summary}</p>
                  <span className="frm-link">
                    {t.qsCta} <ArrowRight />
                  </span>
                </a>
              ))}
            </div>
          </section>

          {/* ---------------------------------------------------------- about */}
          <section className="frm-section frm-section--sand">
            <div className="frm-wrap frm-about">
              <div className="frm-about__media" data-reveal>
                <figure className="frm-about__fig frm-about__fig--main">
                  <FramoImg
                    src="/home/vexim-home-hero.jpg"
                    alt={isVi
                      ? "Doanh nghiệp Việt Nam trao đổi về hoạt động xuất khẩu tại cơ sở sản xuất thực phẩm"
                      : "Vietnamese businesses discussing export operations at a food production facility"}
                  />
                </figure>
                <figure className="frm-about__fig frm-about__fig--sub">
                  <FramoImg
                    src="/home/case/factory-800.webp"
                    alt={isVi
                      ? "Khu sản xuất của nhà máy thực phẩm"
                      : "Production area of a food factory"}
                  />
                </figure>
                <div className="frm-about__stat">
                  <b>{capability.proof.value}</b>
                  <span>
                    <strong>
                      {isVi ? "Doanh nghiệp Việt Nam" : "Vietnamese businesses"}
                    </strong>
                    {t.aboutLogos}
                  </span>
                </div>
              </div>
              <div data-reveal>
                <span className="frm-eyebrow">{t.aboutEyebrow}</span>
                <h2 className="frm-h2">{t.aboutTitle}</h2>
                <p className="frm-about__text">{t.aboutText}</p>
                <ul className="frm-about__list">
                  {[
                    capability.scope.items[0],
                    capability.scope.items[1],
                    capability.scope.items[2],
                    capability.scope.items[5],
                  ].map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="frm-about__foot">
                  <div className="frm-logos" aria-label={msg.partners}>
                    {HOME_CLIENT_LOGOS.map((logo) => (
                      <img
                        key={logo.name}
                        src={logo.src}
                        alt={logo.name}
                        width={logo.width}
                        height={logo.height}
                        loading="lazy"
                        decoding="async"
                      />
                    ))}
                  </div>
                  <a className="frm-btn frm-btn--ghost" href="#services">
                    {t.aboutCta}
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* ------------------------------------------------------------ tabs */}
          <section className="frm-section">
            <div className="frm-wrap">
              <div className="frm-head" data-reveal>
                <div>
                  <span className="frm-eyebrow">{t.tabsEyebrow}</span>
                  <h2 className="frm-h2">{content.serviceTitle}</h2>
                  <p className="frm-sub">{content.serviceIntro}</p>
                </div>
              </div>
              <div data-reveal>
                <ServiceTabs items={buildTabs(locale)} />
              </div>
            </div>
          </section>

          {/* ------------------------------------------------------ comparison */}
          <section className="frm-section frm-section--sand" id="why">
            <div className="frm-wrap">
              <div className="frm-head" data-reveal>
                <div>
                  <span className="frm-eyebrow">{t.cmpEyebrow}</span>
                  <h2 className="frm-h2">{t.cmpTitle}</h2>
                </div>
              </div>
              <div className="frm-cmp__grid" data-reveal>
                <div className="frm-cmp__card">
                  <span className="frm-cmp__tag">{t.cmpLeftTag}</span>
                  <h3>{t.cmpLeftTitle}</h3>
                  <ul className="frm-cmp__list">
                    {t.cmpLeft.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <span className="frm-cmp__vs" aria-hidden="true">
                  vs
                </span>
                <div className="frm-cmp__card frm-cmp__card--win">
                  <span className="frm-cmp__tag">{t.cmpRightTag}</span>
                  <h3>{t.cmpRightTitle}</h3>
                  <ul className="frm-cmp__list">
                    {t.cmpRight.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="frm-cmp__stats" data-reveal>
                {cmpStats.map(([n, label]) => (
                  <div key={label} className="frm-cmp__stat">
                    <b>{n}</b>
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ------------------------------------------------------ audiences */}
          <section className="frm-section" id="audiences">
            <div className="frm-wrap">
              <div className="frm-head" data-reveal>
                <div>
                  <span className="frm-eyebrow">{t.audEyebrow}</span>
                  <h2 className="frm-h2">{t.audTitle}</h2>
                  <p className="frm-sub">{t.audSub}</p>
                </div>
              </div>
              <div className="frm-ind__grid">
                {AUDIENCES[locale].map((item) => (
                  <article key={item.name} className="frm-ind__card" data-reveal>
                    <div className="frm-ind__media">
                      <FramoImg src={item.img} alt={item.alt} />
                    </div>
                    <div className="frm-ind__body">
                      <span className="frm-ind__range">{item.tag}</span>
                      <h3>{item.name}</h3>
                      <p>{item.desc}</p>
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
                  <span className="frm-eyebrow">{t.onbEyebrow}</span>
                  <h2 className="frm-h2">{content.approachTitle}</h2>
                  <p className="frm-sub">{content.approachLead}</p>
                </div>
              </div>
              <div className="frm-onb__grid">
                {capability.steps.map((step, i) => (
                  <div key={step.title} className="frm-onb__step" data-reveal>
                    <div className="frm-onb__meta">
                      <span className="frm-onb__num">0{i + 1}</span>
                      <span className="frm-onb__when">
                        {isVi ? `Bước ${i + 1}` : `Step ${i + 1}`}
                      </span>
                    </div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                ))}
              </div>
              <div className="frm-onb__note" data-reveal>
                <p>
                  <strong>{t.onbNoteLead}</strong> {t.onbNoteTail}{" "}
                  <a href={VEXIM_PHONE_TEL_URL}>{VEXIM_PHONE_DISPLAY}</a>
                </p>
                <a className="frm-btn frm-btn--accent" href="#contact">
                  {t.onbCta}
                </a>
              </div>
            </div>
          </section>

          {/* ------------------------------------------------------------ case */}
          <section className="frm-section" id="case">
            <div className="frm-wrap">
              <div className="frm-head" data-reveal>
                <div>
                  <span className="frm-eyebrow">{t.caseEyebrow}</span>
                  <h2 className="frm-h2">{caseStudy.title}</h2>
                  <p className="frm-sub">{caseStudy.lead}</p>
                </div>
                <a className="frm-btn frm-btn--ghost" href={caseStudy.link.href}>
                  {t.caseCta}
                </a>
              </div>
              <div className="frm-blog__grid">
                {caseStudy.steps.map((step, i) => (
                  <article key={step.title} className="frm-blog__card" data-reveal>
                    <div className="frm-blog__media">
                      <FramoImg src={step.image} alt={step.alt} />
                    </div>
                    <div className="frm-blog__body">
                      <span className="frm-blog__meta">
                        {isVi ? `Giai đoạn 0${i + 1}` : `Stage 0${i + 1}`}
                      </span>
                      <h3>{step.title}</h3>
                      <p className="frm-blog__summary">{step.text}</p>
                    </div>
                  </article>
                ))}
              </div>
              <ul className="frm-case__notes" data-reveal>
                {caseStudy.disclaimers.map((d) => (
                  <li key={d}>
                    <strong>{t.caseDisclaimer}</strong> {d}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* ------------------------------------------------------------ band */}
          <section className="frm-band" id="quote">
            <FramoImg
              className="frm-band__img"
              src="/home/hanoi-harbor.webp"
              alt=""
            />
            <div className="frm-wrap frm-band__inner" data-reveal>
              <h2>
                {t.bandTitleA} <em>{t.bandTitleB}</em> {t.bandTitleC}
              </h2>
              <p>{t.bandText}</p>
              <a className="frm-btn frm-btn--light" href="#contact">
                {t.bandCta}
              </a>
            </div>
          </section>

          {/* -------------------------------------------------------- why cards */}
          <section className="frm-section">
            <div className="frm-wrap">
              <div className="frm-head" data-reveal>
                <div>
                  <span className="frm-eyebrow">{t.whyEyebrow}</span>
                  <h2 className="frm-h2">{msg.why.title}</h2>
                </div>
              </div>
              <div className="frm-qs__grid frm-qs__grid--why">
                {msg.why.items.map(([title, desc], i) => (
                  <div key={title} className="frm-qs__card" data-reveal>
                    <span className="frm-qs__icon" aria-hidden="true">
                      {WHY_ICONS[i % WHY_ICONS.length]}
                    </span>
                    <h3>{title}</h3>
                    <p>{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ------------------------------------------------------------ blog */}
          <section className="frm-section frm-section--sand" id="blog">
            <div className="frm-wrap">
              <div className="frm-head" data-reveal>
                <div>
                  <span className="frm-eyebrow">{t.blogEyebrow}</span>
                  <h2 className="frm-h2">{content.knowledgeTitle}</h2>
                  <p className="frm-sub">{content.knowledgeLead}</p>
                </div>
                <Link className="frm-btn frm-btn--ghost" href="/blog">
                  {t.blogCta}
                </Link>
              </div>
              <div className="frm-blog__grid">
                {articles.length > 0
                  ? articles.slice(0, 3).map((article) => {
                      const href = `/blog/${article.slug}`;
                      return (
                        <article key={article.id} className="frm-blog__card" data-reveal>
                          <div className="frm-blog__media">
                            <FramoImg
                              src={
                                article.featured_image ||
                                STATIC_POST_IMAGES[0]
                              }
                              alt={article.title}
                            />
                          </div>
                          <div className="frm-blog__body">
                            <span className="frm-blog__meta">
                              {article.category || msg.news.label}
                            </span>
                            <h3>
                              <Link href={href}>{article.title}</Link>
                            </h3>
                            {article.excerpt && (
                              <p className="frm-blog__summary">{article.excerpt}</p>
                            )}
                            <Link className="frm-link" href={href}>
                              {t.blogRead} <ArrowRight />
                            </Link>
                          </div>
                        </article>
                      );
                    })
                  : staticNews.map((post) => (
                      <article key={post.title} className="frm-blog__card" data-reveal>
                        <div className="frm-blog__media">
                          <FramoImg src={post.img} alt={post.alt} />
                        </div>
                        <div className="frm-blog__body">
                          <span className="frm-blog__meta">{post.cat}</span>
                          <h3>
                            <Link href={post.href}>{post.title}</Link>
                          </h3>
                          <Link className="frm-link" href={post.href}>
                            {t.blogRead} <ArrowRight />
                          </Link>
                        </div>
                      </article>
                    ))}
              </div>
            </div>
          </section>

          {/* --------------------------------------------------------- contact */}
          <section className="frm-section frm-section--dark" id="contact">
            <div className="frm-wrap frm-contact">
              <div className="frm-contact__details" data-reveal>
                <span className="frm-eyebrow">{t.contactEyebrow}</span>
                <h2 className="frm-h2">{msg.contact.title}</h2>
                <p className="frm-sub">{msg.contact.intro}</p>
                <dl className="frm-contact__dl">
                  <div>
                    <dt>{t.phoneLabel}</dt>
                    <dd>
                      <a href={VEXIM_PHONE_TEL_URL}>{VEXIM_PHONE_DISPLAY}</a>
                    </dd>
                  </div>
                  <div>
                    <dt>{t.emailLabel}</dt>
                    <dd>
                      <a href={`mailto:${PUBLIC_EMAIL}`}>{PUBLIC_EMAIL}</a>
                    </dd>
                  </div>
                  <div>
                    <dt>{t.addressLabel}</dt>
                    <dd>
                      {ADDRESS.streetAddress}, {ADDRESS.addressLocality}
                    </dd>
                  </div>
                  <div>
                    <dt>{t.hoursLabel}</dt>
                    <dd>
                      {OPENING_HOURS_LABELS.map((line) => (
                        <span key={line}>{line}</span>
                      ))}
                    </dd>
                  </div>
                </dl>
              </div>
              <div className="frm-contact__form" data-reveal>
                <h3>{t.contactFormTitle}</h3>
                <ConsultationForm
                  locale={locale}
                  options={CONSULTATION_OPTIONS[locale]}
                  labels={{
                    company: form.company,
                    companyHint: form.companyHint,
                    phone: form.phone,
                    email: form.email,
                    website: form.website,
                    service: form.service,
                    choose: form.choose,
                    markets: form.markets,
                    marketsHint: form.marketsHint,
                    submit: form.submit,
                  }}
                />
              </div>
            </div>
          </section>
        </main>
      </ConsultationProvider>

      {/* ---------------------------------------------------------- footer */}
      <footer className="frm-footer">
        <div className="frm-wrap">
          <div className="frm-footer__top">
            <div>
              <span className="frm-logo">
                <img
                  className="frm-nav__logo-img frm-footer__logo"
                  src="/brand/logo-320.webp"
                  alt="Vexim Global"
                  width={320}
                  height={205}
                  loading="lazy"
                  decoding="async"
                />
              </span>
              <p className="frm-footer__about">{t.footerAbout}</p>
              <p className="frm-footer__about">
                {ADDRESS.streetAddress}, {ADDRESS.addressLocality}
              </p>
            </div>
            <div className="frm-footer__col">
              <h4>{t.footerServices}</h4>
              <ul>
                <li><Link href="/services/fda">FDA</Link></li>
                <li><Link href="/services/gacc">GACC</Link></li>
                <li><Link href="/services/mfds">MFDS</Link></li>
                <li><Link href="/services/cosmetics/mocra-registration">MoCRA</Link></li>
                <li><Link href="/services/export-sales">Vexim Trade</Link></li>
              </ul>
            </div>
            <div className="frm-footer__col">
              <h4>{t.footerCompany}</h4>
              <ul>
                <li><a href="#services">{t.footerAll}</a></li>
                <li><a href="#onboarding">{t.footerProcess}</a></li>
                <li><a href="#case">{t.footerCase}</a></li>
                <li><Link href="/blog">{t.footerBlog}</Link></li>
                <li><Link href="/privacy">{t.footerPrivacy}</Link></li>
              </ul>
            </div>
            <div className="frm-footer__col">
              <h4>{t.footerContact}</h4>
              <ul>
                <li><a href={VEXIM_PHONE_TEL_URL}>{VEXIM_PHONE_DISPLAY}</a></li>
                <li><a href={`mailto:${PUBLIC_EMAIL}`}>{PUBLIC_EMAIL}</a></li>
                <li><a href={VEXIM_ZALO_URL}>Zalo</a></li>
                <li><a href="https://veximtrade.com">{isVi ? "Sàn Vexim Trade" : "Vexim Trade marketplace"}</a></li>
              </ul>
            </div>
          </div>
          <div className="frm-footer__bottom">
            <span>
              © {new Date().getFullYear()} {msg.footer.company}. {t.rights}
            </span>
            <span>
              <b>{BRAND_SLOGAN}</b>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
