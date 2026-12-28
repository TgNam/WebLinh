import type { Metadata } from "next";

const siteUrl = "https://protechcncvina.vn";

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} | KIM CNC`, description, url: `${siteUrl}${path}`, type: "website", locale: "vi_VN" },
  };
}

export function absoluteUrl(path: string) { return `${siteUrl}${path}`; }
