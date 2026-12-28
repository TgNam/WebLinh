"use client";

import { useState } from "react";

const stages = [
  { id: "drawing", label: "Bản vẽ", detail: "Xác nhận revision, vật liệu, dung sai và kích thước quan trọng.", output: "Danh sách điểm cần làm rõ" },
  { id: "setup", label: "Gá phôi", detail: "Chọn điểm chuẩn và phương án gá phù hợp với hình học chi tiết.", output: "Phôi và chuẩn gia công" },
  { id: "machine", label: "Gia công", detail: "Lập trình, chạy máy và theo dõi các điểm kiểm soát trong quá trình làm.", output: "Chi tiết sau gia công" },
  { id: "inspect", label: "Đo kiểm", detail: "Đối chiếu kích thước quan trọng trước khi đóng gói và bàn giao.", output: "Kết luận kiểm tra" },
];

export function ProcessExplorer() {
  const [activeId, setActiveId] = useState(stages[0].id);
  const active = stages.find((stage) => stage.id === activeId) ?? stages[0];

  return (
    <section className="process-explorer section-paper" aria-labelledby="process-explorer-title">
      <div className="container process-explorer-grid">
        <div>
          <p className="eyebrow"><span />Một bản vẽ đi qua đâu?</p>
          <h2 id="process-explorer-title">Nhìn thấy<br /><em>đầu ra.</em></h2>
          <p className="section-intro">Mỗi công đoạn có một câu trả lời cụ thể. Chọn một điểm để xem điều gì được xác nhận trước khi chuyển bước.</p>
        </div>
        <div className="process-explorer-panel">
          <div className="process-rail" role="list" aria-label="Các công đoạn xử lý">
            {stages.map((stage, index) => (
              <button className={stage.id === activeId ? "is-active" : ""} type="button" role="listitem" key={stage.id} onClick={() => setActiveId(stage.id)}>
                <span>{String(index + 1).padStart(2, "0")}</span>{stage.label}
              </button>
            ))}
          </div>
          <div className="process-explorer-readout" aria-live="polite">
            <p className="eyebrow"><span />Đang xem</p>
            <h3>{active.label}</h3>
            <p>{active.detail}</p>
            <div><span>Đầu ra</span><strong>{active.output}</strong></div>
          </div>
        </div>
      </div>
    </section>
  );
}
