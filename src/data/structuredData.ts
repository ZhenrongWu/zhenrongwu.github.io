import { HTML_LANG, LOCALES, localePath, type Locale } from "./locale.ts";
import { DEFAULT_DESCRIPTIONS, OWNER_NAMES, SITE_NAME, SITE_URL } from "./seo.ts";
import { resumes } from "./resumes.ts";
import { socialLinks } from "./social.ts";

export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const homeStructuredData = (locale: Locale) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: OWNER_NAMES[locale],
      alternateName: LOCALES.filter((other) => other !== locale).map((other) => OWNER_NAMES[other]),
      jobTitle: resumes[locale].personalInfo.title,
      url: `${SITE_URL}${localePath(locale, "/")}`,
      sameAs: socialLinks.filter((link) => link.isPersonalProfile).map((link) => link.url[locale]),
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      description: DEFAULT_DESCRIPTIONS[locale],
      inLanguage: LOCALES.map((item) => HTML_LANG[item]),
      author: { "@id": PERSON_ID },
    },
  ],
});
