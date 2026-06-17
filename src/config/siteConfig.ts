import { Locale } from "./i18n.config";

export const siteConfig = {
  name: "LÝ BẠCH",
  description: "A portfolio inspired by ancient Chinese aesthetics",
  // Placeholder URL. Replace with your actual production URL when deployed.
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://ly-bach-portfolio.vercel.app",
  ogImage: "/og-image.jpg",
  author: "LÝ BẠCH",
  links: {
    github: "https://github.com",
    twitter: "https://twitter.com",
  },
  locales: {
    vi: "vi-VN",
    en: "en-US",
    zh: "zh-CN",
  } as Record<Locale, string>,
};
