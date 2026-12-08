/**
 * Nội dung trang chủ — nguồn duy nhất cho cả phần hiển thị lẫn JSON-LD.
 *
 * Bố cục và nội dung bám theo bản thiết kế đã được chủ website duyệt (ảnh chụp
 * trang "Trang chủ Vexim Global – Xuất khẩu quốc tế"): chín khối theo đúng thứ
 * tự hero → dịch vụ → dự án Libra → Vexim Trade → năng lực → kiến thức → liên hệ
 * → footer, và đúng từng câu chữ trong ảnh.
 *
 * Quy ước nội dung:
 * - Không khẩu hiệu, không từ đệm, không lặp tên thương hiệu trong tiêu đề.
 * - Chỉ nêu những gì kiểm chứng được. Con số 500 doanh nghiệp do chủ website
 *   xác nhận ngày 18/11/2026 và là số DOANH NGHIỆP (không phải số hồ sơ).
 * - Không thêm bất kỳ con số, thành tích hay đánh giá nào khác.
 * - Bản VI và EN được biên tập cùng nhau, không phải dịch máy.
 */

export type HomeLocale = "vi" | "en";

export type ServiceGroupId =
  | "export-compliance"
  | "market-development"
  | "trade";

export interface ServiceLink {
  name: string;
  href: string;
  /** Ghi chú ngắn cho menu; bỏ trống nếu tên đã đủ rõ. */
  note?: string;
}

export interface ServiceGroup {
  id: ServiceGroupId;
  /** Tên nhóm hiển thị trong menu và ở khối dịch vụ. */
  name: string;
  /** Một câu phạm vi. Không dùng làm khẩu hiệu. */
  summary: string;
  /** Với nhóm tuân thủ: chia theo thị trường. Với nhóm khác: một mục duy nhất. */
  markets: { id: string; name: string; links: ServiceLink[] }[];
}

/* ------------------------------------------------------------------ */
/* Điều hướng                                                          */
/* ------------------------------------------------------------------ */

/**
 * Menu cấp cao nhất tổ chức theo NHÓM NGHIỆP VỤ, không theo thị trường.
 * Bên trong nhóm "Tuân thủ xuất khẩu" mới chia tiếp theo thị trường.
 * Đây cũng là danh sách liên kết nội bộ chính thức tới các landing page:
 * mọi landing page đều nhận được liên kết từ header, không phải trốn trong
 * footer để nhồi liên kết.
 */
