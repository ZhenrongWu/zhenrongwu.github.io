import type { Locale } from "./locale.ts";

export type SocialLink = {
  id: "devherohub" | "github" | "linkedin";
  url: Record<Locale, string>;
  label: Record<Locale, string>;
  isPersonalProfile: boolean;
};

const sameForAll = (value: string): Record<Locale, string> => ({ zh: value, en: value });

export const socialLinks: SocialLink[] = [
  {
    id: "devherohub",
    url: { zh: "https://devherohub.com", en: "https://devherohub.com/en/" },
    label: { zh: "開發者英雄基地", en: "DevHero Hub" },
    isPersonalProfile: false,
  },
  {
    id: "github",
    url: sameForAll("https://github.com/ZhenrongWu"),
    label: sameForAll("GitHub"),
    isPersonalProfile: true,
  },
  {
    id: "linkedin",
    url: sameForAll("https://www.linkedin.com/in/zhenrong-wu"),
    label: sameForAll("LinkedIn"),
    isPersonalProfile: true,
  },
];
