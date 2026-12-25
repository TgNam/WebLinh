import { NextResponse } from "next/server";

const MAX_FILE_SIZE = 15 * 1024 * 1024;
const MAX_FIELDS = 20;
const allowedExtensions = /\.(pdf|step|stp|dxf|zip)$/i;

export async function POST(request: Request) {
  if (process.env.DEMO_MODE !== "true" && process.env.QUOTE_ENDPOINT_ENABLED !== "true") return NextResponse.json({ ok: false, message: "Kênh nhận báo giá chưa được cấu hình. Vui lòng dùng email hoặc số điện thoại trên trang liên hệ." }, { status: 503 });
  const form = await request.formData();
  if (form.get("website")) return NextResponse.json({ ok: false, message: "Yêu cầu không hợp lệ." }, { status: 400 });
  if ([...form.keys()].length > MAX_FIELDS) return NextResponse.json({ ok: false, message: "Biểu mẫu có quá nhiều trường." }, { status: 400 });
  const required = ["name", "email", "phone", "quantity"];
  if (required.some((field) => !String(form.get(field) ?? "").trim())) return NextResponse.json({ ok: false, message: "Vui lòng điền đủ các trường bắt buộc." }, { status: 400 });
  const email = String(form.get("email"));
  if (!/^\S+@\S+\.\S+$/.test(email)) return NextResponse.json({ ok: false, message: "Email chưa đúng định dạng." }, { status: 400 });
  const file = form.get("drawing");
  if (file instanceof File && file.size > 0 && (file.size > MAX_FILE_SIZE || !allowedExtensions.test(file.name))) return NextResponse.json({ ok: false, message: "File phải là PDF, STEP, STP, DXF hoặc ZIP và không quá 15 MB." }, { status: 400 });
  return NextResponse.json({ ok: true, message: "Yêu cầu đã được tiếp nhận." });
}
