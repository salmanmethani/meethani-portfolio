import type { MetadataRoute } from "next";
import { projects } from "@/content/site";

const base = "https://www.meethani.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/work", "/about", "/services", "/lab", "/contact"];
  return [
    ...pages.map((path) => ({ url: `${base}${path}` })),
    ...projects.map((p) => ({ url: `${base}/work/${p.slug}` })),
  ];
}
