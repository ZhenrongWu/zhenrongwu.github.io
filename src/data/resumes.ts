import type { Locale } from "./locale.ts";
import { resumeData, type ResumeData } from "./resume.ts";
import { resumeDataEn } from "./resume.en.ts";

export const resumes: Record<Locale, ResumeData> = { zh: resumeData, en: resumeDataEn };
