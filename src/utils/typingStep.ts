export type TypingSpeeds = {
  typingSpeed: number;
  deletingSpeed: number;
  delayBetween: number;
  delayBeforeType: number;
};

export type TypingState = { index: number; text: string; isDeleting: boolean };

export const nextTypingStep = (
  { index, text, isDeleting }: TypingState,
  sequence: readonly string[],
  speeds: TypingSpeeds
): { state: TypingState; delay: number } => {
  const fullText = sequence[index] ?? "";

  if (isDeleting) {
    const shorter = fullText.slice(0, Math.max(0, text.length - 1));
    return shorter === ""
      ? {
          state: { index: (index + 1) % sequence.length, text: "", isDeleting: false },
          delay: speeds.delayBeforeType,
        }
      : { state: { index, text: shorter, isDeleting: true }, delay: speeds.deletingSpeed };
  }

  const longer = fullText.slice(0, text.length + 1);
  const isComplete = longer === fullText;
  return {
    state: { index, text: longer, isDeleting: isComplete },
    delay: isComplete ? speeds.delayBetween : speeds.typingSpeed,
  };
};
