# MarkdownAtelier

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.4.3 · **Përditësuar së fundi:** 2026-11-22

**Statusi:** i qëndrueshëm · **Offline:** i plotë

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Një punishte shkrimi në Markdown me parapamje, eksport dhe dokumente të ruajtura lokalisht.

**Drejtpërdrejt:** https://chiuta.github.io/MarkdownAtelier/

![Pamje ekrani](screenshot.en.png)

## Çfarë është

MarkdownAtelier është një redaktues Markdown në një skedar të vetëm HTML, me parapamje krah teksti, menaxher dokumentesh, kërkim/zëvendësim dhe eksport në .md, .html dhe PDF (nëpërmjet printimit). Dokumentet tuaja qëndrojnë në shfletuesin tuaj.

## Funksionet

- Redaktuesi („Editor“) dhe parapamja („Preview“), me lëvizje opsionale të sinkronizuar dhe „Modalitet përqendrimi“ („Focus mode“).
- Shiriti i formatimit (H1, H2, H3, B, I etj.), numërues fjalësh, shkronjash dhe minutash leximi, tregues „Rreshti : kolona“.
- Sintaksa: tituj, shkronja të trasha, të pjerrëta, të përshkuara, ==theksim==, kod brenda rreshtit, ~indeks i poshtëm~, ^indeks i sipërm^, lista dhe lista kontrolli, citime, tabela GFM, shënime në fund, blloqe kodi me gjuhë, ekuacione `$inline$` dhe `$$block$$` (LaTeX i shndërruar në MathML vendas), tabelë përmbajtjeje automatike `[[toc]]`, detaje të palosshme `::: details`.
- Cilësimet: tema, gjuha e ndërfaqes (English, Română, Français, Italiano, Español, Português, Deutsch, Magyar), thyerja e rreshtave, numrat e rreshtave, numërimi automatik i titujve në tabelën e përmbajtjes, tipografi e zgjuar, kode emoji (`:rocket:` bëhet 🚀), madhësia e tekstit.
- Dokumentet: „Import .md“, „＋ New document“, një listë dokumentesh me kërkim (në tituj dhe në tekst), „Backup .json“ (të gjitha dokumentet në një skedar) dhe „Restore“ (shton dokumentet nga një kopje rezervë, pa mbishkruar ato ekzistuese).
- Në nisjen e parë, pa cilësime të ruajtura, aplikacioni zgjedh temën e errët „midnight“ nëse e preferon sistemi.
- Eksporti: .md, .html i vetëmjaftueshëm, PDF (printim), „Copy HTML to clipboard“; paneli i tabelës së përmbajtjes dhe ndihma për sintaksën.
- **Eksport në Word `.docx` (2.1.0):** „↓ .docx“ në panelin Export (i përfshirë edhe në kontrollin e të dhënave personale). Ndërtohet në shfletues pa bibliotekë: një shkrues i vogël ZIP (CRC-32) + WordprocessingML i gjeneruar nga i njëjti HTML si parapamja. Ruan titujt (Heading 1-6, kështu që paneli i navigimit të Word funksionon), shkronjat e trasha/të pjerrëta/të përshkuara/theksimin/indeksin e poshtëm dhe të sipërm, kodin brenda rreshtit, lidhjet, listat me pika dhe të numëruara (të ndërthurura, çdo `ol` rinis nga 1), listat e kontrollit (☑/☐), citimet, tabelat (rreshti i kreut, drejtimi i kolonave), blloqet e kodit (shkronja me gjerësi fikse, me hije), vijat horizontale, shënimet në fund dhe blloqet e palosshme (si tekst i thjeshtë). **Kufizime:** imazhet bëhen teksti i tyre alternativ në kllapa katrore; ekuacionet shkruhen si tekst linear (`E=mc^2`, `(a)/(b)`), jo si ekuacione vendase të Word; kodi nuk ka ngjyrosje sintakse; lidhjet e brendshme (`#...`) bëhen tekst i thjeshtë; skedari nuk është i kompresuar (ZIP „stored“). **Verifikuar** me pandoc dhe LibreOffice (hapet dhe shndërrohet në PDF); **i patestuar me Microsoft Word** - duhet kontrolluar në një instalim real.
- **Tashmë ekzistues (pa ndryshim në 2.1.0):** *modaliteti i përqendrimit* (Cilësimet → „Focus mode“) dhe *historiku lokal i versioneve* (degë, diff fjalësh, bashkim me 3 drejtime; shih 2.0.0).
- **Diagrame Mermaid (2.2.0, nënbashkësi kompakte):** një bllok ```` ```mermaid ```` me `flowchart`/`graph` (TB/TD/BT/LR/RL, forma nyjesh `[ ] ( ) ([ ]) (( )) { }`, shigjeta `--> --- -.-> ==>` me etiketa, zinxhirë, cikle) ose `sequenceDiagram` (`participant`/`actor`, `->> -->> -> --> -x -)`, shënime, mesazhe te vetvetja) vizatohet lokalisht si SVG brenda faqes, duke përdorur ngjyrat e temës dhe duke u printuar saktë. Sintaksa e pambështetur (`subgraph`, `style`/`classDef`, `loop`/`alt`, `activate`, `&`, lloje të tjera diagramesh) ose tejkalimi i kufijve (60 nyje, 120 lidhje, 24 pjesëmarrës, 150 ngjarje) shfaq një mesazh të qartë me numrin e rreshtit (8 gjuhë; fr/it/es/pt/de/hu janë përkthime automatike) dhe burimi mbetet bllok kodi. Paraqitja është e jona dhe më e thjeshtë se ajo e Mermaid zyrtar; nuk është një zbatim i plotë i Mermaid.
- **PDF me printim (tashmë ekzistues):** butoni „PDF“ / Shift+P, stilet për printim; eksporti mbetet printimi i shfletuesit → „Ruaj si PDF“.
- **Të planifikuara (të pazbatuara):** lloje të tjera diagramesh Mermaid (klasash, gjendjesh, ER, gantt, byrek...), `subgraph` dhe stilizim, si dhe një *skedar PDF vendas* (një shkrues PDF i shkruar me dorë nuk ia vlen rrezikun e tipografisë më të dobët).

## Veçori të reja (1.1.0)

- **Kontroll lokal për të dhëna personale para eksportit ose kopjimit** (`FFF.pii`): te „↓ .md“, „↓ .html“, „🖨 PDF“ dhe „Copy HTML“ (dhe te Ctrl+Shift+P), aplikacioni kërkon në shfletues për adresa e-mail, numra telefoni, IBAN (mod 97), CNP (shifra e kontrollit), karta (Luhn), IP, çelësa/tokenë, adresa dhe emra (këta të fundit me besueshmëri të ulët). Nëse gjen diçka, nuk eksporton derisa të zgjidhni: „Mask the checked ones and continue“, „Continue without masking“ ose „Cancel“. **Dokumenti në redaktues nuk modifikohet**: eksportohet vetëm një kopje e maskuar. Opsioni mund të çaktivizohet nga paneli Export (preferenca ruhet).
- **„🛡 Check the document now“** (paneli Export): skanon dokumentin aktual; nëse gjen të dhëna personale, mund të krijoni një **dokument të ri** me to të maskuara (origjinali mbetet i paprekur).
- **Kërkim lokal sipas kuptimit nëpër dokumente** (`FFF.search`: BM25, normalizim i diakritikëve, forma të afërta, copëza të theksuara; pa rrjet). Zëvendëson përputhjen e thjeshtë të nënvargut, me të njëjtën ndërfaqe; nëse mungon paketa, përdoret varianti i vjetër.
- **Treguesi i privatësisë** në panelin „Documents“: dokumentet qëndrojnë në pajisje, aplikacioni nuk bën asnjë kërkesë rrjeti (CSP: `default-src 'self'`, pa `connect-src`; verifikuar në teste: 0 kërkesa). Etiketa e transparencës (shtypni versionin te „About“) ofron eksport/import/fshirje `.fff.json` me enkriptim opsional me fjalëkalim (AES-GCM, PBKDF2).
- **Aksesueshmëria:** dritaret modale tani kanë `role="dialog"`, `aria-modal` dhe një emër, dhe njoftimi (`#toast`) është një rajon `status`; axe-core: 0 shkelje (më parë paneli Export kishte një shkelje „region“).

