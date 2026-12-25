export type Project = {
  slug: string;
  code: string;
  title: string;
  summary: string;
  material: string;
  quantity: string;
  tolerance: string;
  leadTime: string;
  process: string[];
};

export const projects: Project[] = [
  {
    slug: "vo-may-nhom-6061",
    code: "KC-2401",
    title: "Vỏ máy nhôm 6061",
    summary: "Chi tiết vỏ bảo vệ cho thiết bị đo, yêu cầu mặt chuẩn và hệ lỗ lắp ráp đồng nhất.",
    material: "Nhôm 6061-T6",
    quantity: "50 chiếc / lô",
    tolerance: "±0.03 mm",
    leadTime: "8 ngày làm việc",
    process: ["Phay CNC 3 trục", "Khoan và taro", "Đo kiểm kích thước quan trọng"],
  },
  {
    slug: "do-ga-inox-304",
    code: "KC-2402",
    title: "Đồ gá inox 304",
    summary: "Đồ gá định vị cho công đoạn lắp ráp, ưu tiên độ ổn định và khả năng lặp lại.",
    material: "Inox 304",
    quantity: "12 bộ",
    tolerance: "±0.02 mm",
    leadTime: "12 ngày làm việc",
    process: ["Phay CNC", "Taro ren", "Kiểm tra mặt chuẩn"],
  },
  {
    slug: "truc-thep-phan-tan",
    code: "KC-2403",
    title: "Trục thép phân tán",
    summary: "Chi tiết tròn xoay cho cụm truyền động, cần kiểm soát đồng tâm và bề mặt lắp ghép.",
    material: "Thép C45",
    quantity: "200 chiếc / lô",
    tolerance: "±0.02 mm",
    leadTime: "10 ngày làm việc",
    process: ["Tiện CNC", "Tạo ren", "Đo đường kính và độ đảo"],
  },
  {
    slug: "mat-bich-nhua-ky-thuat",
    code: "KC-2404",
    title: "Mặt bích nhựa kỹ thuật",
    summary: "Mặt bích nhẹ cho hệ thống thử nghiệm, cần lỗ phân bố đều và cạnh không ba via.",
    material: "POM-C",
    quantity: "80 chiếc / lô",
    tolerance: "±0.05 mm",
    leadTime: "6 ngày làm việc",
    process: ["Phay CNC", "Khoan lỗ", "Làm sạch và kiểm tra"],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
