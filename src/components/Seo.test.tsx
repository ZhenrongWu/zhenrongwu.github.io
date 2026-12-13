import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Seo from "./Seo";
import { SITE_NAME, SITE_URL, DEFAULT_DESCRIPTIONS } from "../data/seo";

type SeoProps = Parameters<typeof Seo>[0];

const renderAt = (pathname: string, props: SeoProps) =>
  render(
    <MemoryRouter initialEntries={[pathname]}>
      <Seo {...props} />
    </MemoryRouter>
  );

const meta = (selector: string) => document.head.querySelector(selector)?.getAttribute("content");

describe("Seo", () => {
  it("首頁使用站名作為標題與預設描述", () => {
    renderAt("/", {});
    expect(document.title).toBe(SITE_NAME);
    expect(meta('meta[name="description"]')).toBe(DEFAULT_DESCRIPTIONS.zh);
    expect(document.head.querySelector('link[rel="canonical"]')).toHaveAttribute(
      "href",
      `${SITE_URL}/`
    );
  });

  it("子頁面標題加上站名後綴，canonical 對應目前路徑", () => {
    renderAt("/about", { title: "關於我", description: "自訂描述" });
    expect(document.title).toBe(`關於我 | ${SITE_NAME}`);
    expect(meta('meta[name="description"]')).toBe("自訂描述");
    expect(meta('meta[property="og:title"]')).toBe(`關於我 | ${SITE_NAME}`);
    expect(document.head.querySelector('link[rel="canonical"]')).toHaveAttribute(
      "href",
      `${SITE_URL}/about`
    );
  });

  it("依網址標示頁面語言與各語言版本", () => {
    renderAt("/en/about", { title: "About" });
    expect(document.documentElement.lang).toBe("en");
    expect(meta('meta[name="description"]')).toBe(DEFAULT_DESCRIPTIONS.en);
    const links = [...document.head.querySelectorAll('link[rel="alternate"]')];
    expect(links.map((link) => [link.getAttribute("hreflang"), link.getAttribute("href")])).toEqual(
      [
        ["zh-Hant", `${SITE_URL}/about`],
        ["en", `${SITE_URL}/en/about`],
        ["x-default", `${SITE_URL}/about`],
      ]
    );
  });

  it("noIndex 頁面輸出 robots noindex 且不輸出 canonical", () => {
    renderAt("/nope", { title: "找不到頁面", noIndex: true });
    expect(meta('meta[name="robots"]')).toBe("noindex, follow");
    expect(document.head.querySelector('link[rel="canonical"]')).toBeNull();
  });
});