export const SERVICE_GROUPS: Record<HomeLocale, ServiceGroup[]> = {
  vi: [
    {
      id: "export-compliance",
      name: "Tuân thủ xuất khẩu",
      summary:
        "Chuẩn bị hồ sơ và đăng ký theo yêu cầu của cơ quan quản lý tại thị trường nhập khẩu.",
      markets: [
        {
          id: "us-fda",
          name: "Hoa Kỳ — FDA",
          links: [
            { name: "Đăng ký cơ sở thực phẩm", href: "/services/fda" },
            { name: "Gia hạn đăng ký", href: "/services/food/fda-renewal" },
            { name: "US Agent", href: "/services/us-agent" },
            { name: "FSVP", href: "/services/fsvp" },
            { name: "LLC & EIN", href: "/services/llc-ein" },
            { name: "Nhãn FDA", href: "/services/fda-label-check" },
            { name: "Prior Notice", href: "/services/food/prior-notice" },
            { name: "Truy xuất dữ liệu", href: "/services/ai-traceability" },
          ],
        },
        {
          id: "cn-gacc",
          name: "Trung Quốc — GACC",
          links: [{ name: "Đăng ký mã GACC", href: "/services/gacc" }],
        },
        {
          id: "kr-mfds",
          name: "Hàn Quốc — MFDS",
          links: [{ name: "Chứng nhận MFDS", href: "/services/mfds" }],
        },
        {
          id: "cosmetics-mocra",
          name: "Mỹ phẩm — MoCRA",
          links: [
            {
              name: "Đăng ký cơ sở",
              href: "/services/cosmetics/mocra-registration",
            },
            {
              name: "Liệt kê sản phẩm",
              href: "/services/cosmetics/product-listing",
            },
            {
              name: "Responsible Person",
              href: "/services/cosmetics/responsible-person",
            },
            {
              name: "Nhãn mỹ phẩm",
              href: "/services/cosmetics/label-compliance",
            },
            {
              name: "Rà soát thành phần",
              href: "/services/cosmetics/ingredient-review",
            },
            { name: "Gia hạn MoCRA", href: "/services/cosmetics/mocra-renewal" },
          ],
        },
      ],
    },
    {
      id: "market-development",
      name: "Phát triển thị trường",
      summary:
        "Sau khi hàng đã vào được thị trường: hồ sơ trực tuyến và hiện diện tìm kiếm ở nơi người mua tra cứu.",
      markets: [
        {
          id: "market-dev",
          name: "Kênh tiếp cận người mua",
          links: [
            { name: "Website xuất khẩu", href: "/#website" },
            { name: "SEO quốc tế", href: "/#seo" },
            {
              name: "Uỷ thác xuất khẩu",
              href: "/services/export-delegation",
            },
          ],
        },
      ],
    },
    {
      id: "trade",
      name: "Vexim Trade",
      summary:
        "Danh bạ nhà cung cấp nông sản Việt Nam cho người mua nước ngoài.",
      markets: [
        {
          id: "trade",
          name: "Sàn B2B",
          links: [
            { name: "Giới thiệu Vexim Trade", href: "/services/export-sales" },
            {
              name: "Đăng ký nhà cung cấp",
              href: "https://veximtrade.com/supplier/register",
            },
          ],
        },
      ],
    },
  ],
  en: [
    {
      id: "export-compliance",
      name: "Export compliance",
      summary:
        "Preparing and filing the registrations an importing market's regulator requires.",
      markets: [
        {
          id: "us-fda",
          name: "United States — FDA",
          links: [
            { name: "Food facility registration", href: "/services/fda" },
            { name: "Registration renewal", href: "/services/food/fda-renewal" },
            { name: "US Agent", href: "/services/us-agent" },
            { name: "FSVP", href: "/services/fsvp" },
            { name: "LLC & EIN", href: "/services/llc-ein" },
            { name: "FDA labelling", href: "/services/fda-label-check" },
            { name: "Prior Notice", href: "/services/food/prior-notice" },
            { name: "Data traceability", href: "/services/ai-traceability" },
          ],
        },
        {
          id: "cn-gacc",
          name: "China — GACC",
          links: [{ name: "GACC registration code", href: "/services/gacc" }],
        },
        {
          id: "kr-mfds",
          name: "South Korea — MFDS",
          links: [{ name: "MFDS certification", href: "/services/mfds" }],
        },
        {
          id: "cosmetics-mocra",
          name: "Cosmetics — MoCRA",
          links: [
            {
              name: "Facility registration",
              href: "/services/cosmetics/mocra-registration",
            },
            {
              name: "Product listing",
              href: "/services/cosmetics/product-listing",
            },
            {
              name: "Responsible Person",
              href: "/services/cosmetics/responsible-person",
            },
            {
              name: "Cosmetic labelling",
              href: "/services/cosmetics/label-compliance",
            },
            {
              name: "Ingredient review",
              href: "/services/cosmetics/ingredient-review",
            },
            { name: "MoCRA renewal", href: "/services/cosmetics/mocra-renewal" },
          ],
        },
      ],
    },
    {
      id: "market-development",
      name: "Market development",
      summary:
        "Once a product can enter the market: an online profile and search presence where buyers look.",
      markets: [
        {
          id: "market-dev",
          name: "Buyer-facing channels",
          links: [
            { name: "Export website", href: "/en#website" },
            { name: "International SEO", href: "/en#seo" },
            { name: "Export delegation", href: "/services/export-delegation" },
          ],
        },
      ],
    },
    {
      id: "trade",
      name: "Vexim Trade",
      summary:
        "A supplier directory of Vietnamese agricultural products for overseas buyers.",
      markets: [
        {
          id: "trade",
          name: "B2B directory",
          links: [
            { name: "About Vexim Trade", href: "/services/export-sales" },
            {
              name: "Supplier registration",
              href: "https://veximtrade.com/supplier/register",
            },
          ],
        },
      ],
    },
  ],
};

