import { expect, type Locator, type Page } from "@playwright/test";
import { Given, When, Then, currentPage } from "../fixtures";

const HEIGHT = 850;
const ALIGN_TOLERANCE = 1;
const STAY_TOLERANCE = 0.5;

const topButton = (page: Page) => page.locator(".top-button");
const footer = (page: Page) => page.getByRole("contentinfo");
const copyright = (page: Page) => footer(page).getByText(/^Copyright ©/);

const HOVER_TARGETS: Record<string, (page: Page) => Locator> = {
  第一張作品卡片: (page) => page.locator(".project-card-border").first(),
  第一張技能卡片: (page) => page.locator(".skill-card").first(),
  第一段工作經驗: (page) => page.locator(".timeline-content").first(),
  第一個社群連結: (page) => footer(page).getByRole("link").first(),
};

const CONTENT_EDGES: Record<string, string[]> = {
  "/": ["main h1", ".home-image-wrapper"],
  "/about": [".skill-card"],
  "/portfolio": [".project-card-border"],
  "/resume": [".resume"],
};

const boxOf = async (target: Locator) => {
  const box = await target.boundingBox();
  if (!box) throw new Error("元件沒有顯示在畫面上");
  return box;
};

const centerOf = async (target: Locator) => {
  const { x, y, width, height } = await boxOf(target);
  return { x: x + width / 2, y: y + height / 2 };
};

const settled = (target: Locator) =>
  target.evaluate((element) =>
    Promise.all(element.getAnimations().map((a) => a.finished.catch(() => undefined)))
  );

const colorsOf = (target: Locator) =>
  target.evaluate((element) => {
    const { backgroundColor, borderTopColor } = getComputedStyle(element);
    return `${backgroundColor} ${borderTopColor}`;
  });

const expectColorChangeInPlace = async (page: Page, target: Locator) => {
  await target.scrollIntoViewIfNeeded();
  await page.mouse.move(0, 0);
  await settled(target);
  const before = { center: await centerOf(target), colors: await colorsOf(target) };
  await target.hover();
  await expect.poll(() => colorsOf(target)).not.toBe(before.colors);
  await settled(target);
  const after = await centerOf(target);
  expect(Math.abs(after.x - before.center.x)).toBeLessThanOrEqual(STAY_TOLERANCE);
  expect(Math.abs(after.y - before.center.y)).toBeLessThanOrEqual(STAY_TOLERANCE);
};

const contentEdges = async (page: Page) => {
  const path = new URL(page.url()).pathname.replace(/^\/en(?=\/)/, "");
  const selectors = CONTENT_EDGES[path];
  if (!selectors) throw new Error(`沒有定義 ${path} 的內容邊緣`);
  const boxes = await page.locator(selectors.join(", ")).evaluateAll((elements) =>
    elements.map((element) => {
      const { left, right } = element.getBoundingClientRect();
      return { left, right };
    })
  );
  return {
    left: Math.min(...boxes.map((box) => box.left)),
    right: Math.max(...boxes.map((box) => box.right)),
  };
};

const navbarPositions = (page: Page) =>
  page
    .locator(".navbar")
    .locator(".navbar-brand, .nav-link, .language-menu-button, .navbar-toggler")
    .evaluateAll((elements) =>
      elements.map((element) => {
        const { x, y, width, height } = element.getBoundingClientRect();
        return [x, y, width, height].map((value) => Math.round(value * 10) / 10);
      })
    );

const expectSameLine = (values: Record<string, number>) => {
  const numbers = Object.values(values);
  expect(Math.max(...numbers) - Math.min(...numbers), JSON.stringify(values)).toBeLessThanOrEqual(
    ALIGN_TOLERANCE
  );
};

Given(
  "訪客以 {int} 像素寬的視窗開啟 {string} 頁面",
  async ({ page, scene }, width: number, path: string) => {
    await page.setViewportSize({ width, height: HEIGHT });
    await page.goto(path);
    await page.locator("main h1").first().waitFor();
    await page.evaluate(() => document.fonts.ready);
    scene.current = page;
  }
);

Given("訪客的捲軸會佔寬度", async ({ classicScrollbarPage, scene }) => {
  scene.current = classicScrollbarPage;
});

When(
  "他以 {int} 像素寬的視窗依序開啟 {string}",
  async ({ scene }, width: number, paths: string) => {
    const page = currentPage(scene);
    await page.setViewportSize({ width, height: HEIGHT });
    scene.navbars = {};
    for (const path of paths.split(", ")) {
      await page.goto(path);
      await page.locator("main h1").first().waitFor();
      await page.evaluate(() => document.fonts.ready);
      scene.navbars[path] = await navbarPositions(page);
    }
  }
);

Then("站名、每個選單連結與語言按鈕的位置在每一頁都相同", async ({ scene }) => {
  const [first, ...others] = Object.entries(scene.navbars ?? {});
  expect(others.length).toBeGreaterThan(0);
  for (const [path, positions] of others) {
    expect(positions, `${path} 與 ${first![0]}`).toEqual(first![1]);
  }
});

