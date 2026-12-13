import { describe, it, expect } from "vitest";
import { collectGlyphAliases } from "./generate-resume-pdf.ts";
import { fontOutput } from "./generate-fonts.ts";

describe("collectGlyphAliases", () => {
  it("共用同一個字形的碼位互為別名，獨立字形不列入", () => {
    const aliases = collectGlyphAliases(fontOutput(400));
    expect(aliases.size).toBeGreaterThan(0);
    for (const [codePoint, group] of aliases) {
      expect(group.length).toBeGreaterThan(1);
      expect(group).toContain(codePoint);
    }
    expect(aliases.has("吳".codePointAt(0)!)).toBe(false);
  });
});
