# Karakalpak alphabet & transliteration

Source: current Karakalpak alphabet (latin, diacritic variant) and the official Cyrillic↔Latin transliteration table from the user's reference materials (`Qaraqalpaq alipbesi hazirgi.docx`, consistent with M. Dáwletov, orthographic dictionary, 2020).

## Latin alphabet — 34 letters, in order

```
A a   Á á   B b   D d   E e   F f   G g   Ǵ ǵ   H h   X x
Í ı   I i   J j   K k   Q q   L l   M m   N n   Ń ń   O o
Ó ó   P p   R r   S s   T t   U u   Ú ú   V v   W w   Y y
Z z   C c   Ch ch   Sh sh
```

Vowels (9): `a á e i í o ó u ú`
Consonants: the rest, plus digraphs `Ch` and `Sh`.

## Cyrillic → Latin

| Cyrillic | Latin | Cyrillic | Latin | Cyrillic | Latin |
|----------|-------|----------|-------|----------|-------|
| А а | A a | Й й | Y y | Т т | T t |
| Ә ә | Á á | К к | K k | У у | U u |
| Б б | B b | Қ қ | Q q | Ү ү | Ú ú |
| В в | V v | Л л | L l | Ў ў | W w |
| Г г | G g | М м | M m | Ф ф | F f |
| Ғ ғ | Ǵ ǵ | Н н | N n | Х х | X x |
| Д д | D d | Ң ң | Ń ń | Ҳ ҳ | H h |
| Е е | E e | О о | O o | Ц ц | C c |
| Ё ё | Yo yo | Ө ө | Ó ó | Ч ч | Ch ch |
| Ж ж | J j | П п | P p | Ш ш | Sh sh |
| З з | Z z | Р р | R r | Щ щ | Sh sh |
| И и | I i | С с | S s | Э э | E e |
| Ы ы | Í ı | Ю ю | Yu yu | Я я | Ya ya |
| Ъ ъ | (dropped) | Ь ь | (dropped) | | |

## Latin → Cyrillic

Reverse the table above. Watch the ambiguities:
- `E e` ← both Е and Э (default to Е; Э only at the start of Russian loanwords like *Эра*).
- `Sh sh` ← both Ш and Щ (default to Ш; Щ only in Russian loans).
- `Yo / Yu / Ya` ← Ё / Ю / Я.
- The dropped soft/hard signs (ь, ъ) are not reconstructed.

## Transliteration rules

1. **Letter-for-letter** using the table — transliteration is not translation. Do not change words, only script.
2. **`Í ı` vs `I i`** is the most common error. Cyrillic Ы → Latin `Í/ı` (dotless). Cyrillic И → Latin `I/i` (dotted). Check every one.
3. **`Yo Yu Ya`** are digraphs in Latin: `ё→yo`, `ю→yu`, `я→ya`. Capital forms `Yo Yu Ya`.
4. **Soft/hard signs** (ь, ъ) disappear in Latin. In Russian loanwords this can shift spelling — see `grammatika-orfografiya.md`, loanwords section.
5. **Proper names and brands** — transliterate Karakalpak/Russian names by the table; leave Latin-script foreign brand names unchanged (Instagram, iPhone).
6. After transliterating, re-scan: the output must contain **only** letters of the target script.

## Quick worked examples

| Cyrillic | Latin |
|----------|-------|
| Қарақалпақстан | Qaraqalpaqstan |
| Нөкис | Nókis |
| Ассалаўма әлейкум | Assalawma áleykum |
| Хызмет | Xızmet |
| Жыллылық | Jıllılıq |
| Бизниң | Bizniń |
