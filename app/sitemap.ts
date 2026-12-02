import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { services } from "@/content/services";
import { sectors } from "@/content/sectors";
import { posts } from "@/content/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const s = (path: string, priority: number, freq: "weekly" | "monthly" = "monthly", lastModified: Date = now) => ({ url: site.url + path, lastModified, changeFrequency: freq, priority });
  return [
    s("/", 1, "weekly"),
    s("/about", 0.9), s("/services", 0.9), s("/book", 0.9), s("/contact", 0.8),
    s("/client-experience", 0.8), s("/press", 0.7, "weekly"), s("/events", 0.6), s("/blog", 0.7, "weekly"), s("/sectors", 0.7),
    ...services.map((x) => s(`/services/${x.slug}`, 0.85)),
    ...sectors.map((x) => s(`/sectors/${x.slug}`, 0.7)),
    ...posts.map((p) => s(`/blog/${p.slug}`, 0.6, "monthly", new Date(p.date))),
    s("/privacy", 0.2),
  ];
}
