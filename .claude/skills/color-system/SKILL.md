---
name: color-system
description: Dùng trước khi chọn hoặc thay đổi màu giao diện để xây dựng hệ màu có lý do theo ngành, người dùng và cảm xúc thương hiệu; kiểm tra tương phản bằng token OKLCH.
---

# Color system

## Khi dùng
- Bắt buộc trước khi tạo palette mới hoặc đổi màu thương hiệu.
- Chạy lại khi thêm theme light/dark hoặc component có màu mới.

## Quy trình
1. Xác định ngành, nhóm người dùng, bối cảnh sử dụng và cảm xúc thương hiệu mong muốn.
2. Đề xuất đúng 3 bảng màu. Mỗi bảng gồm vai trò, token OKLCH, cảm xúc và lý do phù hợp ngành/người dùng.
3. Chờ người dùng chọn một bảng trước khi áp dụng. Không tự chọn thay người dùng.
4. Dùng token có ngữ nghĩa, không rải mã màu trực tiếp:
   - `--color-bg`, `--color-surface`, `--color-text`, `--color-muted`.
   - `--color-primary`, `--color-accent`, `--color-border`, `--color-focus`.
5. Khai báo cả light và dark; giữ tỷ lệ gợi ý 60-30-10: nền, màu phụ/surface, màu nhấn.
6. Viết script kiểm tra mọi cặp foreground/background quan trọng bằng công thức WCAG relative luminance.
7. Chạy script với token đã resolve:
   - Chữ thường: tối thiểu `4.5:1`.
   - Chữ lớn và UI component: tối thiểu `3:1`.
   - Focus indicator phải nhìn thấy trên cả nền light và dark.
8. Sửa token thất bại, chạy lại script và ghi kết quả.

## Báo cáo bắt buộc
- Ngành, người dùng, cảm xúc mục tiêu.
- Ba palette và lý do.
- Palette được chọn.
- Bảng cặp màu, tỷ lệ tương phản, ngưỡng và trạng thái pass/fail.
- Vị trí script kiểm tra và lệnh chạy.

## Nguyên tắc
- OKLCH là định dạng nguồn cho token màu mới.
- Không dùng màu chỉ vì xu hướng hoặc vì tạo tương phản giả.
- Không dùng màu duy nhất để truyền tải trạng thái; bổ sung text, icon hoặc pattern.
