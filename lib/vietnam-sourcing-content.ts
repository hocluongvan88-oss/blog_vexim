/**
 * Nội dung trang Vietnam Sourcing (`/vietnam-sourcing` VI, `/en/vietnam-sourcing` EN).
 *
 * Ngôn ngữ chính của trang là tiếng Anh (khách mục tiêu: nhà mua quốc tế);
 * bản tiếng Việt biên tập tự nhiên theo cùng cấu trúc. Không hứa hẹn đơn hàng,
 * không cam kết năng lực nhà cung cấp và không nêu số liệu kiểm chứng được.
 */

export type SourcingLocale = "en" | "vi"

export const SOURCING_PAGE = {
  path: "/vietnam-sourcing",
  enPath: "/en/vietnam-sourcing",
  meta: {
    en: {
      title: "Vietnam Sourcing Assistance | Vexim Global",
      description:
        "Vexim helps international buyers identify potential Vietnamese manufacturers, review supplier information and establish direct business connections.",
    },
    vi: {
      title: "Hỗ trợ tìm nguồn cung ứng Việt Nam | Vexim Global",
      description:
        "Vexim giúp nhà mua quốc tế tìm nhà sản xuất Việt Nam phù hợp, rà soát thông tin nhà cung cấp và thiết lập kết nối kinh doanh trực tiếp.",
    },
  },
  h1: {
    en: "Source Products from Vietnam with Greater Confidence",
    vi: "Tìm nguồn sản phẩm từ Việt Nam với độ tin cậy cao hơn",
  },
  lead: {
    en: "Vexim helps international buyers identify potential Vietnamese manufacturers, review supplier information and establish direct business connections.",
    vi: "Vexim giúp nhà mua quốc tế xác định nhà sản xuất Việt Nam tiềm năng, rà soát thông tin nhà cung cấp và thiết lập kết nối kinh doanh trực tiếp.",
  },
} as const

export const SOURCING_WHY = {
  title: { en: "Why Source from Vietnam?", vi: "Vì sao tìm nguồn từ Việt Nam?" },
  lead: {
    en: "Vietnam is an established manufacturing and processing base for food and agricultural products, with a supplier market that varies widely by product and region.",
    vi: "Việt Nam là cơ sở sản xuất và chế biến thực phẩm, nông sản đã có vị trí nhất định, với thị trường nhà cung cấp khác nhau rõ rệt theo sản phẩm và vùng miền.",
  },
  points: [
    {
      en: {
        title: "Strong export categories",
        text: "Vietnam is a major exporter of coffee, cashew nuts, pepper, rice, seafood and processed food, with suppliers ranging from large processors to regional manufacturers.",
      },
      vi: {
        title: "Nhóm hàng xuất khẩu thế mạnh",
        text: "Việt Nam là nước xuất khẩu lớn về cà phê, hạt điều, tiêu, gạo, thuỷ sản và thực phẩm chế biến, với nhà cung cấp từ nhà máy lớn đến cơ sở vùng miền.",
      },
    },
    {
      en: {
        title: "Growing processing industry",
        text: "More Vietnamese manufacturers now work to international specifications, with food safety systems and export documentation in place for demanding markets.",
      },
      vi: {
        title: "Ngành chế biến đang phát triển",
        text: "Ngày càng nhiều nhà sản xuất Việt Nam làm việc theo quy cách quốc tế, có hệ thống an toàn thực phẩm và hồ sơ xuất khẩu cho các thị trường khắt khe.",
      },
    },
    {
      en: {
        title: "Open trade access",
        text: "Vietnam participates in major trade agreements such as CPTPP, EVFTA and RCEP, which shape tariff and documentation requirements for many product lines.",
      },
      vi: {
        title: "Quan hệ thương mại mở",
        text: "Việt Nam tham gia các hiệp định thương mại lớn như CPTPP, EVFTA và RCEP, ảnh hưởng đến yêu cầu thuế quan và hồ sơ của nhiều nhóm hàng.",
      },
    },
    {
      en: {
        title: "A market that needs navigation",
        text: "Supplier information is fragmented across regions and directories. Choosing a partner requires local knowledge, direct contact and careful review.",
      },
      vi: {
        title: "Thị trường cần người dẫn đường",
        text: "Thông tin nhà cung cấp phân tán theo vùng miền và danh bạ. Chọn đúng đối tác cần hiểu biết thị trường, liên hệ trực tiếp và rà soát kỹ.",
      },
    },
  ],
} as const

