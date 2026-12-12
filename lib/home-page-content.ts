/**
 * Nội dung trang chủ: nguồn duy nhất cho cả phần hiển thị lẫn JSON-LD.
 *
 * Định vị: tuân thủ xuất khẩu là năng lực cốt lõi và là lý do khách liên hệ;
 * phát triển thị trường (Vexim Trade, website, SEO quốc tế) là hướng mở rộng
 * và chỉ xuất hiện như vậy. Vì thế thứ tự nhóm dịch vụ ở đây KHÔNG được đảo:
 * tuân thủ đứng trước, thương mại đứng sau.
 *
 * Quy ước nội dung:
 * - Không khẩu hiệu, không từ đệm, không lặp tên thương hiệu trong tiêu đề.
 * - Chỉ nêu những gì kiểm chứng được. Con số 500 doanh nghiệp do chủ website
 *   xác nhận ngày 18/11/2026 và là số DOANH NGHIỆP (không phải số hồ sơ).
 *   Không thêm bất kỳ con số, thành tích hay đánh giá nào khác.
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
          name: "Hoa Kỳ: FDA",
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
          name: "Trung Quốc: GACC",
          links: [{ name: "Đăng ký mã GACC", href: "/services/gacc" }],
        },
        {
          id: "kr-mfds",
          name: "Hàn Quốc: MFDS",
          links: [{ name: "Chứng nhận MFDS", href: "/services/mfds" }],
        },
        {
          id: "cosmetics-mocra",
          name: "Mỹ phẩm: MoCRA",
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
            { name: "Uỷ thác xuất khẩu", href: "/services/export-delegation" },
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
          name: "United States: FDA",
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
          name: "China: GACC",
          links: [{ name: "GACC registration code", href: "/services/gacc" }],
        },
        {
          id: "kr-mfds",
          name: "South Korea: MFDS",
          links: [{ name: "MFDS certification", href: "/services/mfds" }],
        },
        {
          id: "cosmetics-mocra",
          name: "Cosmetics: MoCRA",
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
    { id: "fda", name: "Đăng ký FDA / US Agent" },
    { id: "gacc", name: "Mã GACC (Trung Quốc)" },
    { id: "mfds", name: "Chứng nhận MFDS (Hàn Quốc)" },
    { id: "mocra", name: "Mỹ phẩm: MoCRA" },
    { id: "website", name: "Website xuất khẩu" },
    { id: "seo", name: "SEO quốc tế" },
    { id: "trade", name: "Vexim Trade" },
  ],
  en: [
    { id: "fda", name: "FDA registration / US Agent" },
    { id: "gacc", name: "GACC code (China)" },
    { id: "mfds", name: "MFDS certification (South Korea)" },
    { id: "mocra", name: "Cosmetics: MoCRA" },
    { id: "website", name: "Export website" },
    { id: "seo", name: "International SEO" },
    { id: "trade", name: "Vexim Trade" },
  ],
};

/* ------------------------------------------------------------------ */
/* Khối 1: Hero                                                       */
/* ------------------------------------------------------------------ */

export const HOME_HERO = {
  vi: {
    h1: "Đưa sản phẩm Việt đến đúng thị trường, đúng cách.",
    lead: "Mỗi thị trường có yêu cầu riêng. Vexim giúp doanh nghiệp nhìn rõ việc cần chuẩn bị — từ tuân thủ xuất khẩu đến hiện diện trực tuyến và kết nối người mua quốc tế.",
    primaryCta: "Tìm hướng đi phù hợp",
    secondaryCta: "Bắt đầu cuộc trao đổi",
    image: {
      src: "/home/vexim-home-hero.jpg",
      width: 1536,
      height: 640,
      alt: "Doanh nghiệp Việt Nam trao đổi về hoạt động xuất khẩu tại cơ sở sản xuất thực phẩm",
    },
  },
  en: {
    h1: "Take Vietnamese products to the right markets, the right way.",
    lead: "Every market has its own requirements. Vexim helps you see what needs to happen next — from export compliance to online presence and buyer connections.",
    primaryCta: "Find your next step",
    secondaryCta: "Start a conversation",
    image: {
      src: "/home/vexim-home-hero.jpg",
      width: 1536,
      height: 640,
      alt: "Vietnamese businesses discussing export operations at a food production facility",
    },
  },
} as const;

