import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { describe, it, expect } from "vitest";
import { projects } from "./projects";
import { projectsEn } from "./projects.en";
import { projectsByLocale, toEnglishDate } from "./localizedProjects";
import { resumeDataEn } from "./resume.en";
import { resumeData } from "./resume";
import { skills, tools, hobbies } from "./about";
import { routes } from "./routes";

const rootDir = resolve(import.meta.dirname, "../..");
describe("projects 資料", () => {
  it("每筆都有必要欄位且 id 唯一", () => {
    const ids = new Set();
    for (const p of projects) {
      expect(typeof p.id).toBe("number");
      expect(ids.has(p.id)).toBe(false);
      ids.add(p.id);
      expect(p.title).toBeTruthy();
      expect(p.category).toBeTruthy();
      expect(p.image.src).toBeTruthy();
      expect(p.image.width).toBeGreaterThan(0);
      expect(p.image.height).toBeGreaterThan(0);
      expect(Array.isArray(p.tags)).toBe(true);
      if (p.url) expect(p.url).toMatch(/^https?:\/\//);
    }
  });
});

describe("resumeData", () => {
  it("包含個人資訊、學歷與工作經歷", () => {
    expect(resumeData.personalInfo.name).toBeTruthy();
    expect(resumeData.education.length).toBeGreaterThan(0);
    expect(resumeData.workExperience.length).toBeGreaterThan(0);
  });
});

describe("about 資料", () => {
  it("每個項目都有 name、icon 元件與顏色", () => {
    for (const item of [...skills, ...tools]) expect(item.name).toBeTruthy();
    for (const item of [...skills, ...tools, ...hobbies]) {
      expect(typeof item.icon).toBe("function");
      expect(item.color).toMatch(/^#[0-9A-Fa-f]{6}$/);
    }
  });
});

describe("routes 資料", () => {
  it("url 唯一且 sources 檔案存在", () => {
    const urls = new Set();
    for (const r of routes) {
      expect(r.url.startsWith("/")).toBe(true);
      expect(urls.has(r.url)).toBe(false);
      urls.add(r.url);
      expect(r.sources.length).toBeGreaterThan(0);
      expect(r.description).toBeTruthy();
      for (const s of r.sources) expect(existsSync(resolve(rootDir, s))).toBe(true);
    }
  });
});

describe("英文翻譯與中文資料對應", () => {
  it("每件作品都有英文翻譯，沒有多出來的翻譯", () => {
    const translated = Object.keys(projectsEn).map(Number);
    expect(translated.sort((a, b) => a - b)).toEqual(
      projects.map((project) => project.id).sort((a, b) => a - b)
    );
  });

  it("英文作品的順序、圖片與技術數量和中文相同", () => {
    expect(projectsByLocale.en.map(({ id, image, tags }) => [id, image, tags.length])).toEqual(
      projectsByLocale.zh.map(({ id, image, tags }) => [id, image, tags.length])
    );
  });

  it("日期改寫成英文格式", () => {
    expect(toEnglishDate("2020年8月")).toBe("Aug 2020");
    expect(toEnglishDate("2021年12月")).toBe("Dec 2021");
    expect(() => toEnglishDate("2021/12")).toThrow(/日期格式/);
  });

  it("英文履歷每一段經歷的期間、條目數量與連結和中文相同", () => {
    const shape = (data: typeof resumeData) => ({
      education: data.education.map((item) => item.period),
      work: data.workExperience.map((job) => [
        job.period.replace("現在", "Present"),
        job.responsibilities.length,
      ]),
      competitions: data.competitions.map((item) => [item.year, item.url]),
      achievements: data.achievements.map((item) => [item.period, item.highlights.length]),
    });
    expect(shape(resumeDataEn)).toEqual(shape(resumeData));
  });
});
