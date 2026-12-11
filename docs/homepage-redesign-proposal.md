> **Phân loại tài liệu: `HISTORICAL` + `REFERENCE` — không phải thiết kế được duyệt và không cấp quyền triển khai.** Proposal cũ, đã được lập chỉ mục tại `docs/design/archive/README.md`. Nội dung token, bố cục và asset dưới đây không còn là chỉ dẫn hiện hành; chỉ tài liệu `APPROVED` trong `docs/design/` mới có hiệu lực theo quy tắc design-first.

# Đề xuất thiết kế lại website Vexim Global

Trạng thái: **bản đề xuất để duyệt — chưa có dòng code nào được sửa.**
Phạm vi trang: `/` (VI) và `/en` (bản dịch theo cùng cấu trúc).
Ngày: 18/11/2026 · Nhánh: `arena/be3a7b03-blog-vexim`

---

## 1. Định vị — câu chuyện mà trang chủ phải kể

Hiện tại trang chủ kể câu chuyện "tìm khách hàng nhập khẩu" (Vexim Trade → SEO quốc tế → website). Điều này đặt một công ty tuân thủ xuất khẩu ngang hàng với một agency marketing và làm mờ năng lực đã được chứng minh.

Thứ bậc mới:

| Lớp | Nội dung | Vai trò trên trang chủ |
| --- | --- | --- |
| Năng lực cốt lõi | Tuân thủ xuất khẩu: FDA (đăng ký cơ sở thực phẩm, US Agent, FSVP, LLC & EIN, nhãn), GACC (Trung Quốc), MFDS (Hàn Quốc), MoCRA (mỹ phẩm) | Chiếm phần lớn nội dung, xuất hiện đầu tiên, là lý do khách gọi |
| Năng lực mở rộng | Phát triển thị trường: Vexim Trade, website xuất khẩu, SEO quốc tế, uỷ thác xuất khẩu | Một khối duy nhất, đặt sau phần tuân thủ |

Cách diễn đạt định vị (dùng thống nhất ở hero, `<title>`, meta description, `Organization.description`):

> Vexim Global chuẩn bị hồ sơ để hàng Việt Nam được phép vào thị trường nhập khẩu, và mở rộng kênh bán sau khi hàng đã vào được.

Ba điều trang chủ **không** được nói: rằng Vexim là agency SEO; rằng Vexim Trade là sàn thương mại điện tử cho người mua tìm nhà cung cấp (đó là một kênh phụ); rằng Vexim "phê duyệt"/"bảo đảm thông quan" cho sản phẩm.

---

## 2. Nhận diện: logo và hệ màu

### 2.1 Logo

Dùng nguyên `public/logo.png` (824×543, nền trong suốt). Không vẽ lại, không đổi màu, không cắt chữ khỏi biểu tượng, không đặt lên nền ảnh. Chiều cao hiển thị: 40px desktop, 32px mobile, giữ đúng tỉ lệ, luôn có khoảng trống an toàn bằng 1/2 chiều cao logo. `icon.svg`/`icon-512.png` chỉ dùng cho favicon và app icon — không dùng trong header.

### 2.2 Bảng màu (lấy mẫu trực tiếp từ file logo)

Các giá trị dưới đây là trung bình điểm ảnh đo được trên `public/logo.png` (lọc nền trong suốt và nền trắng), không phải màu tự chọn:

