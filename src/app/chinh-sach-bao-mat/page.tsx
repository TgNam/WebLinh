import { PageHero } from "@/components/page-hero";
import { PrivacyConsole } from "@/components/privacy-console";
import { company } from "@/content/company";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Chính sách bảo mật", "Chính sách bảo mật thông tin liên hệ và bản vẽ gửi đến PROTECH CNC VINA.", "/chinh-sach-bao-mat");
const sections = [{ title: "Thu thập thông tin gì", body: "Khi bạn gửi yêu cầu báo giá, thông tin có thể gồm họ tên, công ty, email, số điện thoại, yêu cầu gia công, bản vẽ và ghi chú bạn chủ động cung cấp." }, { title: "Dùng để làm gì", body: "Thông tin được dùng để xem xét khả năng gia công, trao đổi yêu cầu kỹ thuật và phản hồi báo giá khi kênh tiếp nhận đã được cấu hình." }, { title: "Lưu bao lâu", body: "Bản demo hiện chưa lưu thông tin gửi từ biểu mẫu. Khi triển khai chính thức, thời hạn lưu trữ và cách xóa dữ liệu sẽ được công bố trước khi thu thập." }, { title: "Ai được truy cập", body: "Chỉ những người cần thông tin để xử lý yêu cầu mới được truy cập. Không bán hoặc chia sẻ thông tin cho bên thứ ba vì mục đích quảng cáo." }, { title: "Cách yêu cầu xóa", body: `Liên hệ ${company.email} để yêu cầu xem, sửa hoặc xóa thông tin liên hệ. Yêu cầu sẽ được xác minh để bảo vệ dữ liệu.` }];
export default function PrivacyPage() { return <><main><PageHero eyebrow="Thông tin pháp lý" title="Chính sách bảo mật" description="Bản tóm tắt cách PROTECH CNC VINA dự kiến xử lý thông tin liên hệ và bản vẽ." crumbs={[{ label: "Chính sách bảo mật" }]} /><PrivacyConsole sections={sections} /></main></>; }
