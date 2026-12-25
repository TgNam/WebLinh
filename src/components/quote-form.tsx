"use client";

import { FormEvent, useState } from "react";

const MAX_FILE_SIZE = 15 * 1024 * 1024;
const ACCEPTED_TYPES = ["application/pdf", "application/step", "application/octet-stream", "application/zip", "image/vnd.dxf", "application/dxf"];

export function QuoteForm() {
  const [status, setStatus] = useState<"idle" | "error" | "sending" | "sent">("idle");
  const [message, setMessage] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    if (data.get("website")) return;
    const file = data.get("drawing");
    if (file instanceof File && file.size > 0 && file.size > MAX_FILE_SIZE) { setStatus("error"); setMessage("File vượt quá 15 MB. Hãy nén file rồi thử lại."); return; }
    if (file instanceof File && file.size > 0 && !ACCEPTED_TYPES.includes(file.type) && !/\.(pdf|step|stp|dxf|zip)$/i.test(file.name)) { setStatus("error"); setMessage("Chỉ nhận PDF, STEP, STP, DXF hoặc ZIP."); return; }
    setStatus("sending");
    setMessage("Đang kiểm tra yêu cầu…");
    try {
      const response = await fetch("/api/quote", { method: "POST", body: data });
      const result = await response.json() as { ok: boolean; message: string };
      setStatus(response.ok && result.ok ? "sent" : "error");
      setMessage(result.message);
    } catch {
      setStatus("error");
      setMessage("Không thể kết nối đến kênh nhận báo giá. Vui lòng dùng email hoặc số điện thoại bên cạnh.");
    }
  }
  return <form className="quote-form" onSubmit={submit} noValidate>
    <div className="form-heading"><p className="eyebrow"><span />Thông tin báo giá</p><p className="form-note">Các trường có dấu * là bắt buộc.</p></div>
    <input className="honeypot" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
    <div className="form-grid"><label>Họ và tên *<input name="name" required autoComplete="name" /></label><label>Công ty<input name="company" autoComplete="organization" /></label><label>Email *<input name="email" type="email" required autoComplete="email" /></label><label>Điện thoại hoặc Zalo *<input name="phone" required autoComplete="tel" /></label></div>
    <fieldset><legend>Yêu cầu gia công</legend><div className="check-options"><label><input type="checkbox" name="service" value="phay" /> Phay CNC</label><label><input type="checkbox" name="service" value="tien" /> Tiện CNC</label><label><input type="checkbox" name="service" value="do-kiem" /> Đo kiểm</label></div><div className="form-grid"><label>Vật liệu<input name="material" /></label><label>Số lượng *<input name="quantity" required inputMode="numeric" /></label><label>Dung sai quan trọng<input name="tolerance" /></label><label>Hạn giao mong muốn<input name="deadline" /></label></div></fieldset>
    <fieldset><legend>Bản vẽ và ghi chú</legend><label>Tải file bản vẽ<input name="drawing" type="file" accept=".pdf,.step,.stp,.dxf,.zip,application/pdf" /><small>PDF, STEP, STP, DXF hoặc ZIP · tối đa 15 MB</small></label><label>Ghi chú<textarea name="note" rows={5} /></label></fieldset>
    <button className="button button-orange form-submit" type="submit">Gửi bản vẽ nhận báo giá <span aria-hidden="true">→</span></button>
    {status !== "idle" && <p className={`form-status ${status}`} role="status">{message}</p>}
    <p className="privacy-note">Bản vẽ chỉ được dùng để xem xét yêu cầu. Không gửi thông tin mật nếu chưa thống nhất điều khoản bảo mật.</p>
  </form>;
}
