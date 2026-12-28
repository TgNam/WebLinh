"use client";

import { useState } from "react";

type PrivacySection = { title: string; body: string };

export function PrivacyConsole({ sections }: { sections: PrivacySection[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = sections[activeIndex] ?? sections[0];
  return <section className="privacy-console" aria-labelledby="privacy-console-title">
    <div className="container">
      <div className="privacy-console-head"><div><p className="eyebrow"><span />Data handling console</p><h2 id="privacy-console-title">Đọc từng<br /><em>điểm kiểm.</em></h2></div><p>Chính sách được chia thành các điểm có thể kiểm tra. Bản demo hiện chưa lưu dữ liệu từ biểu mẫu.</p></div>
      <div className="privacy-console-grid">
        <nav className="privacy-console-nav" aria-label="Mục chính sách"><span className="privacy-console-nav-title">POLICY / REV 01</span>{sections.map((section, index) => <button type="button" className={index === activeIndex ? "is-active" : ""} key={section.title} onClick={() => setActiveIndex(index)}><b>0{index + 1}</b><span>{section.title}</span><i aria-hidden="true">{index === activeIndex ? "●" : "○"}</i></button>)}</nav>
        <article className="privacy-console-readout" aria-live="polite"><span className="privacy-console-code">SECTION 0{activeIndex + 1} / ACTIVE</span><h3>{active.title}</h3><p>{active.body}</p><div className="privacy-console-status"><span>DATA STATE</span><strong>DEMO / NOT STORED</strong></div><div className="privacy-console-lines" aria-hidden="true"><i /><i /><i /><i /><i /></div></article>
      </div>
    </div>
  </section>;
}
