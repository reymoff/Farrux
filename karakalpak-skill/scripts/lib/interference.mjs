import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { WORD_RE } from "./dict.mjs";

const FILE = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..", "data", "interference.tsv");
export const FOREIGN_LETTERS = /[ýşçğäöüňŋñūžə]|[og]['‘’ʻ]/i;
// Túrk nuqtalı İ: toLowerCase() onı «i + nuqta» etedi, sonlıqtan aldın I ge ótkeremiz.
export const lower = (w) => w.replace(/İ/g, "I").toLowerCase().replace(/í/g, "ı");
let rows;
export function loadInterference() {
  if (rows) return rows;
  rows = fs.readFileSync(FILE, "utf8").split(/\r?\n/)
    .filter((l) => l && !l.startsWith("#"))
    .map((l) => { const [wrong, lang, right, action = "fix", note = ""] = l.split("\t"); return { wrong, lang, right, action, note }; });
  return rows;
}
function match(w) {
  const low = lower(w);
  for (const r of loadInterference()) {
    if (r.wrong.endsWith("*") ? low.startsWith(r.wrong.slice(0, -1)) : low === r.wrong) return r;
  }
  return null;
}
export function detect(text) {
  const out = [];
  for (const [raw] of text.matchAll(WORD_RE)) {
    const low = lower(raw);
    const r = match(low);
    if (r) out.push({ word: low, lang: r.lang, right: r.right, action: r.action, note: r.note });
    else if (FOREIGN_LETTERS.test(low)) out.push({ word: low, lang: "?", right: "", action: "warn", note: "qaraqalpaq álipbesinde joq hárip" });
  }
  return out;
}
export { match };
