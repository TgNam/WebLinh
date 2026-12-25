---
name: media-assets
description: Dùng khi trang thiếu ảnh, video hoặc motion asset để lập danh sách tài nguyên, chọn cách tạo rẻ nhất, xin duyệt chi phí trước mỗi đợt và tối ưu file cho web.
---

# Media assets

## Khi dùng
- Dùng trước khi thêm ảnh, video, poster, animation hoặc background media mới.
- Không tự gọi dịch vụ AI, fal hoặc render trả phí khi chưa được duyệt.

## Quy trình bắt buộc
1. Lập inventory: vị trí, mục đích, loại asset, tỉ lệ khung, kích thước hiển thị và yêu cầu alt/poster.
2. Chọn cách rẻ nhất đủ tốt theo thứ tự: SVG/CSS → ảnh AI → video Remotion → video AI.
3. Đồng bộ prompt với hướng thiết kế và token màu đã chọn trong `color-system`.
4. Trước MỖI đợt tạo, dừng và nêu:
   - model/tool và phiên bản nếu biết;
   - số lượng asset và định dạng;
   - chi phí ước tính;
   - ngân sách đợt và tổng ngân sách.
   Ngân sách mặc định của project là `0 USD`; chỉ tạo sau khi người dùng duyệt rõ số tiền.
5. Tạo bản nháp rẻ trước, đánh giá rồi mới tạo bản chất lượng cao.
6. Tự xem từng asset. Loại ảnh có tay lỗi, chữ sai, logo méo, artifact, bố cục sai hoặc không đúng brand. Tối đa 2 lần làm lại cho mỗi asset.
7. Tải file ổn định về `public/media/`, không dùng URL tạm.
8. Ghi prompt, model/tool, ngày tạo, license, nguồn và chi phí vào `public/media/manifest.json`. Không ghi API key.

## Tối ưu web
- Ưu tiên WebP/AVIF cho ảnh; tên file mô tả, có `width`, `height`, `alt` và `sizes/srcset` phù hợp.
- Ảnh LCP không lazy-load; ảnh dưới màn hình đầu lazy-load.
- Video dùng MP4/WebM đã nén, có poster. Video nền phải muted, ngắn và dưới 3 MB.
- Tôn trọng `prefers-reduced-motion`; cung cấp ảnh tĩnh hoặc tắt autoplay khi người dùng giảm chuyển động.
- Khi video là nội dung chính, thêm JSON-LD `VideoObject` với thumbnail, upload date, duration và content URL chính xác.

## Remotion và license
- Trước khi dùng Remotion, đọc skill `remotion-license` và xác định đội ngũ có thuộc giới hạn miễn phí không.
- Remotion được skill license ghi là miễn phí cho cá nhân/tổ chức có headcount tối đa 3 người; trường hợp khác phải báo người dùng và kiểm tra pricing/terms trước render production.
- Không tự mua license, đăng nhập dashboard hoặc thanh toán.

## Giới hạn an toàn
- Không dùng ảnh AI làm ảnh sản phẩm thật, khách hàng, nhân viên hoặc đánh giá.
- Không bắt chước người thật, thương hiệu hoặc nhân vật có bản quyền.
- Không đưa API key, token, email riêng tư hoặc credential vào code, manifest hay commit.
