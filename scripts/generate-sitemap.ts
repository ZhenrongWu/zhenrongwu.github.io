import { SitemapStream, streamToPromise } from "sitemap";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { routes } from "../src/data/routes.ts";
import { SITE_URL } from "../src/data/seo.ts";
import { rootDir } from "./project.ts";

const GIT = process.platform === "win32" ? "C:/Program Files/Git/cmd/git.exe" : "/usr/bin/git";
const today = new Date().toISOString().slice(0, 10);

const lastModified = (files: string[]): string => {
  try {
    const out = execFileSync(GIT, ["log", "-1", "--format=%cs", "--", ...files], {
      cwd: rootDir,
      encoding: "utf8",
    }).trim();
    return out || today;
  } catch {
    return today;
  }
};

const sitemap = new SitemapStream({ hostname: SITE_URL });

for (const route of routes) {
  sitemap.write({
    url: route.url,
    lastmod: lastModified(route.sources),
  });
}

sitemap.end();

const buffer = await streamToPromise(sitemap);

const formatted = buffer
  .toString()
  .replace(
    /<lastmod>([^<]+)<\/lastmod>/g,
    (_, date: string) => `<lastmod>${date.slice(0, 10)}</lastmod>`
  )
  .replace(/<urlset[^>]*>/, '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">')
  .replace(/\r\n/g, "\n")
  .replace(/></g, ">\n<")
  .replace(/\n\s*\n/g, "\n")
  .replace(/<\/url>\n<url>/g, "</url>\n\n<url>")
  .trimStart();

const sitemapPath = path.join(rootDir, "public", "sitemap.xml");
fs.writeFileSync(sitemapPath, formatted);
console.log(`Sitemap generated at ${sitemapPath}`);
