import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/breadcrumb";
import { CtaQuote } from "@/components/cta-quote";
import { BreadcrumbJsonLd } from "@/components/structured-data";
import { getProject, projects } from "@/content/projects";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

export function generateStaticParams() { return projects.map((project) => ({ slug: project.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> { const { slug } = await params; const project = getProject(slug); return project ? pageMetadata(`${project.title} | Dự án mẫu`, project.summary, `/du-an/${project.slug}`) : {}; }

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const project = getProject(slug); if (!project) notFound(); return <><main><section className="detail-hero"><div className="container"><Breadcrumb items={[{ label: "Dự án mẫu", href: "/du-an" }, { label: project.title }]} /><p className="eyebrow"><span />{project.code} · Dự án mẫu</p><h1>{project.title}</h1><p className="hero-subtitle">{project.summary}</p></div></section><section className="project-detail-body"><div className="container detail-grid"><div className="detail-plate"><span>{project.code}</span><b>Minh họa chi tiết<br />không phải ảnh sản phẩm thật</b></div><div><p className="eyebrow"><span />Thông tin gia công</p><dl className="spec-list spec-list-large"><div><dt>Vật liệu</dt><dd>{project.material}</dd></div><div><dt>Số lượng</dt><dd>{project.quantity}</dd></div><div><dt>Dung sai tham khảo</dt><dd>{project.tolerance}</dd></div><div><dt>Thời gian dự kiến</dt><dd>{project.leadTime}</dd></div></dl><h2>Cách chúng tôi xử lý</h2><ul className="detail-process">{project.process.map((step) => <li key={step}>{step}</li>)}</ul></div></div></section><section className="detail-note"><div className="container"><p className="eyebrow"><span />Lưu ý</p><p>Đây là dự án mẫu được tạo để minh họa cấu trúc thông tin. Khi nhận bản vẽ thực tế, phạm vi gia công và thời gian sẽ được xác nhận lại theo yêu cầu kỹ thuật.</p><Link className="quiet-link" href="/lien-he">Gửi bản vẽ tương tự <span aria-hidden="true">→</span></Link></div></section><CtaQuote /></main><BreadcrumbJsonLd items={[{ name: "Trang chủ", url: absoluteUrl("/") }, { name: "Dự án mẫu", url: absoluteUrl("/du-an") }, { name: project.title, url: absoluteUrl(`/du-an/${project.slug}`) }]} /></>; }
