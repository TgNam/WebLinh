import { CtaQuote } from "@/components/cta-quote";
import { ProjectExplorer } from "@/components/project-explorer";
import { PageHero } from "@/components/page-hero";
import { projects } from "@/content/projects";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Dự án mẫu gia công CNC", "Một số dự án mẫu minh họa cách PROTECH CNC VINA tiếp nhận và gia công chi tiết theo bản vẽ.", "/du-an");

export default function ProjectsPage() { return <><main><PageHero eyebrow="Dự án mẫu" title="Chi tiết làm được gì?" description="Các case study dưới đây là nội dung minh họa để mô tả cách chúng tôi làm việc. Thông tin thực tế sẽ được cập nhật sau khi có dự án được phép công bố." crumbs={[{ label: "Dự án mẫu" }]} /><ProjectExplorer projects={projects} /><CtaQuote /></main></>; }
