const DEV_START = { year: 2018, month: 9 };

const DIGITS = "零一二三四五六七八九";

export const toChineseNumber = (n: number): string => {
  if (n < 10) return DIGITS.charAt(n);
  const tens = Math.floor(n / 10);
  const ones = n % 10;
  return `${tens === 1 ? "" : DIGITS.charAt(tens)}十${ones === 0 ? "" : DIGITS.charAt(ones)}`;
};

export const yearsOfExperience = (now: Date = new Date()): number => {
  const months = (now.getFullYear() - DEV_START.year) * 12 + (now.getMonth() + 1 - DEV_START.month);
  return Math.max(Math.floor(months / 12), 0);
};
