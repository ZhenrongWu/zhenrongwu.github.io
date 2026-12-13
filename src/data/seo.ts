import {
  DEFAULT_LOCALE,
  HTML_LANG,
  LOCALES,
  OG_LOCALE,
  localeOfPath,
  localePath,
  pathWithoutLocale,
  type Locale,
} from "./locale.ts";

export const SITE_NAME = "ZHENRONG WU";
export const SITE_URL = "https://zhenrongwu.github.io";
export const DEFAULT_DESCRIPTIONS: Record<Locale, string> = {
  zh: "吳振榮的個人網站，展示網頁開發、遊戲開發專案、技能與專業經歷。專注於前端技術、React、互動設計與數位產品開發。",
  en: "The personal website of Zhenrong Wu, featuring web and game development projects, skills and professional experience, with a focus on front-end technologies, React, interaction design and digital products.",
};
export const NOT_FOUND_TITLES: Record<Locale, string> = {
  zh: "找不到頁面",
  en: "Page not found",
};
export const OWNER_NAMES: Record<Locale, string> = { zh: "吳振榮", en: "Zhenrong Wu" };
export const OG_IMAGES: Record<Locale, { file: string; alt: string }> = {
  zh: { file: "og-image.jpg", alt: "吳振榮的個人網站：軟體設計師" },
  en: { file: "og-image-en.jpg", alt: "Zhenrong Wu's personal website: Software Designer" },
};
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;

export const STATIC_SEO_ATTR = "data-static-seo";

export const fullTitle = (title?: string): string =>
  title ? `${title} | ${SITE_NAME}` : SITE_NAME;

export const canonicalUrl = (pathname: string): string => `${SITE_URL}${pathname}`;

export type PageHead = { title?: string; description?: string; noIndex?: boolean };

export type HeadTag =
  | { tag: "meta"; attrs: { name?: string; property?: string; content: string } }
  | { tag: "link"; attrs: { rel: string; href: string; hrefLang?: string } };

const named = (name: string, content: string): HeadTag => ({
  tag: "meta",
  attrs: { name, content },
});

const property = (name: string, content: string): HeadTag => ({
  tag: "meta",
  attrs: { property: name, content },
});

const languageLinks = (pathname: string): HeadTag[] => {
  const path = pathWithoutLocale(pathname);
  const alternate = (hrefLang: string, locale: Locale): HeadTag => ({
    tag: "link",
    attrs: { rel: "alternate", hrefLang, href: canonicalUrl(localePath(locale, path)) },
  });
  return [
    ...LOCALES.map((locale) => alternate(HTML_LANG[locale], locale)),
    alternate("x-default", DEFAULT_LOCALE),
  ];
};

export const headTags = (pathname: string, page: PageHead): HeadTag[] => {
  const locale = localeOfPath(pathname);
  const title = fullTitle(page.title);
  const description = page.description ?? DEFAULT_DESCRIPTIONS[locale];
  const canonical = canonicalUrl(pathname);
  const image = OG_IMAGES[locale];
  const imageUrl = `${SITE_URL}/${image.file}`;

  return [
    named("author", OWNER_NAMES[locale]),
    named("description", description),
    ...(page.noIndex
      ? [named("robots", "noindex, follow")]
      : [
          { tag: "link" as const, attrs: { rel: "canonical", href: canonical } },
          ...languageLinks(pathname),
          property("og:url", canonical),
        ]),
    property("og:title", title),
    property("og:description", description),
    property("og:locale", OG_LOCALE[locale]),
    ...LOCALES.filter((other) => other !== locale).map((other) =>
      property("og:locale:alternate", OG_LOCALE[other])
    ),
    property("og:image", imageUrl),
    property("og:image:type", "image/jpeg"),
    property("og:image:width", String(OG_IMAGE_WIDTH)),
    property("og:image:height", String(OG_IMAGE_HEIGHT)),
    property("og:image:alt", image.alt),
    named("twitter:title", title),
    named("twitter:description", description),
    named("twitter:image", imageUrl),
    named("twitter:image:alt", image.alt),
  ];
};
