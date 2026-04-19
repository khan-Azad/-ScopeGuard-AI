import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_APP_URL ?? "https://scopeguard.ai";
  const paths = [
    "",
    "/login",
    "/signup",
    "/dashboard",
    "/dashboard/contracts",
    "/dashboard/check",
    "/dashboard/history",
    "/dashboard/settings",
    "/privacy",
    "/terms",
    "/gdpr",
    "/refund",
    "/help",
    "/changelog",
    "/blog",
  ];
  const now = new Date();
  return paths.map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
