import fs from "node:fs";
import path from "node:path";
import * as fontkit from "fontkit";
import { buildResumeHtml } from "./build-resume-html.ts";
import { isDirectRun, rootDir } from "./project.ts";
import { renderPage } from "./render-page.ts";
import { validateResumePdf } from "./validate-resume-pdf.ts";
import { LOCALES, type Locale } from "../src/data/locale.ts";
import { MESSAGES } from "../src/data/messages.ts";
import { resumes } from "../src/data/resumes.ts";

const renderResumePdf = (html: string): Promise<Buffer> =>
  renderPage(html, (page) =>
    page.pdf({
      format: "A4",
      margin: { top: "14mm", right: "15mm", bottom: "16mm", left: "15mm" },
      printBackground: true,
    })
  );

export function collectGlyphAliases(fontFile: string): Map<number, number[]> {
  const font = fontkit.create(fs.readFileSync(fontFile));
  if (!("characterSet" in font)) throw new Error(`字型檔不是單一字型：${fontFile}`);
  const byGlyph = new Map<number, number[]>();
  for (const codePoint of font.characterSet) {
    const id = font.glyphForCodePoint(codePoint).id;
    const group = byGlyph.get(id);
    if (group) group.push(codePoint);
    else byGlyph.set(id, [codePoint]);
  }
  const aliases = new Map<number, number[]>();
  for (const group of byGlyph.values()) {
    if (group.length > 1) for (const codePoint of group) aliases.set(codePoint, group);
  }
  return aliases;
}

export async function generateResumePdf(locale: Locale): Promise<string> {
  const html = buildResumeHtml(resumes[locale], locale);
  const pdf = await renderResumePdf(html);
  const problems = validateResumePdf(
    pdf,
    html.replace(/<title>.*?<\/title>/, ""),
    collectGlyphAliases(path.join(rootDir, "src/assets/fonts/NotoSansTC-400.woff2"))
  );
  if (problems.length > 0) {
    throw new Error(`履歷 PDF 驗證未通過：${problems.join("；")}`);
  }
  const target = path.join(rootDir, "public", MESSAGES[locale].resume.pdfUrl);
  fs.writeFileSync(target, pdf);
  return target;
}

if (isDirectRun(import.meta.url)) {
  for (const locale of LOCALES) {
    const file = await generateResumePdf(locale);
    console.log(`✓ 已產生履歷 PDF：${path.relative(rootDir, file)}，請確認內容後 commit`);
  }
}
