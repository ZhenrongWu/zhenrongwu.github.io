export const longestByLength = (texts: readonly string[]): string =>
  texts.reduce((longest, text) => (text.length >= longest.length ? text : longest), texts[0] ?? "");

export const longestByWidth = (texts: readonly string[], reference: HTMLElement): string => {
  const context = document.createElement("canvas").getContext("2d");
  if (!context) return longestByLength(texts);

  const { fontWeight, fontSize, fontFamily } = window.getComputedStyle(reference);
  context.font = `${fontWeight} ${fontSize} ${fontFamily}`;
  const widthOf = (text: string) => context.measureText(text).width;

  return texts.reduce(
    (longest, text) => (widthOf(text) > widthOf(longest) ? text : longest),
    texts[0] ?? ""
  );
};
