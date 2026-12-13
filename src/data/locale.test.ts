import { describe, it, expect } from "vitest";
import { canonicalPath, localeOfPath, localePath, pathWithoutLocale } from "./locale";

describe("localeOfPath", () => {
  it.each([
    ["/", "zh"],
    ["/about", "zh"],
    ["/en", "en"],
    ["/en/", "en"],
    ["/en/about", "en"],
    ["/english", "zh"],
    ["/zh/about", "zh"],
  ])("%s → %s", (pathname, locale) => {
    expect(localeOfPath(pathname)).toBe(locale);
  });
});

describe("localePath 與 pathWithoutLocale", () => {
  it.each([
    ["/", "/en/"],
    ["/about", "/en/about"],
  ])("%s 與 %s 互相對應", (path, english) => {
    expect(localePath("zh", path)).toBe(path);
    expect(localePath("en", path)).toBe(english);
    expect(pathWithoutLocale(english)).toBe(path);
    expect(pathWithoutLocale(path)).toBe(path);
  });
});

describe("canonicalPath", () => {
  it.each([
    ["/", "/"],
    ["//", "/"],
    ["/about", "/about"],
    ["/about/", "/about"],
    ["/about//", "/about"],
    ["/en", "/en/"],
    ["/en/", "/en/"],
    ["/en//", "/en/"],
    ["/en/about/", "/en/about"],
  ])("%s → %s", (input, expected) => {
    expect(canonicalPath(input)).toBe(expected);
  });
});