| Tên token | Hex | Nguồn / công dụng | Đo tương phản |
| --- | --- | --- | --- |
| `--ink` | `#17202B` | Chữ chính trên nền trắng | 16.4:1 trên trắng ✔ |
| `--ink-muted` | `#3B4450` | Chữ phụ, mô tả | 9.9:1 trên trắng ✔ |
| `--ink-faint` | `#5A6472` | Chú thích ảnh, metadata | 6.0:1 trên trắng ✔ |
| `--navy-900` | `#0F254E` | Nền khối nhấn, chữ tiêu đề trên nền trắng | 15.1:1 trên trắng ✔ |
| `--navy-800` | `#132750` | Trung bình vùng tối của logo — nền khối nhấn thay thế | 14.7:1 ✔ |
| `--navy-700` | `#25487C` | Trung bình vùng giữa logo — nền khối nhấn sáng hơn, link | 9.1:1 trên trắng ✔ |
| `--blue-600` | `#2F5A96` | Xanh thương hiệu cho link, gạch chân, nút phụ | 6.95:1 trên trắng ✔ |
| `--blue-400` | `#5582B7` | Vùng sáng của logo — **chỉ dùng cho đường kẻ, viền, icon**; không dùng cho chữ | 3.99:1 — không đạt AA cho chữ nhỏ |
| `--blue-300` | `#608EC2` | Mép gradient logo — chỉ cho đường kẻ mảnh trên nền navy | 4.41:1 trên navy — chỉ trang trí |
| `--paper` | `#FFFFFF` | Nền chính (mặc định toàn trang) | — |
| `--paper-soft` | `#F5F6F8` | Nền khối xen kẽ rất nhạt | — |
| `--line` | `#E2E6ED` | Đường kẻ 1px thay cho bóng đổ và khung card | — |
| `--line-strong` | `#C9D3E2` | Đường kẻ tiêu đề khối | — |
| `--on-navy` | `#FFFFFF` / `#C9D6E8` | Chữ trên nền navy / chữ phụ trên nền navy | 15.1:1 và 10.2:1 ✔ |

Nguyên tắc sử dụng:

- Trắng là nền của gần như toàn bộ trang. `--paper-soft` chỉ dùng cho **tối đa 2** khối.
- Navy chỉ dùng cho **đúng 2** khối nhấn: khối Vexim Trade (mục 5) và khối liên hệ (mục 8). Không dùng navy cho header, không dùng làm dải trang trí.
- Không còn màu xanh lá/vàng. Hiện `components/home/home.module.css` (2.082 dòng) chứa khoảng 40 mã màu xanh rêu/vàng gold (`#0b4937`, `#163e29`, `#c48113`, `#f5b63e`, `#fff4d9`…). Toàn bộ các mã này bị loại bỏ, không map sang màu mới.
- Không dùng gradient. Ngoại lệ duy nhất: gradient có sẵn bên trong file logo.
- Không dùng bóng đổ. Phân tách bằng đường kẻ 1px và khoảng trắng.

### 2.3 Typography

Giữ **Be Vietnam Pro** (đã subset Latin + tiếng Việt, 5 weight, 146 KB tổng — không thêm font mới, không tăng chi phí tải).

| Vai trò | Weight | Desktop | Mobile | Ghi chú |
| --- | --- | --- | --- | --- |
| Hero h1 | 600 | 52px / 1.12 | 34px / 1.2 | Giãn chữ −0.02em, tối đa 18 từ |
| Tiêu đề khối h2 | 600 | 34px / 1.2 | 26px / 1.28 | |
| Tiêu đề nhóm h3 | 600 | 22px / 1.35 | 19px / 1.4 | |
| Lead | 400 | 19px / 1.6 | 17px / 1.65 | Tối đa 3 dòng |
| Thân bài | 400 | 16.5px / 1.7 | 16px / 1.7 | Độ dài dòng 62–70 ký tự |
| Danh sách/nhãn | 500 | 15px | 15px | |
| Chú thích ảnh, metadata | 400 | 13.5px | 13px | Màu `--ink-faint` |

Không dùng kiểu chữ in hoa giãn cách (uppercase + letter-spacing) làm nhãn nhỏ phía trên mỗi tiêu đề. Không dùng chữ nghiêng để nhấn. Nhấn mạnh bằng weight và đường kẻ, không bằng màu.

### 2.4 Nhịp lưới

- Lưới 12 cột, max-width 1200px; lề 24px (mobile) / 40px (tablet) / 64px (desktop).
- Khoảng cách dọc giữa các khối: 104px desktop / 72px tablet / 48px mobile.
- Bo góc: 2px cho ảnh và ô nhập; **nút dùng góc vuông 2px, không dùng pill**.
- Ảnh trong bài luôn là ảnh thật của `public/home/` hoặc `public/images/fda/`, hiển thị đúng tỉ lệ gốc (1200×655 → 16:8.7), chú thích bằng chữ thường bên dưới, không overlay chữ, không khung thiết bị giả.

---

## 3. Cấu trúc trang: 9 khối theo đúng thứ tự yêu cầu

