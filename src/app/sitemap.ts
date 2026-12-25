import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { services } from "@/content/services";

export default function sitemap(): MetadataRoute.Sitemap { if (process.env.DEMO_MODE === "true") return []; const routes = ["/", "/nang-luc", "/du-an", "/chat-luong", "/ve-chung-toi", "/lien-he", "/chinh-sach-bao-mat"]; return [...routes.map((url) => ({ url: `https://kimcnc.example.com${url}`, lastModified: new Date("2026-01-01"), changeFrequency: "monthly" as const, priority: url === "/" ? 1 : .7 })), ...projects.map((project) => ({ url: `https://kimcnc.example.com/du-an/${project.slug}`, lastModified: new Date("2026-01-01"), changeFrequency: "monthly" as const, priority: .5 })), ...services.map((service) => ({ url: `https://kimcnc.example.com/dich-vu/${service.slug}`, lastModified: new Date("2026-01-01"), changeFrequency: "monthly" as const, priority: .6 }))]; }
