import type { MetadataRoute } from "next";

const SITE = "https://fightiqapp.com";
const PATHS = [
  "/",
  "/contact",
  "/privacy",
  "/products",
  "/refunds",
  "/terms",
  "/the-app"
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((p) => ({
    url: p === "/" ? SITE : SITE + p,
    lastModified: new Date(),
  }));
}
