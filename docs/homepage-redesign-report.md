> **Phân loại tài liệu: `HISTORICAL` + `REFERENCE` — báo cáo ở nhánh/commit cũ, không phải phê duyệt cho nhánh hiện tại hoặc thiết kế tương lai.** Nội dung có thể không khớp mã nguồn hiện tại; xem `docs/design/archive/README.md`. Chỉ artifact `APPROVED` trong `docs/design/` cấp quyền triển khai.

# Báo cáo triển khai: thiết kế lại website Vexim Global

Nhánh: `arena/be3a7b03-blog-vexim` · gốc: `main` @ `1ab20b2`
Trạng thái: **đã triển khai, CHƯA merge.** Cần duyệt giao diện thực tế trước khi merge.

---

## 1. Đã làm theo 8 yêu cầu bổ sung

### 1.1 Phạm vi nhận diện — xong

Xây mới `app/design-system.css`: một nguồn duy nhất cho màu, chữ, bo góc, nút, đường kẻ, khoảng cách. Tệp này được **cả** `app/globals.css` (dịch vụ, blog, cổng khách hàng, quản trị) **và** `app/landing.css` (trang chủ) import, nên hai nhóm route không thể lệch nhau. Toàn bộ token cũ khai báo trùng trong hai tệp đã được gỡ bỏ.

Đồng bộ nhận diện trên: header, footer, trang chủ (VI + EN), 20 landing page dịch vụ, blog (danh sách, bài viết, chuyên mục), cổng khách hàng, trang quản trị, và trang Giới thiệu mới.

| Hạng mục | Thay đổi |
| --- | --- |
| Màu | Navy `#0F254E` / `#132750` / `#25487C`, xanh `#2F5A96`, nền trắng, chữ than `#17202B`. Xanh lá và vàng gold đã bị loại bỏ khỏi toàn bộ mã nguồn (trừ màu "warning" nghiệp vụ dùng cho cảnh báo rủi ro pháp lý, đã đổi sang tông nâu hổ phách trung tính — không phải màu thương hiệu) |
| Nút | `button.tsx`: variant `cta` không còn gradient vàng→cam + bóng đổ, nay là navy thương hiệu; bo góc 2px thay cho `rounded-md` |
| Gradient trang trí | Xoá 6 khối gradient/đèn mờ (blur orb) ở blog list, blog post, blog category, sidebar; đổi nền sang navy đặc |
| Vàng/cam rải rác | 42 tệp `.tsx` được thay tự động sang token ngữ nghĩa (`warning-*`, `brand`, `brand-soft`) — 331 tham chiếu |

**Không** thay đổi cấu trúc hay nội dung nghiệp vụ của 20 landing page dịch vụ, blog, cổng khách hàng, quản trị — đúng yêu cầu "chỉ đồng bộ nhận diện trước".

### 1.2 Menu — xong

Menu cấp cao nhất theo **nhóm nghiệp vụ**, không theo thị trường:

```
Giới thiệu · Dịch vụ ▾ · Dự án · Kiến thức · Đăng nhập · [Tư vấn miễn phí]
                    └─ Tuân thủ xuất khẩu  ← chia tiếp theo thị trường
                       Phát triển thị trường
                       Vexim Trade
```

Chỉ nhóm *Tuân thủ xuất khẩu* mới chia theo thị trường (Hoa Kỳ–FDA, Trung Quốc–GACC, Hàn Quốc–MFDS, Mỹ phẩm–MoCRA) vì đó là cách khách thực sự tìm dịch vụ. *Phát triển thị trường* gồm website xuất khẩu, SEO quốc tế, uỷ thác xuất khẩu.

Về yêu cầu "có liên kết nội bộ nhưng không đánh đổi trải nghiệm điều hướng": menu dùng `<details>/<summary>` — bàn phím, trình đọc màn hình, cảm ứng đều dùng được mà không thêm JavaScript, và liên kết vẫn nằm trong HTML nên crawler thấy. Trên di động là accordion trong luồng (không phải dropdown bay), đóng sau khi chọn.