```
┌ Header: utility strip (hotline · email · Vexim Trade) + logo + nav nhóm "Dịch vụ" + CTA
├ 1. Hero — định vị + ảnh nhà máy (cột phải, tràn viền)
├ 2. Khách hàng tiêu biểu — 5 logo thật + link case Libra
├ 3. Dịch vụ — 5 nhóm, dạng danh sách có đường kẻ (không phải bento)
├ 4. Dự án đã triển khai — case Libra 3 bước, ảnh thật + miễn trừ trách nhiệm
├ 5. Vexim Trade — khối nền navy duy nhất (kênh mở rộng)
├ 6. Năng lực & kinh nghiệm — cách làm việc, phạm vi, bằng chứng
├ 7. Kiến thức xuất khẩu — 3 bài thật + link chuyên mục
├ 8. Liên hệ — nền navy thứ hai, form giữ nguyên API
└ Footer — 4 cột, toàn bộ link dịch vụ, giờ làm việc, địa chỉ, pháp lý
```

Chi tiết từng khối:

**Header.** Dải tiện ích mảnh trên cùng (nền trắng, chữ 13.5px, đường kẻ dưới): hotline `0373 685 634` · `contact@veximglobal.com` · "Vào Vexim Trade ↗". Bên dưới là hàng logo + điều hướng. Điều hướng mới gồm: `Dịch vụ ▾`, `Dự án`, `Kiến thức`, `Về Vexim`, `Liên hệ`, và một nút "Liên hệ tư vấn" nền navy góc vuông. Menu `Dịch vụ` mở thành bảng 2 tầng, nhóm theo thị trường:

| Nhóm | Liên kết |
| --- | --- |
| Hoa Kỳ — FDA | Đăng ký cơ sở thực phẩm (`/services/fda`) · Gia hạn (`/services/food/fda-renewal`) · US Agent (`/services/us-agent`) · FSVP (`/services/fsvp`) · LLC & EIN (`/services/llc-ein`) · Nhãn FDA (`/services/fda-label-check`) · Prior Notice (`/services/food/prior-notice`) · Truy xuất dữ liệu (`/services/ai-traceability`) |
| Trung Quốc — GACC | Đăng ký mã GACC (`/services/gacc`) |
| Hàn Quốc — MFDS | Chứng nhận MFDS (`/services/mfds`) |
| Mỹ phẩm — MoCRA | Đăng ký cơ sở (`/services/cosmetics/mocra-registration`) · Liệt kê sản phẩm (`/services/cosmetics/product-listing`) · Responsible Person (`/services/cosmetics/responsible-person`) · Nhãn (`/services/cosmetics/label-compliance`) · Thành phần (`/services/cosmetics/ingredient-review`) · Gia hạn (`/services/cosmetics/mocra-renewal`) |
| Mở rộng thương mại | Vexim Trade (`/services/export-sales`) · Uỷ thác xuất khẩu (`/services/export-delegation`) · Website xuất khẩu · SEO quốc tế |

Đây là thay đổi có lợi cho SEO: hiện header chỉ trỏ tới 3 đích, sau khi đổi mọi trang đều có liên kết nội bộ tới các landing page tuân thủ (trước đây chỉ footer hoặc blog mới trỏ tới).

---

## 4. Copy đề xuất cho từng khối

Quy ước: VI là bản chính, EN viết song song cùng lúc khi triển khai. Không khẩu hiệu, không từ đệm, không lặp tên thương hiệu trong tiêu đề, không số liệu chưa được chủ website xác nhận.

### Khối 1 — Hero

> **H1 (VI):** Hồ sơ để hàng Việt Nam vào được thị trường nhập khẩu
> **H1 (EN):** Getting Vietnamese products cleared for import markets
>
> **Lead:** Tuân thủ xuất khẩu là công việc chính của Vexim Global: đăng ký cơ sở thực phẩm FDA, US Agent, FSVP, mã GACC cho hàng vào Trung Quốc, và MoCRA cho mỹ phẩm. Sau khi hàng đã vào được, chúng tôi mở rộng kênh bán.
>
> **Hai hành động:** `Xem các nhóm dịch vụ` (xuống khối 3) · `Liên hệ tư vấn` (xuống khối 8)
>
> **Ba dòng sự thật (dưới nút, ngăn bằng đường kẻ dọc):**
> US Agent có EIN tại Hoa Kỳ · Đăng ký cơ sở theo FDA · Mã GACC cho thị trường Trung Quốc
>
> **Ảnh:** `public/home/vietnam-factory-exterior.webp` (1200×655), cột phải, tràn tới mép phải khung nhìn, chú thích dưới ảnh: "Nhà máy thực phẩm tại Việt Nam."