/** Dịch vụ mà biểu mẫu liên hệ cho phép chọn trước. */
export const CONSULTATION_OPTIONS: Record<
  HomeLocale,
  { id: string; name: string }[]
> = {
  vi: [
    { id: "fda", name: "Đăng ký cơ sở thực phẩm FDA" },
    { id: "us-agent", name: "US Agent / FSVP / LLC & EIN" },
    { id: "gacc", name: "Mã GACC (Trung Quốc)" },
    { id: "mfds", name: "Chứng nhận MFDS (Hàn Quốc)" },
    { id: "mocra", name: "Mỹ phẩm — MoCRA" },
    { id: "website", name: "Thiết kế website xuất khẩu" },
    { id: "seo", name: "SEO quốc tế" },
    { id: "trade", name: "Vexim Trade" },
  ],
  en: [
    { id: "fda", name: "FDA food facility registration" },
    { id: "us-agent", name: "US Agent / FSVP / LLC & EIN" },
    { id: "gacc", name: "GACC code (China)" },
    { id: "mfds", name: "MFDS certification (South Korea)" },
    { id: "mocra", name: "Cosmetics — MoCRA" },
    { id: "website", name: "Export website design" },
    { id: "seo", name: "International SEO" },
    { id: "trade", name: "Vexim Trade" },
  ],
};

/** Thị trường mục tiêu — lựa chọn cố định để biểu mẫu gửi dữ liệu sạch. */
export const MARKET_OPTIONS: Record<HomeLocale, string[]> = {
  vi: [
    "Hoa Kỳ",
    "Trung Quốc",
    "Hàn Quốc",
    "EU",
    "Nhật Bản",
    "Nhiều thị trường",
    "Chưa xác định",
  ],
  en: [
    "United States",
    "China",
    "South Korea",
    "EU",
    "Japan",
    "Several markets",
    "Not decided yet",
  ],
};

/* ------------------------------------------------------------------ */
/* Khối 1 — Hero                                                       */
/* ------------------------------------------------------------------ */

export const HOME_HERO = {
  vi: {
    h1: "Tuân thủ xuất khẩu và phát triển thị trường quốc tế",
    lead: "Vexim Global hỗ trợ doanh nghiệp thực phẩm Việt Nam đáp ứng các yêu cầu pháp lý tại thị trường nhập khẩu, xây dựng website và tiếp cận khách hàng quốc tế.",
    primaryCta: "Tìm hiểu dịch vụ",
    secondaryCta: "Liên hệ tư vấn",
    image: {
      src: "/home/vietnam-factory-exterior.webp",
      width: 1200,
      height: 655,
      alt: "Khu nhà xưởng của một doanh nghiệp sản xuất thực phẩm tại Việt Nam",
    },
    clientsLabel: "Khách hàng tiêu biểu",
  },
  en: {
    h1: "Export compliance and international market development",
    lead: "Vexim Global helps Vietnamese food businesses meet the legal requirements of their importing markets, build an export website and reach international buyers.",
    primaryCta: "See our services",
    secondaryCta: "Talk to us",
    image: {
      src: "/home/vietnam-factory-exterior.webp",
      width: 1200,
      height: 655,
      alt: "Production buildings of a food manufacturer in Vietnam",
    },
    clientsLabel: "Selected clients",
  },
} as const;

/** Logo thật của khách hàng, dùng lại từ tư liệu đã công bố ở /services/fda. */
export const HOME_CLIENT_LOGOS = [
  { name: "Libra", src: "/home/clients/libra.webp", width: 80, height: 80 },
  { name: "Green Foods", src: "/home/clients/green-foods.webp", width: 208, height: 80 },
  { name: "BimiFoods", src: "/home/clients/bimifoods.webp", width: 181, height: 80 },
  { name: "Dann Food", src: "/home/clients/dann-food.webp", width: 197, height: 80 },
  { name: "Pham Gia", src: "/home/clients/pham-gia.webp", width: 133, height: 80 },
] as const;

