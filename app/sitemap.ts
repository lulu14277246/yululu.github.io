import type { MetadataRoute } from "next";
import { getAllWorkSlugs, getAllPostSlugs } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://xiaoyu.vercel.app";

  const staticPages = [
    { url: `${baseUrl}/zh`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 1 },
    { url: `${baseUrl}/en`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 1 },
    { url: `${baseUrl}/zh/works`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.8 },
    { url: `${baseUrl}/en/works`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.8 },
    { url: `${baseUrl}/zh/blog`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.8 },
    { url: `${baseUrl}/en/blog`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.8 },
    { url: `${baseUrl}/zh/about`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6 },
    { url: `${baseUrl}/en/about`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6 },
    { url: `${baseUrl}/zh/contact`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.5 },
    { url: `${baseUrl}/en/contact`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.5 },
  ];

  const workSlugs = getAllWorkSlugs();
  const postSlugs = getAllPostSlugs();

  const workPages = workSlugs.flatMap((slug) => [
    { url: `${baseUrl}/zh/works/${slug}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.7 },
    { url: `${baseUrl}/en/works/${slug}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.7 },
  ]);

  const blogPages = postSlugs.flatMap((slug) => [
    { url: `${baseUrl}/zh/blog/${slug}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.7 },
    { url: `${baseUrl}/en/blog/${slug}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.7 },
  ]);

  return [...staticPages, ...workPages, ...blogPages];
}