**Mục "Dự án"** trỏ `#projects` (khối trường hợp Libra) — trước đây khối này không có trong menu, khách phải cuộn mới thấy bằng chứng mạnh nhất của site.

**Trang mới `/gioi-thieu`**: mục "Giới thiệu" cần một đích thật. Trang ngắn, chỉ mô tả phạm vi công việc, cách làm việc và đầu mối liên hệ — không nêu thành tích.

### 1.3 Số liệu — xong

- **500+ doanh nghiệp** được công bố, đúng đơn vị bạn xác nhận (số doanh nghiệp, không phải số hồ sơ). Nằm ở khối Năng lực, kèm nhãn "doanh nghiệp Việt Nam đã làm việc cùng Vexim Global".
- Bộ kiểm thử có thêm một chốt chặn: quét mọi cặp số + danh từ đơn vị trong `<main>` (doanh nghiệp / khách hàng / hồ sơ / dự án / clients / customers / projects) và **fail nếu có bất kỳ con số nào khác ngoài 500+**. Tức là không ai có thể thêm số liệu chưa xác minh mà test vẫn xanh.
- Không tạo thành tích, ảnh dự án hay kết quả kinh doanh nào. Ảnh dự án là ảnh Libra đã công bố; logo khách hàng là tệp đã công bố ở `/services/fda`.
- Số đăng ký FDA và tên khách chưa được phép công khai: không xuất hiện ở bất kỳ đâu trên website. (Ghi nhận riêng: `lib/sales-playbook.ts` — tài liệu bán hàng nội bộ, không render ra site — vẫn còn hai số đăng ký và tên Libra. Nếu bạn muốn mình che cả trong tài liệu nội bộ thì nói, mình sẽ thay bằng ký hiệu che.)

### 1.4 FAQ — xong

Bỏ khỏi trang chủ. FAQ vẫn còn nguyên ở `/services/fda` (9 câu, có FAQPage schema, test vẫn kiểm). Bộ kiểm thử trang chủ giờ **khẳng định FAQ không tồn tại** để nó không quay lại mà không ai hay.

### 1.5 Hero — xong

Đúng nguyên văn nội dung bạn duyệt: H1 "Tuân thủ xuất khẩu và phát triển thị trường quốc tế", mô tả như bạn viết, CTA chính "Tìm hiểu dịch vụ", CTA phụ "Liên hệ tư vấn". Bản EN biên tập song song, không dịch máy.

### 1.6 Ngôn ngữ thiết kế — xong

Mỗi khối một bố cục riêng, không dùng chung một công thức:

| Khối | Bố cục |
| --- | --- |
| Hero | Hai cột: chữ trái, ảnh nhà máy tràn mép phải desktop; xếp dọc dưới 1024px |
| Khách hàng | Hàng logo phẳng, không khung, không card |
| Dịch vụ | Danh sách nhóm theo đường kẻ ngang, cột trái là tên nhóm, cột phải là liên kết |
| Dự án | Ba bước có ảnh thật, chú thích giới hạn phạm vi ngay dưới |
| Vexim Trade | Khối navy duy nhất ở thân trang, ảnh trái/phải đối xứng |
| Năng lực | Cột trái: 4 bước quy trình dạng bảng; cột phải: con số + phạm vi |
| Kiến thức | Danh sách chuyên mục thật, không thumbnail |
| Liên hệ | Khối navy thứ hai, thông tin trái, biểu mẫu phải |

Đã khử: card, badge, icon trang trí, chữ in hoa nhỏ trên mọi tiêu đề, số thứ tự trang trí, gradient, bóng đổ, nút pill, biểu đồ, dashboard, ảnh mockup thiết bị.

**Logo**: dùng `public/brand/logo.png` — đúng tệp gốc, chỉ cắt khoảng trong suốt thừa (bỏ 29px trái/phải, 16px trên/dưới), không vẽ lại, không đổi tỉ lệ, không đổi màu. Có thêm bản WebP 320px cho header để giảm dung lượng.

### 1.7 Ngôn ngữ nội dung — xong

