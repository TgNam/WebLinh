import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots { const demoMode = process.env.DEMO_MODE === "true"; return { rules: { userAgent: "*", allow: demoMode ? [] : "/" }, sitemap: "https://kimcnc.example.com/sitemap.xml" }; }