export const SOURCING_SUPPORT = {
  title: { en: "How Vexim Supports Buyers", vi: "Vexim hỗ trợ nhà mua như thế nào" },
  lead: {
    en: "Vexim provides structured sourcing assistance, relevant supplier information and transparent introductions. Vexim is not a mass-market B2B marketplace and does not sell supplier contact lists.",
    vi: "Vexim cung cấp hỗ trợ tìm nguồn có cấu trúc, thông tin nhà cung cấp phù hợp và kết nối minh bạch. Vexim không phải sàn B2B đại chúng và không bán danh sách liên hệ nhà cung cấp.",
  },
  items: [
    {
      en: "Understanding buyer requirements and product specifications.",
      vi: "Tìm hiểu yêu cầu của nhà mua và quy cách sản phẩm.",
    },
    {
      en: "Identifying potential Vietnamese manufacturers and suppliers.",
      vi: "Xác định nhà sản xuất và nhà cung cấp Việt Nam tiềm năng.",
    },
    {
      en: "Initial supplier screening and capability assessment.",
      vi: "Sàng lọc ban đầu và đánh giá năng lực nhà cung cấp.",
    },
    {
      en: "Reviewing available business, product and certification information.",
      vi: "Rà soát thông tin doanh nghiệp, sản phẩm và chứng nhận có được.",
    },
    {
      en: "Facilitating direct communication between buyers and suppliers.",
      vi: "Hỗ trợ liên lạc trực tiếp giữa nhà mua và nhà cung cấp.",
    },
    {
      en: "Supporting the sourcing process and follow-up.",
      vi: "Đồng hành trong quá trình tìm nguồn và theo dõi.",
    },
  ],
  note: {
    en: "Vexim does not guarantee orders, supplier performance or export results. Commercial terms are agreed directly between the buyer and the supplier.",
    vi: "Vexim không cam kết đơn hàng, năng lực nhà cung cấp hoặc kết quả xuất khẩu. Điều kiện thương mại được thoả thuận trực tiếp giữa nhà mua và nhà cung cấp.",
  },
} as const

export const SOURCING_PROCESS = {
  title: { en: "Our Sourcing Process", vi: "Quy trình tìm nguồn cung ứng" },
  steps: [
    {
      en: {
        title: "Buyer Requirements",
        text: "Understand product specifications, quality expectations, target prices and order quantities.",
      },
      vi: {
        title: "Yêu cầu của nhà mua",
        text: "Tìm hiểu quy cách sản phẩm, kỳ vọng chất lượng, giá mục tiêu và số lượng đặt hàng.",
      },
    },
    {
      en: {
        title: "Supplier Research",
        text: "Identify manufacturers and suppliers matching the buyer's requirements.",
      },
      vi: {
        title: "Nghiên cứu nhà cung cấp",
        text: "Xác định nhà sản xuất và nhà cung cấp phù hợp với yêu cầu của nhà mua.",
      },
    },
    {
      en: {
        title: "Initial Screening",
        text: "Review available company information, production capabilities and relevant documentation.",
      },
      vi: {
        title: "Sàng lọc ban đầu",
        text: "Rà soát thông tin doanh nghiệp, năng lực sản xuất và tài liệu liên quan.",
      },
    },
    {
      en: {
        title: "Direct Introduction",
        text: "Introduce suitable suppliers to buyers and facilitate initial communication.",
      },
      vi: {
        title: "Kết nối trực tiếp",
        text: "Giới thiệu nhà cung cấp phù hợp và hỗ trợ liên hệ ban đầu giữa hai bên.",
      },
    },
  ],
} as const

export const SOURCING_CATEGORIES = {
  title: { en: "Product Categories", vi: "Nhóm sản phẩm" },
  lead: {
    en: "Vexim works primarily with food and agricultural products. Availability and supplier coverage vary by category and are confirmed case by case.",
    vi: "Vexim làm việc chủ yếu với thực phẩm và nông sản. Khả năng đáp ứng và phạm vi nhà cung cấp khác nhau theo từng nhóm và được xác nhận theo từng trường hợp.",
  },
  items: [
    { en: "Coffee & Tea", vi: "Cà phê & trà" },
    { en: "Cashew Nuts & Agricultural Products", vi: "Hạt điều & nông sản" },
    { en: "Pepper & Spices", vi: "Tiêu & gia vị" },
    { en: "Frozen Fruits", vi: "Trái cây đông lạnh" },
    { en: "Processed Food & Beverages", vi: "Thực phẩm chế biến & đồ uống" },
    { en: "Rice & Grain Products", vi: "Gạo & sản phẩm từ hạt" },
  ],
  note: {
    en: "This list describes the categories Vexim can assist with. It is not a claim that verified suppliers are available for every category at all times.",
    vi: "Danh sách mô tả các nhóm Vexim có thể hỗ trợ. Đây không phải khẳng định luôn có nhà cung cấp đã xác minh cho mọi nhóm hàng.",
  },
} as const

