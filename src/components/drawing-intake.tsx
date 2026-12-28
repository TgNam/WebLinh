"use client";

import { useState } from "react";

const checks = [
  { label: "Bản vẽ và revision", detail: "PDF, DWG, STEP hoặc định dạng kỹ thuật đang sử dụng." },
  { label: "Vật liệu", detail: "Mác vật liệu, xử lý nhiệt hoặc yêu cầu bề mặt nếu có." },
  { label: "Số lượng", detail: "Số lượng mẫu, lô nhỏ hoặc kế hoạch sản xuất dự kiến." },
  { label: "Điểm cần kiểm", detail: "Dung sai, mặt chuẩn và kích thước quan trọng cần xác nhận." },
];

export function DrawingIntake() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = checks[activeIndex];
  return <section className="drawing-intake" aria-labelledby="drawing-intake-title">
    <div className="container drawing-intake-grid">
      <div className="drawing-intake-intro"><p className="eyebrow"><span />Trước khi gửi</p><h2 id="drawing-intake-title">Một bản vẽ<br /><em>đủ ngữ cảnh.</em></h2><p>Thông tin càng rõ, phản hồi kỹ thuật càng sát với chi tiết bạn đang cần làm. Không cần chuẩn bị một bộ hồ sơ hoàn hảo.</p></div>
      <div className="drawing-intake-board">
        <div className="intake-checklist" role="list" aria-label="Thông tin nên có trong yêu cầu"><span className="intake-board-title">DRAWING INTAKE / 04 CHECKS</span>{checks.map((check, index) => <button type="button" role="listitem" className={index === activeIndex ? "is-active" : ""} key={check.label} onClick={() => setActiveIndex(index)}><b>{index < activeIndex ? "✓" : `0${index + 1}`}</b><span>{check.label}</span><i aria-hidden="true">{index === activeIndex ? "—" : "+"}</i></button>)}</div>
        <div className="intake-readout" aria-live="polite"><span>ĐANG XEM / 0{activeIndex + 1}</span><strong>{active.label}</strong><p>{active.detail}</p><div className="intake-rule"><i /><i /><i /><i /></div></div>
      </div>
    </div>
  </section>;
}
