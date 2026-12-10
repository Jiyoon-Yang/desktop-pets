import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const publicPaths = ["", "/about", "/shop", "/terms", "/refund", "/privacy"];

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPaths.map((path) => ({ url: `${site.url}${path}` }));
}