export const SOURCING_ASSESSMENT = {
  title: { en: "Supplier Assessment Approach", vi: "Cách tiếp cận đánh giá nhà cung cấp" },
  lead: {
    en: "Assessment is based on information that can be reviewed at the time of the request. Vexim reports what is available and flags what is missing, so buyers decide on a factual basis.",
    vi: "Đánh giá dựa trên thông tin có thể rà soát tại thời điểm yêu cầu. Vexim phản ánh những gì có được và chỉ ra những gì còn thiếu để nhà mua quyết định trên cơ sở thực tế.",
  },
  items: [
    {
      en: "Business registration and basic company information.",
      vi: "Giấy đăng ký doanh nghiệp và thông tin công ty cơ bản.",
    },
    {
      en: "Production capabilities relevant to the requested product.",
      vi: "Năng lực sản xuất liên quan đến sản phẩm yêu cầu.",
    },
    {
      en: "Available certifications and documentation (for example food safety certificates).",
      vi: "Chứng nhận và tài liệu có được (ví dụ chứng nhận an toàn thực phẩm).",
    },
    {
      en: "Sample, specification and pricing information where suppliers provide it.",
      vi: "Thông tin mẫu, quy cách và giá khi nhà cung cấp cung cấp được.",
    },
  ],
  note: {
    en: "Reviews are based on available documents and public information. They are not audits and do not guarantee supplier performance.",
    vi: "Việc rà soát dựa trên tài liệu có được và thông tin công khai. Đây không phải kiểm toán và không cam kết năng lực nhà cung cấp.",
  },
} as const

export const SOURCING_FAQ = [
  {
    question: {
      en: "What does the sourcing service include?",
      vi: "Dịch vụ tìm nguồn cung ứng bao gồm những gì?",
    },
    answer: {
      en: "Vexim reviews your requirements, identifies potential Vietnamese suppliers, screens available information and introduces suitable suppliers to you. Commercial terms and contracts are agreed directly between you and the supplier.",
      vi: "Vexim rà soát yêu cầu của bạn, xác định nhà cung cấp Việt Nam tiềm năng, sàng lọc thông tin có được và giới thiệu nhà cung cấp phù hợp. Điều kiện thương mại và hợp đồng được thoả thuận trực tiếp giữa bạn và nhà cung cấp.",
    },
  },
  {
    question: {
      en: "How are sourcing requests charged?",
      vi: "Yêu cầu tìm nguồn được tính phí như thế nào?",
    },
    answer: {
      en: "Fees depend on the product category, the amount of research involved and the level of support requested. Vexim confirms the scope and fee before starting work.",
      vi: "Chi phí phụ thuộc nhóm sản phẩm, khối lượng nghiên cứu và mức độ hỗ trợ yêu cầu. Vexim xác nhận phạm vi và chi phí trước khi bắt đầu.",
    },
  },
  {
    question: {
      en: "How long does it take to receive supplier introductions?",
      vi: "Mất bao lâu để nhận được giới thiệu nhà cung cấp?",
    },
    answer: {
      en: "It depends on the product and how specific the requirements are. Vexim confirms an expected timeline after reviewing your request, and some categories take longer than others.",
      vi: "Thời gian phụ thuộc sản phẩm và mức độ cụ thể của yêu cầu. Vexim xác nhận lịch dự kiến sau khi rà soát; có nhóm hàng cần nhiều thời gian hơn nhóm khác.",
    },
  },
  {
    question: {
      en: "Does Vexim guarantee supplier quality or export results?",
      vi: "Vexim có cam kết chất lượng nhà cung cấp hoặc kết quả xuất khẩu không?",
    },
    answer: {
      en: "No. Vexim provides structured assistance, supplier information and introductions based on available data. Buyers should verify suppliers, negotiate terms and make their own commercial decisions.",
      vi: "Không. Vexim cung cấp hỗ trợ có cấu trúc, thông tin và kết nối dựa trên dữ liệu có được. Nhà mua cần tự xác minh nhà cung cấp, đàm phán điều kiện và ra quyết định kinh doanh của mình.",
    },
  },
  {
    question: {
      en: "What information should I provide in a sourcing request?",
      vi: "Tôi nên cung cấp thông tin gì trong yêu cầu tìm nguồn?",
    },
    answer: {
      en: "Product type and specifications, estimated order quantity, target price if available, required certifications and your country. The more specific the request, the more accurate the initial screening.",
      vi: "Loại sản phẩm và quy cách, số lượng dự kiến, giá mục tiêu nếu có, chứng nhận yêu cầu và quốc gia của bạn. Yêu cầu càng cụ thể, sàng lọc ban đầu càng sát.",
    },
  },
  {
    question: {
      en: "Can Vexim also help with export compliance for the same products?",
      vi: "Vexim có hỗ trợ luôn tuân thủ xuất khẩu cho sản phẩm đó không?",
    },
    answer: {
      en: "Yes. Vexim also provides export compliance services such as FDA registration, US Agent and GACC registration. These are separate scopes of work, confirmed and priced individually.",
      vi: "Có. Vexim cũng cung cấp dịch vụ tuân thủ xuất khẩu như đăng ký FDA, US Agent và đăng ký GACC. Đây là phạm vi công việc riêng, được xác nhận và báo giá độc lập.",
    },
  },
] as const
