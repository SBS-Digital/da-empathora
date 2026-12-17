import type { MetadataRoute } from "next";
import { site } from "@/content/site";

const routes = ["", "/about", "/initiatives", "/grace-glamour-glory", "/events", "/get-involved", "/contact", "/privacy", "/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({ url: `${site.url}${r}`, changeFrequency: "monthly", priority: r === "" ? 1 : 0.7 }));
}
