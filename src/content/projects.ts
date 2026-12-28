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
    slug: "khuon-chinh-xac",
    code: "PT / SAMPLE 01",
    title: "Khuôn chính xác",
    summary: "Mẫu năng lực cho nhóm chi tiết khuôn cần kiểm soát hình học, mặt chuẩn và các vị trí lắp ghép.",
    material: "Thép khuôn",
    quantity: "Theo bản vẽ",
    tolerance: "Theo yêu cầu kỹ thuật",
    leadTime: "Xác nhận theo độ khó",
    process: ["Phay CNC 3 trục", "Cắt dây / EDM khi cần", "Đo kiểm kích thước quan trọng"],
  },
  {
    slug: "jig-do-gia",
    code: "PT / SAMPLE 02",
    title: "Jig và đồ gá",
    summary: "Mẫu năng lực cho đồ gá phục vụ lắp ráp và kiểm tra, ưu tiên độ ổn định và khả năng lặp lại.",
    material: "Thép / nhôm / inox",
    quantity: "Theo bản vẽ",
    tolerance: "Theo yêu cầu kỹ thuật",
    leadTime: "Xác nhận theo số lượng",
    process: ["Phay CNC", "Khoan và taro", "Kiểm tra mặt chuẩn"],
  },
  {
    slug: "linh-kien-robot",
    code: "PT / SAMPLE 03",
    title: "Chi tiết cho robot",
    summary: "Mẫu năng lực cho linh kiện phụ trợ sản xuất và chi tiết robot cần phối hợp trực tiếp với kỹ sư.",
    material: "Theo bản vẽ",
    quantity: "Từ mẫu đến lô lớn",
    tolerance: "±0.01 mm theo yêu cầu",
    leadTime: "3–30 ngày tùy độ khó",
    process: ["Phay CNC", "Hoàn thiện bề mặt", "Đo kiểm theo điểm quan trọng"],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
