import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { routes, type RouteConfig } from "../src/data/routes.ts";
import { DEFAULT_LOCALE, HTML_LANG, localeOfPath, pathWithoutLocale } from "../src/data/locale.ts";
import {
  NOT_FOUND_TITLES,
  STATIC_SEO_ATTR,
  fullTitle,
  headTags,
  type HeadTag,
  type PageHead,
} from "../src/data/seo.ts";
import { homeStructuredData } from "../src/data/structuredData.ts";
import { escapeHtml } from "./escape-html.ts";
import { isDirectRun, rootDir } from "./project.ts";

type HeadMeta = PageHead & { pathname: string; structuredData?: object };

export type RenderPage = (url: string) => Promise<string>;

export const NOT_FOUND_PATH = "/404";

const ROOT_ELEMENT = /<div id="root"><\/div>/;
const LEADING_HOISTABLES = /^(?:<title>[\s\S]*?<\/title>|<meta\s[^>]*\/?>|<link\s[^>]*\/?>)+/;
const INLINE_STYLE_ATTR = /\sstyle="[^"]*"/g;

const escapeJson = (value: object): string =>
  JSON.stringify(value).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026");

const renderTag = ({ tag, attrs }: HeadTag): string => {
  const rendered = Object.entries(attrs).map(
    ([name, value]) => `${name.toLowerCase()}="${escapeHtml(value)}"`
  );
  return `    <${tag} ${rendered.join(" ")} ${STATIC_SEO_ATTR} />`;
};

const replaceOnce = (
  html: string,
  pattern: RegExp,
  replacement: string,
  missing: string
): string => {
  if (!pattern.test(html)) throw new Error(missing);
  return html.replace(pattern, () => replacement);
};

const splitAround = (
  html: string,
  pattern: RegExp,
  missing: string
): { before: string; after: string } => {
  const match = pattern.exec(html);
  if (!match) throw new Error(missing);
  return {
    before: html.slice(0, match.index).trimEnd(),
    after: html.slice(match.index + match[0].length),
  };
};

export function applyRouteHead(html: string, route: HeadMeta): string {
  const { pathname, structuredData, ...page } = route;
  let output = replaceOnce(
    html,
    /<html lang="[^"]*"/,
    `<html lang="${HTML_LANG[localeOfPath(pathname)]}"`,
    "index.html 找不到 <html lang>，無法標示頁面語言"
  );
  output = replaceOnce(
    output,
    /<title>[\s\S]*?<\/title>/,
    `<title ${STATIC_SEO_ATTR}>${escapeHtml(fullTitle(page.title))}</title>`,
    "index.html 找不到 <title>，無法注入路由 SEO 標籤"
  );
  if (page.noIndex) {
    const { before, after } = splitAround(
      output,
      /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/,
      "index.html 找不到 robots meta，無法標記 404 為 noindex"
    );
    output = `${before}${after}`;
  }

  const tags = headTags(pathname, page).map(renderTag);
  if (structuredData) {
    tags.push(`    <script type="application/ld+json">${escapeJson(structuredData)}</script>`);
  }
  const { before, after } = splitAround(
    output,
    /<\/head>/,
    "index.html 找不到 </head>，無法注入路由 SEO 標籤"
  );
  return `${before}\n${tags.join("\n")}\n  </head>${after}`;
}

export const stripHoistables = (markup: string): string => markup.replace(LEADING_HOISTABLES, "");

export const stripInlineStyles = (markup: string): string => markup.replace(INLINE_STYLE_ATTR, "");

export function applyRouteBody(html: string, markup: string): string {
  if (!ROOT_ELEMENT.test(html)) {
    throw new Error('index.html 找不到空的 <div id="root"></div>，無法注入預先產生的內容');
  }
  const body = stripInlineStyles(stripHoistables(markup));
  return html.replace(ROOT_ELEMENT, () => `<div id="root">${body}</div>`);
}

export async function createSpaFallback(
  buildDir: string,
  render: RenderPage,
  routeList: RouteConfig[] = routes
): Promise<string[]> {
  const indexPath = path.join(buildDir, "index.html");
  if (!fs.existsSync(indexPath)) {
    throw new Error(`找不到 ${indexPath}，請先執行 vite build`);
  }
  const shell = fs.readFileSync(indexPath, "utf8");

  const written: string[] = [];
  const write = (file: string, html: string): void => {
    const target = path.join(buildDir, file);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, html);
    written.push(target);
  };

  const notFoundHead = applyRouteHead(shell, {
    pathname: NOT_FOUND_PATH,
    title: NOT_FOUND_TITLES[DEFAULT_LOCALE],
    noIndex: true,
  });
  write("404.html", applyRouteBody(notFoundHead, await render(NOT_FOUND_PATH)));

  for (const route of routeList) {
    const isHome = pathWithoutLocale(route.url) === "/";
    const file = isHome ? `${route.url.slice(1)}index.html` : `${route.url.slice(1)}.html`;
    const head = applyRouteHead(shell, {
      title: route.title,
      description: route.description,
      pathname: route.url,
      structuredData: isHome ? homeStructuredData(route.locale) : undefined,
    });
    write(file, applyRouteBody(head, await render(route.url)));
  }

  return written;
}

if (isDirectRun(import.meta.url)) {
  const entry = path.join(rootDir, "build-ssr", "entry-server.js");
  if (!fs.existsSync(entry)) {
    throw new Error(`找不到 ${entry}，請先執行 vite build --ssr`);
  }
  const { render } = (await import(pathToFileURL(entry).href)) as { render: RenderPage };
  const files = await createSpaFallback(path.join(rootDir, "build"), render);
  console.log(`✓ 已產生各頁 HTML：${files.map((f) => path.relative(rootDir, f)).join(", ")}`);
}
