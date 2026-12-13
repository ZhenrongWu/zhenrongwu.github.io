import { useState, useEffect } from "react";
import { BiArrowToTop } from "react-icons/bi";
import { useMessages } from "../hooks/useLocale";
import { prefersReducedMotion } from "../hooks/usePrefersReducedMotion";

const SHOW_AFTER_PX = 300;

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);
  const { backToTop } = useMessages();

  useEffect(() => {
    const update = () => setIsVisible(window.scrollY > SHOW_AFTER_PX);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "instant" : "smooth" });
  };

  return (
    <button
      type="button"
      className={`top-button hover-pop ${isVisible ? "show" : ""}`}
      onClick={scrollToTop}
      aria-label={backToTop}
      title={backToTop}
    >
      <BiArrowToTop size={22} aria-hidden="true" />
    </button>
  );
};

export default ScrollToTop;
