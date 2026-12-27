#!/usr/bin/env node
/**
 * Qaraqalpaq tili tekseriwshisi (latın hám kirill). Node 18+, paketsiz.
 *   node check.mjs "tekst" | -f fayl.txt | stdin   — tekseriw
 *   node check.mjs --json "tekst"                   — nátiyje JSON
 *   node check.mjs --soz islew                      — sózlik maqalası
 *   node check.mjs --to-kirill "tekst" | --to-latin "текст"
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { toLatin, toKirill, isKirill } from "./lib/translit.mjs";
import { fix } from "./lib/fix.mjs";
import { detect } from "./lib/interference.mjs";
import { unknown, suggest, article } from "./lib/dict.mjs";
import { wordOrder } from "./lib/order.mjs";

const LANG = { own: "Tastıyıqlanǵan qaǵıyda", kaz: "qazaqsha", kir: "qırǵızsha", uzb: "ózbekshe", tur: "túrkshe", "?": "basqa álipbe" };
const stripApos = (w) => w.toLowerCase().replace(/[’'‘ʻ]/g, "");

const KAZ_WORD = /[А-ЯЁӘҒҚҢӨҮЎҲҺІҰа-яёәғқңөүўҳһіұ]*[ІіҰұҺһ][А-ЯЁӘҒҚҢӨҮЎҲҺІҰа-яёәғқңөүўҳһіұ]*/g;
const LATIN_TOKEN = /[A-Za-zÀ-ɏəʻ][A-Za-zÀ-ɏə0-9’'‘ʻ]*/g;
const KIR_TOKEN = /[А-ЯЁӘҒҚҢӨҮЎҲҺІҰа-яёәғқңөүўҳһіұ]+/g;
const PH = "";
const PH_RE = new RegExp(PH + "([0-9]+)" + PH, "g");
const count = (t, re) => (t.match(re) || []).length;
// Álipbe sózlerdiń kópshiligi boyınsha (teń bolsa — kirill).
const scriptOf = (t) => (isKirill(t) && count(t, KIR_TOKEN) >= count(t, LATIN_TOKEN) ? "kirill" : "latin");
// Az álipbedegi sózden tabılǵan hit: src — sózdiń óz álipbesi (report() ushın), JSON-ǵa túspeydi.
const withSrc = (src) => (h) => Object.defineProperty(h, "src", { value: src });

export function checkText(text) {
  const kir = scriptOf(text) === "kirill";
  // Az álipbedegi sózler orın tutqıshpen qorǵaladı: ózgertilmeydi, sózlikten tekserilmeydi.
  const saved = [];
  const mask = (t) => PH + (saved.push(t) - 1) + PH;
  const masked = text.replace(kir ? LATIN_TOKEN : KIR_TOKEN, mask);
  const latin = kir ? toLatin(masked) : masked;
  const minority = saved.join(" ");
  const hits = [...detect(latin), ...detect(kir ? minority : toLatin(minority)).map(withSrc(kir ? "latin" : "kirill"))];
  // Qazaq kirill háripleri і, ұ, һ: translit olardı ótkeredi, biraq eskertiw kerek
  for (const [w] of text.matchAll(KAZ_WORD)) {
    const h = { word: w, lang: "kaz", right: toLatin(w), action: "warn", note: "qazaq hárpi: і/ұ/һ" };
    hits.push(kir ? h : withSrc("kirill")(h));
  }
  const fixedLatin = fix(latin);
  // unknown() apostrofsız, detect() apostroflı — salıstırıw aldınan apostrofsız etiledi
  const hitWords = new Set(hits.map((h) => stripApos(h.word)));
  const unk = unknown(fixedLatin.replace(PH_RE, " "))
    .filter((w) => !hitWords.has(stripApos(w)))
    .map((w) => ({ word: w, suggest: suggest(w) }));
  const fixed = (kir ? toKirill(fixedLatin) : fixedLatin).replace(PH_RE, (_, i) => saved[+i]);
  return { script: kir ? "kirill" : "latin", fixed, hits, unknown: unk, order: wordOrder(fixedLatin.replace(PH_RE, (_, i) => saved[+i])) };
}

function report(r, original) {
  const out = (s, script = r.script) => (script === "kirill" ? toKirill(s) : s);
  const lines = [];
  lines.push(r.fixed !== original ? "=== Dúzetilgen tekst ===\n" + r.fixed + "\n" : "=== Avtomat dúzetiw kerek bolmadı ===\n");
  if (r.hits.length) {
    lines.push(`=== Basqa tilden kelgen sózler: ${r.hits.length} ===`);
    for (const h of r.hits) {
      const sc = h.src ?? r.script;
      lines.push(`- ${out(h.word, sc)} (${LANG[h.lang] ?? h.lang}) → ${out(h.right, sc) || "?"}${h.action === "warn" ? " [tekseriń]" : ""}${h.note ? " — " + h.note : ""}`);
    }
  }
  if (r.unknown.length) {
    lines.push(`=== Sózlikte joq (gúmanlı) sózler: ${r.unknown.length} ===`);
    lines.push("(Qosımtalı forma, at yamasa jańa sóz durıs bolıwı múmkin — tek haqıyqıy qátelerdi dúzetiń.)");
    for (const u of r.unknown) lines.push(`- ${out(u.word)} → ${u.suggest.map((x) => out(x)).join(", ") || "uqsas bas sóz joq"}`);
  }
  if (r.order.length) {
    lines.push(`=== Gáp qurılısı (строй предложения, проверь): ${r.order.length} ===`);
    for (const o of r.order) lines.push(`- «${out(o.word)}»: ${o.note}\n    ${out(o.sentence)}`);
  }
  if (!r.hits.length && !r.unknown.length && !r.order.length) lines.push("Qáte tabılmadı ✓");
  return lines.join("\n");
}

const USAGE = `Qollanıw:
  check.mjs "tekst"            — tekseriw (latın yamasa kirill)
  check.mjs -f fayl.txt        — fayldı tekseriw
  check.mjs --json "tekst"     — nátiyje JSON
  check.mjs --soz <sóz>        — sózlik maqalası
  check.mjs --to-kirill "tekst" | --to-latin "текст"
  (tekst stdin arqalı da beriledi)`;

function readStdin() {
  if (process.stdin.isTTY) {
    console.log(USAGE);
    process.exit(0);
  }
  return fs.readFileSync(0, "utf8");
}

function readFile(p) {
  try {
    return fs.readFileSync(p, "utf8");
  } catch {
    console.error(`Fayl tabılmadı: ${p}`);
    process.exit(1);
  }
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const args = process.argv.slice(2);
  const rest = (i) => args.slice(i).join(" ") || readStdin();
  if (args[0] === "--soz") {
    if (!args[1] || !args[1].trim()) console.log(USAGE);
    else console.log(article(toLatin(args[1])));
  } else if (args[0] === "--to-kirill") console.log(toKirill(rest(1)));
  else if (args[0] === "--to-latin" || args[0] === "--kirill") console.log(toLatin(rest(1)));
  else {
    const json = args[0] === "--json";
    const a = json ? args.slice(1) : args;
    const text = a[0] === "-f" ? readFile(a[1]) : a.length ? a.join(" ") : readStdin();
    const r = checkText(text);
    console.log(json ? JSON.stringify(r, null, 2) : report(r, text));
  }
}
