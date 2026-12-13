import { describe, it, expect } from "vitest";
import { toChineseNumber, yearsOfExperience } from "./yearsOfExperience";

describe("yearsOfExperience", () => {
  it("2018 年 9 月起算，滿一年才算一年", () => {
    expect(yearsOfExperience(new Date(2019, 7, 31))).toBe(0);
    expect(yearsOfExperience(new Date(2019, 8, 1))).toBe(1);
  });

  it("每年 9 月增加一年，跨年度不變", () => {
    expect(yearsOfExperience(new Date(2026, 7, 31))).toBe(7);
    expect(yearsOfExperience(new Date(2026, 8, 1))).toBe(8);
    expect(yearsOfExperience(new Date(2027, 0, 1))).toBe(8);
  });

  it("起算月之前是 0", () => {
    expect(yearsOfExperience(new Date(2018, 0, 1))).toBe(0);
  });
});

describe("toChineseNumber", () => {
  it("轉換個位數", () => {
    expect(toChineseNumber(6)).toBe("六");
    expect(toChineseNumber(9)).toBe("九");
  });

  it("轉換十位數", () => {
    expect(toChineseNumber(10)).toBe("十");
    expect(toChineseNumber(13)).toBe("十三");
    expect(toChineseNumber(20)).toBe("二十");
    expect(toChineseNumber(25)).toBe("二十五");
  });
});
