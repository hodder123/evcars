import { MetadataRoute } from "next";
import { allTeslas } from "./lib/teslaData";
import { blogPosts } from "./lib/blogPosts";

export default function sitemap(): MetadataRoute.Sitemap {
  const b = "https://theevstore.ca";
  return [
    { url: b,               lastModified: new Date(), changeFrequency: "weekly",  priority: 1   },
    { url: `${b}/cars`,     lastModified: new Date(), changeFrequency: "daily",   priority: 0.9 },
    ...allTeslas.map((car) => ({ url: `${b}/cars/${car.id}`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.8 })),
    { url: `${b}/about`,    lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: `${b}/blog`,     lastModified: new Date(), changeFrequency: "weekly",  priority: 0.6 },
    ...blogPosts.map((post) => ({ url: `${b}/blog/${post.id}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.5 })),
    { url: `${b}/services`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 },
    { url: `${b}/parts`,    lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
    { url: `${b}/contact`,  lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 },
    { url: `${b}/privacy`,  lastModified: new Date(), changeFrequency: "yearly",  priority: 0.2 },
  ];
}
