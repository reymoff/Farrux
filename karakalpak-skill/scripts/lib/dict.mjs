import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SKILL = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const DATA = path.join(SKILL, "data");
// Tomlardıń tolıq teksti repoda joq; bar bolsa (jergilikli) article() onı da paydalanadı.
// Áwele Word nusqasınan alınǵan latın tomlar (tools/build-lexicon.mjs), bolmasa eski OCR tomlar.
const ROOT = path.join(SKILL, "..", "..");
const WORD_TOMLAR = path.join(ROOT, ".data", "sozlik-latin");
const TOMLAR = process.env.KK_TOMLAR || (fs.existsSync(WORD_TOMLAR) ? WORD_TOMLAR : path.join(ROOT, ".data", "karakalpak-imla", "data", "tomlar"));
// Maqala bası: ÚLKEN háripli bas sóz (variantlar «, » menen), ixtiyariy rim sanı, keyin qısqartpa/nomer/kishi hárip.
const ART_START = /^[A-ZÁǴÍŃÓÚ][A-ZÁǴÍŃÓÚ-]+(?:,? [A-ZÁǴÍŃÓÚ][A-ZÁǴÍŃÓÚ-]+)*(?: [IVX]+)? [a-záǵıńóú(\d]/;
export const WORD_RE = /[A-Za-zÁáǴǵÍıŃńÓóÚúÝýŞşÇçĞğÄäÖöÜüŇňŊŋÑñŪūŽžƏəİ'’‘ʻ-]+/g;

/* ---------------------------------------------------- sózlik */
let dict;
const readLines = (f) => (fs.existsSync(path.join(DATA, f)) ? fs.readFileSync(path.join(DATA, f), "utf8").split(/\r?\n/) : []);
function load() {
  if (dict) return dict;
  const words = new Map(); // sóz → sózlik tekstindegi jiyiligi
  const heads = new Set();
  for (const line of fs.readFileSync(path.join(DATA, "words.txt"), "utf8").split(/\r?\n/)) if (line) { const [w, n] = line.split("\t"); words.set(w, +n || 0); }
  for (const line of fs.readFileSync(path.join(DATA, "heads.txt"), "utf8").split(/\r?\n/)) {
    const h = line.trim();
    if (!h) continue;
    heads.add(h);
    const stem = h.replace(/(ı|i|u|ú)?w$/, ""); // feyil: «islew» → «isle»
    if (stem !== h && stem.length >= 3) heads.add(stem);
  }
  // Iyesi tastıyıqlaǵan qosımsha sózler (# — kommentariy): bas sóz sıyaqlı, qosımtalı formaları da tanıladı.
  for (const line of readLines("extra-words.txt")) { const w = line.replace(/#.*/, "").trim(); if (w) heads.add(w); }
  // Kórkem ádebiyat korpusınıń sóz jiyiligi (tools/build-corpus.mjs): tek tap usı forma tanıladı.
  const corpus = new Map();
  // KK_NO_CORPUS=1 — korpussız (tools/measure.mjs --no-corpus: FP/recall salıstırıwı).
  if (process.env.KK_NO_CORPUS !== "1") for (const line of readLines("corpus-words.txt")) { const [w, n] = line.split("\t"); if (w) corpus.set(w, +n || 0); }
  dict = { words, heads, corpus, list: [...heads] };
  return dict;
}
const ALLOW = ["direct", "komment", "instagram", "telegram", "reel", "video", "sklad", "tovar", "kassa", "nasiya", "perevod", "programma", "qáte", "biznes", "onlayn", "demo"];

/** Sóz sózlikte (words/heads/extra-words) tap usı formada bar ma (túbir arqalı hám korpus emes). */
export function inDict(w) { const d = load(); return d.words.has(w) || d.heads.has(w); }
/** Sóz bas sóz (heads.txt / extra-words) me. */
export function isHead(w) { return load().heads.has(w); }

/** opts.corpus === false — tek sózlik (+ extra-words), korpussız (tools/build-corpus.mjs ushın). */
export function known(w, { corpus = true } = {}) {
  w = w.replace(/í/g, "ı"); // JS: "Í".toLowerCase() → "í", qaraqalpaqsha ı kerek
  if (ALLOW.some((a) => w.startsWith(a))) return true;
  const d = load();
  // h/x qatlawı (eski OCR «хәм» → «xám» ushın) alıp taslandı: Word nusqasında h durıs jazılǵan.
  if (hxWrong(w)) return false;
  if (d.words.has(w) || d.heads.has(w) || (corpus && d.corpus.has(w))) return true;
  for (let i = w.length - 1; i >= 3; i--) if (d.heads.has(w.slice(0, i))) return true;
  return false;
}

/** x-li forma qáte me: bas sóz emes hám h-li forması sózlik + korpus tekstinde ≥ 20 ese jiyi («xám» 6 / «hám» 4379).
 *  Sózlik tekstinde de siyrek terilgen qáteler bar, sonlıqtan tek «words.txt'te bar» jetkiliksiz. */
export function hxWrong(w) {
  if (!w.includes("x")) return false;
  const d = load();
  if (d.heads.has(w)) return false;
  const hv = w.replace(/x/g, "h");
  const n = (k) => (d.words.get(k) ?? 0) + (d.corpus.get(k) ?? 0);
  const hc = n(hv) || (d.heads.has(hv) ? 20 : 0);
  return hc > 0 && hc >= 20 * Math.max(n(w), 1);
}

export function unknown(text) {
  const out = new Set();
  for (const [raw0] of text.matchAll(WORD_RE)) {
    const raw = raw0.replace(/^-+|-+$/g, ""); // «--json», «Telegram-» → defis bólekleri emes
    if (raw.length < 3 || /[A-Z].*[A-Z]/.test(raw.slice(1))) continue;
    const w = raw.toLowerCase().replace(/í/g, "ı").replace(/[’'‘ʻ]/g, "");
    if (raw.length < 4) { if (hxWrong(w)) out.add(w); continue; } // qısqa sózlerden tek «xám» túrindegi qáteler
    if (/[ýşçğäöüň]/.test(w) || !known(w)) out.add(w);
  }
  return [...out];
}

function dist(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    let best = i;
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      best = Math.min(best, cur[j]);
    }
    if (best > max) return max + 1;
    prev = cur;
  }
  return prev[b.length];
}

export function suggest(w) {
  const stem = w.slice(0, Math.max(4, Math.min(w.length, 7)));
  return load()
    .list.filter((h) => h[0] === w[0])
    .map((h) => ({ h, d: dist(stem, h.slice(0, stem.length), 2) }))
    .filter((x) => x.d <= 2)
    .sort((a, b) => a.d - b.d || a.h.length - b.h.length)
    .slice(0, 3)
    .map((x) => x.h);
}

/** Sózdiń maqalası: lexicon.txt qısqa túsindirmesi + tomlardaǵı tolıq maqala (bas sóz úlken háripler menen baslanadı). */
export function article(word) {
  const w = word.toLowerCase();
  const short = fs.readFileSync(path.join(DATA, "lexicon.txt"), "utf8").split(/\r?\n/).filter((l) => l.split("\t")[0] === w);
  const up = w.toUpperCase();
  const full = [];
  for (const f of fs.existsSync(TOMLAR) ? fs.readdirSync(TOMLAR).sort() : []) {
    const lines = fs.readFileSync(path.join(TOMLAR, f), "utf8").split(/\r?\n/);
    let page = "";
    for (let i = 0; i < lines.length; i++) {
      if (lines[i].startsWith("=== ")) page = lines[i].replace(/=/g, "").trim();
      // Bas sózden keyin: variantlar, rim sanı, sońınan qısqartpa/nomer (tom basındaǵı «A – B» sıyaqlı qatarlar emes).
      if (lines[i].startsWith(up) && /^(?:,? [A-ZÁǴÍŃÓÚ][A-ZÁǴÍŃÓÚ-]*)*(?: [IVX]+)? [a-záǵıńóú(\d]/.test(lines[i].slice(up.length))) {
        const body = [lines[i]];
        for (let j = i + 1; j < lines.length && j < i + 25; j++) {
          if (ART_START.test(lines[j]) || lines[j].startsWith("=== ")) break;
          body.push(lines[j]);
        }
        full.push(`[${page}]\n${body.join("\n").trim()}`);
      }
    }
  }
  return [...(short.length ? ["Qısqa: " + short.map((l) => l.split("\t")[1]).join(" | ")] : []), ...full].join("\n\n") || `«${word}» sózlikte bas sóz retinde tabılmadı. Uqsas: ${suggest(w).join(", ") || "—"}`;
}

