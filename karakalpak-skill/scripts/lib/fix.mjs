import { WORD_RE } from "./dict.mjs";
import { match } from "./interference.mjs";

const LETTERS = [
  [/ý/g, "y"], [/Ý/g, "Y"], [/ş/g, "sh"], [/Ş/g, "Sh"], [/ğ/g, "ǵ"], [/Ğ/g, "Ǵ"],
  [/İ/g, "I"], [/ä/g, "á"], [/Ä/g, "Á"], [/ö/g, "ó"], [/Ö/g, "Ó"], [/ü/g, "ú"], [/Ü/g, "Ú"], [/[ňŋ]/g, "ń"], [/Ň/g, "Ń"], [/ñ/g, "ń"], [/Ñ/g, "Ń"],
];
const keepCase = (src, to) =>
  src.length > 1 && src === src.toUpperCase() ? to.toUpperCase() : src[0] !== src[0].toLowerCase() ? to[0].toUpperCase() + to.slice(1) : to;

const mapLetters = (w) => LETTERS.reduce((acc, [re, to]) => acc.replace(re, to), w);

export function fix(text) {
  // Túbir qatarları (`raqobat*`, `teşekkür*`) avtomat almastırılmaydı hám sóz tolıq tiymey qaladı:
  // qosımtanı mexanikalıq qosıw yamasa háripti almastırıw qáte forma beredi, olardı tek detect() eskertedi.
  return text.replace(WORD_RE, (w) => {
    const r = match(w);
    if (r && r.wrong.endsWith("*")) return w;
    if (r && r.action === "fix") return keepCase(w.replace(/İ/g, "I"), r.right);
    return mapLetters(w);
  });
}
