import "server-only";
import { Locale } from "@/config/i18n.config";
import type { PortfolioData } from "@/config/portfolioData";

const dictionaries = {
  vi: () => import("./dictionaries/vi.json").then((module) => module.default as PortfolioData),
  en: () => import("./dictionaries/en.json").then((module) => module.default as PortfolioData),
  zh: () => import("./dictionaries/zh.json").then((module) => module.default as PortfolioData),
};

export const getDictionary = async (locale: Locale) => dictionaries[locale]();
