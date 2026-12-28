export const machines = [
  { type: "Máy phay CNC 3 trục", model: "Hệ thống PROTECH", quantity: "20 máy", travel: "Xác nhận theo từng máy và bản vẽ" },
  { type: "Cắt dây", model: "Molypden", quantity: "Theo yêu cầu", travel: "Phối hợp theo hình học chi tiết" },
  { type: "Xung điện", model: "EDM", quantity: "Theo yêu cầu", travel: "Phối hợp theo công đoạn" },
  { type: "Mài tự động", model: "Hệ thống mài", quantity: "Theo yêu cầu", travel: "Hoàn thiện theo dung sai" },
];

export const materials = ["Thép đến 65 HRC", "Nhôm", "Inox", "Đồng", "Nhựa kỹ thuật", "Vật liệu theo yêu cầu"];

export const processSteps = [
  { number: "01", title: "Tiếp nhận bản vẽ", description: "Xác nhận hình học, vật liệu, dung sai, số lượng và thời gian cần hàng." },
  { number: "02", title: "Phản hồi kỹ thuật", description: "Kỹ sư trao đổi trực tiếp, nêu điểm cần làm rõ và khả năng gia công." },
  { number: "03", title: "Báo giá", description: "Gửi phạm vi công việc, thời gian dự kiến và điều kiện bàn giao rõ ràng." },
  { number: "04", title: "Lập trình & gá đặt", description: "Chuẩn bị chương trình, phôi và điểm chuẩn theo bản vẽ đã thống nhất." },
  { number: "05", title: "Gia công", description: "Theo dõi công đoạn phay, cắt dây, EDM hoặc mài theo yêu cầu." },
  { number: "06", title: "Đo kiểm", description: "Đối chiếu kích thước quan trọng bằng thiết bị đo phù hợp trước khi bàn giao." },
  { number: "07", title: "Bàn giao", description: "Giao hàng theo thỏa thuận và ghi nhận kết quả kiểm tra liên quan." },
];

export const qualityChecks = [
  "Đối chiếu bản vẽ và revision trước khi sản xuất",
  "Kiểm tra bằng Nikon NEXIV VMR-6555 khi cần đo quang học CNC 2D/3D",
  "Kiểm tra bằng Mitutoyo Beyond-Crysta C7106 khi cần đo CMM 3D",
  "Kiểm tra ngoại quan, ba via, bề mặt và kích thước quan trọng",
];