/* ------------------------------------------------------------------ */
/* Khối 2 — Dịch vụ: hai hàng ảnh ↔ thẻ, xen kẽ                        */
/* ------------------------------------------------------------------ */

export const HOME_SERVICES = {
  vi: {
    eyebrow: "DỊCH VỤ",
    title: "Dịch vụ của Vexim Global",
    lead: "Vexim Global giúp doanh nghiệp thực phẩm tuân thủ các yêu cầu xuất khẩu, hoàn thiện hồ sơ pháp lý và phát triển thị trường quốc tế một cách bền vững, hiệu quả.",
    rows: [
      {
        id: "compliance",
        tone: "image-left" as const,
        title: "Tư vấn tuân thủ xuất khẩu",
        text: "Hỗ trợ doanh nghiệp chuẩn bị, đăng ký và duy trì các yêu cầu pháp lý để xuất khẩu thực phẩm vào các thị trường trọng điểm.",
        image: {
          src: "/home/quality-lab-800.webp",
          srcSet: "/home/quality-lab-480.webp 480w, /home/quality-lab-800.webp 800w",
          alt: "Kỹ thuật viên phòng kiểm nghiệm đang kiểm tra mẫu thực phẩm",
        },
        links: [
          { name: "FDA Hoa Kỳ", href: "/services/fda" },
          { name: "GACC Trung Quốc", href: "/services/gacc" },
          { name: "MFDS Hàn Quốc", href: "/services/mfds" },
          {
            name: "MoCRA Hoa Kỳ",
            href: "/services/cosmetics/mocra-registration",
          },
        ],
        all: { label: "Xem tất cả dịch vụ", href: "/services" },
      },
      {
        id: "market",
        tone: "image-right" as const,
        title: "Phát triển thị trường quốc tế",
        text: "Nâng cao năng lực hiển diện, tiếp cận và kết nối với nhà nhập khẩu thông qua giải pháp số và nền tảng Vexim Trade.",
        image: {
          src: "/home/content-operations-800.webp",
          alt: "Máy tính xách tay trên bàn làm việc hiển thị trang quản trị nội dung",
        },
        links: [
          { name: "Thiết kế website xuất khẩu", href: "/#website" },
          { name: "SEO quốc tế", href: "/#seo" },
          { name: "Vexim Trade", href: "/services/export-sales" },
        ],
        all: null,
      },
    ],
  },
  en: {
    eyebrow: "SERVICES",
    title: "What Vexim Global does",
    lead: "Vexim Global helps food businesses meet export requirements, complete their regulatory files and develop international markets in a way that holds up over time.",
    rows: [
      {
        id: "compliance",
        tone: "image-left" as const,
        title: "Export compliance advisory",
        text: "Supporting businesses as they prepare, file and maintain the legal requirements for exporting food into key markets.",
        image: {
          src: "/home/quality-lab-800.webp",
          srcSet: "/home/quality-lab-480.webp 480w, /home/quality-lab-800.webp 800w",
          alt: "Laboratory technician checking a food sample",
        },
        links: [
          { name: "FDA United States", href: "/services/fda" },
          { name: "GACC China", href: "/services/gacc" },
          { name: "MFDS South Korea", href: "/services/mfds" },
          {
            name: "MoCRA United States",
            href: "/services/cosmetics/mocra-registration",
          },
        ],
        all: { label: "See all services", href: "/services" },
      },
      {
        id: "market",
        tone: "image-right" as const,
        title: "International market development",
        text: "Strengthening how a business is found and reached, and connecting it with importers through digital work and the Vexim Trade platform.",
        image: {
          src: "/home/content-operations-800.webp",
          alt: "Laptop on a desk showing a content dashboard",
        },
        links: [
          { name: "Export website design", href: "/#website" },
          { name: "International SEO", href: "/#seo" },
          { name: "Vexim Trade", href: "/services/export-sales" },
        ],
        all: null,
      },
    ],
  },
} as const;

