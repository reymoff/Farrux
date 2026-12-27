# Karakalpak grammar, orthography & common mistakes

Reference for producing clean Karakalpak. Karakalpak is a Kipchak Turkic language, close to Kazakh; agglutinative, SOV, with vowel harmony.

## 1. Vowel harmony (singarmonizm)

The single most important rule for correct suffixes.

**Palatal harmony (front / back).** Every suffix vowel matches the frontness of the **last vowel of the stem**.

| Class | Vowels | |
|-------|--------|--|
| Back / juwan | `a  ı  o  u` | suffix takes a back vowel |
| Front / jińishke | `á  e  i  ó  ú` | suffix takes a front vowel |

- `qala` → `qala-da`, `qala-lar`, `qala-ǵa`
- `mektep` → plural `mektepler`, locative `mektepte`, dative `mektepke` (note: plural keeps `-ler`, but locative/dative take the voiceless `-t-/-k-` variant — see §2)
- `úy` → `úy-de`, `úy-ler`, `úy-ge`
- `oqıw` → `oqıw-shı`; `keshe` → front suffixes.

**No labial harmony in writing.** Rounded vowels `o ó u ú` are written mainly in the first syllable only (textbooks, Q-02-002). Suffixes never round: `orın`, `búgin`, `bolıp`, `kórip`, not `orun`, `búgún`, `bolup`, `kórúp`.

**Loanwords.** Recent Russian loanwords may not harmonize internally; suffixes still attach by the **last vowel** of the word as written.

## 2. Plural and case suffixes — Karakalpak is NOT Kazakh

Karakalpak is very close to Kazakh, but their suffix phonology differs. **Never copy Kazakh consonant assimilation into the Karakalpak plural.** This is the single most common cross-language error.

### Plural: -lar / -ler — vowel harmony only

The plural suffix has only **two** forms, picked by the last stem vowel. There is **no** `-tar/-ter` and **no** `-dar/-der` for the plural — it does not matter what consonant the stem ends in.

- back vowel in stem → `-lar`; front vowel → `-ler`
- `bala → balalar`, `qus → quslar`, `kitap → kitaplar`, `xalıq → xalıqlar`, `at → atlar`, `topar → toparlar`
- `úy → úyler`, `mektep → mektepler`, `sóz → sózler`, `sózlik → sózlikler`, `kún → kúnler`, `qız → qızlar`

WRONG — these are Kazakh forms, never use them: `*qustar`, `*kitaptar`, `*xalıqtar`, `*qızdar`, `*sózder`, `*mektepter`.

Evidence (bundled materials): the dictionary writes `xalıqlar`, `sózlikler`, `basqıshlar`; the school textbook writes `quslar`, `sózler`, `bizler` — `-lar/-ler` after voiceless **and** voiced consonants alike. In the dictionary corpus, plural-after-`q` is `-qlar` ~27× vs `-qtar` ~4×; after-`k` is `-kler` ~59× vs `-kter` ~11×.

### Case suffixes: these DO take a voiceless `-t-` variant

Unlike the plural, **case suffixes assimilate** — they have a `-t-` form after voiceless consonants. Keep this separate in your head: plural never assimilates, cases do.

- **Locative** (where): `-da/-de` after vowels & voiced; `-ta/-te` after voiceless. `qalada`, `úyde`, but `turmısta`, `barmaqta`, `mektepte`. (Confirmed: `-ta/-te` after voiceless appears ~380× in the dictionary corpus.)
- **Ablative** (from): `-dan/-den` vs `-tan/-ten` by the same split. `qaladan`, `mektepten`.
- **Dative** (to): `-ǵa/-ge` after vowels & voiced; `-qa/-ke` after voiceless. `qalaǵa`, `úyge`, `mektepke`.
- **Genitive**: `-nıń/-niń` after vowels; after consonants `-dıń/-diń` (voiced) or `-tıń/-tiń` (voiceless). `qalanıń`, `mekteptiń`.

When unsure of a case-suffix variant, pick the likely form and flag that word in the confidence note. The plural, by contrast, is safe: always `-lar/-ler`.


## 3. Word order

