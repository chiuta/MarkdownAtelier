# MarkdownAtelier

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya:** 2.4.3 · **Soñki yañartma:** 2026-11-22

**Vaziyet:** sabit · **Oflayn:** tam

Arayüz tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Ögden körüv, ihraç etüv ve yerli olaraq saqlanğan vesiqalar ile Markdown yazuv atölyesi.

**Canlı:** https://chiuta.github.io/MarkdownAtelier/

![Screenshot](screenshot.en.png)

## Bu nedir

MarkdownAtelier — yan-yanında ögden körüvi, vesiqa idarecisi, qıdırıv/almaştırıv ve .md, .html ile PDF'ke (basma vasıtasınen) ihraç etüvi olğan, bir HTML dosyasındaki Markdown redaktoridir. Vesiqalarıñız brauzeriñizde qala.

## İmkânlar

- Redaktor ("Editor") ve ögden körüv ("Preview"); istege köre bir zamanda aylandıruv ve "Focus mode".
- Biçimlendirüv çubuğı (H1, H2, H3, B, I ve ilâh.), söz, işaret ve oquv daqiqası sayğıcı, "Satır : sütun" kösterici.
- Sintaksis: serlevalar, qalın, kursiv, çizilgen, ==ayırıv==, satır içindeki kod, ~alt indeks~, ^üst indeks^, cedveller ve teşkerüv cedvelleri, nakıller, GFM cedvelleri, haşiye notları, til kösterilgen kod blokları, `$inline$` ve `$$block$$` denkleşmeleri (yerli MathML'ge çevrilgen LaTeX), ög-oto mündericeler tablosı `[[toc]]`, açılıp-qapanğan tafsilâtlar `::: details`.
- Ayarlar: tema, arayüz tili (English, Română, Français, Italiano, Español, Português, Deutsch, Magyar), satır köçürüv, satır numaraları, mündericeler tablosında serlevalarnıñ oto-numaralanuvı, aqıllı tipografiya, emoji kodları (`:rocket:` 🚀 ola), yazı ölçüsi.
- Vesiqalar: "Import .md", "＋ New document", qıdırıvlı vesiqa cedveli (serlevalarda ve metinde), "Backup .json" (bütün vesiqalar bir dosyada) ve "Restore" (zapas nusxadaki vesiqalarnı bar olğanlarnıñ üstüne yazmadan qoşa).
- İlk çalıştıruvda, saqlanğan ayarlar olmasa, sistema tercih etse, uygulama qara "midnight" temasını saylay.
- İhraç: .md, öz-başına yetken .html, PDF (basma), "Copy HTML to clipboard"; mündericeler tablosı paneli ve sintaksis yardımı.
- **Word `.docx` ihraçı (2.1.0):** İhraç panelinde "↓ .docx" (şahsiy malümat teşkerüvine de kire). Brauzerde kitaphanesiz yapıla: kiçik ZIP yazıcı (CRC-32) + ögden körüv ile aynı HTML'den olıştırılğan WordprocessingML. Şunı saqlay: serlevalar (Heading 1-6, boylece Word'nıñ yürüv paneli çalışa), qalın/kursiv/çizilgen/ayırıv/alt ve üst indeks, satır içindeki kod, baylanışlar, işaretli ve numaralı cedveller (içme-iç, er `ol` 1'den yañıdan başlay), teşkerüv cedvelleri (☑/☐), nakıller, cedveller (serleva satırı, sütun tizlevi), kod blokları (monoeniş, kölgeli), yatay çızıqlar, haşiye notları ve açılıp-qapanğan bloklar (oddiy metin olaraq). **Sınırlar:** resimler kvadrat ayraçlardaki alternativ metinine çevrile; denkleşmeler yerli Word denkleşmeleri degil, çızıqlı metin olaraq yazıla (`E=mc^2`, `(a)/(b)`); kodnıñ sintaksisi boyalanmay; içki baylanışlar (`#...`) oddiy metinge çevrile; dosya sıqıştırılmay (ZIP "stored"). pandoc ve LibreOffice ile **teşkerildi** (açıla ve PDF'ke çevrile); **Microsoft Word ile sınalmadı** — hakiqiy qurulışta teşkerilmeli.
- **Ögünden bar (2.1.0'da deñişiklik yoq):** *diqqat rejimi* (Ayarlar → "Focus mode") ve *yerli versiya tarihı* (daller, söz farqı, 3 taraflı birleştirüv; 2.0.0'ğa baqıñız).
- **Mermaid diagrammaları (2.2.0, ıxcam alt cümle):** `flowchart`/`graph` (TB/TD/BT/LR/RL, düyün şekilleri `[ ] ( ) ([ ]) (( )) { }`, yaftalı oqlar `--> --- -.-> ==>`, zincirler, devirler) yaki `sequenceDiagram` (`participant`/`actor`, `->> -->> -> --> -x -)`, notlar, öz-özüne mesajlar) olğan ```` ```mermaid ```` bloku, tema renkleri qullanıla ve doğru basıla olaraq yerli satır içindeki SVG kibi çizile. Desteklenmegen sintaksis (`subgraph`, `style`/`classDef`, `loop`/`alt`, `activate`, `&`, diger diagramma türleri) yaki sınırlarnıñ aşılması (60 düyün, 120 baylanış, 24 iştirakçi, 150 vaqia) satır numerasınen añlaşıqlı mesaj köstere (8 til; fr/it/es/pt/de/hu avtomatik tercümelerdir) ve menba kod bloku olaraq qala. Yerleştirüv bizimdir ve resmiy Mermaid'inkinden añlayışlıdır; tam Mermaid tatbiqı degildir.
- **Basma vasıtasınen PDF (ögünden bar):** "PDF" tuğmesi / Shift+P, basma stil cedveli; ihraç brauzerniñ basuv → "PDF olaraq saqla" olaraq qala.
- **Planlaştırılğan (yapılmadı):** diger Mermaid diagramma türleri (sınıf, vaziyet, ER, gantt, pirog...), `subgraph` ve stilizasiya, ve *yerli PDF dosyası* (qol ile yazılğan PDF yazıcısı, qıyın tipografiya hatarına degmey).

## Yañı imkânlar (1.1.0)

- **İhraç yahut köçürüv aldından şahsiy malümat içün yerli teşkerüv** (`FFF.pii`): "↓ .md", "↓ .html", "🖨 PDF" ve "Copy HTML" üzerinde (ve Ctrl+Shift+P ile) uygulama brauzerde e-postalarnı, telefon numaralarını, IBAN'larnı (mod 97), CNP'lerni (teşkerüv rakamı), kartlarnı (Luhn), IP'lerni, açqıçlarnı/tokenlerni, adreslerni ve adlarnı (soñkisi aşağı ışanç ile) qıdıra. Bir şey tapsa, siz saylağanğa qadar ihraç etmey: "Mask the checked ones and continue", "Continue without masking" yaki "Cancel". **Redaktordaki vesiqa deñiştirilmey**: yalıñız maskelengen nusxa ihraç etile. Variant İhraç panelinden ayırıla bile (tercih saqlana).
- **"🛡 Check the document now"** (İhraç paneli): cari vesiqanı taramalay; şahsiy malümat tapsa, onıñ maskelengen alınından **yañı vesiqa** yaratıp olasıñız (asıl nusxa qozğalmay qala).
- **Vesiqalar arasında yerli manağa esaslı qıdıruv** (`FFF.search`: BM25, diakritik normalizasiyası, yaqın şekiller, ayırılğan parçalar; şebeke yoq). Aynı arayüz ile oddiy alt satır eşleşüvniñ yerine keçe; kit olmasa, eski variant qullanıla.
- "Documents" panelinde **mahremlik kösterici**: vesiqalar cihazda qala, uygulama şebeke talaplarını yapmay (CSP: `default-src 'self'`, `connect-src` yoq; sınavlarda teşkerildi: 0 talap). Açıqlıq yaftası ("About" içinde versiyağa basıñız) istege köre parol şifrelemesi ile (AES-GCM, PBKDF2) `.fff.json` ihraç/ithal/silüvni teklif ete.
- **Qullanışlılıq:** modal pencereler endi `role="dialog"`, `aria-modal` ve adğa saip, bildirüv (`#toast`) ise `status` bölgesidir; axe-core: 0 qaide bozuvı (evelce İhraç panelinde bir "region" qaide bozuvı bar edi).

