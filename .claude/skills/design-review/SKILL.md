---
name: design-review
description: Dùng sau khi làm hoặc sửa giao diện để đánh giá trực quan bằng Playwright ở 375px, 768px và 1440px; chấm điểm, nêu bằng chứng và sửa tối đa 3 vòng.
---

# Design review

## Khi dùng
- Bắt buộc sau mọi thay đổi giao diện.
- Chạy ứng dụng bằng bản production trước khi review.

## Quy trình
1. Chạy `npm run build` và `npm run start`.
2. Dùng Playwright chụp trang ở các viewport chính xác: `375x800`, `768x1024`, `1440x900`.
3. Tự xem từng ảnh chụp; không kết luận chỉ từ DOM hoặc CSS.
4. Chấm từng mục từ 1 đến 5 và ghi bằng chứng cụ thể từ ảnh:
   - Phân cấp thị giác: tiêu đề, CTA và nội dung có thứ tự nhìn rõ không.
   - Khoảng trắng: nhịp dọc/ngang có chủ đích, không bí hoặc loãng.
   - Căn lề: grid, mép nội dung và các section có thẳng hàng không.
   - Typography: cỡ chữ, line-height, độ dài dòng và khả năng đọc.
   - Nhất quán: màu, bo góc, nút, icon và khoảng cách có cùng hệ thống không.
   - Bản sắc riêng: có tránh cảm giác template AI mặc định không.
5. Mỗi điểm phải có bằng chứng, ví dụ: `3/5 — CTA lệch 12px so với mép grid ở 768px`.
6. Mục nào dưới 4 phải sửa, chụp lại cả ba viewport và chấm lại.
7. Tối đa 3 vòng. Nếu vẫn dưới 4, ghi rõ giới hạn còn lại thay vì chấm tăng điểm.

## Tiêu chí đạt
- Không có mục nào dưới 4/5.
- Không có overflow ngang ở bất kỳ viewport nào.
- Nội dung chính và CTA vẫn thấy rõ ở màn hình 375px.
- Ghi lại đường dẫn ảnh chụp, viewport, điểm số và bằng chứng trong báo cáo.

## Nguyên tắc
- Không sửa chỉ để đạt điểm; mọi sửa phải giải quyết bằng chứng quan sát được.
- Không dùng ảnh placeholder hoặc nội dung giả để che vấn đề bố cục.
