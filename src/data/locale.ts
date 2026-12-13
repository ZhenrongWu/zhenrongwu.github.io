export const DEFAULT_LOCALE = "zh";
export const LOCALES = ["zh", "en"] as const;

export type Locale = (typeof LOCALES)[number];
export type TranslatedLocale = Exclude<Locale, typeof DEFAULT_LOCALE>;

export const HTML_LANG: Record<Locale, string> = { zh: "zh-Hant", en: "en" };
export const OG_LOCALE: Record<Locale, string> = { zh: "zh_TW", en: "en_US" };
export const LANGUAGE_NAME: Record<Locale, string> = { zh: "中文", en: "English" };

export const localeOfPath = (pathname: string): Locale =>
  LOCALES.find((locale) => locale !== DEFAULT_LOCALE && locale === pathname.split("/")[1]) ??
  DEFAULT_LOCALE;

export const localePath = (locale: Locale, path: string): string =>
  locale === DEFAULT_LOCALE ? path : `/${locale}${path}`;

export const pathWithoutLocale = (pathname: string): string => {
  const locale = localeOfPath(pathname);
  return locale === DEFAULT_LOCALE ? pathname : pathname.slice(locale.length + 1) || "/";
};

const trimTrailingSlashes = (pathname: string): string => {
  let end = pathname.length;
  while (pathname[end - 1] === "/") end--;
  return pathname.slice(0, end) || "/";
};

export const canonicalPath = (pathname: string): string => {
  const trimmed = trimTrailingSlashes(pathname);
  return pathWithoutLocale(trimmed) === "/" ? localePath(localeOfPath(trimmed), "/") : trimmed;
};
