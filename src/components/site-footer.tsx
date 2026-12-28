import Link from "next/link";
import { company } from "@/content/company";

export function SiteFooter() {
  return <footer className="site-footer">
    <div className="footer-grid">
      <div><p className="footer-label">Pháp lý</p><p>{company.legalName}</p><p>{company.taxCode}</p><p>{company.address}</p></div>
      <div><p className="footer-label">Liên hệ</p><p>{company.hours}</p><p><a href={`tel:${company.phone.replaceAll(" ", "")}`}>{company.phone}</a></p><p><a href={`mailto:${company.email}`}>{company.email}</a></p></div>
      <div><p className="footer-label">Trao đổi bản vẽ</p><p>Gửi file PDF, STEP, DXF hoặc ZIP.</p><Link className="footer-qr" href="/lien-he">Mở form báo giá →</Link></div>
      <div><p className="footer-label">Thông tin</p><Link href="/chinh-sach-bao-mat">Chính sách bảo mật</Link><Link href="/ve-chung-toi">Về PROTECH CNC VINA</Link></div>
    </div>
    <div className="footer-wordmark">[PROTECH_CNC_VINA]</div>
    <div className="footer-bottom"><span>© 2026 {company.name}</span><span>Gia công CNC · Phổ Yên · Thái Nguyên</span></div>
  </footer>;
}