/* ------------------------------------------------------------------ */
/* Khối 3 — Dự án tiêu biểu: Libra Việt Nam                            */
/* ------------------------------------------------------------------ */

export const HOME_CASE = {
  vi: {
    eyebrow: "DỰ ÁN TIÊU BIỂU",
    title: "Libra Việt Nam",
    lead: "Hỗ trợ doanh nghiệp sản xuất thực phẩm hoàn thiện hồ sơ, đăng ký cơ sở và bàn giao thông tin để đáp ứng yêu cầu xuất khẩu vào thị trường Hoa Kỳ.",
    link: { label: "Xem hồ sơ Libra đầy đủ", href: "/services/fda#case-libra" },
    steps: [
      {
        title: "Khảo sát cơ sở sản xuất",
        text: "Rà soát thông tin cơ sở và xác định phạm vi chuẩn bị hồ sơ.",
        image: "/home/case/factory-800.webp",
        srcSet: "/home/case/factory-480.webp 480w, /home/case/factory-800.webp 800w",
        alt: "Nhà máy Libra Việt Nam nhìn từ cổng",
      },
      {
        title: "Chuẩn bị tài liệu đăng ký",
        text: "Đối chiếu dữ liệu và hoàn thiện hồ sơ theo yêu cầu của FDA.",
        image: "/home/case/dossier-800.webp",
        srcSet:
          "/home/case/dossier-480.webp 480w, /home/case/dossier-800.webp 800w",
        alt: "Tờ khai đăng ký cơ sở thực phẩm gửi Cục Quản lý Thực phẩm và Dược phẩm Hoa Kỳ",
      },
      {
        title: "Thông tin đăng ký và bàn giao",
        text: "Hoàn tất đăng ký cơ sở không đồng nhận FDA và bàn giao đầy đủ thông tin cho doanh nghiệp.",
        image: "/home/case/certificate-800.webp",
        srcSet:
          "/home/case/certificate-480.webp 480w, /home/case/certificate-800.webp 800w",
        alt: "Giấy xác nhận đăng ký FDA cấp cho Công ty TNHH Việt Nam Libra",
      },
    ],
    /* Giữ giới hạn phạm vi của kết quả, theo quy định công bố. */
    disclaimers: [
      "Đăng ký cơ sở thực phẩm không phải là FDA phê duyệt chất lượng sản phẩm.",
    ],
  },
  en: {
    eyebrow: "SELECTED PROJECT",
    title: "Libra Vietnam",
    lead: "Supporting a food manufacturer to complete its file, register its facility and take delivery of the registration details required to export into the United States.",
    link: { label: "Read the full Libra case", href: "/services/fda#case-libra" },
    steps: [
      {
        title: "Facility review",
        text: "Checking the facility's information and defining the scope of the file.",
        image: "/home/case/factory-800.webp",
        srcSet: "/home/case/factory-480.webp 480w, /home/case/factory-800.webp 800w",
        alt: "Production buildings at Libra Vietnam",
      },
      {
        title: "Preparing the registration file",
        text: "Reconciling the data and completing the file to FDA requirements.",
        image: "/home/case/dossier-800.webp",
        srcSet:
          "/home/case/dossier-480.webp 480w, /home/case/dossier-800.webp 800w",
        alt: "Food facility registration form submitted to the U.S. Food and Drug Administration",
      },
      {
        title: "Registration details and handover",
        text: "Completing the FDA food facility registration and handing over the full registration details to the business.",
        image: "/home/case/certificate-800.webp",
        srcSet:
          "/home/case/certificate-480.webp 480w, /home/case/certificate-800.webp 800w",
        alt: "FDA registration confirmation issued to Vietnam Libra Company Limited",
      },
    ],
    disclaimers: [
      "Food facility registration is not an FDA approval of product quality.",
    ],
  },
} as const;

/* ------------------------------------------------------------------ */
/* Khối 4 — Vexim Trade                                               */
/* ------------------------------------------------------------------ */