/* ------------------------------------------------------------------ */
/* Khối 2: Khách hàng                                                 */
/* ------------------------------------------------------------------ */

/** Logo thật của khách hàng, dùng lại từ tư liệu đã công bố ở /services/fda. */
export const HOME_CLIENT_LOGOS = [
  { name: "Libra", src: "/home/clients/libra.webp", width: 80, height: 80 },
  { name: "Green Foods", src: "/home/clients/green-foods.webp", width: 208, height: 80 },
  { name: "BimiFoods", src: "/home/clients/bimifoods.webp", width: 181, height: 80 },
  { name: "Dann Food", src: "/home/clients/dann-food.webp", width: 197, height: 80 },
  { name: "Pham Gia", src: "/home/clients/pham-gia.webp", width: 133, height: 80 },
] as const;

/* ------------------------------------------------------------------ */
/* Khối 3: Dịch vụ                                                    */
/* ------------------------------------------------------------------ */

export const HOME_SERVICES = {
  vi: {
    title: "Dịch vụ tuân thủ và phát triển thị trường",
    lead: "Mỗi nhóm dịch vụ có trang riêng mô tả phạm vi, quy trình, hồ sơ cần chuẩn bị và đầu mối liên hệ. Phần dưới chỉ tóm tắt phạm vi.",
  },
  en: {
    title: "Compliance and market development services",
    lead: "Each group has its own page covering scope, process, the documents required and who to contact. This page only summarises scope.",
  },
} as const;

/* ------------------------------------------------------------------ */
/* Khối 4: Dự án đã triển khai                                        */
/* ------------------------------------------------------------------ */

export const HOME_CASE = {
  vi: {
    title: "Một trường hợp đã hoàn tất: Libra Việt Nam",
    lead: "Doanh nghiệp sản xuất bánh kẹo cần hồ sơ cho kế hoạch xuất khẩu sang Hoa Kỳ. Vexim Global rà soát nhà máy, chuẩn bị hồ sơ, hoàn tất đăng ký cơ sở và bàn giao thông tin đăng ký.",
    steps: [
      {
        title: "Rà soát nhà máy",
        text: "Đối chiếu điều kiện cơ sở sản xuất với thông tin cần khai trong hồ sơ đăng ký.",
        image: "/home/case/factory-800.webp",
        srcSet:
          "/home/case/factory-480.webp 480w, /home/case/factory-800.webp 800w",
        alt: "Khu sản xuất của nhà máy Libra Việt Nam",
      },
      {
        title: "Chuẩn bị và nộp hồ sơ",
        text: "Tập hợp dữ liệu cơ sở, đăng ký theo phạm vi đã thống nhất với doanh nghiệp.",
        image: "/home/case/registration-800.webp",
        srcSet:
          "/home/case/registration-480.webp 480w, /home/case/registration-800.webp 800w",
        alt: "Thông tin xác nhận đăng ký cơ sở thực phẩm của Libra Việt Nam",
      },
      {
        title: "Bàn giao và theo kế hoạch xuất khẩu",
        text: "Bàn giao thông tin đăng ký, hướng dẫn cập nhật và lịch gia hạn.",
        image: "/home/case/shipment-800.webp",
        srcSet:
          "/home/case/shipment-480.webp 480w, /home/case/shipment-800.webp 800w",
        alt: "Tư liệu lô hàng trong kế hoạch xuất khẩu của Libra Việt Nam",
      },
    ],
    /* Bắt buộc giữ: giới hạn phạm vi của kết quả, theo quy định công bố. */
    disclaimers: [
      "Đăng ký cơ sở thực phẩm không phải là FDA phê duyệt chất lượng sản phẩm.",
      "Kết quả của một doanh nghiệp không phải bảo đảm thông quan cho mọi lô hàng.",
    ],
    link: { label: "Xem hồ sơ Libra đầy đủ", href: "/services/fda#case-libra" },
  },
  en: {
    title: "A completed case: Libra Vietnam",
    lead: "A confectionery manufacturer needed documentation for an export plan to the United States. Vexim Global reviewed the facility, prepared the file, completed the facility registration and handed over the registration details.",
    steps: [
      {
        title: "Facility review",
        text: "Checking the production site against the information a facility registration requires.",
        image: "/home/case/factory-800.webp",
        srcSet:
          "/home/case/factory-480.webp 480w, /home/case/factory-800.webp 800w",
        alt: "Production area at the Libra Vietnam facility",
      },
      {
        title: "Preparing and filing",
        text: "Assembling facility data and filing within the scope agreed with the business.",
        image: "/home/case/registration-800.webp",
        srcSet:
          "/home/case/registration-480.webp 480w, /home/case/registration-800.webp 800w",
        alt: "Confirmation details for the Libra Vietnam food facility registration",
      },
      {
        title: "Handover and export follow-up",
        text: "Handing over the registration details, update guidance and the renewal schedule.",
        image: "/home/case/shipment-800.webp",
        srcSet:
          "/home/case/shipment-480.webp 480w, /home/case/shipment-800.webp 800w",
        alt: "Shipment material from the Libra Vietnam export plan",
      },
    ],
    disclaimers: [
      "Food facility registration is not an FDA approval of product quality.",
      "One company's result does not guarantee clearance for every shipment.",
    ],
    link: { label: "Read the full Libra case", href: "/services/fda#case-libra" },
  },
} as const;