Toàn bộ copy trang chủ viết lại theo giọng chuyên gia tư vấn, không khẩu hiệu. Thứ bậc định vị được **kiểm tra tự động**: test đọc HTML `<main>` và fail nếu "Tuân thủ xuất khẩu" xuất hiện sau "Vexim Trade". Schema `Service` cũng theo thứ tự đó (`category` của offer đầu tiên phải chứa "Tuân thủ"/"compliance").

### 1.8 Kỹ thuật — xong

- `business-profile.ts`: `SITE_TITLE`, `SITE_DESCRIPTION`, `ORGANIZATION_DESCRIPTION`, `OG_IMAGE_ALT` viết lại theo định vị mới.
- `lib/home-i18n.ts`: `VI_HOME_META` viết lại.
- `lib/schema.ts`: catalog `Service` đổi từ 3 gói trade/seo/website thành 21 dịch vụ thật, mỗi mục dẫn tới landing page riêng, `@id` duy nhất, `areaServed` giữ nguyên.
- `docs/seo/homepage-schema.json`, `homepage-schema-vi.json`, `homepage-schema.md`, `fda-schema.json` đã regenerate.

---

## 2. Kiểm thử — 9/9 bộ xanh

```
test:homepage            PASS   (SSR + trình duyệt 320–1920px, VI/EN)
test:fda                 PASS   (kể cả SSR integration)
test:schema              PASS   (kể cả SSR integration)
test:trade               PASS
test:emails              PASS
test:blog-sidebar        PASS
test:post-editor:browser PASS
test:fda:browser         PASS
test:trade:browser       PASS
```

