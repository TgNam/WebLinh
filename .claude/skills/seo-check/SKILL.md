---
name: seo-check
description: Dùng sau khi hoàn thiện trang để kiểm tra SEO kỹ thuật, nội dung, SSR/SSG, Core Web Vitals và Lighthouse trên bản production.
---

# SEO check

## Khi dùng
- Bắt buộc sau khi tạo trang mới hoặc thay đổi nội dung, metadata, routing hay ảnh.
- Kiểm tra trên bản production, không chỉ dev server.

## Kiểm tra cấu trúc và metadata
- HTML ngữ nghĩa: `header`, `nav`, `main`, `section`, `article`, `footer` đúng ngữ cảnh.
- Mỗi trang có đúng một `h1`; heading không bỏ cấp vô lý.
- Mỗi trang có title và meta description riêng, tự nhiên, không nhồi từ khóa.
- Canonical URL chính xác, Open Graph đầy đủ và URL tuyệt đối khi deploy.
- JSON-LD đúng loại nội dung, hợp lệ, không bịa review, giải thưởng, số liệu hoặc thông tin doanh nghiệp.
- Có sitemap.xml và robots.txt; sitemap chỉ chứa URL canonical indexable.
- Ảnh có `alt` mô tả; ảnh trang trí dùng alt rỗng. Kiểm tra kích thước, format và lazy loading.
- Liên kết nội bộ có anchor text mô tả, không dùng link mồ côi.

## Kiểm tra render và hiệu năng
1. Chạy `npm run build` rồi `npm run start`.
2. Xác minh nội dung chính có trong HTML server response; không phụ thuộc client JavaScript.
3. Chạy Lighthouse trên bản production ở mobile và desktop.
4. Mục tiêu:
   - SEO >= 95.
   - Accessibility >= 90.
   - Performance >= 90.
   - LCP <= 2.5s.
   - INP <= 200ms.
   - CLS <= 0.1.
5. Ghi lại URL, thiết bị, điểm số, metric, lỗi và bằng chứng. Không làm giả điểm số.

## Nội dung
- Viết cho người đọc trước, bot có thể hiểu nhờ cấu trúc rõ ràng.
- Từ khóa chỉ xuất hiện tự nhiên trong title, heading, nội dung và link liên quan.
- Không nhồi từ khóa, nội dung trùng lặp, claim tuyệt đối hoặc đánh giá/số liệu không có nguồn.

## Báo cáo đạt
- Liệt kê từng mục pass/fail.
- Với fail, ghi file và dòng liên quan, nguyên nhân và cách sửa.
- Chạy lại Lighthouse sau khi sửa các lỗi có thể tác động điểm.
