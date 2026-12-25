import Link from "next/link";

type BreadcrumbProps = { items: { label: string; href?: string }[] };
export function Breadcrumb({ items }: BreadcrumbProps) {
  return <nav className="breadcrumb" aria-label="Đường dẫn trang">
    <Link href="/">Trang chủ</Link>{items.map((item, index) => <span key={`${item.label}-${index}`}><b>/</b>{item.href ? <Link href={item.href}>{item.label}</Link> : <span aria-current={index === items.length - 1 ? "page" : undefined}>{item.label}</span>}</span>)}
  </nav>;
}
