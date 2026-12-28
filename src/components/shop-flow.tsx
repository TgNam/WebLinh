"use client";

import { useState } from "react";

const flow = [
  { label: "Bản vẽ đến", title: "Tiếp nhận đúng ngữ cảnh", detail: "Một đầu mối đọc yêu cầu, revision, vật liệu và số lượng trước khi đưa vào bảng xem xét.", artifact: "INPUT / DRAWING" },
  { label: "Làm rõ", title: "Đánh dấu điểm cần trả lời", detail: "Các kích thước quan trọng, mặt chuẩn và yêu cầu bề mặt được ghi lại thành một danh sách chung.", artifact: "REVIEW / QUESTIONS" },
  { label: "Vào máy", title: "Chọn cách làm phù hợp", detail: "Phương án gá, dao và thứ tự công đoạn được trao đổi trước khi chạy chi tiết.", artifact: "SETUP / ROUTE" },
  { label: "Bàn giao", title: "Kết luận có thể kiểm tra", detail: "Sản phẩm đi cùng thông tin lô và các điểm đo đã thống nhất từ đầu.", artifact: "OUTPUT / CHECK" },
];

export function ShopFlow() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = flow[activeIndex];
  return <section className="shop-flow" aria-labelledby="shop-flow-title">
    <div className="container">
      <div className="shop-flow-head"><div><p className="eyebrow"><span />Shop-floor flow</p><h2 id="shop-flow-title">Một đầu mối.<br /><em>Một luồng rõ.</em></h2></div><p>Không phải câu chuyện về một đội ngũ đông người. Đây là cách một yêu cầu kỹ thuật đi từ màn hình đến bàn máy mà không bị rơi mất ngữ cảnh.</p></div>
      <div className="shop-flow-board">
        <div className="shop-flow-steps" role="list" aria-label="Luồng xử lý bản vẽ">{flow.map((item, index) => <button type="button" role="listitem" className={index === activeIndex ? "is-active" : ""} key={item.label} onClick={() => setActiveIndex(index)}><span>0{index + 1}</span><strong>{item.label}</strong>{index < flow.length - 1 && <i aria-hidden="true" />}</button>)}</div>
        <div className="shop-flow-detail" aria-live="polite"><div className="shop-flow-paper"><span>{active.artifact}</span><strong>{active.title}</strong><p>{active.detail}</p><div className="paper-lines"><i /><i /><i /></div></div><div className="shop-flow-meta"><span>ĐANG XEM</span><strong>0{activeIndex + 1} / {active.label}</strong></div></div>
      </div>
    </div>
  </section>;
}