/* ------------------------------------------------------------------ */
/* Khối 5: Vexim Trade                                                */
/* ------------------------------------------------------------------ */

export const HOME_TRADE = {
  vi: {
    title: "Kênh bán hàng sau khi hàng đã vào được thị trường",
    text: "Vexim Trade giới thiệu nhà cung cấp nông sản Việt Nam tới người mua nước ngoài: hồ sơ theo quy cách ngành, xác minh từng bước, yêu cầu báo giá gửi thẳng đến doanh nghiệp.",
    primary: { label: "Xem Vexim Trade", href: "/services/export-sales" },
    secondary: {
      label: "Đăng ký nhà cung cấp",
      href: "https://veximtrade.com/supplier/register",
    },
  },
  en: {
    title: "A sales channel once a product can enter the market",
    text: "Vexim Trade introduces Vietnamese agricultural suppliers to overseas buyers: profiles in the industry's format, verification step by step, and quote requests delivered straight to the business.",
    primary: { label: "About Vexim Trade", href: "/services/export-sales" },
    secondary: {
      label: "Supplier registration",
      href: "https://veximtrade.com/supplier/register",
    },
  },
} as const;

/* ------------------------------------------------------------------ */
/* Khối 6: Năng lực & kinh nghiệm                                     */
/* ------------------------------------------------------------------ */

export const HOME_CAPABILITY = {
  vi: {
    title: "Cách chúng tôi làm việc",
    lead: "Bốn bước áp dụng cho mọi thị trường. Phần doanh nghiệp cung cấp và phần Vexim thực hiện được chốt thành danh mục đầu việc trước khi bắt đầu.",
    steps: [
      {
        title: "Xác định thị trường và sản phẩm",
        text: "Làm rõ mặt hàng, thị trường đích và mốc thời gian xuất hàng, từ đó xác định đúng bộ thủ tục cần có.",
      },
      {
        title: "Rà soát hồ sơ hiện có",
        text: "Đối chiếu giấy tờ, thông tin cơ sở sản xuất và nhãn hiện tại với yêu cầu của thị trường đó.",
      },
      {
        title: "Chuẩn bị và nộp hồ sơ",
        text: "Lập danh mục đầu việc, phân công rõ phần doanh nghiệp cung cấp và phần Vexim thực hiện.",
      },
      {
        title: "Theo dõi, bổ sung, bàn giao",
        text: "Xử lý yêu cầu bổ sung của cơ quan quản lý, bàn giao kết quả và lịch gia hạn cần theo dõi.",
      },
    ],
    /**
     * Con số duy nhất được công bố. Chủ website xác nhận ngày 18/11/2026:
     * 500+ DOANH NGHIỆP (không phải số hồ sơ). Không suy diễn thêm.
     */
    proof: {
      value: "500+",
      label: "doanh nghiệp Việt Nam đã làm việc cùng Vexim Global",
    },
    scope: {
      title: "Phạm vi công việc",
      items: [
        "Thị trường Hoa Kỳ: FDA, US Agent, FSVP, LLC & EIN",
        "Thị trường Trung Quốc: mã GACC",
        "Thị trường Hàn Quốc: MFDS",
        "Mỹ phẩm vào Hoa Kỳ: MoCRA",
        "Hồ sơ pháp lý tại Mỹ: US Agent, LLC, EIN",
        "Ngôn ngữ làm việc: tiếng Việt, tiếng Anh",
      ],
    },
  },
  en: {
    title: "How we work",
    lead: "Four steps applied to every market. What the business provides and what Vexim handles is agreed as a task list before work starts.",
    steps: [
      {
        title: "Define the market and the product",
        text: "Establishing the product, the target market and the shipping timeline, which determines the exact set of procedures required.",
      },
      {
        title: "Review what already exists",
        text: "Checking current paperwork, facility information and labelling against that market's requirements.",
      },
      {
        title: "Prepare and file",
        text: "Building the task list and agreeing which parts the business supplies and which parts Vexim handles.",
      },
      {
        title: "Follow up, supplement, hand over",
        text: "Handling regulator requests for further information, handing over the result and the renewal dates to track.",
      },
    ],
    proof: {
      value: "500+",
      label: "Vietnamese businesses have worked with Vexim Global",
    },
    scope: {
      title: "Scope of work",
      items: [
        "United States: FDA, US Agent, FSVP, LLC & EIN",
        "China: GACC registration code",
        "South Korea: MFDS",
        "Cosmetics into the United States: MoCRA",
        "US legal presence: US Agent, LLC, EIN",
        "Working languages: Vietnamese, English",
      ],
    },
  },
} as const;