### 1.2.2 — 2026-10-22
- Alet çubuğı ve qıdıruv ipuçları, qullanışlılıq yaftaları, redaktor yer tutqucı, sintaksis yardımı, kod blok tuğmeleri ve saife serlevası/tarifi endi bütün tillerge tercüme etilgen; deñiştirilmegen qarşılama vesiqası arayüz tilini taqip ete.

### Sınırlar
- Şahsiy malümatnı añıqlav evristikdir: unsurlarnı qaçırıp yaki yañlış belgilep bile. Metinni neşir etüv aldından öz teşkerüviñizniñ yerini tutmay.
- Yalıñız Markdown metini taralana, resimler yaki data-URI ile qoşulğan dosyalar taralanmay.
- Yañı metinlerniñ fr/it/es/pt/de/hu tercümeleri avtomatikdir ve **ana tilinde söyleşkenler tarafından teşkerilmegen**.

**FFF kit.** `fff-kit`'ten (`index.html` içine yapıştırılğan, şebeke yoq) `core, label, bundle, pii, search` modulleri qullanıla. CSP siyaseti satır içindeki skriptlerniñ `sha256` hashlerinden ğayrı **deñiştirilmedi** (şahsiy malümat dialogınıñ stili bar olğan `style-src 'unsafe-inline'` içine kirgen `<style>` içine qoşula; yañı host yoq).

