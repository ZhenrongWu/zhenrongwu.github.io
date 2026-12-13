import { chromium, type Page } from "playwright-core";

type PageOptions = { viewport?: { width: number; height: number } };

export async function renderPage<T>(
  html: string,
  capture: (page: Page) => Promise<T>,
  options: PageOptions = {}
): Promise<T> {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    const page = await browser.newPage(options);
    await page.setContent(html, { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    return await capture(page);
  } finally {
    await browser.close();
  }
}
