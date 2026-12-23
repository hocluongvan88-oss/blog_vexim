# Redesign trang chủ & trang Vietnam Sourcing — brief chủ website 12/2026

**Trạng thái: `APPROVED` — brief của chủ website gửi trực tiếp trong phiên làm việc Arena ngày 13/12/2026 ("PROJECT: COMPLETE WEBSITE REDESIGN & DEVELOPMENT — VEXIM GLOBAL") và yêu cầu triển khai ngay trong cùng phiên. Tài liệu này ghi lại hiện trạng đã dựng, không phải bản thiết kế xin duyệt.**

Phạm vi route: `/` (VI), `/en`, `/vietnam-sourcing` (VI), `/en/vietnam-sourcing` (EN) + header dùng chung.
Không đụng: trang dịch vụ (ngoại trừ giao diện `/services/fda` ở cam kết trước), blog, cổng khách hàng, admin, Vexim Trade, API trừ endpoint mới.

## 1. Thay đổi theo brief

- **Định vị**: kết nối Việt Nam với thị trường thế giới qua hai hướng ngang hàng: tuân thủ xuất khẩu (FDA/GACC/MoCRA/US Agent) và hỗ trợ tìm nguồn cung ứng cho nhà mua quốc tế. Không phải sàn B2B đại chúng; không cam kết đơn hàng/kết quả xuất khẩu; không số liệu thống kê trang trí, không đánh giá tự chế.
- **Hành trình trang chủ (brief §5)**: hero → 3 dịch vụ editorial (01 FDA & US Market Compliance, 02 GACC Registration, 03 Vietnam Sourcing Assistance) → khối Vietnam Sourcing (quy trình 4 bước) → cách làm việc (4 bước) → giới thiệu (ảnh + logo khách hàng thật) → liên hệ (hai luồng: doanh nghiệp Việt Nam / nhà mua quốc tế) → footer.
- **Trang /vietnam-sourcing (brief §6)**: song ngữ, tiếng Anh là ngôn ngữ chính (`/en/vietnam-sourcing`), bản VI đầy đủ tại `/vietnam-sourcing`; các khối Why Source from Vietnam, How Vexim Supports Buyers, Sourcing Process, Product Categories, Supplier Assessment, FAQ, Sourcing Request Form.
- **Biểu mẫu yêu cầu nguồn cung ứng**: endpoint thật `POST /api/sourcing-request` (dùng chung pipeline email SMTP với `/api/consultation`, rate limit, honeypot, điện thoại chấp nhận số quốc tế).

## 2. Hệ thống thị giác

- Giữ nguyên token thương hiệu trong `app/design-system.css` (màu lấy mẫu từ logo).
- Ngôn ngữ editorial của trang chủ hiện hữu: đường kẻ mảnh thay card, không icon trang trí, không badge/pill, không bóng đổ, không bo góc lớn, nhịp nền trắng / giấy mềm / navy.
- **Màn hình lớn**: `--ds-max` nới dần 1200 → 1360px (≥1440px) → 1520px (≥1800px), gutter tăng tương ứng — sửa lỗi lề hai bên thừa trên máy bàn rộng.
- Ảnh: 4 ảnh documentary nội bộ mới trong `public/home/` (dây chuyền thực phẩm, nông sản xuất khẩu, đóng gói, hồ sơ văn phòng), không ảnh container generic làm hero.

## 3. Tương thích & dây nối

- `EditableHomeContent` giữ nguyên các tên trường cũ (CMS không vỡ); trường mới bổ sung có fallback tập trung tại `lib/homepage-content-defaults.ts`; dữ liệu CMS cũ ánh xạ qua `LEGACY_FIELD_ALIASES` / `LEGACY_SECTION_ALIASES`.
- Neo cũ vẫn resolves: `#website`, `#seo`, `#trade`, `#area-compliance`, `#area-digital`, `#clients`, `#company`, `#contact`.
- Liên kết sàn `veximtrade.com` không để mồ côi: mục "Mảng dịch vụ khác" + cột footer.
- Cặp ngôn ngữ mới đăng ký trong `lib/locale-routes.ts`, middleware 307 theo Accept-Language, hreflang hai chiều, sitemap.

## 4. Kiểm thử

- `npm run test:homepage` (viết lại theo IA mới + trang sourcing), `npm run test:schema`, `npm run test:fda`, `npm run test:trade`, `npm run test:emails` — PASS.
- `scripts/verify-vexim-trade.mjs`: 2 assertion về khối `#solutions` (homepage thế hệ cũ) đã được cập nhật theo hợp đồng mới — chạy fail từ trước khi redesign (homepage multi-business không có `#solutions`).
