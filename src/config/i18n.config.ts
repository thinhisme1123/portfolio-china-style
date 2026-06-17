export const i18n = {
  defaultLocale: "vi" as const,
  locales: ["vi", "en", "zh"] as const,
};

export type Locale = (typeof i18n)["locales"][number];
