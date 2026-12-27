// Проверка строя предложения: признаки русского порядка слов в каракалпакском тексте (латиница).
// Это подсказки, а не приговор: в поэзии и живой речи порядок бывает свободным.
import fs from "node:fs";

const heads = new Set(
  fs.readFileSync(new URL("../../data/heads.txt", import.meta.url), "utf8").split(/\r?\n/).map((s) => s.split("\t")[0].toLowerCase()),
);
heads.add("dollar");

const POSTPOS = new Set(["ushın", "menen", "haqqında", "arqalı", "boyınsha", "shekem", "sayın", "qaramastan", "arqasında", "ornına"]);
const MODAL = new Set(["kerek", "múmkin", "shárt", "lazım"]);
// После глагола это нормально: частицы, связки, союзы (начало новой части), слова автора.
const AFTER_VERB = new Set(("ba be ma me pa pe ǵoy da de dep degen dedi deydi deymen deymiz edi eken emes shıǵar goy hám jáne biraq al " +
  "sebebi óytkeni yamasa sonlıqtan bolsa ǵana aq bálkim tek bar joq").split(" "));
const NUMS = new Set("eki úsh tórt bes altı jeti segiz toǵız on jigirma otız qırq eliw alpıs jetpis seksen toqsan júz mıń".split(" "));
const FINITE = /(?:[aey](?:man|men|mız|miz|sań|seń|sız|siz)|[dt](?:ım|im|ıq|ik|ıńız|ińiz)|[ae]d[ıi])$/;
const VOWEL_POSS = /[ae](?:mız|miz|sız|siz)$/;

const VERB = /^(?:ala(?:mız|sız)|atır(?:man|mız|sań|sız)?)$/; // похожи на имена из словаря, но это глаголы

function finite(w) {
  if (VERB.test(w)) return true;
  if (w.length < 5 || heads.has(w) || !FINITE.test(w)) return false;
  // balamız, kompaniyamız, balasız: имя с окончанием, а не глагол
  if (VOWEL_POSS.test(w) && heads.has(w.slice(0, -3))) return false;
  return true;
}

export function wordOrder(text) {
  const out = [];
  for (const raw of text.split(/(?<=[.!?…])\s+|\n+/)) {
    const sent = raw.trim();
    const add = (word, note) => out.push({ sentence: sent, word, note });
    const parts = sent.split(/[,;:–—()«»"]+/);
    parts.forEach((part, pi) => {
      const ws = (part.toLowerCase().match(/[\p{L}\p{N}'’-]+/gu) || []);
      if (pi === 0 && ws.length > 1 && POSTPOS.has(ws[0])) add(ws[0], "послелог стоит первым; он идёт ПОСЛЕ своего слова");
      if (pi > 0 && ws.length > 2 && /^qaysı/.test(ws[0]) && !/\?$/.test(sent)) add(ws[0], "калька «который»; нужно причастие -ǵan/-tuǵın перед словом");
      ws.forEach((w, i) => {
        const next = ws[i + 1];
        if (!next) return;
        if (MODAL.has(w) && /(?:[ıi]w|[aeou]w)$/.test(next)) add(`${w} ${next}`, "русский порядок «нужно сделать»; kerek/múmkin идёт последним");
        if ((/^\d+$/.test(w) || NUMS.has(w)) && /(?:lar|ler)(?:[ıi]|d[ıi]|ǵa|ge|da|de|dan|den|d[ıi]ń)?$/.test(next) && !heads.has(next)) add(`${w} ${next}`, "после числа множественное число не ставится");
        if (finite(w) && !AFTER_VERB.has(next) && !finite(next)) add(`${w} ${next}`, "глагол в середине; сказуемое должно закрывать предложение");
      });
    });
  }
  return out;
}
