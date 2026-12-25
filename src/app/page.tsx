import Link from "next/link";
import { CtaQuote } from "@/components/cta-quote";
import { CncStoryLoader } from "@/components/cnc-story-loader";
import { LocalBusinessJsonLd } from "@/components/structured-data";
import { company, stats } from "@/content/company";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import { processSteps } from "@/content/capabilities";

export default function Home() {
  const featured = projects.slice(0, 2);
  return <>
    <main>
      <section className="home-hero"><div className="container home-hero-grid"><div className="home-hero-copy"><p className="eyebrow"><span />Gia công CNC · Khu vực phía Nam</p><h1>Đúng bản vẽ.<br /><em>Đúng ngay từ đầu.</em></h1><p className="home-lede">{company.shortDescription} Phay, tiện và đo kiểm với một đầu mối kỹ thuật rõ ràng.</p><div className="hero-cta-row"><Link className="button button-orange" href="/lien-he">Gửi bản vẽ nhận báo giá <span aria-hidden="true">→</span></Link><Link className="quiet-link" href="/nang-luc">Xem năng lực <span aria-hidden="true">↗</span></Link></div></div><div className="home-hero-visual"><CncStoryLoader /><div className="visual-coordinate">X 042.60<br />Y 018.20<br />Z 006.00</div><div className="visual-stamp">KIM<br /><span>CNC / 01</span></div></div></div><div className="container stat-strip">{stats.map((stat) => <div className="stat-item" key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}</div></section>

      <section className="client-strip" aria-label="Ngành phục vụ"><div className="container client-strip-inner"><span>Phục vụ các bài toán</span><b>THIẾT BỊ</b><b>TỰ ĐỘNG HÓA</b><b>KHUÔN & ĐỒ GÁ</b><b>R&D</b><b>LINH KIỆN MÁY</b></div></section>

      <section className="services-preview section-light"><div className="container split-heading"><div><p className="eyebrow"><span />01 · Chúng tôi làm gì</p><h2>Gia công để<br /><em>lắp vào việc.</em></h2></div><p className="section-intro">Từ một bản vẽ chưa hoàn chỉnh đến chi tiết sẵn sàng vào cụm máy. Chúng tôi tập trung vào những gì kỹ sư và bộ phận mua hàng cần: rõ ràng, đúng hẹn và kiểm soát được.</p></div><div className="container service-rows">{services.map((service, index) => <Link className="service-row" href={`/dich-vu/${service.slug}`} key={service.slug}><span className="row-index">0{index + 1}</span><span className="row-icon">{index === 0 ? "⌗" : index === 1 ? "◌" : index === 2 ? "⊹" : "⌁"}</span><span className="row-copy"><strong>{service.title}</strong><small>{service.description}</small></span><span className="row-action">Xem chi tiết <b>→</b></span></Link>)}</div></section>

      <section className="featured-project section-dark"><div className="container featured-grid"><div className="machined-object" aria-label="Minh họa chi tiết gia công"><div className="machined-top" /><div className="machined-face" /><span>KC / 2401</span></div><div className="featured-copy"><p className="eyebrow"><span />02 · Dự án tiêu biểu</p><h2>{featured[0].title}</h2><p>{featured[0].summary}</p><dl className="spec-list"><div><dt>Vật liệu</dt><dd>{featured[0].material}</dd></div><div><dt>Số lượng</dt><dd>{featured[0].quantity}</dd></div><div><dt>Dung sai</dt><dd>{featured[0].tolerance}</dd></div><div><dt>Thời gian</dt><dd>{featured[0].leadTime}</dd></div></dl><Link className="quiet-link light-link" href={`/du-an/${featured[0].slug}`}>Xem dự án <span aria-hidden="true">↗</span></Link></div></div></section>

      <section className="process-preview section-light"><div className="container split-heading"><div><p className="eyebrow"><span />03 · Cách chúng tôi làm việc</p><h2>Không đoán.<br /><em>Có quy trình.</em></h2></div><div className="process-steps">{processSteps.slice(0, 5).map((step) => <div className="process-step" key={step.number}><span>{step.number}</span><div><strong>{step.title}</strong><p>{step.description}</p></div></div>)}</div></div></section>

      <section className="home-capabilities section-paper"><div className="container capability-columns"><div><p className="eyebrow"><span />04 · Khả năng phối hợp</p><h2>Biết rõ<br /><em>giới hạn.</em></h2><p className="section-intro">Chúng tôi không nhận mọi thứ. Chúng tôi nhận những gì có thể làm đúng và nói rõ những gì cần điều chỉnh.</p></div><div className="capability-panel"><div><b>Phù hợp</b><p>Chi tiết phay và tiện theo bản vẽ, đồ gá, chi tiết máy, mẫu thử và lô nhỏ đến vừa.</p></div><div className="capability-panel-dark"><b>Chưa nhận</b><p>Gia công hàng loạt không có tiêu chí kiểm tra, vật liệu không rõ nguồn gốc hoặc yêu cầu không có bản vẽ tham chiếu.</p></div></div></div></section>

      <CtaQuote />
    </main><LocalBusinessJsonLd />
  </>;
}
