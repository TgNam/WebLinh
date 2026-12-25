export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  detail: string;
  materials: string[];
  applications: string[];
};

export const services: Service[] = [
  {
    slug: "phay-cnc",
    title: "Phay CNC",
    shortTitle: "Phay CNC 3–5 trục",
    description: "Tạo hình chi tiết chính xác từ khối vật liệu, phù hợp cho đồ gá, vỏ máy và chi tiết chức năng.",
    detail: "Từ bản vẽ 2D/3D đến chi tiết hoàn thiện, quy trình phay được chuẩn hóa theo vật liệu, dung sai và yêu cầu bề mặt.",
    materials: ["Nhôm", "Thép", "Inox", "Nhựa kỹ thuật"],
    applications: ["Đồ gá", "Vỏ máy", "Chi tiết máy", "Mẫu thử"],
  },
  {
    slug: "tien-cnc",
    title: "Tiện CNC",
    shortTitle: "Tiện CNC",
    description: "Gia công chi tiết tròn xoay, ren và bề mặt đồng tâm cho cụm máy cần độ ổn định cao.",
    detail: "Chúng tôi xử lý các chi tiết dạng trục, bạc, ống và chi tiết có ren với quy trình gá đặt phù hợp từng hình học.",
    materials: ["Thép", "Inox", "Đồng", "Nhôm"],
    applications: ["Trục", "Bạc", "Khớp nối", "Chi tiết ren"],
  },
  {
    slug: "khoan-va-taro",
    title: "Khoan & taro",
    shortTitle: "Khoan, taro và gia công lỗ",
    description: "Xử lý hệ lỗ, ren và bề mặt lắp ghép theo chuẩn kỹ thuật trong bản vẽ.",
    detail: "Các bước khoan, taro và doa được kiểm tra theo kích thước danh nghĩa, độ sâu và yêu cầu lắp ráp.",
    materials: ["Nhôm", "Thép", "Inox", "Nhựa kỹ thuật"],
    applications: ["Lỗ lắp ráp", "Ren trong", "Đồ gá", "Mặt bích"],
  },
  {
    slug: "do-kiem",
    title: "Đo kiểm",
    shortTitle: "Đo kiểm theo bản vẽ",
    description: "Đối chiếu kích thước và đặc tính quan trọng trước khi đóng gói, bàn giao.",
    detail: "Kế hoạch đo được thống nhất theo các kích thước quan trọng, giúp người nhận có thông tin rõ về lô hàng.",
    materials: ["CMM theo đối tác", "Thước đo cao", "Panme", "Dụng cụ ren"],
    applications: ["Kích thước quan trọng", "Độ phẳng", "Độ đồng tâm", "Ren"],
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
