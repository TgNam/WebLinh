export const machines = [
  { type: "Máy phay CNC", model: "VMC 850", quantity: "01", travel: "X 800 × Y 500 × Z 500 mm" },
  { type: "Máy phay CNC", model: "VMC 650", quantity: "01", travel: "X 600 × Y 400 × Z 450 mm" },
  { type: "Máy tiện CNC", model: "T-20", quantity: "01", travel: "Ø 300 × 500 mm" },
  { type: "Máy đo đa năng", model: "CMM đối tác", quantity: "Theo lịch", travel: "Báo cáo theo yêu cầu" },
];

export const materials = ["Nhôm 6061", "Nhôm 7075", "Thép C45", "Inox 304", "Đồng", "POM-C", "PEEK", "Vật liệu khác"];

export const processSteps = [
  { number: "01", title: "Đọc bản vẽ", description: "Xác nhận hình học, vật liệu, dung sai và các kích thước quan trọng." },
  { number: "02", title: "Phản hồi kỹ thuật", description: "Nêu điểm cần làm rõ và đề xuất hướng gá, dao hoặc quy trình phù hợp." },
  { number: "03", title: "Báo giá", description: "Gửi phạm vi công việc, thời gian dự kiến và điều kiện bàn giao rõ ràng." },
  { number: "04", title: "Lập trình & gá đặt", description: "Chuẩn bị chương trình, phôi và điểm chuẩn theo bản vẽ đã thống nhất." },
  { number: "05", title: "Gia công", description: "Theo dõi công đoạn và kiểm tra tại các điểm kiểm soát cần thiết." },
  { number: "06", title: "Đo kiểm", description: "Đối chiếu kích thước quan trọng trước khi đóng gói và bàn giao." },
  { number: "07", title: "Bàn giao", description: "Gửi sản phẩm cùng thông tin lô hàng và ghi chú kiểm tra liên quan." },
];

export const qualityChecks = [
  "Đối chiếu bản vẽ và revision trước khi sản xuất",
  "Xác định kích thước quan trọng cần kiểm tra",
  "Kiểm tra ngoại quan, ba via và bề mặt",
  "Lưu thông tin lô và kết quả đo liên quan",
];