**Nguyên tắc sửa test** (theo yêu cầu #8): giữ nguyên mọi assertion nghiệp vụ, SEO và chức năng còn hiệu lực; chỉ thay những assertion gắn với bố cục cũ.

| Assertion | Xử lý |
| --- | --- |
| H1, canonical, hreflang, og:locale, og:image, sitemap, redirect `/vi`→`/`, cookie ngôn ngữ | **Giữ nguyên** |
| Biểu mẫu: trường bắt buộc, honeypot, `website` không bắt buộc, gửi thành công/thất bại, bản nháp mailto, giới hạn 300 ký tự | **Giữ nguyên** |
| Không giá bịa, không xếp hạng bịa, không tên mặt hàng, không Alibaba/Global Sources | **Giữ nguyên** |
| Ảnh thật: Vexim Trade dẫn ra sàn, kích thước 760×312, <120KB | **Giữ nguyên** (đổi selector `#solutions` → `#trade`) |
| Header dùng được bàn phím, Escape, click-ngoài, menu di động đóng sau khi chọn | **Giữ nguyên** (đổi selector) |
| `#faq 6 câu` | **Đảo thành** `#faq` phải KHÔNG tồn tại |
| `#solutions article = 3` (lưới card dịch vụ) | **Thay** bằng: `#services` không có `<details>`, tức là danh sách chứ không phải lưới |
| `#seo a[href=google…]`, `#website a[href=naturefoods…]`, `#audience img` | **Thay** bằng: không biểu đồ/dashboard, `#projects` có 3 ảnh Libra, `#clients` có 5 logo thật |
| "Dữ liệu minh họa" | **Thay** bằng: không còn biểu đồ nào để cần nhãn đó |
| `service.name === H1`, catalog khớp `#solutions h3` | **Giữ** so khớp tên; catalog nay so khớp 21 dịch vụ + thứ tự tuân thủ trước |
| Hero hai cột, sticky header, không tràn ngang 320–1920px, CLS < 0.1 | **Giữ**, đo theo phần tử mới |

---

## 3. Bảo toàn SEO

| Hạng mục | Kết quả |
| --- | --- |
| URL | Không đổi `/`, `/en`, `/privacy`, `/en/privacy`, 20 `/services/*`, `/blog`, `/blog/category/*`. **Chỉ thêm** `/gioi-thieu` |
| Canonical | Giữ nguyên hai trang chủ và toàn bộ trang dịch vụ |
| Hreflang | Giữ nguyên VI/EN + x-default; trang dịch vụ vẫn không quảng cáo bản EN (đúng) |
| Redirect | `/vi` → `/`, `/vi/privacy` → `/privacy`, chuyển ngữ theo Accept-Language, cookie `vexim_locale` — tất cả giữ nguyên |
| Anchor cũ | `#solutions`, `#the-gap`, `#services`, `#contact`, `#trade`, `#seo`, `#website`, `#faq`… đều còn đích. `#solutions`/`#the-gap` là neo tương thích trỏ vào khối dịch vụ |
| `#faq` | **Đã bỏ** — nếu có liên kết ngoài trỏ `/#faq` thì nay không có đích. Đây là hệ quả trực tiếp của yêu cầu bỏ FAQ; nếu bạn muốn giữ neo rỗng cho liên kết cũ, mình thêm 1 span |
| Liên kết nội bộ | Kiểm 28 trang, 54 liên kết nội bộ duy nhất: **0 liên kết gãy** (đã sửa 3 liên kết `/contact` không tồn tại → `/#contact`, và 2 liên kết `/services` không tồn tại ở trang gia hạn FDA) |
| Indexability | Không thêm `noindex`, không chặn robots, sitemap giữ nguyên + trang Giới thiệu chưa thêm vào sitemap (cần bạn xác nhận có muốn index trang này không) |

---

## 4. Hiệu năng (Lighthouse 12, mobile, 3 lần)

| Chỉ số | Trước (PR #23) | Sau |
| --- | --- | --- |
| Performance | 92 / 96 / 96 | **94 / 97 / 96** |
| FCP | 1.2 s | 1.1 s |
| LCP | 2.7–3.3 s | 2.4–3.0 s |
| TBT | 30–100 ms | 43–76 ms |
| CLS | 0 | 0 |
| Dung lượng trang | 380 KiB | **533 KiB** |

Dung lượng tăng vì trang mới có ảnh thật thay cho minh hoạ SVG nhẹ. Lần đo đầu là 842 KiB — mình đã tạo bản 480w/800w cho 3 ảnh Libra (328 KB → 17–74 KB mỗi ảnh) và dùng `srcset`, kéo xuống 533 KiB.

CSS trang chủ: **34 KB thô** (3 tệp), không tăng so với trước vì design-system là tệp nhỏ dùng chung.

---

## 5. Preview

Server đang chạy tại cổng 3000 (xem live preview trong giao diện). Các đường dẫn nên xem:

- `/` — trang chủ VI
- `/en` — trang chủ EN
- `/gioi-thieu` — trang Giới thiệu mới
- `/services/fda` — landing page dịch vụ đã đồng bộ nhận diện (giữ nguyên cấu trúc)
- `/blog` — blog đã đồng bộ nhận diện

Ảnh chụp toàn trang: `home-vi-1440.png`, `home-vi-390.png`, `home-en-1440.png`, `home-en-390.png` (trong thư mục ảnh chụp của phiên).

**Lưu ý về preview**: sandbox dùng Supabase giả nên các trang phụ thuộc dữ liệu thật (chi tiết bài blog, danh sách bài, cổng khách hàng) sẽ trống hoặc lỗi. Đó là giới hạn môi trường, không phải lỗi của bản thiết kế. Vì lý do đó, khối "Kiến thức" trên trang chủ dẫn tới **chuyên mục** blog (route tĩnh, luôn tồn tại) thay vì slug bài viết — slug bài viết lấy từ CMS, nên liệt kê chúng ra là hứa hẹn thứ có thể không tồn tại.

---

## 6. Cần bạn quyết trước khi merge

1. **`/#faq`**: chấp nhận mất neo này (hệ quả của việc bỏ FAQ) hay thêm một neo rỗng để liên kết cũ không gãy?
2. **`/gioi-thieu`**: có thêm vào sitemap để index không? Hiện tại trang chạy được nhưng chưa khai báo trong `sitemap.ts`.
3. **Số đăng ký FDA trong `lib/sales-playbook.ts`** (tài liệu nội bộ, không render ra site): che luôn hay để nguyên?
4. **Màu cảnh báo**: các khối "Lưu ý quan trọng" ở trang dịch vụ đang dùng tông nâu hổ phách trung tính (`#7A4E00`) thay cho vàng gold cũ. Bạn muốn giữ tông này, chuyển sang đỏ đất, hay dùng navy?
