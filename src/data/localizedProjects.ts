import { projects, type Project } from "./projects";
import { projectsEn, tagsEn } from "./projects.en";
import type { Locale } from "./locale";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export const toEnglishDate = (date: string): string => {
  const match = /^(\d{4})年(\d{1,2})月$/.exec(date);
  const month = match && MONTHS[Number(match[2]) - 1];
  if (!month) throw new Error(`作品日期格式不正確：${date}`);
  return `${month} ${match[1]}`;
};

const toEnglish = (project: Project): Project => {
  const translation = projectsEn[project.id];
  if (!translation) throw new Error(`作品 ${project.id}「${project.title}」缺少英文翻譯`);
  return {
    ...project,
    ...translation,
    date: toEnglishDate(project.date),
    tags: project.tags.map((tag) => tagsEn[tag] ?? tag),
  };
};

const newestFirst = [...projects].sort((a, b) => b.id - a.id);

export const projectsByLocale: Record<Locale, Project[]> = {
  zh: newestFirst,
  en: newestFirst.map(toEnglish),
};
