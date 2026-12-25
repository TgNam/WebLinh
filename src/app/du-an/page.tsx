import Link from "next/link";
import { CtaQuote } from "@/components/cta-quote";
import { PageHero } from "@/components/page-hero";
import { projects } from "@/content/projects";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Dự án mẫu gia công CNC", "Một số dự án mẫu minh họa cách KIM CNC tiếp nhận và gia công chi tiết theo bản vẽ.", "/du-an");

export default function ProjectsPage() { return <><main><PageHero eyebrow="Dự án mẫu" title="Chi tiết làm được gì?" description="Các case study dưới đây là nội dung minh họa để mô tả cách chúng tôi làm việc. Thông tin thực tế sẽ được cập nhật sau khi có dự án được phép công bố." crumbs={[{ label: "Dự án mẫu" }]} /><section className="project-list">{projects.map((project, index) => <article className={`project-item ${index % 2 ? "project-item-light" : "project-item-paper"}`} key={project.slug}><div className="container project-grid"><div className="project-plate"><span>{project.code}</span><b>chi tiết / bản vẽ</b></div><div className="project-detail"><span className="project-number">0{index + 1}</span><h2>{project.title}</h2><p>{project.summary}</p><dl className="spec-list"><div><dt>Vật liệu</dt><dd>{project.material}</dd></div><div><dt>Số lượng</dt><dd>{project.quantity}</dd></div><div><dt>Dung sai</dt><dd>{project.tolerance}</dd></div><div><dt>Thời gian</dt><dd>{project.leadTime}</dd></div></dl><Link className="quiet-link" href={`/du-an/${project.slug}`}>Xem chi tiết <span aria-hidden="true">↗</span></Link></div></div></article>)}</section><CtaQuote /></main></>; }
