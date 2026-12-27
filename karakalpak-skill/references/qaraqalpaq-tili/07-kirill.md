# 07 · Kirill jazıwı

Latın (2016) ↔ kirill ótkeriw qaǵıydaları. Bul fayl `scripts/lib/translit.mjs` modulınıń qalay
isleytuǵının jazadı (`check.mjs --to-kirill`, `--to-latin`). Sabaqlıqlarda kirill kestesi joq;
derek — modul hám iyesiniń tastıyıqlawı.

### Q-07-001 · Hárip kestesi (latın → kirill)
<!-- core -->
Qaǵıyda: Kirillde: á ә, ǵ ғ, h ҳ, x х, ı ы, i и, j ж, q қ, ń ң, ó ө, u у, ú ү, w ў, y й, c ц, sh ш, ch ч, ya я, yu ю, yo ё; basqa háripler orıs háriplerindey.
<!-- /core -->
Qaǵıyda (tolıq): a а, á ә, b б, d д, e е, f ф, g г, ǵ ғ, h ҳ, x х, ı ы, i и, j ж, k к, q қ, l л, m м, n н, ń ң, o о, ó ө, p п, r р, s с, t т, u у, ú ү, v в, w ў, y й, z з, c ц, sh ш, ch ч, ya я, yu ю, yo ё.
Durıs: Qaraqalpaqstan – Қарақалпақстан, shańaraq hám ǵárezsizlik – шаңарақ ҳәм ғәрезсизлик
Derek: translit.mjs (iyesi tastıyıqlaǵan); Ana tili 5-klass, 1-bólim (2024), 53-bet (latın álipbesi); Iyesiniń dúzetiwi, 2026

### Q-07-002 · Kirill → latın: qosımsha háripler
Qaǵıyda: Kirill tekstte ushırasatuǵın basqa háripler: ё → yo, ю → yu, я → ya, щ → sh, э → e, һ → h; qazaqsha і → i, ұ → u. ъ hám ь túsirip taslanadı. і, ұ, һ qaraqalpaq kirillinde joq: translit olardı ótkeredi, al check.mjs olardı qazaq háribi dep eskertedi.
Durıs: ёлка – yolka, щётка – shyotka, ұшын – ushın
Eskertiw: translit объект → obekt beredi, al 2016 imlası boyınsha latın túri obyekt (subyekt, syezd); bunday sózlerdi qolda dúzetiń (Q-01-027).
Derek: translit.mjs (iyesi tastıyıqlaǵan); Imla qaǵıydaları (2016), §3, ańlatıw (qagiyda.com) — burınǵı «объект – obekt» mısalı 2016 boyınsha dúzetildi

### Q-07-003 · w = ў
<!-- core -->
Qaǵıyda: w kirillde hámme jerde ў; у tek u.
Durıs: аўыл, жуўап, Ўатан · Qáte: ауыл, жуап
<!-- /core -->
Durıs: taw – таў, sawıq – саўық (sóz basında da, dawıslıdan keyin de ў)
Derek: translit.mjs (iyesi tastıyıqlaǵan: аўыл, жуўап)

### Q-07-004 · Eski «у» jazıwın oqıw
Qaǵıyda: Tekstte birde-bir ў bolmasa, ol eski jazıw dep esaplanadı: dawıslıdan keyingi у → w, sóz basında dawıslı aldındaǵı у → w, qalǵan jerde у → u. Dawıssızdan keyingi eski у anıqlanbaydı.
Durıs: ауыл – awıl, уақыт – waqıt, қурбақа – qurbaqa · Kemshilik: жуап – juap (juwap emes), аудит – awdit, уя – wya (durısı uya)
Derek: translit.mjs (iyesi tastıyıqlaǵan); uya, uyat jazılıwı: Ana tili 5-klass, 2-bólim (2024), 28-bet

### Q-07-005 · «Jańa jazıw» belgisi pútkil tekstke
Qaǵıyda: Tekstte keminde bir ў yamasa Ў bolsa, pútkil tekst jańa jazıw dep esaplanadı hám ondaǵı barlıq у → u. Eski hám jańa jazıw aralas tekstte eski «у» qáte oqıladı.
Durıs: аўыл ҳәм аудит – awıl hám audit · Kemshilik: аўыл ҳәм ауыл – awıl hám auıl
Derek: translit.mjs (iyesi tastıyıqlaǵan)

