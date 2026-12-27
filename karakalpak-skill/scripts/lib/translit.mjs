const K2L = {
  а: "a", ә: "á", б: "b", в: "v", г: "g", ғ: "ǵ", д: "d", е: "e", ё: "yo", ж: "j", з: "z", и: "i", й: "y",
  к: "k", қ: "q", л: "l", м: "m", н: "n", ң: "ń", о: "o", ө: "ó", п: "p", р: "r", с: "s", т: "t", ү: "ú",
  ў: "w", ф: "f", х: "x", ҳ: "h", һ: "h", ц: "c", ч: "ch", ш: "sh", щ: "sh", ъ: "", ы: "ı", ь: "", э: "e",
  ю: "yu", я: "ya", і: "i", ұ: "u", у: "u",
};
const L2K = {
  a: "а", á: "ә", b: "б", d: "д", e: "е", f: "ф", g: "г", ǵ: "ғ", h: "ҳ", x: "х", ı: "ы", i: "и", j: "ж",
  k: "к", q: "қ", l: "л", m: "м", n: "н", ń: "ң", o: "о", ó: "ө", p: "п", r: "р", s: "с", t: "т", u: "у",
  ú: "ү", v: "в", w: "ў", y: "й", z: "з", c: "ц",
};
const DIGRAPH = { sh: "ш", ch: "ч", ya: "я", yu: "ю", yo: "ё" };
// Sóz basında «э» jazılatuǵın kirme sózler (túbirler).
const E_ROOTS = ["ekonom", "energ", "ekran", "element", "elektr", "effekt", "eksport", "ekspert", "etap", "ekolog", "emocia", "emociya", "era", "etika", "evolyuc", "ekskursiya", "ekzamen", "efir"];
const KIR = /[А-ЯЁӘҒҚҢӨҮЎҲҺІҰа-яёәғқңөүўҳһіұ]/;
const VOWEL_L = /[aáeiıoóuú]$/;
const VOWEL_K = /[аәеёиоөуүыэюяіұ]/;

export const isKirill = (t) => KIR.test(t);

// Kishi ı -> úlken Í (2016 álipbe); JS ı.toUpperCase() ASCII I beredi.
const up = (s) => s.replace(/ı/g, "Í").toUpperCase();

function caseLike(src, out) {
  if (src.length > 1 && src === src.toUpperCase() && src !== src.toLowerCase()) return up(out);
  if (src[0] !== src[0].toLowerCase()) return up(out.charAt(0)) + out.slice(1);
  return out;
}

/** opts.modern: tekst házirgi jazıwda (ў bar) — у bárqulla u; qatarda ў bolmasa da eski-у evristikası qosılmaydı. */
export function toLatin(text, { modern: forceModern = false } = {}) {
  const modern = forceModern || text.includes("ў") || text.includes("Ў");
  return text.replace(/[А-ЯЁӘҒҚҢӨҮЎҲҺІҰа-яёәғқңөүўҳһіұ]+/g, (word) => {
    const w = word.toLowerCase();
    let out = "";
    for (let i = 0; i < w.length; i++) {
      const c = w[i];
      if (c === "у" && !modern) out += VOWEL_L.test(out) || (out === "" && VOWEL_K.test(w[i + 1] ?? "")) ? "w" : "u";
      else out += K2L[c] ?? c;
    }
    return caseLike(word, out);
  });
}

export function toKirill(text) {
  return text.replace(/[A-Za-zÁáǴǵÍíıŃńÓóÚúİ]+/g, (word) => {
    const w = word.replace(/İ/g, "I").toLowerCase().replace(/í/g, "ı");
    let out = "";
    for (let i = 0; i < w.length; i++) {
      const two = w.slice(i, i + 2);
      if (DIGRAPH[two]) { out += DIGRAPH[two]; i++; continue; }
      if (i === 0 && w[0] === "e" && E_ROOTS.some((r) => w.startsWith(r))) { out += "э"; continue; }
      out += L2K[w[i]] ?? w[i];
    }
    return caseLike(word, out);
  });
}
