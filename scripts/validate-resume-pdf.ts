import zlib from "node:zlib";

type PdfSource = { bytes: Buffer; text: string };
type CharacterMap = { cids: number[]; unicodes: Set<number> };

const parseHex = (value: string): number => Number.parseInt(value, 16);

const findObject = (text: string, objNum: string): number => text.indexOf(`\n${objNum} 0 obj`);

function objectSlice(text: string, objNum: string): string {
  const start = findObject(text, objNum);
  if (start === -1) return "";
  const end = text.indexOf("endobj", start);
  return text.slice(start, end === -1 ? undefined : end);
}

function streamData({ bytes, text }: PdfSource, objNum: string): Buffer | null {
  const objStart = findObject(text, objNum);
  if (objStart === -1) return null;
  const streamKeyword = text.indexOf("stream", objStart);
  if (streamKeyword === -1) return null;
  const dict = text.slice(objStart, streamKeyword);
  const length = /\/Length\s+(\d+)/.exec(dict);
  if (!length) return null;
  let start = streamKeyword + "stream".length;
  if (text[start] === "\r") start++;
  if (text[start] === "\n") start++;
  const raw = bytes.subarray(start, start + Number(length[1]));
  return dict.includes("/FlateDecode") ? zlib.inflateSync(raw) : Buffer.from(raw);
}

function ttfNumGlyphs(font: Buffer): number | null {
  if (font.length < 12) return null;
  const tableCount = font.readUInt16BE(4);
  for (let i = 0; i < tableCount; i++) {
    const record = 12 + i * 16;
    if (record + 16 > font.length) return null;
    if (font.toString("latin1", record, record + 4) !== "maxp") continue;
    const offset = font.readUInt32BE(record + 8);
    return offset + 6 > font.length ? null : font.readUInt16BE(offset + 4);
  }
  return null;
}

function parseCharacterPairs(cmap: string, { cids, unicodes }: CharacterMap): void {
  for (const block of cmap.matchAll(/beginbfchar([\s\S]*?)endbfchar/g)) {
    for (const pair of block[1]!.matchAll(/<([0-9a-fA-F]+)>\s*<([0-9a-fA-F]+)>/g)) {
      cids.push(parseHex(pair[1]!));
      unicodes.add(parseHex(pair[2]!.slice(0, 4)));
    }
  }
}

function parseCharacterRanges(cmap: string, { cids, unicodes }: CharacterMap): void {
  for (const block of cmap.matchAll(/beginbfrange([\s\S]*?)endbfrange/g)) {
    for (const triple of block[1]!.matchAll(
      /<([0-9a-fA-F]+)>\s*<([0-9a-fA-F]+)>\s*<([0-9a-fA-F]+)>/g
    )) {
      const low = parseHex(triple[1]!);
      const high = parseHex(triple[2]!);
      const unicode = parseHex(triple[3]!.slice(0, 4));
      cids.push(low, high);
      for (let i = 0; i <= high - low; i++) unicodes.add(unicode + i);
    }
  }
}

function parseToUnicode(cmap: string): CharacterMap {
  const map: CharacterMap = { cids: [], unicodes: new Set() };
  parseCharacterPairs(cmap, map);
  parseCharacterRanges(cmap, map);
  return map;
}

function embeddedFontRef(text: string, descendantRef: string): string | undefined {
  const descriptor = /\/FontDescriptor\s+(\d+)\s+0\s+R/.exec(objectSlice(text, descendantRef));
  if (!descriptor) return undefined;
  return /\/FontFile2\s+(\d+)\s+0\s+R/.exec(objectSlice(text, descriptor[1]!))?.[1];
}

function checkGlyphRange(
  source: PdfSource,
  descendantRef: string,
  cids: number[]
): string | undefined {
  const fontFileRef = embeddedFontRef(source.text, descendantRef);
  if (!fontFileRef) return undefined;
  const font = streamData(source, fontFileRef);
  const numGlyphs = font ? ttfNumGlyphs(font) : null;
  if (numGlyphs === null) return "無法解析內嵌字型";
  const maxCid = Math.max(-1, ...cids);
  return maxCid >= numGlyphs
    ? `引用字形編號 ${maxCid}，超出內嵌字型的 ${numGlyphs} 個字形`
    : undefined;
}

function checkFont(
  source: PdfSource,
  dict: string,
  coveredUnicodes: Set<number>
): string | undefined {
  const toUnicodeRef = /\/ToUnicode\s+(\d+)\s+0\s+R/.exec(dict)?.[1];
  const descendantRef = /\/DescendantFonts\s*\[\s*(\d+)\s+0\s+R\s*\]/.exec(dict)?.[1];
  if (!toUnicodeRef || !descendantRef) return "缺少 ToUnicode 或 DescendantFonts";
  try {
    const cmap = streamData(source, toUnicodeRef);
    if (!cmap) return "無法讀取 ToUnicode";
    const { cids, unicodes } = parseToUnicode(cmap.toString("latin1"));
    for (const unicode of unicodes) coveredUnicodes.add(unicode);
    return checkGlyphRange(source, descendantRef, cids);
  } catch {
    return "內嵌字型資料解析失敗";
  }
}

function findMissingCharacters(
  requiredText: string,
  coveredUnicodes: Set<number>,
  glyphAliases: Map<number, number[]>
): string[] {
  const codePointOf = (ch: string): number => ch.codePointAt(0)!;
  const isCovered = (ch: string): boolean => {
    const codePoint = codePointOf(ch);
    const candidates = [codePoint, ...(glyphAliases.get(codePoint) ?? [])];
    if (candidates.some((candidate) => coveredUnicodes.has(candidate))) return true;
    const normalized = ch.normalize("NFKC");
    return normalized !== ch && [...normalized].every((c) => coveredUnicodes.has(codePointOf(c)));
  };
  return [...new Set(requiredText)].filter(
    (ch) => codePointOf(ch) > 0x7e && !/\p{Cf}/u.test(ch) && !isCovered(ch)
  );
}

export function validateResumePdf(
  pdf: Buffer,
  requiredText: string,
  glyphAliases: Map<number, number[]> = new Map()
): string[] {
  const source: PdfSource = { bytes: pdf, text: pdf.toString("latin1") };
  const problems: string[] = [];
  const coveredUnicodes = new Set<number>();

  const fonts = [...source.text.matchAll(/<<[^<>]*\/Subtype\s*\/Type0[^<>]*>>/g)];
  if (fonts.length === 0) problems.push("PDF 內找不到任何 Type0 字型");
  for (const [dict] of fonts) {
    const baseFont = /\/BaseFont\s*\/([^\s/]+)/.exec(dict)?.[1] ?? "unknown";
    const problem = checkFont(source, dict, coveredUnicodes);
    if (problem) problems.push(`${baseFont}：${problem}`);
  }

  const missing = findMissingCharacters(requiredText, coveredUnicodes, glyphAliases);
  if (missing.length > 0) problems.push(`PDF 文字層缺字：${missing.join("")}`);
  return problems;
}
