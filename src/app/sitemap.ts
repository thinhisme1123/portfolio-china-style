import { MetadataRoute } from "next";
import { siteConfig } from "@/config/siteConfig";

export default function sitemap(): MetadataRoute.Sitemap {
  // Routes to include in the sitemap
  const routes = [""];

  const sitemaps = routes.map((route) => {
    return {
      url: `${siteConfig.url}/vi${route}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 1,
      alternates: {
        languages: {
          vi: `${siteConfig.url}/vi${route}`,
          en: `${siteConfig.url}/en${route}`,
          zh: `${siteConfig.url}/zh${route}`,
        },
      },
    };
  });

  const enSitemaps = routes.map((route) => {
    return {
      url: `${siteConfig.url}/en${route}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 1,
      alternates: {
        languages: {
          vi: `${siteConfig.url}/vi${route}`,
          en: `${siteConfig.url}/en${route}`,
          zh: `${siteConfig.url}/zh${route}`,
        },
      },
    };
  });

  const zhSitemaps = routes.map((route) => {
    return {
      url: `${siteConfig.url}/zh${route}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 1,
      alternates: {
        languages: {
          vi: `${siteConfig.url}/vi${route}`,
          en: `${siteConfig.url}/en${route}`,
          zh: `${siteConfig.url}/zh${route}`,
        },
      },
    };
  });

  return [...sitemaps, ...enSitemaps, ...zhSitemaps];
}