Ghi chú triển khai: bỏ badge "Xúc tiến xuất khẩu ngành thực phẩm" hiện tại; bỏ dòng `signals` dạng ba nhãn nhỏ.

### Khối 2 — Khách hàng tiêu biểu

> **Dòng dẫn:** Các doanh nghiệp dưới đây đã làm việc cùng Vexim Global. Hồ sơ từng trường hợp nằm ở trang dịch vụ tương ứng.
>
> **Logo:** Libra, Green Foods, BimiFoods, Dann Food, Pham Gia — lấy từ `public/home/export/`, hiển thị đơn sắc navy ở 60% độ đậm, cùng một chiều cao quy chuẩn, không đóng khung.
>
> **Liên kết:** `Đọc trường hợp Libra →` (`/services/fda#case-libra`)

Không thêm logo nào khác. Không dùng ảnh stock thay logo.

### Khối 3 — Dịch vụ (nhóm theo thị trường, dạng danh sách)

Tiêu đề khối: **Dịch vụ tuân thủ và phát triển thị trường**
Dòng dẫn: "Mỗi nhóm dịch vụ có trang riêng mô tả phạm vi, quy trình, hồ sơ cần chuẩn bị và đầu mối liên hệ. Trang chủ chỉ tóm tắt phạm vi."

Mỗi nhóm là một hàng: tên nhóm + một dòng phạm vi + danh sách liên kết. Không card, không icon minh hoạ, không số thứ tự.

| Nhóm | Một dòng phạm vi |
| --- | --- |
| Hoa Kỳ — FDA | Đăng ký và gia hạn cơ sở thực phẩm, US Agent, FSVP, LLC & EIN, nhãn và prior notice cho hàng vào Mỹ. |
| Trung Quốc — GACC | Đăng ký mã doanh nghiệp xuất khẩu theo yêu cầu của Hải quan Trung Quốc. |
| Hàn Quốc — MFDS | Chứng nhận thực phẩm, mỹ phẩm và thiết bị y tế theo quy định Hàn Quốc. |
| Mỹ phẩm — MoCRA | Đăng ký cơ sở, liệt kê sản phẩm, Responsible Person và nhãn theo MoCRA. |
| Mở rộng thương mại | Hồ sơ nhà cung cấp trên Vexim Trade, website xuất khẩu, hiện diện tìm kiếm ở thị trường mục tiêu. |

### Khối 4 — Dự án đã triển khai

Tiêu đề: **Một trường hợp đã hoàn tất: Libra Việt Nam**
Dòng dẫn: "Doanh nghiệp bánh kẹo cần hồ sơ cho kế hoạch xuất khẩu sang Hoa Kỳ. Vexim Global rà soát nhà máy, chuẩn bị hồ sơ, hoàn tất đăng ký cơ sở và bàn giao thông tin đăng ký."

Ba bước, mỗi bước: tên bước, một câu mô tả, ảnh thật:
1. **Rà soát nhà máy** — ảnh `public/images/fda/libra-factory.webp`.
2. **Chuẩn bị và nộp hồ sơ** — ảnh `public/images/fda/libra-registration.webp`.
3. **Bàn giao, đồng hành kế hoạch xuất khẩu** — ảnh `public/images/fda/libra-shipment.webp`.

Bắt buộc kèm hai câu, cỡ chữ thường, ngay dưới khối:
- "Đăng ký cơ sở thực phẩm không phải là FDA phê duyệt chất lượng sản phẩm."
- "Kết quả của một doanh nghiệp không phải bảo đảm thông quan cho mọi lô hàng."

Liên kết: `Xem đầy đủ hồ sơ Libra →` (`/services/fda#case-libra`).
Trang này chỉ có một trường hợp đã được công bố, nên khối này trình bày đúng một trường hợp — không dựng thêm dự án, không đặt lưới 3 dự án cho cân bố cục.

### Khối 5 — Vexim Trade (nền navy duy nhất ở thân trang)

