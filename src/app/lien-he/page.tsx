import { DrawingIntake } from "@/components/drawing-intake";
import { PageHero } from "@/components/page-hero";
import { QuoteForm } from "@/components/quote-form";
import { company } from "@/content/company";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Liên hệ và báo giá", "Gửi bản vẽ để PROTECH CNC VINA xem xét khả năng gia công và phản hồi thông tin báo giá.", "/lien-he");

export default function ContactPage() { return <><main><PageHero eyebrow="Báo giá" title="Gửi bản vẽ." description="Điền thông tin cơ bản và đính kèm bản vẽ. File bản vẽ được tiếp nhận qua email, không lưu trữ trên website." crumbs={[{ label: "Liên hệ và báo giá" }]} /><DrawingIntake /><section className="contact-section"><div className="container contact-grid"><QuoteForm /><aside className="contact-aside"><p className="eyebrow"><span />Thông tin liên hệ</p><div className="contact-fact"><small>Điện thoại</small><a href={`tel:${company.phone.replaceAll(" ", "")}`}>{company.phone}</a></div><div className="contact-fact"><small>Giờ làm việc</small><p>{company.hours}</p></div><div className="contact-fact"><small>Email</small><a href={`mailto:${company.email}`}>{company.email}</a></div><div className="contact-fact"><small>Địa chỉ</small><p>{company.address}</p></div><div className="contact-private"><small>Bảo mật bản vẽ</small><p>Chỉ gửi bản vẽ khi bạn đã loại bỏ thông tin không cần thiết. Điều khoản bảo mật riêng sẽ được thống nhất trước khi xử lý dữ liệu mật.</p></div></aside></div></section><section className="map-placeholder"><span>Khu vực làm việc · Thành phố Hồ Chí Minh</span></section></main></>; }
