"use client";

import Link from "next/link";
import { useState } from "react";
import { navigation } from "@/content/navigation";
import { company } from "@/content/company";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" onClick={() => setOpen(false)} aria-label={`${company.name}, trang chủ`}>
          <span className="brand-mark">P</span><span>{company.name}</span><i aria-hidden="true">/ CNC VINA</i>
        </Link>
        <nav className={`desktop-nav ${open ? "is-open" : ""}`} aria-label="Điều hướng chính">
          {navigation.map((item) => <Link href={item.href} key={item.href} onClick={() => setOpen(false)}>{item.label}</Link>)}
        </nav>
        <div className="header-actions">
          <a className="header-phone" href={`tel:${company.phone.replaceAll(" ", "")}`}>{company.phone}</a>
          <span className="language">VI <b>/</b> EN</span>
          <Link className="button button-orange button-header" href="/lien-he">Gửi bản vẽ <span aria-hidden="true">→</span></Link>
          <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}><span /><span /><span /><b className="sr-only">Mở menu</b></button>
        </div>
      </div>
      <div id="main-navigation" className={`mobile-nav ${open ? "is-open" : ""}`}>
        {navigation.map((item) => <Link href={item.href} key={item.href} onClick={() => setOpen(false)}>{item.label}</Link>)}
        <Link className="button button-orange" href="/lien-he" onClick={() => setOpen(false)}>Gửi bản vẽ nhận báo giá →</Link>
      </div>
    </header>
  );
}