## Qullanıcı rehberi

Klavye qısqa yolları (uygulamada kösterile):

- Ctrl B qalın, Ctrl I kursiv, Ctrl K baylanış, Ctrl ` satır içindeki kod
- Ctrl F qıdır / almaştır
- Ctrl S saqla
- Ctrl E ihraç et
- Ctrl O vesiqalar
- Ctrl Alt N yañı vesiqa
- Tab çekinti

Adımlar:

1. "Markdown source" panelinde yazıñız; ögden körüv yanında peyda ola; ✍️ Editor ve 👁️ Preview tuğmeleri kösterilgen panelni saylay.
2. Vesiqalarnı "Documents" (Ctrl O) vasıtasınen idare etiñiz: "Import .md" yaki "＋ New document".
3. "Export" (Ctrl E) vasıtasınen ihraç etiñiz: "↓ .md", "↓ .html", "🖨 PDF" (basuv dialogında "PDF olaraq saqla" saylañız) yaki "⧉ Copy".
4. Tema, til ve variantlarnı "Settings" içinde sazlañız.
5. Uygulama saqlağan er şeyni silmek içün, Ayarlardaki "Delete all data" qullanıñız.

## Mahremlik ve şebeke

- Vesiqalar ve ayarlar `localStorage` içinde saqlana (`markdownatelier.v1` ve `markdownatelier.settings.v1` açqıçları); "Saved locally" kösterici vaziyetni köstere.
- CSP siyaseti endi keyfiy satır içindeki skriptlerge izin bermey (`script-src` SHA-256 hash boyunca, `'unsafe-inline'` yoq).
- Uygulama şebeke talaplarını yapmay (`fetch`, CDN yaki hariciy skriptler yoq). Içinde yalıñız basılğanda açılğan, Buy Me a Coffee ve chiuta.github.io'ya baylanışlar bar.
- Malümat cihazlar arasında sinhronlaştırılmay; zapas nusxa içün dosyalarnı ihraç etiñiz.

## Yerli / oflayn qullanuv

`index.html` dosyasını indiriñiz ve brauzerde açıñız; internet kerekmey.

## Tarih / Deñişiklikler jurnalı

### 2.2.0 — 2026-10-27
- Mermaid alt cümlesi (flowchart/graph ve sequenceDiagram) yerli olaraq SVG kibi çizile; desteklenmegen sintaksis içün añlaşıqlı mesaj bere; sınavlar `tests/mermaid.test.mjs` içinde (30 teşkerüv). Basma vasıtasınen PDF ögünden bar edi ve endi vesiqalaştırıldı.

### 2.1.0 — 2026-10-27
- Kitaphanesiz yañı Word `.docx` ihraçı (ZIP yazıcı + WordprocessingML), şahsiy malümat teşkerüvine de kire; sınavlar `tests/docx.test.mjs` içinde (45 teşkerüv; pandoc ve LibreOffice ile de teşkerildi).
- Vesiqalaştırıldı: diqqat rejimi ve versiya tarihı ögünden bar; Mermaid ve yerli PDF dosyası planlaştırılğan olaraq belgilendi.
- 8 tilde metinler (fr/it/es/pt/de/hu avtomatikdir, ana tilinde söyleşkenler tarafından teşkerilmegen).

### 2.0.0 — 2026-10-26

- **Dallanğan versiyalar** (History tuğmesi): versiyalarnı saqlañız, cari metinden dal açıñız, dallar arasında keçiñiz, er hangi versiyanı cari metin ile qıyaslañız (söz farqı) ve tiklengiz. Birleştirüv 3 taraflıdır (umumiy esas, satır esaslı) ve `<<<<<<<` qarşılıq belgileri ile. Vesiqa içinde yerli olaraq saqlana.
- Ayırılğan parçağa **bağlanğan şerhler**; vesiqada qala ve ihraç etilmey.

### 1.2.9 — 2026-10-23

- Markdown: baylanışnıñ URL'si (`[a](https://site/_x_/y)`) ayırıv qaideleri tarafından bozula edi (`_ * ~ ^ ==` `href` içinde `<em>`/`<sub>`/`<mark>` ola edi); baylanışlarnıñ ve resimlerniñ açuv tegleri endi qorçalana. XSS tapılmadı.

### 1.2.8 — 2026-10-23

- fff-kit 1.2.0 audit: i18n deñlik haqqındaki tenbi yañlış musbettir (açqıçlar çalışuv vaqtında tamamlana); `fff.config.json` içinde esaslı istisna olaraq vesiqalaştırıldı. Funksional deñişiklik yoq.

### 1.2.6 — 2026-10-22

fff-kit 1.1.4: tokunuv maqsetleri ve eñ az yazı ölçüsi. Uygulamada tokunuv maqsetleri/yazı tüzetildi.

### 1.2.5 — 2026-10-22

fff-kit 1.1.2: 600.000 tekrarlı PBKDF2, clickjacking'ge qarşı qorçalav.

### 1.2.4 — 2026-10-22
- Saife başına bir H1: vesiqadaki "# Title" ögden körüvde aynı körünişli H2 olaraq kösterile.
- Dar ekranlarda biçimlendirüv çubuğı yandan kesilmek yerine alt satırğa aşa; tuğmeleri büyükteri (36 px).
- Yerli confirm() dialogları (vesiqanı silüv, er şeyni silüv) tercüme etilgen qullanışlı dialog ile almaştırıldı.
- Mobil: 12 px'ten aşağı yazı yoq ve tokunuv maqsetleri eñ az 24 px (WCAG 2.5.8).

- **1.2.3 — 2026-10-22:** qıdıruv çubuğınıñ "Replace" ve "All" tuğmeleri ile til saylağıcınıñ qullanışlılıq yaftası endi bütün tillerge tercüme etilgen (romen qalıqları yoq).
- **1.1.0 — 2026-10-14:** ihraç/köçürüv aldından şahsiy malümat içün yerli teşkerüv (`FFF.pii`), yañı maskelengen vesiqalı "Check now", yerli manağa esaslı qıdıruv (`FFF.search`), mahremlik kösterici, açıqlıq yaftası ve şifrelengen zapas nusxa (`FFF.bundle`), pencerelerde `role="dialog"`; sınavlar `tests/fff-r8.test.mjs` içinde.
- 1.0.0 — 2026-10-12: versiya ve soñki yañartma tarihı uygulamada kösterile
- 7-nci devir: `~sub~` sözlerniñ ortasında da çalışa (H~2~O, CO~2~); yañı vesiqa, serleva qol ile deñiştirilmegen müddetçe, ilk Markdown serlevasınıñ (`# ...`) serlevasını avtomatik ala; ~~çizilgen~~ metin içün yahşı qarşılıq.
- Dar ekranlarda (360 px) üst çubuq ve vaziyet çubuğı endi ekrandan çıqmay; vesiqa serlevası ayrı satırğa keçe ve Settings tuğmesi körüne.
- "Editor / Preview" almaştırıcısı endi mobilde peyda ola (üstüne yazılğan CSS qaidesi tarafından gizlenip edi).
- Vesiqalar: serlevalarda/mündericede qıdıruv, Backup .json ve Restore (teşkerüv ve hata mesajı ile); sistema tercih etse, ilk çalıştıruvda ög-oto qara tema; `'unsafe-inline'` yerine hash boyunca CSP `script-src`.
- Ekran oquvcıları içün birinci daraja serleva (körünmey) qoşuldı; axe-core teşkerüvi: 1280 ve 360 px'te 0 qaide bozuvı.

## Lisenziya

MIT — LICENSE dosyasına baqıñız

## Müellif

Alexio — Alexandru-Ionuț Chiuță, bağlantı: alexio@trom.tf

## İngilizce hulâsa

MarkdownAtelier — canlı ögden körüvi, vesiqa idarecisi, qıdırıv/almaştırıv, LaTeX'ten MathML'ge denkleşmeler, cedveller, haşiye notları ve .md, .html ile PDF'ke (basma vasıtasınen) ihraç etüvi olğan bir dosyalı Markdown redaktoridir. Vesiqalar brauzerniñ localStorage'ında saqlana. 8 arayüz tili. Şebeke talapları yoq.
