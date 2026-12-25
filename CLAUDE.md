# Quy trình phát triển giao diện

Dự án sử dụng Next.js App Router, TypeScript, Tailwind CSS và mã nguồn trong `src/`.

## Quy trình bắt buộc

Mọi công việc làm giao diện phải theo đúng thứ tự:

1. `frontend-design` — xác định hướng giao diện, layout, hierarchy và component.
2. `color-system` — phân tích ngành/người dùng/cảm xúc, đề xuất 3 palette OKLCH và kiểm tra tương phản.
3. `media-assets` — lập inventory media, chọn cách tạo rẻ nhất, xin duyệt chi phí và tối ưu asset cho web nếu trang cần ảnh/video.
4. Code — triển khai tối thiểu, semantic HTML, responsive và token hóa style.
5. `design-review` — chạy production, chụp 375px/768px/1440px, tự xem, chấm 1–5 có bằng chứng; sửa mục dưới 4 tối đa 3 vòng.
6. `seo-check` — kiểm tra SEO, accessibility, SSR/SSG, Lighthouse và Core Web Vitals trên bản production.

## Quy tắc dự án

- Ưu tiên Server Components và static rendering cho nội dung giới thiệu.
- Không thêm dependency hoặc abstraction nếu không cần cho yêu cầu.
- Metadata, canonical, sitemap và robots phải dùng domain thật khi deploy.
- Không bịa số liệu, review, giải thưởng hoặc claim SEO.
- Mọi báo cáo kiểm tra phải ghi lệnh đã chạy và kết quả thực tế.
