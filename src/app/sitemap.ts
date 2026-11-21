import type { MetadataRoute } from "next";

import { absoluteUrl, site } from "@/config/site";
import { getAllPosts } from "@/lib/blog";
import { products } from "@/data/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    "/",
    "/products",
    "/about",
    "/why-choose-us",
    "/pricing",
    "/blog",
    "/contact",
    "/demo",
    "/privacy-policy",
    "/terms",
  ];

  const entries: MetadataRoute.Sitemap = staticPaths.map((path) => ({
    url: absoluteUrl(path),
    lastModified: site.contentUpdated,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));

  for (const product of products) {
    entries.push({
      url: absoluteUrl(`/products/${product.slug}`),
      lastModified: site.contentUpdated,
      changeFrequency: "monthly",
      priority: 0.8,
    });
  }

  for (const post of getAllPosts()) {
    entries.push({
      url: absoluteUrl(`/blog/${post.slug}`),
      lastModified: post.date,
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }

  return entries;
}