> **Tiêu đề:** Kênh bán hàng sau khi hàng đã vào được thị trường
> **Nội dung:** Vexim Trade giới thiệu nhà cung cấp nông sản Việt Nam tới người mua nước ngoài: hồ sơ theo quy cách ngành, xác minh từng bước, yêu cầu báo giá gửi thẳng đến doanh nghiệp.
> **Hành động:** `Xem Vexim Trade` (`/services/export-sales`) · `Đăng ký nhà cung cấp ↗` (`https://veximtrade.com/supplier/register`)
> **Ảnh:** `public/home/export/veximtrade-marketplace.webp`, hiển thị như ảnh tư liệu có chú thích "Trang chủ Vexim Trade", liên kết ra `https://www.veximtrade.com/`.

Không mô tả như sàn TMĐT đa ngành, không cam kết số yêu cầu báo giá, không dùng số liệu người mua.

### Khối 6 — Năng lực & kinh nghiệm

Bố cục hai cột: cột trái là tiêu đề và 4 đoạn ngắn, cột phải là danh sách phạm vi. Không biểu đồ, không "dashboard", không số liệu minh hoạ.

Tiêu đề: **Cách chúng tôi làm việc**

1. **Tiếp nhận và xác định thị trường mục tiêu** — làm rõ sản phẩm, thị trường, mốc thời gian xuất hàng.
2. **Rà soát hiện trạng hồ sơ** — đối chiếu giấy tờ, nhà máy, nhãn hiện có với yêu cầu của thị trường đó.
3. **Chuẩn bị và nộp hồ sơ** — lập danh mục đầu việc, phân công phần doanh nghiệp cung cấp và phần Vexim thực hiện.
4. **Theo dõi, bổ sung, bàn giao** — xử lý yêu cầu bổ sung, bàn giao thông tin đăng ký và lịch gia hạn.

Danh sách phạm vi (cột phải): Thị trường Hoa Kỳ · Trung Quốc · Hàn Quốc · EU · Hồ sơ pháp lý tại Mỹ (US Agent, LLC, EIN) · Ngôn ngữ làm việc: tiếng Việt, tiếng Anh.

**Về số liệu:** mục này sẽ chỉ nêu những con số do chủ website xác nhận bằng văn bản. Hiện trong mã nguồn có hai con số chưa được đưa lên trang chủ: "500+ doanh nghiệp" (đang dùng ở `/services/export-delegation` và `/services/food/us-agent`) và hai số đăng ký FDA (ghi trong `lib/sales-playbook.ts`). Đề xuất: bạn xác nhận số nào được phép công khai thì mới đưa vào khối này, kèm câu dẫn nguồn kiểm chứng được. Nếu không xác nhận, khối này giữ nguyên 4 bước quy trình — vẫn đủ sức thuyết phục với khách B2B và không có rủi ro.

### Khối 7 — Kiến thức xuất khẩu

Tiêu đề: **Tài liệu và ghi chú về tuân thủ xuất khẩu**
Dòng dẫn: "Chúng tôi ghi lại những thay đổi về quy định và cách chuẩn bị hồ sơ theo từng thị trường."

Ba dòng, mỗi dòng: ngày · tiêu đề bài · thị trường. Dẫn tới bài thật trong CMS:
- `Hướng dẫn mới nhất về đăng ký FDA năm 2026` (`/blog/huong-dan-dang-ky-fda-2026`)
- `Thay đổi trong quy trình đăng ký mã GACC Trung Quốc` (`/blog/thay-doi-quy-trinh-gacc`)
- `Xu hướng xuất khẩu sang thị trường EU 2026` (`/blog/xu-huong-xuat-khau-eu-2026`)

Liên kết: `Xem tất cả bài viết →` (`/blog`). Danh sách phẳng, không thẻ card, không ảnh thumbnail bắt buộc (nếu CMS có ảnh thì hiển thị đúng một ảnh nhỏ 1:1 bên trái, không crop cắt chữ).

### Khối 8 — Liên hệ (nền navy thứ hai)

> **Tiêu đề:** Trao đổi về thị trường bạn cần vào
> **Dòng dẫn:** Cho chúng tôi biết sản phẩm, thị trường và mốc thời gian. Nếu hồ sơ chưa đủ điều kiện, chúng tôi sẽ nói rõ ngay từ đầu.
>
> **Thông tin trực tiếp:** hotline `0373 685 634` · `contact@veximglobal.com` · 25/6/51 Ngọa Long, Tây Tựu, Hà Nội · Thứ 2–6 8:00–18:00, Thứ 7 8:00–12:00.

