export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

export const directionOf = (locale: Locale) =>
  locale === "ar" ? "rtl" : "ltr";

/** English lives at the site root; other locales get a path prefix. */
export function localize(locale: Locale, path = "/") {
  if (locale === defaultLocale) return path;
  if (path === "/") return `/${locale}`;
  return path.startsWith("/#")
    ? `/${locale}${path.slice(1)}`
    : `/${locale}${path}`;
}

/** The path without any locale prefix, as the browser shows it. */
export function stripLocale(pathname: string) {
  const match = pathname.match(/^\/(ar|en)(?=\/|$)/);
  return match ? pathname.slice(match[0].length) || "/" : pathname;
}

export const siteUrl =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
    : "http://localhost:3000");

export function alternates(locale: Locale, path: string) {
  return {
    canonical: localize(locale, path),
    languages: {
      en: localize("en", path),
      ar: localize("ar", path),
      "x-default": path,
    },
  };
}