### Q-07-006 · Úlken Í = Ы
<!-- core -->
Qaǵıyda: ı-nıń bas háribi Í (I emes): Í ↔ Ы, I ↔ И.
Durıs: Ídıs – Ыдыс, QALÍŃ – ҚАЛЫҢ
<!-- /core -->
Qaǵıyda (tolıq): Programmada ı.toUpperCase() «I» beredi — bul qáte, Í kerek. Túrk İ → I → И.
Durıs: Íqlas – Ықлас, İsh – Иш
Derek: translit.mjs (iyesi tastıyıqlaǵan); Ana tili 5-klass, 1-bólim (2024), 52–53-bet (Íqlas, Íı)

### Q-07-007 · Sóz basındaǵı e: е yamasa э
Qaǵıyda: Sóz basındaǵı e ádette е bolıp jazıladı. Tek kirme sózlerdiń dizimindegi túbirler э menen jazıladı: ekonom-, energ-, ekran, element, elektr, effekt, eksport, ekspert, etap, ekolog-, emocia, emociya, era, etika, evolyuc-, ekskursiya, ekzamen, efir.
Durıs: eki – еки, erte – ерте, etik – етик, ekonomika – экономика, energiya – энергия, era – эра
Derek: translit.mjs (iyesi tastıyıqlaǵan, E_ROOTS dizimi)

### Q-07-008 · Digraflar
Qaǵıyda: Latındaǵı sh, ch, ya, yu, yo hámme waqıt bir kirill háribine ótedi: ш, ч, я, ю, ё. Sonlıqtan s+h hám y+a qatarın bólek jazıwǵa bolmaydı.
Durıs: shay – шай, chempion – чемпион, ayaq – аяқ, yupqa – юпқа, yosh – ёш
Derek: translit.mjs (iyesi tastıyıqlaǵan)

### Q-07-009 · Bas hárip saqlanadı
Qaǵıyda: Sózdiń birinshi háribi bas bolsa, ótkerilgen sózdiń de birinshi háribi bas boladı; sóz tolıq bas háriplerden bolsa, nátiyje de tolıq bas hárip. Aralas háripli sózde (TexnoPOS) tek birinshi hárip bas qaladı.
Durıs: Shımbay – Шымбай, ÚY – ҮЙ, SHAHAR – ШАҲАР · Kemshilik: TexnoPOS → Технопос
Derek: translit.mjs (iyesi tastıyıqlaǵan)

### Q-07-010 · Aralas tekst: brend atları latınsha qaladı
Qaǵıyda: Kirill tekstte brend hám programma atları latınsha qaladı: check.mjs kirill tekstti tekseregende latın sózlerge tiymeydi. Skript tekstti kóbirek qollanılǵan álipbe boyınsha tekseredi; ekinshi álipbedegi sózlerde basqa til sózleri hám háripleri izlenedi, biraq olar ózgertilmeydi. Al --to-kirill latın sózlerdiń bárin kirillge ótkeredi, sonlıqtan brendlerdi qolda qaytarıń.
Durıs: Аўыл TexnoPOS ушын, Telegram, Instagram · Qáte: Технопос, Телеграм
Derek: translit.mjs hám check.mjs (iyesi tastıyıqlaǵan); Iyesiniń dúzetiwi, 2026 (brend atları ózgermeydi)

### Q-07-011 · Ótkeriwdiń kemshilikleri
Qaǵıyda: Kirill → latın → kirill tolıq qaytpaydı: ъ, ь joǵaladı; щ → ш; і → и; ұ → у; һ → ҳ; dizimde joq sózdiń basındaǵı э → е. Latın → kirill → latın tekstte w bolmasa, dawıslıdan keyingi u yamasa sóz basında dawıslı aldındaǵı u (audio, uya) w bolıp qaytadı.
Durıs: объект → obekt → обект (2016 imlası: obyekt, Q-01-027), щётка → shyotka → шётка, Uyaǵa → Уяға → Wyaǵa (qáte)
Derek: translit.mjs (iyesi tastıyıqlaǵan)

### Q-07-012 · Kirillde jazıw tártibi
<!-- core -->
Qaǵıyda: Kirillde jazıw: aldın latında jaz, check.mjs penen tekser, --to-kirill menen ótker; brend atların latınsha qaldır (TexnoPOS, Telegram).
<!-- /core -->
Durıs: check.mjs "Awıl ushın" → durıs; check.mjs --to-kirill "Awıl ushın" → Аўыл ушын
Derek: translit.mjs hám check.mjs (iyesi tastıyıqlaǵan)