Form giữ nguyên `POST /api/digital-audit`, chỉ đổi cách trình bày và bổ sung nhóm lựa chọn:
- Bắt buộc: tên doanh nghiệp, email, thị trường muốn tiếp cận.
- Tuỳ chọn: điện thoại/Zalo, website, dịch vụ quan tâm.
- `Dịch vụ quan tâm` đổi từ danh sách phẳng sang `optgroup` theo 5 nhóm ở khối 3. Giá trị gửi lên giữ nguyên chuỗi cũ để email và admin không phải sửa.
- Giữ nguyên: kiểm tra phía server, honeypot, giới hạn tần suất, thông báo lỗi, nút gọi/Zalo khi gửi thất bại, câu cam kết bảo mật.

### Footer

Bốn cột: (1) logo + một câu mô tả + địa chỉ; (2) Dịch vụ — toàn bộ 5 nhóm, dạng chữ, không icon; (3) Kiến thức — blog, chuyên mục, cổng khách hàng; (4) Liên hệ — hotline, email, giờ làm việc, Zalo OA. Dòng cuối: tên pháp nhân, năm, `Chính sách bảo mật` → `/privacy` (bản EN: `/en/privacy`, đúng route hiện có).

Chỉ một kênh nổi: Zalo OA. Không thêm chat widget khác.

---

## 5. Tái sử dụng / thay thế / loại bỏ