export const HOME_TRADE = {
  vi: {
    title: "Kết nối với nhà nhập khẩu quốc tế",
    text: "Sau khi hoàn thiện tuân thủ và nâng cao hiển diện, doanh nghiệp có thể giới thiệu sản phẩm đến nhận yêu cầu báo giá từ nhà nhập khẩu trên Vexim Trade.",
    primary: { label: "Xem Vexim Trade", href: "/services/export-sales" },
    secondary: {
      label: "Đăng ký nhà cung cấp",
      href: "https://veximtrade.com/supplier/register",
    },
    image: {
      src: "/home/export/veximtrade-marketplace.webp",
      width: 760,
      height: 312,
      alt: "Trang chủ Vexim Trade",
      href: "https://www.veximtrade.com/",
    },
  },
  en: {
    title: "Connect with international importers",
    text: "Once compliance is in place and visibility has improved, a business can present its products and receive quote requests from importers on Vexim Trade.",
    primary: { label: "See Vexim Trade", href: "/services/export-sales" },
    secondary: {
      label: "Register as a supplier",
      href: "https://veximtrade.com/supplier/register",
    },
    image: {
      src: "/home/export/veximtrade-marketplace.webp",
      width: 760,
      height: 312,
      alt: "The Vexim Trade homepage",
      href: "https://www.veximtrade.com/",
    },
  },
} as const;

/* ------------------------------------------------------------------ */
/* Khối 5 — Năng lực và kinh nghiệm                                    */
/* ------------------------------------------------------------------ */

export const HOME_CAPABILITY = {
  vi: {
    title: "Năng lực và kinh nghiệm",
    lead: "Đồng hành cùng doanh nghiệp thực phẩm từ giai đoạn chuẩn bị hồ sơ, tuân thủ pháp lý đến phát triển thị trường và kết nối với nhà nhập khẩu.",
    items: [
      {
        icon: "shield" as const,
        title: "Tuân thủ và pháp lý",
        text: "Rà soát, chuẩn bị và đăng ký theo yêu cầu của các thị trường nhập khẩu.",
      },
      {
        icon: "layers" as const,
        title: "Phát triển năng lực thị trường",
        text: "Website xuất khẩu, SEO quốc tế và kết nối nhà mua hàng.",
      },
      {
        icon: "support" as const,
        title: "Đồng hành thực tế",
        text: "Hỗ trợ xuyên suốt quá trình, từ đánh giá ban đầu đến bàn giao kết quả.",
      },
    ],
    /**
     * Con số duy nhất được công bố. Chủ website xác nhận ngày 18/11/2026:
     * 500+ DOANH NGHIỆP (không phải số hồ sơ). Không suy diễn thêm.
     */
    proof: {
      value: "500+",
      label: "doanh nghiệp đã làm việc cùng Vexim Global",
    },
    scope: {
      title: "Thị trường và dịch vụ",
      items: [
        "Hoa Kỳ: FDA, US Agent, FSVP, LLC & EIN",
        "Trung Quốc: GACC",
        "Hàn Quốc: MFDS",
        "Mỹ phẩm Hoa Kỳ: MoCRA",
        "Ngôn ngữ làm việc: Tiếng Việt, Tiếng Anh",
      ],
    },
  },
  en: {
    title: "Capability and experience",
    lead: "Working with food businesses from preparing the file and meeting legal requirements through to developing the market and connecting with importers.",
    items: [
      {
        icon: "shield" as const,
        title: "Compliance and legal",
        text: "Reviewing, preparing and filing to the requirements of each importing market.",
      },
      {
        icon: "layers" as const,
        title: "Market capability",
        text: "Export website, international SEO and buyer connections.",
      },
      {
        icon: "support" as const,
        title: "Working alongside you",
        text: "Support throughout the process, from the first assessment to handover.",
      },
    ],
    proof: {
      value: "500+",
      label: "businesses have worked with Vexim Global",
    },
    scope: {
      title: "Markets and services",
      items: [
        "United States: FDA, US Agent, FSVP, LLC & EIN",
        "China: GACC",
        "South Korea: MFDS",
        "US cosmetics: MoCRA",
        "Working languages: Vietnamese, English",
      ],
    },
  },
} as const;

/* ------------------------------------------------------------------ */
/* Khối 6 — Kiến thức                                                  */
/* ------------------------------------------------------------------ */

