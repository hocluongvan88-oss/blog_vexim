/**
 * Nguồn dữ liệu dịch vụ của trang chủ, dùng cho cả phần hiển thị lẫn JSON-LD.
 *
 * Trước đây tệp này mô tả ba "giải pháp" (Vexim Trade, SEO quốc tế, website)
 * và đặt chúng ngang hàng với tuân thủ xuất khẩu — sai thứ bậc định vị. Nay
 * danh mục dịch vụ nằm trong `lib/home-page-content.ts` (nhóm theo nghiệp vụ,
 * tuân thủ đứng trước), và tệp này chỉ còn xuất đúng những gì `lib/schema.ts`
 * cần, để không phải sửa import ở nơi khác.
 */
export {
  HOME_HERO,
  SERVICE_GROUPS,
  CONSULTATION_OPTIONS,
  type HomeLocale,
  type ServiceGroup,
  type ServiceGroupId,
  type ServiceLink,
} from "./home-page-content"
