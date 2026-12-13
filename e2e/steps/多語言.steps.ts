import { expect, type Page } from "@playwright/test";
import { When, Then, currentPage } from "../fixtures";

const HAN = /\p{Script=Han}+/gu;
const HAN_IN_PARENTHESES = /\([^()]*\p{Script=Han}[^()]*\)/gu;

const languageButton = (page: Page) =>
  page.getByRole("banner").getByRole("button", { name: /^(語言|Language)$/ });

const languageMenu = (page: Page) => page.locator(".language-menu-list:visible");

const visibleTexts = (page: Page): Promise<string[]> =>
  page.evaluate(() => {
    const isSkipped = (element: Element | null) =>
      !element || element.closest(".language-menu, script, style") !== null;
    const texts: string[] = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      if (!isSkipped(walker.currentNode.parentElement)) {
        texts.push(walker.currentNode.textContent ?? "");
      }
    }
    for (const element of document.body.querySelectorAll("[alt], [aria-label], [title]")) {
      if (isSkipped(element)) continue;
      for (const name of ["alt", "aria-label", "title"]) {
        texts.push(element.getAttribute(name) ?? "");
      }
    }
    return texts;
  });

When("他點選語言按鈕", async ({ scene }) => {
  await languageButton(currentPage(scene)).click();
});

When("他在語言選單選擇 {string}", async ({ scene }, language: string) => {
  await languageMenu(currentPage(scene)).getByRole("link", { name: language, exact: true }).click();
});

When("他點選頁面主標題", async ({ scene }) => {
  await currentPage(scene).locator("main h1").first().click();
});

Then("頁首有名稱為 {string} 的語言按鈕", async ({ scene }, name: string) => {
  const button = languageButton(currentPage(scene));
  await expect(button).toHaveCount(1);
  await expect(button).toHaveAccessibleName(name);
  await expect(button).toHaveText("");
});

Then("語言選單未展開", async ({ scene }) => {
  const page = currentPage(scene);
  await expect(languageButton(page)).toHaveAttribute("aria-expanded", "false");
  await expect(languageMenu(page)).toHaveCount(0);
});

Then("語言選單依序列出：", async ({ scene }, table: { hashes(): Record<string, string>[] }) => {
  await expect(languageMenu(currentPage(scene)).getByRole("listitem")).toHaveText(
    table.hashes().map((row) => row["語言"] ?? "")
  );
});

Then("語言選單標示目前的語言是 {string}", async ({ scene }, language: string) => {
  const menu = languageMenu(currentPage(scene));
  await expect(menu.locator("[aria-current]")).toHaveText([language]);
  await expect(menu.getByRole("link", { name: language, exact: true })).toHaveCount(0);
});

Then("語言按鈕在選單按鈕左邊", async ({ scene }) => {
  const page = currentPage(scene);
  const language = (await languageButton(page).boundingBox())!;
  const toggler = (await page.locator(".navbar-toggler").boundingBox())!;
  expect(language.x + language.width).toBeLessThanOrEqual(toggler.x);
});

Then("網頁的語言是 {string}", async ({ scene }, lang: string) => {
  await expect(currentPage(scene).locator("html")).toHaveAttribute("lang", lang);
});

Then("除了語言選單，畫面沒有中文", async ({ scene }) => {
  const texts = await visibleTexts(currentPage(scene));
  expect(texts.flatMap((text) => text.match(HAN) ?? [])).toEqual([]);
});

Then("除了語言選單與括號裡的中文原名，畫面沒有中文", async ({ scene }) => {
  const texts = await visibleTexts(currentPage(scene));
  expect(texts.flatMap((text) => text.replace(HAN_IN_PARENTHESES, "").match(HAN) ?? [])).toEqual(
    []
  );
});
