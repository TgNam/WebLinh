import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SiteShell } from "@/components/site-shell";

const inter = Inter({ variable: "--font-inter", subsets: ["latin", "vietnamese"], display: "swap" });
const mono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin", "vietnamese"], display: "swap" });
const siteUrl = "https://protechcncvina.vn";
const demoMode = process.env.DEMO_MODE === "true";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "PROTECH CNC VINA | Gia công cơ khí chính xác", template: "%s | PROTECH CNC VINA" },
  description: "PROTECH CNC VINA gia công phay, tiện và đo kiểm chi tiết cơ khí chính xác theo bản vẽ tại Việt Nam.",
  keywords: ["gia công CNC", "phay CNC", "tiện CNC", "xưởng CNC Việt Nam", "báo giá gia công cơ khí"],
  authors: [{ name: "PROTECH CNC VINA" }],
  creator: "PROTECH CNC VINA",
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "vi_VN", siteName: "PROTECH CNC VINA", url: siteUrl, title: "PROTECH CNC VINA | Gia công cơ khí chính xác", description: "Gia công đúng bản vẽ. Phản hồi rõ ràng. Bàn giao có kiểm tra." },
  twitter: { card: "summary_large_image", title: "PROTECH CNC VINA | Gia công cơ khí chính xác", description: "Gia công phay, tiện và đo kiểm chi tiết cơ khí theo bản vẽ." },
  robots: demoMode ? { index: false, follow: false } : { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="vi" className={`${inter.variable} ${mono.variable}`}><body><SiteShell>{children}</SiteShell></body></html>; }