### 1.2.2 — 2026-10-22
- Këshillat e shiritit të veglave dhe të kërkimit, etiketat e aksesueshmërisë, teksti zëvendësues i redaktuesit, ndihma për sintaksën, butonat e blloqeve të kodit dhe titulli/përshkrimi i faqes tani janë përkthyer në të gjitha gjuhët; dokumenti i mirëseardhjes i pandryshuar ndjek gjuhën e ndërfaqes.

### Kufizimet
- Zbulimi i të dhënave personale është heuristik: mund të humbasë ose të shënojë gabimisht elemente. Nuk zëvendëson kontrollin tuaj para publikimit të një teksti.
- Skanohet vetëm teksti Markdown, jo imazhet ose skedarët e bashkëngjitur nëpërmjet data-URI.
- Përkthimet e teksteve të reja në fr/it/es/pt/de/hu janë automatike dhe **nuk janë verifikuar nga folës amtarë**.

**Paketa FFF.** Nga `fff-kit` (e ngjitur në `index.html`, pa rrjet) përdoren modulet `core, label, bundle, pii, search`. Politika CSP **nuk është ndryshuar** përveç hash-eve `sha256` të skripteve brenda faqes (stili i dialogut të të dhënave personale injektohet në `<style>`, i mbuluar nga `style-src 'unsafe-inline'` që ekziston tashmë; pa host të ri).

