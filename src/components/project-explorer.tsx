"use client";

import Link from "next/link";
import { useState } from "react";
import type { Project } from "@/content/projects";
import { CncObjectViewer, type ObjectVariant } from "@/components/cnc-object-viewer";
import { TechnicalDrawing } from "@/components/technical-drawing";

type DrawingVariant = "housing" | "fixture" | "shaft" | "flange";

const variants: DrawingVariant[] = ["housing", "fixture", "shaft", "flange"];
const objectVariants: ObjectVariant[] = ["housing", "fixture", "shaft", "flange"];
const focusPoints = ["Mặt chuẩn và hệ lỗ lắp ráp", "Độ ổn định và khả năng lặp lại", "Độ đồng tâm và bề mặt lắp ghép", "Phân bố lỗ và xử lý cạnh"];

export function ProjectExplorer({ projects }: { projects: Project[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const project = projects[activeIndex] ?? projects[0];
  const focus = focusPoints[activeIndex] ?? focusPoints[0];

  return <section className="project-lab" aria-labelledby="project-lab-title">
    <div className="container">
      <div className="project-lab-heading">
        <div><p className="eyebrow"><span />Project lab / bản minh họa</p><h2 id="project-lab-title">Chọn một chi tiết.<br /><em>Đọc cách xử lý.</em></h2></div>
        <p>Các case dưới đây là nội dung minh họa. Chọn từng mã để xem hình học, điểm cần kiểm và chuỗi công đoạn trong cùng một bảng kỹ thuật.</p>
      </div>
      <div className="project-lab-grid">
        <nav className="project-selector" aria-label="Chọn dự án mẫu">
          <div className="project-selector-head"><span>Danh mục</span><strong>{String(projects.length).padStart(2, "0")} chi tiết</strong></div>
          {projects.map((item, index) => <button type="button" className={index === activeIndex ? "is-active" : ""} key={item.slug} onClick={() => setActiveIndex(index)}><span>{item.code}</span><strong>{item.title}</strong><small>{item.material}</small><b aria-hidden="true">{index === activeIndex ? "●" : "○"}</b></button>)}
        </nav>
        <div className="project-lab-main" aria-live="polite">
          <div className="project-lab-visual"><CncObjectViewer variant={objectVariants[activeIndex] ?? "housing"} code={project.code} /><div className="drawing-overlay"><TechnicalDrawing variant={variants[activeIndex] ?? "housing"} code={project.code} /><div className="drawing-crosshair" aria-hidden="true"><i /><i /></div><span className="project-lab-caption">{project.code} / TECHNICAL VIEW / DEMO</span></div></div>
          <div className="project-lab-info"><div><span className="project-lab-code">{project.code} · {project.material}</span><h3>{project.title}</h3><p>{project.summary}</p></div><Link className="button button-orange" href={`/du-an/${project.slug}`}>Mở hồ sơ chi tiết <span aria-hidden="true">↗</span></Link></div>
          <div className="project-lab-data"><div><span>Điểm cần chú ý</span><strong>{focus}</strong></div><div><span>Dung sai tham khảo</span><strong>{project.tolerance}</strong></div><div><span>Chuỗi xử lý</span><strong>{project.process.length} công đoạn</strong></div></div>
          <div className="project-lab-process"><span className="project-process-label">PROCESS TRACE</span>{project.process.map((step, index) => <div key={step}><b>0{index + 1}</b><span>{step}</span>{index < project.process.length - 1 && <i aria-hidden="true" />}</div>)}</div>
        </div>
      </div>
    </div>
  </section>;
}
