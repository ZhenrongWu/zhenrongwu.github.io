import { describe, it, expect } from "vitest";
import { About, Home, NotFound, pageFor } from "./pageModules";

describe("pageFor", () => {
  it("已知路徑對應各自的頁面", () => {
    expect(pageFor("/")).toBe(Home);
    expect(pageFor("/about")).toBe(About);
    expect(pageFor("/en/")).toBe(Home);
    expect(pageFor("/en/about")).toBe(About);
  });

  it("未知路徑對應找不到頁面", () => {
    expect(pageFor("/no-such-page")).toBe(NotFound);
  });
});