## Udhëzuesi i përdoruesit

Shkurtoret e tastierës (shfaqen në aplikacion):

- Ctrl B shkronja të trasha, Ctrl I të pjerrëta, Ctrl K lidhje, Ctrl ` kod brenda rreshtit
- Ctrl F gjej / zëvendëso
- Ctrl S ruaj
- Ctrl E eksport
- Ctrl O dokumente
- Ctrl Alt N dokument i ri
- Tab zhvendosje (indentim)

Hapat:

1. Shkruani në panelin „Markdown source“; parapamja shfaqet anash; çelësat ✍️ Editor dhe 👁️ Preview zgjedhin panelin e shfaqur.
2. Menaxhoni dokumentet nga „Documents“ (Ctrl O): „Import .md“ ose „＋ New document“.
3. Eksportoni nga „Export“ (Ctrl E): „↓ .md“, „↓ .html“, „🖨 PDF“ (zgjidhni „Ruaj si PDF“ në dialogun e printimit) ose „⧉ Copy“.
4. Rregulloni temën, gjuhën dhe opsionet te „Settings“.
5. Për të fshirë gjithçka që ka ruajtur aplikacioni, përdorni „Delete all data“ te Cilësimet.

## Privatësia dhe rrjeti

- Dokumentet dhe cilësimet ruhen në `localStorage` (çelësat `markdownatelier.v1` dhe `markdownatelier.settings.v1`); treguesi „Saved locally“ shfaq gjendjen.
- Politika CSP nuk lejon më skripte arbitrare brenda faqes (`script-src` sipas hash-it SHA-256, pa `'unsafe-inline'`).
- Aplikacioni nuk bën asnjë kërkesë rrjeti (pa `fetch`, CDN ose skripte të jashtme). Përmban vetëm lidhje, që hapen me klikim, drejt Buy Me a Coffee dhe chiuta.github.io.
- Të dhënat nuk sinkronizohen mes pajisjeve; për kopje rezervë, eksportoni skedarët.

## Përdorimi lokal / offline

Shkarkoni `index.html` dhe hapeni në një shfletues; nuk nevojitet internet.

## Historiku / Regjistri i ndryshimeve

### 2.2.0 — 2026-10-27
- Nënbashkësia Mermaid (flowchart/graph dhe sequenceDiagram) vizatohet lokalisht si SVG, me një mesazh të qartë për sintaksën e pambështetur; teste te `tests/mermaid.test.mjs` (30 kontrolle). PDF me printim ekzistonte tashmë dhe tani është dokumentuar.

### 2.1.0 — 2026-10-27
- Eksport i ri në Word `.docx` pa bibliotekë (shkrues ZIP + WordprocessingML), i përfshirë edhe në kontrollin e të dhënave personale; teste te `tests/docx.test.mjs` (45 kontrolle; i validuar edhe me pandoc dhe LibreOffice).
- Dokumentuar: modaliteti i përqendrimit dhe historiku i versioneve ekzistojnë tashmë; Mermaid dhe një skedar PDF vendas janë shënuar si të planifikuara.
- Tekste në 8 gjuhë (fr/it/es/pt/de/hu janë automatike, të paverifikuara nga folës amtarë).

### 2.0.0 — 2026-10-26

- **Versione me degëzim** (butoni Historiku): ruani versione, krijoni degë nga teksti aktual, ndërroni degët, krahasoni çdo version me tekstin aktual (diff fjalësh) dhe rikthejeni. Bashkimi është me 3 drejtime (bazë e përbashkët, sipas rreshtave) me shënues konflikti `<<<<<<<`. Ruhet lokalisht brenda dokumentit.
- **Komente të ankoruara** te pasazhi i përzgjedhur; mbeten në dokument dhe nuk eksportohen.

### 1.2.9 — 2026-10-23

- Markdown: URL-ja e një lidhjeje (`[a](https://site/_x_/y)`) shtrembërohej nga rregullat e theksimit (`_ * ~ ^ ==` bëheshin `<em>`/`<sub>`/`<mark>` brenda `href`); etiketat hapëse të lidhjeve dhe imazheve tani mbrohen. Nuk u gjet XSS.

### 1.2.8 — 2026-10-23

- Auditimi fff-kit 1.2.0: paralajmërimi i barazisë i18n është pozitiv i rremë (çelësat plotësohen gjatë ekzekutimit); dokumentuar si përjashtim i justifikuar te `fff.config.json`. Pa ndryshim funksional.

### 1.2.6 — 2026-10-22

fff-kit 1.1.4: objektivat e prekjes dhe madhësia minimale e tekstit. Objektivat e prekjes/teksti u rregulluan në aplikacion.

### 1.2.5 — 2026-10-22

fff-kit 1.1.2: PBKDF2 me 600 000 përsëritje, mbrojtje kundër clickjacking.

### 1.2.4 — 2026-10-22
- Një H1 i vetëm për faqe: një „# Titull“ në dokument shfaqet në parapamje si H2 me të njëjtin pamje.
- Në ekrane të ngushta shiriti i formatimit thyhet në vend që të priten anash; butonat e tij janë më të mëdhenj (36 px).
- Dialogët vendas confirm() (fshirja e një dokumenti, fshirja e gjithçkaje) u zëvendësuan me një dialog të përkthyer dhe të aksesueshëm.
- Celulari: asnjë tekst nën 12 px dhe objektiva prekjeje prej të paktën 24 px (WCAG 2.5.8).

- **1.2.3 — 2026-10-22:** butonat „Replace“ dhe „All“ të shiritit të kërkimit dhe etiketa e aksesueshmërisë e përzgjedhësit të gjuhës tani janë përkthyer në të gjitha gjuhët (pa mbetje rumune).
- **1.1.0 — 2026-10-14:** kontroll lokal për të dhëna personale para eksportit/kopjimit (`FFF.pii`), „Check now“ me një dokument të ri të maskuar, kërkim lokal sipas kuptimit (`FFF.search`), tregues privatësie, etiketë transparence dhe kopje rezervë e enkriptuar (`FFF.bundle`), `role="dialog"` te dritaret; teste te `tests/fff-r8.test.mjs`.
- 1.0.0 — 2026-10-12: versioni dhe data e përditësimit të fundit shfaqen në aplikacion
- Raundi 7: `~sub~` funksionon edhe në mes të fjalëve (H~2~O, CO~2~); një dokument i ri merr automatikisht si titull kreun e parë Markdown (`# ...`) për sa kohë titulli nuk është redaktuar me dorë; kontrast më i mirë për tekstin ~~të përshkuar~~.
- Në ekrane të ngushta (360 px) shiriti i sipërm dhe shiriti i gjendjes nuk dalin më jashtë ekranit; titulli i dokumentit kalon në një rresht më vete dhe butoni i Cilësimeve është i dukshëm.
- Çelësi „Editor / Preview“ tani shfaqet në celular (ishte fshehur nga një rregull CSS i mbishkruar).
- Dokumentet: kërkim në tituj/përmbajtje, Backup .json dhe Restore (me validim dhe mesazh gabimi); temë e errët si parazgjedhje në nisjen e parë nëse e preferon sistemi; CSP `script-src` sipas hash-it në vend të `'unsafe-inline'`.
- U shtua një titull i nivelit 1 (i fshehur vizualisht) për lexuesit e ekranit; kontrolli axe-core: 0 shkelje në 1280 dhe 360 px.

## Licenca

MIT — shih skedarin LICENSE

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Përmbledhje

MarkdownAtelier është një redaktues Markdown në një skedar të vetëm me parapamje të drejtpërdrejtë, menaxher dokumentesh, gjetje/zëvendësim, ekuacione LaTeX në MathML, tabela, shënime në fund dhe eksport në .md, .html dhe PDF (nëpërmjet printimit). Dokumentet ruhen në localStorage të shfletuesit. 8 gjuhë ndërfaqeje. Pa kërkesa rrjeti.
