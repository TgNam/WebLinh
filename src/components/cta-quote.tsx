import Link from "next/link";
export function CtaQuote() {
  return <section className="cta-quote"><div className="container cta-inner"><div><p className="eyebrow"><span />Liên hệ</p><h2>Có bản vẽ trong tay?</h2><p>Gửi thông tin kỹ thuật. Chúng tôi sẽ phản hồi bằng khả năng làm, thời gian và phạm vi rõ ràng.</p></div><Link className="button button-orange" href="/lien-he">Gửi bản vẽ nhận báo giá <span aria-hidden="true">→</span></Link></div><div className="cta-glow" aria-hidden="true" /></section>;
}
