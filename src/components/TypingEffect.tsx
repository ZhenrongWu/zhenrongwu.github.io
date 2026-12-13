import { useEffect, useLayoutEffect, useMemo, useRef, useState, type RefObject } from "react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { longestByLength, longestByWidth } from "../utils/longestText";
import { nextTypingStep, type TypingSpeeds, type TypingState } from "../utils/typingStep";

type TypingEffectProps = Partial<TypingSpeeds> & {
  sequence: readonly string[];
  className?: string;
};

const useLongestText = (
  texts: readonly string[],
  containerRef: RefObject<HTMLElement | null>
): string => {
  const [longestText, setLongestText] = useState(() => longestByLength(texts));

  useLayoutEffect(() => {
    let isActive = true;
    const update = () => {
      if (!isActive || !containerRef.current || !texts.length) return;
      setLongestText(longestByWidth(texts, containerRef.current));
    };

    update();
    window.addEventListener("resize", update);
    void document.fonts?.ready.then(update);

    return () => {
      isActive = false;
      window.removeEventListener("resize", update);
    };
  }, [texts, containerRef]);

  return longestText;
};

const TypingEffect = ({
  sequence,
  typingSpeed = 150,
  deletingSpeed = 75,
  delayBetween = 2000,
  delayBeforeType = 500,
  className = "",
}: TypingEffectProps) => {
  const containerRef = useRef<HTMLSpanElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const sequenceKey = JSON.stringify(sequence);
  const texts = useMemo(() => JSON.parse(sequenceKey) as string[], [sequenceKey]);
  const reduceMotion = usePrefersReducedMotion();

  const longestText = useLongestText(texts, containerRef);

  useLayoutEffect(() => {
    const first = texts[0];
    if (first === undefined || !textRef.current) return;
    textRef.current.textContent = first;
  }, [texts, reduceMotion]);

  useEffect(() => {
    const first = texts[0];
    if (first === undefined || reduceMotion) return undefined;

    const speeds = { typingSpeed, deletingSpeed, delayBetween, delayBeforeType };
    let state: TypingState = { index: 0, text: first, isDeleting: false };
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      if (!textRef.current) return;
      const next = nextTypingStep(state, texts, speeds);
      state = next.state;
      textRef.current.textContent = state.text;
      timer = setTimeout(tick, next.delay);
    };

    timer = setTimeout(tick, delayBetween);
    return () => clearTimeout(timer);
  }, [texts, typingSpeed, deletingSpeed, delayBetween, delayBeforeType, reduceMotion]);

  if (!texts.length) {
    return null;
  }

  return (
    <span ref={containerRef} className={`typing-effect-container ${className}`} aria-hidden="true">
      <span className="typing-effect-sizer" aria-hidden="true">
        {longestText}
        <span className="typing-effect-sizer-cursor" aria-hidden="true" />
      </span>
      <span className="typing-effect-overlay">
        <span ref={textRef} className="typing-effect-text" />
        {!reduceMotion && <span className="typing-effect-cursor" aria-hidden="true" />}
      </span>
    </span>
  );
};

export default TypingEffect;
