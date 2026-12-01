import type { MetadataRoute } from "next";
import { navigation, site } from "@/content/site";
import { publishedProjects } from "@/content/projects";
import { articles } from "@/content/writing";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = navigation.map((n) => ({
    url: `${site.url}${n.href === "/" ? "" : n.href}`,
    changeFrequency: "monthly" as const,
    priority: n.href === "/" ? 1 : 0.7,
  }));
  const projects = publishedProjects.map((p) => ({
    url: `${site.url}/work/${p.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));
  const posts = articles.map((a) => ({
    url: `${site.url}/writing/${a.slug}`,
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));
  return [...pages, ...projects, ...posts];
}
