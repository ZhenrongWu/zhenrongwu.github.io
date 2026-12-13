import { describe, it, expect, vi } from "vitest";
import { longestByLength, longestByWidth } from "./longestText";

const mockCanvas = (widths: Record<string, number> | null) =>
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(
    (widths && {
      font: "",
      measureText: (text: string) => ({ width: widths[text] }),
    }) as unknown as null
  );

describe("longestText", () => {
  it("依字數挑最長的字串，空序列回傳空字串", () => {
    expect(longestByLength(["甲", "甲乙丙", "甲乙"])).toBe("甲乙丙");
    expect(longestByLength([])).toBe("");
  });

  it("依實際寬度挑最寬的字串，不看字數", () => {
    mockCanvas({ iiii: 10, WW: 40 });
    expect(longestByWidth(["iiii", "WW"], document.createElement("span"))).toBe("WW");
  });

  it("瀏覽器無法量寬度時改用字數", () => {
    mockCanvas(null);
    expect(longestByWidth(["iiii", "WW"], document.createElement("span"))).toBe("iiii");
  });
});