Default: **Subject – Object – Verb.** The finite verb closes the clause. Modifiers precede the word they modify (adjective before noun, genitive before head noun). Questions are formed with the particle `ma/me · ba/be · pa/pe` (same consonant logic) attached at the end, or with question words — not by inversion.

- RU "Я читаю книгу" → KK `Men kitap oqıyman.` (not `Men oqıyman kitap`).

Full method for carrying meaning over from Russian, with a construction table: `smysl-i-poryadok-slov.md`.

## 4. Orthography of Russian loanwords

From the orthographic dictionary (M. Dáwletov, 2020), loanword section:
- The Russian soft sign **ь** and hard sign **ъ** are **not written** in Latin Karakalpak: `съезд → syezd`, `пьеса → pyesa`, `медаль → medal`, `объект → obyekt`, `субъект → subyekt`, `павильон → pavilyon`.
- Long-established loanwords keep their **traditional Karakalpak spelling**, not the Russian one: `shay`, `shaynek`, `samawrın`, `bolıs`, `oyaz` and similar.
- Karakalpak suffixes attach to Russian loanwords following normal harmony rules, by the word's final written sound.

## 4a. Numerals (relevant for prices and quantities in ads)

From the same dictionary (§23–25):
- **Compound numerals are written as separate words:** `on bir` (11), `on bes` (15), `eki júz` (200), `toqsan bes` (95), `bir mıń` (1000). Not fused.
- **Round tens are single words:** `alpıs` (60), `jetpis` (70), `seksen` (80), `toqsan` (90).
- **Paired/approximate numerals take a hyphen:** `bes-altı` (five-six), `on-on bes` (ten-fifteen), `qırq-eliw`.
- In ad copy, write prices naturally — digits are fine (`150 000 swm`; the currency is always `swm`, never `som`/`sum`, see SKILL.md, Слой 1в), but spelled-out numerals must follow the spacing above.

## 5. Common mistakes — stop-list

Check output against every item:

1. **`ı` written as `i`** (or vice versa). Cyrillic Ы = `ı` dotless, И = `i` dotted. The most frequent alphabet error.
2. **Cyrillic letters leaking into Latin text** (`о`, `а`, `с`, `е`, `р` look identical to Latin). Re-scan character by character.
3. **`x` / `h` confusion.** `X x`=Х, `H h`=Ҳ — separate letters.
4. **`v` / `w` confusion.** `W w`=Ў is native; `V v`=В appears mainly in Russian loans.
5. **Disharmonic suffixes** — `*qala-de`, `*mektep-lar`. Always harmonize.
6. **Kazakh-style plurals.** Karakalpak plural is `-lar/-ler` only. Writing `*qustar`, `*qızdar`, `*xalıqtar`, `*mektepter` is a Kazakh import and is wrong. Correct: `quslar`, `qızlar`, `xalıqlar`, `mektepler`. (Case suffixes are different — they *do* assimilate; see §2.)
7. **Russian word order** — verb not at the end.
8. **Untranslated Russian words** sitting inside Karakalpak ad copy (скидка, акция, доставка left raw). Translate or use an accepted loan, don't leave Russian.
9. **Calqued idioms** — Russian set phrases translated word-for-word read wrong in Karakalpak.
10. **Mixed scripts in one output** — pick Latin *or* Cyrillic and stay in it.
11. **Over-formal, textbook tone in ads.** Marketing copy should sound spoken and warm, not like a school grammar.

## 6. Useful everyday & marketing vocabulary (Latin)

Reference set — verify in context, don't paste blindly.

| Russian | Karakalpak (Latin) |
|---------|--------------------|
| здравствуйте | Assalawma áleykum / Sálem |
| спасибо | Raxmet |
| скидка | Shegirme (never `arzanlatıw`, `skidka`) |
| сум (валюта) | swm (never `som`, `sum`) |
| акция | Aksiya (loan) |
| доставка | Jetkizip beriw |
| бесплатно | Biypul (never `tegin`) |
| заказать | Buyırtpa beriw |
| позвоните | Qońıraw shalıń |
| подпишитесь | Jazılıń |
| новый | Jańa |
| качество | Sapa |
| быстро | Tez |
| сегодня | Búgin |
| только сейчас | Tek házir |

When a marketing term has no settled Karakalpak equivalent, use the common loan and flag it once.
