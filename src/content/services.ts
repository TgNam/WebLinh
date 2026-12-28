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
    shortTitle: "Phay CNC 3 trục",
    description: "Gia công khuôn, jig, chi tiết máy và linh kiện phụ trợ sản xuất bằng hệ thống 20 máy phay CNC 3 trục.",
    detail: "Từ bản vẽ 2D/3D đến chi tiết hoàn thiện, PROTECH xác nhận vật liệu, dung sai, số lượng và yêu cầu bề mặt trước khi vào máy.",
    materials: ["Thép đến 65 HRC", "Nhôm", "Inox", "Vật liệu kỹ thuật"],
    applications: ["Khuôn", "Jig / đồ gá", "Chi tiết robot", "Linh kiện sản xuất"],
  },
  {
    slug: "cat-day",
    title: "Cắt dây",
    shortTitle: "Cắt dây molypden",
    description: "Cắt dây molypden cho biên dạng, chi tiết khuôn và các vị trí cần gia công bằng phương pháp xung điện.",
    detail: "Công đoạn cắt dây được phối hợp theo yêu cầu hình học và độ chính xác của chi tiết, trong phạm vi đã xác nhận trước khi sản xuất.",
    materials: ["Thép khuôn", "Thép tôi", "Vật liệu dẫn điện"],
    applications: ["Chi tiết khuôn", "Biên dạng chính xác", "Lỗ định hình", "Jig"],
  },
  {
    slug: "xung-dien-edm",
    title: "Xung điện EDM",
    shortTitle: "Xung điện EDM",
    description: "Xử lý các hình học khó gia công cắt gọt thông thường qua công nghệ xung điện và hệ sinh thái đối tác.",
    detail: "PROTECH tiếp nhận yêu cầu và phối hợp công đoạn xung điện phù hợp với vật liệu, hình học và tiêu chí kiểm tra của chi tiết.",
    materials: ["Thép khuôn", "Thép tôi", "Vật liệu dẫn điện"],
    applications: ["Lòng khuôn", "Góc nhỏ", "Hình học sâu", "Chi tiết đặc thù"],
  },
  {
    slug: "mai-tu-dong",
    title: "Mài tự động",
    shortTitle: "Mài tự động",
    description: "Hoàn thiện bề mặt và kích thước qua công đoạn mài tự động khi bản vẽ yêu cầu.",
    detail: "Công đoạn mài được xác nhận theo dung sai, độ nhám và mặt chuẩn cần kiểm soát, có thể thực hiện qua xưởng hoặc đối tác phù hợp.",
    materials: ["Thép tôi", "Thép khuôn", "Vật liệu cứng"],
    applications: ["Mặt chuẩn", "Chi tiết khuôn", "Bề mặt lắp ghép", "Chi tiết chính xác"],
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
