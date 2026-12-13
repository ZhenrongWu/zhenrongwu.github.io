import { LOCALES, localePath, type Locale } from "./locale.ts";
import { DEFAULT_DESCRIPTIONS } from "./seo.ts";

type PageSeo = { title?: string; description: string };

type Page = { path: string; seo: Record<Locale, PageSeo>; sources: string[] };

export type RouteConfig = PageSeo & { url: string; locale: Locale; sources: string[] };

const pages: Page[] = [
  {
    path: "/",
    seo: {
      zh: { description: DEFAULT_DESCRIPTIONS.zh },
      en: { description: DEFAULT_DESCRIPTIONS.en },
    },
    sources: ["src/pages/Home.tsx", "src/data/messages.ts"],
  },
  {
    path: "/about",
    seo: {
      zh: {
        title: "關於我",
        description: "認識吳振榮：軟體設計師的專業簡介、接觸過的技能、常用工具與興趣。",
      },
      en: {
        title: "About",
        description:
          "Meet Zhenrong Wu, a software designer: professional summary, skills, everyday tools and interests.",
      },
    },
    sources: ["src/pages/About.tsx", "src/data/about.ts", "src/data/messages.ts"],
  },
  {
    path: "/portfolio",
    seo: {
      zh: {
        title: "作品集",
        description: "吳振榮的作品集：網頁開發、遊戲開發與自動化工具專案，包含使用技術與作品連結。",
      },
      en: {
        title: "Portfolio",
        description:
          "Zhenrong Wu's portfolio of web development, game development and automation projects, with the technologies used and links to each one.",
      },
    },
    sources: ["src/pages/Portfolio.tsx", "src/data/projects.ts", "src/data/projects.en.ts"],
  },
  {
    path: "/resume",
    seo: {
      zh: {
        title: "履歷",
        description: "吳振榮的履歷：學歷、工作經歷、專案經驗與技能，並可下載 PDF 版本。",
      },
      en: {
        title: "Resume",
        description:
          "Zhenrong Wu's resume: education, work experience, competitions and achievements, also available as a PDF.",
      },
    },
    sources: ["src/pages/Resume.tsx", "src/data/resume.ts", "src/data/resume.en.ts"],
  },
];

export const pagePaths: string[] = pages.map(({ path }) => path);

export const routes: RouteConfig[] = LOCALES.flatMap((locale) =>
  pages.map(({ path, seo, sources }) => ({
    url: localePath(locale, path),
    locale,
    ...seo[locale],
    sources,
  }))
);

export const seoFor = (path: string, locale: Locale): PageSeo => {
  const page = pages.find((candidate) => candidate.path === path);
  if (!page) throw new Error(`找不到 ${path} 的 SEO 設定`);
  return page.seo[locale];
};