/*
 * Khối kiến thức dẫn tới CHUYÊN MỤC THẬT của blog, không tới slug bài viết.
 *
 * Lý do: danh sách bài trên blog lấy từ CMS (Supabase); `lib/blog-data.tsx` chỉ
 * là dữ liệu mẫu cho trình soạn thảo và không được render ở `/blog/[slug]`.
 * Chuyên mục là route thật, luôn tồn tại, và đúng ngữ cảnh của khối này.
 */
export const HOME_KNOWLEDGE = {
  vi: {
    eyebrow: "KIẾN THỨC",
    title: "Kiến thức xuất khẩu",
    all: { label: "Xem tất cả bài viết", href: "/blog" },
    readMore: "Đọc bài viết",
    articles: [
      {
        title: "Hướng dẫn đăng ký cơ sở thực phẩm tại Hoa Kỳ",
        text: "Các bước chuẩn bị, yêu cầu hồ sơ và những lưu ý quan trọng khi đăng ký cơ sở với FDA.",
        href: "/blog/category/FDA",
        image: "/home/quality-lab-800.webp",
        srcSet: "/home/quality-lab-480.webp 480w, /home/quality-lab-800.webp 800w",
        alt: "Kỹ thuật viên phòng kiểm nghiệm kiểm tra mẫu thực phẩm",
      },
      {
        title: "Tìm hiểu thủ tục xuất khẩu sang Trung Quốc",
        text: "Tổng quan về yêu cầu, hồ sơ và quy trình đăng ký GACC cho doanh nghiệp thực phẩm.",
        href: "/blog/category/GACC",
        image: "/home/warehouse-loading-800.webp",
        srcSet:
          "/home/warehouse-loading-480.webp 480w, /home/warehouse-loading-800.webp 800w",
        alt: "Nhân viên kho đang xếp thùng hàng lên pallet",
      },
      {
        title: "Theo dõi thị trường và chính sách thương mại quốc tế",
        text: "Cập nhật xu hướng thị trường, chính sách nhập khẩu và các thay đổi ảnh hưởng đến xuất khẩu thực phẩm.",
        href: "/blog/category/Tin tức thị trường",
        image: "/home/port-logistics-800.webp",
        srcSet:
          "/home/port-logistics-480.webp 480w, /home/port-logistics-800.webp 800w",
        alt: "Container tại cảng biển lúc hoàng hôn",
      },
    ],
  },
  en: {
    eyebrow: "INSIGHTS",
    title: "Export knowledge",
    all: { label: "See all articles", href: "/blog" },
    readMore: "Read the article",
    articles: [
      {
        title: "Registering a food facility in the United States",
        text: "The preparation steps, the documents required and the points that matter when registering a facility with FDA.",
        href: "/blog/category/FDA",
        image: "/home/quality-lab-800.webp",
        srcSet: "/home/quality-lab-480.webp 480w, /home/quality-lab-800.webp 800w",
        alt: "Laboratory technician checking a food sample",
      },
      {
        title: "Understanding the export procedure to China",
        text: "An overview of the requirements, the file and the GACC registration process for food businesses.",
        href: "/blog/category/GACC",
        image: "/home/warehouse-loading-800.webp",
        srcSet:
          "/home/warehouse-loading-480.webp 480w, /home/warehouse-loading-800.webp 800w",
        alt: "Warehouse staff stacking cartons on a pallet",
      },
      {
        title: "Tracking markets and international trade policy",
        text: "Market trends, import policy and the changes that affect food exports.",
        href: "/blog/category/Tin tức thị trường",
        image: "/home/port-logistics-800.webp",
        srcSet:
          "/home/port-logistics-480.webp 480w, /home/port-logistics-800.webp 800w",
        alt: "Containers at a seaport at sunset",
      },
    ],
  },
} as const;

/* ------------------------------------------------------------------ */
/* Khối 7 — Liên hệ                                                    */
/* ------------------------------------------------------------------ */

