import type { MetadataRoute } from "next";
import { ARTICLES } from "@/data/articles";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const latestArticle = ARTICLES.map((a) => a.date).sort().at(-1);
  return [
    { url: `${SITE_URL}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/projects`, changeFrequency: "monthly", priority: 0.8 },
    {
      url: `${SITE_URL}/blog`,
      lastModified: latestArticle,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...ARTICLES.map((article) => ({
      url: `${SITE_URL}/blog/${article.slug}`,
      lastModified: article.date,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
