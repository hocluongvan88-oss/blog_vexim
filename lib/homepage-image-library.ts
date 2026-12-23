/**
 * Thư viện ảnh cho trang chủ — dùng cả ở frontend (render) lẫn trình chọn ảnh
 * trong CRM. Admin chọn ảnh từ danh sách này thay vì gõ URL tự do, nên nội dung
 * hiển thị luôn trỏ tới tài nguyên có trong repo.
 */

export type HomeImageOption = { src: string; label: string }

const heroImages: HomeImageOption[] = [
  { src: "/home/hero-food-factory.jpg", label: "Dây chuyền thực phẩm và kiểm tra sản phẩm (hero mặc định)" },
  { src: "/home/hero-terminal-bluehour.jpg", label: "Cảng container giờ xanh" },
  { src: "/home/vexim-home-hero.jpg", label: "Cảng biển và bản đồ thế giới" },
  { src: "/home/port-logistics.webp", label: "Cảng container lúc hoàng hôn" },
  { src: "/home/hanoi-harbor.webp", label: "Bến cảng Hà Nội" },
]

const areaImages: HomeImageOption[] = [
  { src: "/home/area-compliance-inspection.jpg", label: "Rà soát tại dây chuyền thực phẩm" },
  { src: "/home/area-trade-agriculture.jpg", label: "Kho đóng gói nông sản xuất khẩu" },
  { src: "/home/sourcing-agriculture.jpg", label: "Nông sản xuất khẩu: điều, cà phê, tiêu" },
  { src: "/home/sourcing-packaging.jpg", label: "Đóng gói hàng thực phẩm xuất khẩu" },
  { src: "/home/area-digital-workspace.jpg", label: "Không gian làm việc với website" },
  { src: "/home/factory-floor.webp", label: "Dây chuyền đóng gói thực phẩm" },
  { src: "/home/quality-lab.webp", label: "Phòng kiểm nghiệm sản phẩm" },
  { src: "/home/vietnam-factory-exterior.webp", label: "Nhà máy và khu vực xuất hàng" },
  { src: "/home/warehouse-loading.webp", label: "Kho hàng và bốc xếp" },
  { src: "/home/origin-ingredients.webp", label: "Nguyên liệu xuất khẩu" },
]

const companyImages: HomeImageOption[] = [
  { src: "/home/about-documents.jpg", label: "Rà soát hồ sơ tại văn phòng" },
  { src: "/home/factory-floor.webp", label: "Dây chuyền đóng gói thực phẩm" },
  { src: "/home/vietnam-factory-exterior.webp", label: "Nhà máy và khu vực xuất hàng" },
  { src: "/home/quality-lab.webp", label: "Phòng kiểm nghiệm sản phẩm" },
  { src: "/home/export-documentation.webp", label: "Hồ sơ xuất khẩu trên bàn làm việc" },
  { src: "/home/port-logistics.webp", label: "Cảng container lúc hoàng hôn" },
]

export const HOME_IMAGE_LIBRARY: Record<"hero" | "area" | "company", HomeImageOption[]> = {
  hero: heroImages,
  area: areaImages,
  company: companyImages,
}

/** Tìm nhãn hiển thị cho một đường dẫn ảnh; trả về chính đường dẫn nếu lạ. */
export function homeImageLabel(kind: keyof typeof HOME_IMAGE_LIBRARY, src: string): string {
  return HOME_IMAGE_LIBRARY[kind].find((option) => option.src === src)?.label ?? src
}