| Hạng mục | Xử lý |
| --- | --- |
| `public/logo.png`, favicon, OG image | Giữ nguyên |
| `components/site-header.tsx` + `site-header.module.css` | Giữ cơ chế (bàn phím, `Escape`, click-ngoài, `<details>` tài khoản), **thay toàn bộ nội dung điều hướng** sang menu nhóm 5 tầng |
| `components/home/home-sections.tsx` (676 dòng), `home.module.css` (2.082 dòng) | **Thay thế.** Chia thành các component nhỏ theo khối, mỗi khối một file + CSS module riêng (giữ nguyên chiến lược tách CSS theo route của PR #23) |
| `lib/home-i18n.ts` (720 dòng) | Viết lại theo cấu trúc 9 khối; giữ khung `vi`/`en` |
| `lib/homepage-content.ts` (`HOME_HERO`, `HOME_SOLUTIONS`) | Viết lại. Đây là nguồn cho JSON-LD `Service` — phải cập nhật cùng `npm run schema:export` |
| Khối "SEO quốc tế" có bảng từ khoá dựng HTML | **Loại bỏ khỏi trang chủ.** Nội dung chuyển thành một dòng trong nhóm "Mở rộng thương mại" |
| Khối "the-gap", khối "audience" với ảnh `food-processing-team.webp` | Loại bỏ (ảnh này chưa có xác nhận quyền sử dụng bằng văn bản — xem `docs/homepage-b2b-refactor.md`) |
| FAQ 6 câu | Giữ, thu gọn thành khối `Câu hỏi thường gặp` ngay trên form liên hệ (giữ `FAQPage` schema). Nếu bạn muốn bỏ hẳn khối này thì phải bỏ cả schema tương ứng — cần bạn quyết |
| `HOME_CLIENT_MESSAGES` (header/form) | Giữ cơ chế, sửa nhãn điều hướng; form giữ nguyên giá trị gửi lên |
| `POST /api/digital-audit`, schema, `/admin`, `/client-portal`, `/blog`, Zalo button | Không động vào |
| 20 landing page dịch vụ | Không sửa nội dung. Chỉ kiểm tra lại liên kết nội bộ, canonical và metadata tiêu đề nếu trang chủ đổi anchor |

---

## 6. Ảnh: dùng gì và tránh gì

Ảnh thật đang có trong repo, dùng được ngay (đúng tỉ lệ gốc, đã có bản 480w cho mobile):

| Khối | Tệp |
| --- | --- |
| Hero | `public/home/vietnam-factory-exterior.webp` |
| Dự án Libra | `public/images/fda/libra-{factory,registration,shipment}.webp` |
| Vexim Trade | `public/home/export/veximtrade-marketplace.webp` |
| Khách hàng | `public/home/export/logo-{libra,green-foods,bimifoods,dann-food,pham-gia}.webp` |

Không dùng: ảnh chụp SERP, mockup trình duyệt/điện thoại, khung "FACTORY PROFILE", biểu đồ tăng trưởng, ảnh stock đóng vai nhà máy của khách. Ảnh minh hoạ (nếu còn dùng ở đâu) luôn có chú thích trung tính, không nêu tên doanh nghiệp, và không đặt cạnh lời khẳng định về năng lực.

---

## 7. Ảnh hưởng kỹ thuật và SEO

| Hạng mục | Thay đổi | Bắt buộc kiểm |
| --- | --- | --- |
| URL | Không đổi `/`, `/en`, không đổi bất kỳ `/services/*`, `/blog/*` | `sitemap.ts`, canonical hai trang chủ |
| Anchor cũ | `#solutions`, `#trade`, `#seo`, `#website`, `#services`, `#audience`, `#the-gap`, `#faq`, `#contact` đang được header, `consultation-form.tsx`, `blog/category/[category]` và link ngoài trỏ tới | Giữ id `#services`, `#contact`, `#faq`, `#trade`; map `#seo`/`#website`/`#solutions` → `#services`; `#audience`/`#the-gap` → `#services` |
| Metadata | `SITE_TITLE`, `SITE_DESCRIPTION`, `OG_IMAGE_ALT`, `ORGANIZATION_DESCRIPTION` trong `lib/business-profile.ts` đang mô tả định vị cũ (sàn B2B) → viết lại theo định vị mới | `npm run schema:export`, `npm run test:schema` |
| JSON-LD | `Service` graph lấy từ `HOME_SOLUTIONS` (trade/seo/website) → đổi thành các dịch vụ tuân thủ, giữ `@id` ổn định | `test:schema` |
| Cổng kiểm thử | `scripts/verify-homepage.mjs` khẳng định `#solutions article` = 3, `#faq details` = 6, `#seo a[href=…google…]`, `#website a[href=naturefoods…]`, `#audience img`, `#solutions small`, thứ tự liên kết mobile `#seo` | Phải cập nhật cùng lúc với code, không được để test cũ chạy trên cấu trúc mới |
| Hiệu năng | Giữ các kết quả của PR #23: CSS tách theo route, `be-vietnam-pro` subset, ảnh `srcset` 480w, Zalo trễ, không `sonner` ở trang công khai | Lighthouse ≥ 90, CLS = 0 |
| Tương phản | Mọi cặp màu ở mục 2.2 đã đo; cấm dùng `--blue-400` cho chữ | Kiểm AA 4.5:1 cho chữ thường |
| Responsive | 320 / 375 / 768 / 1024 / 1440 / 1920; menu nhóm ở mobile là accordion, không phải dropdown bay | `test:homepage:browser` |

---

## 8. Bốn điểm cần bạn quyết trước khi mình viết code

1. **Phạm vi màu:** chỉ trang chủ + header/footer, hay áp cả hệ màu navy/blue cho 20 landing page dịch vụ và `/blog`? Hiện các trang đó dùng `app/globals.css` với tông slate + vài chỗ emerald (39 file `.tsx` trong `app/(site)`), nên nếu đổi toàn site thì khối lượng lớn hơn nhiều và rủi ro lệch giao diện giữa các trang.
2. **Số liệu:** có được công khai "500+ doanh nghiệp" hoặc số đăng ký FDA trên trang chủ không? Nếu không, khối 6 giữ nguyên 4 bước quy trình.
3. **FAQ:** giữ khối câu hỏi thường gặp (kèm FAQ schema) hay bỏ hẳn?
4. **Tiêu đề hero:** bạn có muốn giữ chữ "Vexim Global" trong H1 không? Mình đề xuất không lặp tên thương hiệu trong H1, nhưng nếu bạn muốn H1 chứa tên công ty để nhận diện thương hiệu thì mình đổi được.

Sau khi bạn duyệt, thứ tự thực hiện sẽ là: dựng token màu + typography → header/menu nhóm → 9 khối nội dung → viết lại `home-i18n` và `homepage-content` (VI/EN cùng lúc) → cập nhật schema + metadata → cập nhật `verify-homepage.mjs` → build, chạy toàn bộ cổng kiểm thử, Lighthouse, rồi mở PR.