When("他捲到頁尾", async ({ scene }) => {
  const page = currentPage(scene);
  await expect(async () => {
    const gap = await page.evaluate(() => {
      const { scrollHeight } = document.documentElement;
      window.scrollTo({ top: scrollHeight, behavior: "instant" });
      return scrollHeight - window.innerHeight - window.scrollY;
    });
    expect(Math.abs(gap)).toBeLessThanOrEqual(1);
    await expect(topButton(page)).toBeVisible({ timeout: 1000 });
  }).toPass();
  await settled(topButton(page));
});

When("他點選回到頂部按鈕", async ({ scene }) => {
  await topButton(currentPage(scene)).click();
});

When("他展開導覽選單", async ({ scene }) => {
  const page = currentPage(scene);
  await page.locator(".navbar-toggler").click();
  await expect(page.locator(".navbar-collapse")).toHaveClass(/\bcollapse show\b/);
});

Then("導覽選單已收合", async ({ scene }) => {
  const page = currentPage(scene);
  await expect(page.locator(".navbar-toggler")).toHaveAttribute("aria-expanded", "false");
  await expect(page.locator(".navbar-collapse")).toBeHidden();
});

Then("畫面停在頁面頂端", async ({ scene }) => {
  await expect.poll(() => currentPage(scene).evaluate(() => window.scrollY)).toBe(0);
});

Then(
  /^滑鼠移到(第一張作品卡片|第一張技能卡片|第一段工作經驗|第一個社群連結)時，它變換顏色且留在原地$/,
  async ({ scene }, name: string) => {
    const page = currentPage(scene);
    await expectColorChangeInPlace(page, HOVER_TARGETS[name]!(page));
  }
);

Then("滑鼠移到回到頂部按鈕時，它變換顏色且留在原地", async ({ scene }) => {
  const page = currentPage(scene);
  await expectColorChangeInPlace(page, topButton(page));
});

Then("頁首、內容與頁尾的左緣對齊", async ({ scene }) => {
  const page = currentPage(scene);
  expectSameLine({
    頁首: (await boxOf(page.locator(".navbar-brand"))).x,
    內容: (await contentEdges(page)).left,
    頁尾: (await boxOf(footer(page).getByText(/^Designed and Developed/))).x,
  });
});

Then("頁首與內容的右緣對齊", async ({ scene }) => {
  const page = currentPage(scene);
  const icon = await boxOf(page.locator(".language-menu-button:visible svg"));
  expectSameLine({ 頁首: icon.x + icon.width, 內容: (await contentEdges(page)).right });
});

Then("頁面沒有水平捲軸，文字也沒有超出畫面", async ({ scene }) => {
  const overflowing = await currentPage(scene).evaluate(() => {
    const { clientWidth, scrollWidth } = document.documentElement;
    const outside = [...document.querySelectorAll("main h1, main h2, main h3, main p, main li")]
      .filter((element) => {
        const { left, right, width } = element.getBoundingClientRect();
        const clipped = element.closest(".visually-hidden, .project-card-face-back");
        return width > 0 && !clipped && (left < 0 || right > clientWidth);
      })
      .map((element) => element.textContent);
    return { extra: scrollWidth - clientWidth, outside };
  });
  expect(overflowing).toEqual({ extra: 0, outside: [] });
});

Then("技能與工具的名稱沒有從單字中間斷行", async ({ scene }) => {
  const broken = await currentPage(scene)
    .locator(".skill-card p")
    .evaluateAll((names) =>
      names
        .filter((name) => {
          const node = name.firstChild!;
          const text = node.textContent ?? "";
          const range = document.createRange();
          const isBroken = [...text.matchAll(/\S+/g)].some((word) => {
            range.setStart(node, word.index);
            range.setEnd(node, word.index + word[0].length);
            return new Set([...range.getClientRects()].map((rect) => rect.top)).size > 1;
          });
          return isBroken || name.scrollWidth > name.parentElement!.clientWidth;
        })
        .map((name) => name.textContent)
    );
  expect(broken).toEqual([]);
});

Then("版權文字與回到頂部按鈕的垂直中心相同", async ({ scene }) => {
  const page = currentPage(scene);
  expectSameLine({
    版權文字: (await centerOf(copyright(page))).y,
    按鈕: (await centerOf(topButton(page))).y,
  });
});

Then("回到頂部按鈕沒有遮住頁尾的文字與連結", async ({ scene }) => {
  const page = currentPage(scene);
  const button = await boxOf(topButton(page));
  const items = await footer(page).locator("p, a").all();
  expect(items.length).toBeGreaterThan(2);
  for (const item of items) {
    const box = await boxOf(item);
    const overlaps =
      button.x < box.x + box.width &&
      box.x < button.x + button.width &&
      button.y < box.y + box.height &&
      box.y < button.y + button.height;
    expect(overlaps, await item.evaluate((el) => el.ariaLabel ?? el.textContent)).toBe(false);
  }
});
