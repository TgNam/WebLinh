"use client";

import { useState } from "react";
import type { Service } from "@/content/services";

const operationData = [
  { key: "setup", label: "Gá đặt", title: "Xác lập điểm chuẩn", detail: "Đặt chi tiết theo mặt chuẩn đã thống nhất để mọi kích thước có cùng gốc đo.", signal: "DATUM A", value: "0.00 mm" },
  { key: "rough", label: "Phay thô", title: "Lấy vật liệu lớn", detail: "Dao chạy theo biên dạng ngoài, ưu tiên ổn định và thoát phoi trước khi phay tinh.", signal: "REMOVAL", value: "42%" },
  { key: "finish", label: "Phay tinh", title: "Hoàn thiện mặt chức năng", detail: "Các mặt lắp ghép được chạy lại với bước dao nhỏ hơn để đạt dung sai tham khảo.", signal: "TOLERANCE", value: "±0.03 mm" },
  { key: "inspect", label: "Đo kiểm", title: "Đối chiếu điểm quan trọng", detail: "Kích thước quan trọng được xác định từ bản vẽ và kiểm tra trước khi bàn giao.", signal: "CHECKPOINTS", value: "08 điểm" },
];

function Toolpath({ activeIndex }: { activeIndex: number }) {
  const paths = ["M36 112 C72 38 154 36 220 104", "M34 108 C84 72 124 42 220 90", "M48 112 C82 64 168 64 212 112"];
  return <svg className="toolpath-drawing" viewBox="0 0 260 150" role="img" aria-label="Đường chạy dao minh họa"><g className="toolpath-grid">{Array.from({ length: 8 }, (_, index) => <line key={`v-${index}`} x1={20 + index * 32} x2={20 + index * 32} y1="18" y2="132" />)}{Array.from({ length: 4 }, (_, index) => <line key={`h-${index}`} x1="18" x2="242" y1={28 + index * 32} y2={28 + index * 32} />)}</g><path className="toolpath-part" d="M55 110V52h150v58H55Z" />{paths.map((path, index) => <path className={`toolpath-line ${index === activeIndex % 3 ? "is-active" : ""}`} d={path} key={path} />)}<circle className="toolpath-cutter" cx={activeIndex % 2 ? "220" : "36"} cy={activeIndex > 1 ? "104" : "112"} r="6" /><text className="toolpath-label" x="18" y="144">TOOLPATH / SIMULATION</text></svg>;
}

export function OperationWorkbench({ service }: { service: Service }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = operationData[activeIndex];
  return <section className="operation-workbench" aria-labelledby="operation-title">
    <div className="container">
      <div className="operation-heading"><div><p className="eyebrow"><span />Operation workbench</p><h2 id="operation-title">Một quy trình.<br /><em>Nhiều điểm quyết định.</em></h2></div><p>{service.detail} Chọn từng bước để đọc tín hiệu kỹ thuật thay đổi thế nào trong chu trình.</p></div>
      <div className="operation-grid">
        <div className="operation-visual"><Toolpath activeIndex={activeIndex} /><div className="operation-machine"><span>MÁY / VMC 850</span><strong>{service.title}</strong><i aria-hidden="true" /></div></div>
        <div className="operation-panel"><div className="operation-tabs" role="list" aria-label="Các bước vận hành">{operationData.map((operation, index) => <button type="button" className={index === activeIndex ? "is-active" : ""} role="listitem" key={operation.key} onClick={() => setActiveIndex(index)}><span>0{index + 1}</span>{operation.label}</button>)}</div><div className="operation-readout" aria-live="polite"><span className="operation-kicker">STEP 0{activeIndex + 1} / {operationData.length}</span><h3>{active.title}</h3><p>{active.detail}</p><div><span>{active.signal}</span><strong>{active.value}</strong></div></div><div className="operation-materials"><span>VẬT LIỆU ĐANG XEM</span>{service.materials.map((material) => <b key={material}>{material}</b>)}</div></div>
      </div>
    </div>
  </section>;
}