/* ------------------------------------------------------------------ */
/* Khối 7: Kiến thức                                                  */
/* ------------------------------------------------------------------ */

/*
 * Card bài viết lấy trực tiếp từ các bài đã xuất bản trong Supabase.
 * Đây chỉ là tiêu đề và mô tả mặc định cho khối; danh sách bài không dùng dữ liệu mẫu.
 */
export const HOME_KNOWLEDGE = {
  vi: {
    title: "Tài liệu và ghi chú về tuân thủ xuất khẩu",
    lead: "Những thay đổi về quy định và cách chuẩn bị hồ sơ theo từng thị trường.",
    all: { label: "Xem blog", href: "/blog" },
  },
  en: {
    title: "Notes on export compliance",
    lead: "Regulatory changes and how filings are prepared market by market.",
    all: { label: "Read the blog", href: "/blog" },
  },
} as const;

/* ------------------------------------------------------------------ */
/* Khối 8: Liên hệ                                                    */
/* ------------------------------------------------------------------ */

export const HOME_CONTACT = {
  vi: {
    title: "Trao đổi về thị trường bạn cần vào",
    lead: "Cho chúng tôi biết sản phẩm, thị trường và mốc thời gian. Nếu hồ sơ chưa đủ điều kiện, chúng tôi sẽ nói rõ ngay từ đầu.",
  },
  en: {
    title: "Tell us the market you need to enter",
    lead: "Send us the product, the market and your timeline. If the file is not eligible yet, we will say so at the start.",
  },
} as const;

/* ------------------------------------------------------------------ */
/* Footer: chỉ những đích chính, không trộn dịch vụ của nhiều thị trường */
/* ------------------------------------------------------------------ */

export const HOME_FOOTER_LINKS: Record<
  HomeLocale,
  { name: string; href: string }[]
> = {
  vi: [
    { name: "Đăng ký cơ sở thực phẩm FDA", href: "/services/fda" },
    { name: "US Agent tại Hoa Kỳ", href: "/services/us-agent" },
    { name: "FSVP", href: "/services/fsvp" },
    { name: "LLC & EIN", href: "/services/llc-ein" },
    { name: "Mã GACC (Trung Quốc)", href: "/services/gacc" },
    { name: "Chứng nhận MFDS (Hàn Quốc)", href: "/services/mfds" },
    { name: "MoCRA cho mỹ phẩm", href: "/services/cosmetics/mocra-registration" },
    { name: "Vexim Trade", href: "/services/export-sales" },
  ],
  en: [
    { name: "FDA food facility registration", href: "/services/fda" },
    { name: "US Agent", href: "/services/us-agent" },
    { name: "FSVP", href: "/services/fsvp" },
    { name: "LLC & EIN", href: "/services/llc-ein" },
    { name: "GACC registration code (China)", href: "/services/gacc" },
    { name: "MFDS certification (Korea)", href: "/services/mfds" },
    { name: "MoCRA for cosmetics", href: "/services/cosmetics/mocra-registration" },
    { name: "Vexim Trade", href: "/services/export-sales" },
  ],
};
