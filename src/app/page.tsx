import Link from "next/link";
import { CtaQuote } from "@/components/cta-quote";
import { CncStoryLoader } from "@/components/cnc-story-loader";
import { ProcessExplorer } from "@/components/process-explorer";
import { LocalBusinessJsonLd } from "@/components/structured-data";
import { stats } from "@/content/company";
import { projects } from "@/content/projects";
import { services } from "@/content/services";

export default function Home() {
  const featured = projects.slice(0, 2);
  return <>
    <main>
      <section className="home-hero journey-hero"><div className="container journey-intro"><div className="home-hero-copy"><p className="eyebrow"><span />PROTECH CNC VINA · Manufacturing journey</p><h1>Từ phôi thô đến<br /><em>chi tiết sẵn sàng lắp.</em></h1><p className="home-lede">Theo dõi một chi tiết đi qua từng công đoạn. Xoay mô hình, phóng to và chọn bước để thấy vật liệu thay đổi như thế nào.</p><div className="hero-cta-row"><Link className="button button-orange" href="/lien-he">Gửi bản vẽ nhận báo giá <span aria-hidden="true">→</span></Link><Link className="quiet-link" href="/nang-luc">Xem phạm vi máy <span aria-hidden="true">↗</span></Link></div></div><div className="journey-manifest" aria-label="Thông tin mô phỏng"><div><span>CHI TIẾT</span><strong>KC / 2401</strong></div><div><span>VẬT LIỆU</span><strong>Nhôm 6061-T6</strong></div><div><span>QUY TRÌNH</span><strong>07 công đoạn</strong></div></div></div><div className="container journey-stage"><CncStoryLoader /></div><div className="container stat-strip">{stats.map((stat) => <div className="stat-item" key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}</div></section>

      <section className="client-strip" aria-label="Ngành phục vụ"><div className="container client-strip-inner"><span>Phục vụ các bài toán</span><b>THIẾT BỊ</b><b>TỰ ĐỘNG HÓA</b><b>KHUÔN & ĐỒ GÁ</b><b>R&D</b><b>LINH KIỆN MÁY</b></div></section>

      <section className="services-preview section-light"><div className="container split-heading"><div><p className="eyebrow"><span />01 · Chúng tôi làm gì</p><h2>Gia công để<br /><em>lắp vào việc.</em></h2></div><p className="section-intro">Từ một bản vẽ chưa hoàn chỉnh đến chi tiết sẵn sàng vào cụm máy. Chúng tôi tập trung vào những gì kỹ sư và bộ phận mua hàng cần: rõ ràng, đúng hẹn và kiểm soát được.</p></div><div className="container service-rows">{services.map((service, index) => <Link className="service-row" href={`/dich-vu/${service.slug}`} key={service.slug}><span className="row-index">0{index + 1}</span><span className="row-icon">{index === 0 ? "⌗" : index === 1 ? "◌" : index === 2 ? "⊹" : "⌁"}</span><span className="row-copy"><strong>{service.title}</strong><small>{service.description}</small></span><span className="row-action">Xem chi tiết <b>→</b></span></Link>)}</div></section>

      <section className="featured-project section-dark"><div className="container featured-grid"><div className="machined-object" aria-label="Minh họa chi tiết gia công"><div className="machined-top" /><div className="machined-face" /><span>KC / 2401</span></div><div className="featured-copy"><p className="eyebrow"><span />02 · Dự án tiêu biểu</p><h2>{featured[0].title}</h2><p>{featured[0].summary}</p><dl className="spec-list"><div><dt>Vật liệu</dt><dd>{featured[0].material}</dd></div><div><dt>Số lượng</dt><dd>{featured[0].quantity}</dd></div><div><dt>Dung sai</dt><dd>{featured[0].tolerance}</dd></div><div><dt>Thời gian</dt><dd>{featured[0].leadTime}</dd></div></dl><Link className="quiet-link light-link" href={`/du-an/${featured[0].slug}`}>Xem dự án <span aria-hidden="true">↗</span></Link></div></div></section>

      <ProcessExplorer />

      <section className="home-capabilities section-paper"><div className="container capability-columns"><div><p className="eyebrow"><span />04 · Khả năng phối hợp</p><h2>Biết rõ<br /><em>giới hạn.</em></h2><p className="section-intro">Chúng tôi không nhận mọi thứ. Chúng tôi nhận những gì có thể làm đúng và nói rõ những gì cần điều chỉnh.</p></div><div className="capability-panel"><div><b>Phù hợp</b><p>Chi tiết phay và tiện theo bản vẽ, đồ gá, chi tiết máy, mẫu thử và lô nhỏ đến vừa.</p></div><div className="capability-panel-dark"><b>Chưa nhận</b><p>Gia công hàng loạt không có tiêu chí kiểm tra, vật liệu không rõ nguồn gốc hoặc yêu cầu không có bản vẽ tham chiếu.</p></div></div></div></section>

      <CtaQuote />
    </main><LocalBusinessJsonLd />
  </>;
}
