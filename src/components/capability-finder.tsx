"use client";

import { useState } from "react";

const options = [
  { id: "mill", label: "Chi tiết phay", fit: "Phù hợp với chi tiết dạng khối, vỏ máy và mặt chuẩn.", check: "Kích thước phôi, dung sai và các mặt chuẩn cần kiểm." },
  { id: "turn", label: "Chi tiết tiện", fit: "Phù hợp với trục, bạc, ống và chi tiết tròn xoay.", check: "Đường kính, chiều dài, ren và yêu cầu đồng tâm." },
  { id: "fixture", label: "Đồ gá", fit: "Phù hợp với đồ gá định vị và chi tiết hỗ trợ lắp ráp.", check: "Mặt chuẩn, độ lặp lại và các điểm tiếp xúc." },
  { id: "sample", label: "Mẫu thử", fit: "Phù hợp với mẫu chức năng và lô nhỏ cần xác nhận nhanh.", check: "Mục đích sử dụng, vật liệu và số lượng mẫu." },
];

export function CapabilityFinder() {
  const [activeId, setActiveId] = useState(options[0].id);
  const active = options.find((option) => option.id === activeId) ?? options[0];

  return (
    <div className="capability-finder">
      <div className="finder-options" role="list" aria-label="Chọn loại chi tiết">
        {options.map((option) => (
          <button className={option.id === activeId ? "is-active" : ""} type="button" role="listitem" key={option.id} onClick={() => setActiveId(option.id)}>
            <span aria-hidden="true">{option.id === activeId ? "✓" : "＋"}</span>{option.label}
          </button>
        ))}
      </div>
      <div className="finder-result" aria-live="polite">
        <div className="finder-status"><span>Trạng thái</span><strong><i aria-hidden="true" />Có thể xem xét</strong></div>
        <p>{active.fit}</p>
        <div className="finder-check"><span>Cần xác nhận thêm</span><strong>{active.check}</strong></div>
        <a className="quiet-link" href="/lien-he">Gửi bản vẽ để xác nhận <span aria-hidden="true">→</span></a>
      </div>
    </div>
  );
}