export const HOME_CONTACT = {
  vi: {
    title: "Liên hệ tư vấn",
    lead: "Trao đổi với đội ngũ Vexim Global để được tư vấn giải pháp phù hợp với sản phẩm, thị trường và kế hoạch xuất khẩu của doanh nghiệp.",
    hoursLabel: "Giờ làm việc",
  },
  en: {
    title: "Talk to our team",
    lead: "Speak with the Vexim Global team about a solution that fits your product, your market and your export plan.",
    hoursLabel: "Opening hours",
  },
} as const;

/* ------------------------------------------------------------------ */
/* Footer — bốn cột theo bản thiết kế                                  */
/* ------------------------------------------------------------------ */

export const HOME_FOOTER = {
  vi: {
    description:
      "Vexim Global là đối tác đồng hành cùng doanh nghiệp thực phẩm Việt Nam trong tuân thủ xuất khẩu, phát triển thị trường và kết nối với nhà nhập khẩu quốc tế.",
    servicesTitle: "Dịch vụ",
    knowledgeTitle: "Kiến thức",
    contactTitle: "Liên hệ",
    services: [
      { name: "Đăng ký cơ sở thực phẩm FDA", href: "/services/fda" },
      { name: "US Agent tại Hoa Kỳ", href: "/services/us-agent" },
      { name: "FSVP", href: "/services/fsvp" },
      { name: "GACC Trung Quốc", href: "/services/gacc" },
      { name: "MFDS Hàn Quốc", href: "/services/mfds" },
      { name: "MoCRA Hoa Kỳ", href: "/services/cosmetics/mocra-registration" },
      { name: "Thiết kế website xuất khẩu", href: "/#website" },
      { name: "SEO quốc tế", href: "/#seo" },
      { name: "Vexim Trade", href: "/services/export-sales" },
    ],
    knowledge: [
      { name: "Tất cả bài viết", href: "/blog" },
      { name: "Hướng dẫn xuất khẩu", href: "/blog/category/Xuất nhập khẩu" },
      { name: "Cập nhật thị trường", href: "/blog/category/Tin tức thị trường" },
      { name: "Quy định và tiêu chuẩn", href: "/blog/category/Kiến thức pháp lý" },
      { name: "Cẩm nang doanh nghiệp", href: "/gioi-thieu" },
    ],
    hours: ["Thứ 2 - Thứ 6: 8:00 - 18:00", "Thứ 7: 8:00 - 12:00"],
    copyright: "© 2025 Vexim Global. All rights reserved.",
    legal: [
      { name: "Chính sách bảo mật", href: "/privacy" },
      { name: "Điều khoản sử dụng", href: "/privacy" },
    ],
  },
  en: {
    description:
      "Vexim Global works alongside Vietnamese food businesses on export compliance, market development and connections with international importers.",
    servicesTitle: "Services",
    knowledgeTitle: "Insights",
    contactTitle: "Contact",
    services: [
      { name: "FDA food facility registration", href: "/services/fda" },
      { name: "US Agent", href: "/services/us-agent" },
      { name: "FSVP", href: "/services/fsvp" },
      { name: "GACC China", href: "/services/gacc" },
      { name: "MFDS South Korea", href: "/services/mfds" },
      { name: "MoCRA United States", href: "/services/cosmetics/mocra-registration" },
      { name: "Export website design", href: "/#website" },
      { name: "International SEO", href: "/#seo" },
      { name: "Vexim Trade", href: "/services/export-sales" },
    ],
    knowledge: [
      { name: "All articles", href: "/blog" },
      { name: "Export guides", href: "/blog/category/Xuất nhập khẩu" },
      { name: "Market updates", href: "/blog/category/Tin tức thị trường" },
      { name: "Rules and standards", href: "/blog/category/Kiến thức pháp lý" },
      { name: "Business handbook", href: "/gioi-thieu" },
    ],
    hours: ["Monday - Friday: 8:00 - 18:00", "Saturday: 8:00 - 12:00"],
    copyright: "© 2025 Vexim Global. All rights reserved.",
    legal: [
      { name: "Privacy policy", href: "/en/privacy" },
      { name: "Terms of use", href: "/en/privacy" },
    ],
  },
} as const;
