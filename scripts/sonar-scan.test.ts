import { describe, it, expect } from "vitest";
import { findProblems, isReportReady, type SonarApi } from "./sonar-scan.ts";

const apiWith = (responses: Record<string, unknown>): SonarApi =>
  (async (path: string) => responses[path.split("?")[0]!]) as SonarApi;

const clean = { issues: [], paging: { total: 0 } };

describe("findProblems", () => {
  it("沒有問題也沒有待檢視的安全熱點時回傳空陣列", async () => {
    const api = apiWith({ "issues/search": clean, "hotspots/search": { hotspots: [] } });
    expect(await findProblems(api)).toEqual([]);
  });

  it("列出問題與安全熱點的位置、說明與規則", async () => {
    const api = apiWith({
      "issues/search": {
        issues: [{ rule: "ts:S1", component: "portfolio:src/a.ts", line: 3, message: "壞味道" }],
        paging: { total: 1 },
      },
      "hotspots/search": {
        hotspots: [{ ruleKey: "ts:S2", component: "portfolio:src/b.ts", message: "待檢視" }],
      },
    });
    expect(await findProblems(api)).toEqual([
      "src/a.ts:3 壞味道（ts:S1）",
      "src/b.ts 待檢視（ts:S2）",
    ]);
  });

  it("問題超過一頁時說明還有幾個沒列出", async () => {
    const api = apiWith({
      "issues/search": { issues: [], paging: { total: 7 } },
      "hotspots/search": { hotspots: [] },
    });
    expect(await findProblems(api)).toEqual(["另有 7 個問題未列出"]);
  });
});

describe("isReportReady", () => {
  it.each([
    ["還在排隊", { queue: [{}] }, false],
    ["還沒送出", { queue: [] }, false],
    ["已完成", { queue: [], current: { status: "SUCCESS" } }, true],
  ])("%s", async (_, status, expected) => {
    expect(await isReportReady(apiWith({ "ce/component": status }))).toBe(expected);
  });

  it("分析失敗時拋出錯誤，不當成沒有問題", async () => {
    const api = apiWith({ "ce/component": { queue: [], current: { status: "FAILED" } } });
    await expect(isReportReady(api)).rejects.toThrow("FAILED");
  });
});
