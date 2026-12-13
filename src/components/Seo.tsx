import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { HTML_LANG } from "../data/locale";
import { fullTitle, headTags, type PageHead } from "../data/seo";
import { useLocale } from "../hooks/useLocale";

const Seo = (page: PageHead) => {
  const { pathname } = useLocation();
  const locale = useLocale();

  useEffect(() => {
    document.documentElement.lang = HTML_LANG[locale];
  }, [locale]);

  return (
    <>
      <title>{fullTitle(page.title)}</title>
      {headTags(pathname, page).map((item) => {
        const key = Object.values(item.attrs).join(" ");
        return item.tag === "link" ? (
          <link key={key} {...item.attrs} />
        ) : (
          <meta key={key} {...item.attrs} />
        );
      })}
    </>
  );
};

export default Seo;
