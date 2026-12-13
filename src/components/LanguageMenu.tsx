import { useEffect, useId, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaCheck } from "react-icons/fa";
import { HTML_LANG, LANGUAGE_NAME, LOCALES, localePath, pathWithoutLocale } from "../data/locale";
import { pagePaths } from "../data/routes";
import { useLocale, useMessages } from "../hooks/useLocale";

const LanguageMenu = ({ className = "" }: { className?: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();
  const locale = useLocale();
  const { language } = useMessages();
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const currentPath = pathWithoutLocale(pathname);
  const targetPath = pagePaths.includes(currentPath) ? currentPath : "/";

  useEffect(() => {
    if (!isOpen) return undefined;
    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div ref={rootRef} className={`language-menu ${className}`}>
      <button
        ref={buttonRef}
        type="button"
        className="language-menu-button"
        aria-label={language}
        aria-expanded={isOpen}
        aria-controls={listId}
        onClick={() => setIsOpen((open) => !open)}
      >
        <svg viewBox="2 2 20 20" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18" />
          <path d="M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" />
        </svg>
      </button>
      <ul id={listId} className="language-menu-list" hidden={!isOpen}>
        {LOCALES.map((item) => (
          <li key={item} lang={HTML_LANG[item]}>
            {item === locale ? (
              <span className="language-menu-item" aria-current="true">
                {LANGUAGE_NAME[item]}
                <FaCheck aria-hidden="true" size={12} />
              </span>
            ) : (
              <Link
                to={localePath(item, targetPath)}
                hrefLang={HTML_LANG[item]}
                className="language-menu-item"
                onClick={() => setIsOpen(false)}
              >
                {LANGUAGE_NAME[item]}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default LanguageMenu;
