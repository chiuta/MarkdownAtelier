# MarkdownAtelier

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 2.4.3 · **Ultimo nevipe:** 2026-11-22

**Statuso:** stabilo · **Offline:** sasto

Čhibe le interfačako: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Jekh atelieri vaš te čhinas Markdown, kaj si dikhipen angloj, eksporto thaj dokumentura čhidine pe lokalo.

**Online:** https://chiuta.github.io/MarkdownAtelier/

![Screenshot](screenshot.en.png)

## So si

MarkdownAtelier si jekh editori Markdown ande jekh HTML file, e dikhipnasa paše-paše, jekh menadžeri le dokumenturenqo, rodipen/čhivipen thaj eksporto andê .md, .html thaj PDF (ando printo). Tire dokumentura ačhon ande tiro browseri.

## Čhandipnaja

- Editori ("Editor") thaj angloj dikhipen ("Preview"), e sinkronizime čhandipnaja te kames, thaj "Focus mode".
- Bara le formatuimasqi (H1, H2, H3, B, I thaj aver), numeratori le lafenqo, le semnenqo thaj le minutenqo le čhindipnaske, indikatori "Rindo : kolona".
- Sintaksa: kapitola, čhoro, kursivo, čhindo, ==sikavdo==, kodo ande rindo, ~tele~, ^opre^, listi thaj listi le butjenqe, citatura, tabeli GFM, nota tele, blokurja kodoski e čhibasa, ekvacii `$inline$` thaj `$$block$$` (LaTeX paruvdino ando nativo MathML), automatiko tabla le temenqi `[[toc]]`, blokurja či phandle `::: details`.
- Setaripe: tema, čhib le interfačaki (English, Română, Français, Italiano, Español, Português, Deutsch, Magyar), phirdipen le rindenqo, numerime le rindenqe, automatiko numerime le kapitolenqo ande tabla le temenqi, inteligento tipografia, kodura emoji (`:rocket:` paruvel ando 🚀), baripen le čhandipnaske.
- Dokumentura: "Import .md", "＋ New document", lista le dokumenturenqi e rodipnaja (ande anav thaj ando čhandipen), "Backup .json" (sa le dokumentura ande jekh file) thaj "Restore" (čhivel le dokumentura andal i backup, bi te čhinel opre kolen save si).
- Ande erti punro, bi setaripen čhidine, i aplikacia lel i tuti tema "midnight", te kerel o sistemo kodo.
- Eksporto: .md, .html pes-sasto, PDF (printo), "Copy HTML to clipboard"; panelo le tablako le temenqo thaj ajutori le sintaksaki.
- **Eksporto Word `.docx` (2.1.0):** "↓ .docx" ando panelo Export (si ande kontrolo le personalone datenqo). Kerdo ando browseri bi biblioteka: jekh cikno ZIP-čhindo (CRC-32) + WordprocessingML kerdo andal o čhačo HTML sar o angloj dikhipen. Čhal o kapitola (Heading 1-6, sar o panelo le navigaciako le Word kerel buti), čhoro/kursivo/čhindo/sikavdo/tele thaj opre, kodo ande rindo, linkuri, listi e punktenqe thaj numerime (ande jekh-avre, sakova `ol` modal katar 1), listi le butjenqe (☑/☐), citatura, tabeli (rind le kapitolako, čhandipen le kolonenqo), blokurja kodoski (monospace, kalavdi), orizontali linii, nota tele thaj blokurja či phandle (sar sasto čhandipen). **Limiti:** o fotografie paruvon o alternativo čhandipen ande čhorre parentezi; i ekvacii si čhindi sar lineari čhandipen (`E=mc^2`, `(a)/(b)`), na sar nativo ekvacii Word; o kodo ni si e kolorenqa le sintaksaki; o ando-linkuri (`#...`) paruvon sasto čhandipen; o file ni si kompresime (ZIP "stored"). **Kontrolime** e pandoc thaj LibreOffice (phiralo thaj paruvel ando PDF); **ni kontrolime ando Microsoft Word** — te dikhel pes pe jekh čačuni instalacia.
- **Zi akana si (bi nevipe ande 2.1.0):** *focus mode* (Setaripe → "Focus mode") thaj *lokali istoria le versienqi* (brancuri, diferenca pe lafa, 3-rromani spojipen; dik 2.0.0).
- **Diagrami Mermaid (2.2.0, cikno subset):** jekh bloko ```` ```mermaid ```` e `flowchart`/`graph` (TB/TD/BT/LR/RL, formi le nodenqe `[ ] ( ) ([ ]) (( )) { }`, rostalja `--> --- -.-> ==>` e etikečenqa, čhandle, ciklurja) vaj `sequenceDiagram` (`participant`/`actor`, `->> -->> -> --> -x -)`, notiče, mesaje pe peste) si čhindo lokalo sar SVG ande rindo, e kolorura le temaqe thaj printil čhačes. Sintaksa kaj ni si čhidini (`subgraph`, `style`/`classDef`, `loop`/`alt`, `activate`, `&`, avre tipuri diagramenqe) vaj te nakhel o limiti (60 noduri, 120 linkuri, 24 participantura, 150 evenimenturi) sikavel jekh sasto mesajo e numero le rindoski (8 čhibi; fr/it/es/pt/de/hu si automatiko pherdipena), thaj o sursa ačhel bloko kodoski. O čhivipen si amaro thaj maj sasto sar o oficialo Mermaid; ni si sasti implementacia Mermaid.
- **PDF prin printo (zi akana si):** buton "PDF" / Shift+P, stilo le printosqo; o eksporto ačhel o printo le browserosqo → "Save as PDF".
- **Planuime (ni kerdo):** avre tipuri diagramenqe Mermaid (class, state, ER, gantt, pie...), `subgraph` thaj stilo, thaj jekh *nativo PDF file* (jekh PDF-čhindo kerdo vasteça ni si phares te čhal maj buči tipografia).

## Neve funkcii (1.1.0)

- **Lokali kontrolo le personalone datenqi angloj eksporto vaj kopiaripe** (`FFF.pii`): pe "↓ .md", "↓ .html", "🖨 PDF" thaj "Copy HTML" (thaj pe Ctrl+Shift+P), i aplikacia rodel ando browseri e-mailuri, numere le telefonoske, IBAN (mod 97), CNP (kontrolo cifra), kartura (Luhn), IP, čavi/tokenura, adresi thaj nava (le palune e tikni siguranca). Te arakhel nesavo, ni eksportil zi kaj ni čhines: "Mask the checked ones and continue", "Continue without masking" vaj "Cancel". **O dokumento ando editori ni paruvel**: eksportil pes samo jekh kopia le maskosqi. O opcia šaj te phandel pes andal o panelo Export (o setaripe ačhel).
- **"🛡 Check the document now"** (panelo Export): dikhel o akanutno dokumento; te arakhel personale datenqi, šaj te kes **jekh neve dokumento** e maskosa (o originalo ačhel bi čhuvipe).
- **Lokali rodipen pe mačhipen ando dokumentura** (`FFF.search`: BM25, normalizipe le diakritikonqo, maj paše formi, sikavde buči le čhandipnaske; bi mreža). Čhivel jekh čhačo rodipen le substringosqo e jekh interfača; te naj o kit, kerel pes buti o purano.
- **Indikatori le privatosqo** ando panelo "Documents": o dokumentura ačhon pe aparato, i aplikacia ni kerel čhande kereste ando mreža (CSP: `default-src 'self'`, bi `connect-src`; kontrolime ande testuri: 0 kereste). O etiketa le transparencaki (čhiv pe versia andar "About") del eksporto/import/čhinipen `.fff.json` e opcionalo šifripe e parola (AES-GCM, PBKDF2).
- **Dostupnost:** o prozori modali akana si `role="dialog"`, `aria-modal` thaj anav, thaj o anunco (`#toast`) si regiuni `status`; axe-core: 0 violacii (angloj, o panelo Export sas jekh violacia "region").

### 1.2.2 — 2026-10-22
- Tooltipuri le baren thaj le rodipnaske, etiketi le dostupnostiske, tekst ando editori, ajutori le sintaksaki, buttonurja le blokurenqe kodoske thaj o titlo/čhandipen le paginaki akana si čhibardine ande sa o čhibi; o dokumento le bun-ana bi paruvipe phirel pala i čhib le interfačaki.

### Limiti
- O arakhipen le personalone datenqo si heuristiko: šaj te na dikhel vaj te sikavel čhorres nesave butja. Ni čhivel pes ando than le tire kontrolosqo angloj te pharavkeres jekh čhandipen.
- Dikhel pes samo o čhandipen Markdown, na o fotografie vaj file čhivde prin data-URI.
- O čhibardipena le neve čhandipnaskere pe fr/it/es/pt/de/hu si automatiko thaj **ni kontrolime e čhibalendar**.

**FFF kit.** Andal `fff-kit` (čhivdo ando `index.html`, bi mreža) si kerde buti o moduli `core, label, bundle, pii, search`. I politika CSP **ni paruvdini** čhi pe hashurja `sha256` le inline skriptenqe (o stilo le dialogosqo le personalone datenqo čhivel pes ando `<style>`, čhidino andal o `style-src 'unsafe-inline'` kaj si zi akana; ni nevo host).

## Ghid le userosqo

Šortkatura le klavaturaqe (sikavde ande aplikacia):

- Ctrl B čhoro, Ctrl I kursivo, Ctrl K link, Ctrl ` kodo ande rindo
- Ctrl F rod / paruv
- Ctrl S čhiv
- Ctrl E eksporto
- Ctrl O dokumentura
- Ctrl Alt N neve dokumento
- Tab indentaripe

Pasi:

1. Čhin ando panelo "Markdown source"; o angloj dikhipen avel paše; o butonja ✍️ Editor thaj 👁️ Preview alosaren save panelo te sikavel pes.
2. Rig o dokumentura andal "Documents" (Ctrl O): "Import .md" vaj "＋ New document".
3. Eksportil andal "Export" (Ctrl E): "↓ .md", "↓ .html", "🖨 PDF" (alos "Save as PDF" ando prozori le printosqo) vaj "⧉ Copy".
4. Setaril i tema, i čhib thaj o opcii ande "Settings".
5. Te čhines sa so čhidilas i aplikacia, čhiv "Delete all data" ande Settings.

## Privatosti thaj mreža

- O dokumentura thaj o setaripe ačhon ande `localStorage` (čavi `markdownatelier.v1` thaj `markdownatelier.settings.v1`); indikatori "Saved locally" sikavel o statuso.
- I politika CSP ni mukhel maj sa skriptenqe inline (`script-src` pala hash SHA-256, bi `'unsafe-inline'`).
- I aplikacia ni kerel čhande kereste ando mreža (bi `fetch`, CDN vaj eksterne skripturja). Si ande late samo linkuri, phirade pe klik, pe Buy Me a Coffee thaj chiuta.github.io.
- O datenqi ni sinkronizin pes maškar aparaturja; vaš backup, eksportil o file.

## Lokali / offline kerdipen

Tradel `index.html` thaj phirol les ando browseri; ni trubul internet.

## Istoria / Lista le paruvipnenqi

### 2.2.0 — 2026-10-27
- Subset Mermaid (flowchart/graph thaj sequenceDiagram) čhindo lokalo sar SVG, e sasto mesajo vaš sintaksa kaj ni čhidini; testuri ande `tests/mermaid.test.mjs` (30 kontrolurja). PDF prin printo sas zi akana thaj akana si dokumentime.

### 2.1.0 — 2026-10-27
- Neve eksporto ando Word `.docx` bi biblioteka (ZIP-čhindo + WordprocessingML), čhidino ando kontrolo le personalone datenqo; testuri ande `tests/docx.test.mjs` (45 kontrolurja; kontrolime thaj e pandoc thaj LibreOffice).
- Dokumentime: focus mode thaj istoria le versienqi si zi akana; Mermaid thaj nativo PDF file si čhinde sar planuime.
- Čhandipena ande 8 čhibi (fr/it/es/pt/de/hu si automatike, ni kontrolime e čhibalendar).

### 2.0.0 — 2026-10-26

- **Versii e brancurja** (buton History): čhiv versii, kerel branč andar o akanutno čhandipen, paruvel o brancuri, keres paluno sa versia e akanutno čhandipen (diferenca pe lafa) thaj čhiv palpale. O spojipen si e trin rig (komuno bazo, pe rinde) e markerurja le konfliktosqe `<<<<<<<`. Čhidino lokalo ando dokumento.
- **Komentarurja phandle** pe o alosardo kotor; ačhon ando dokumento thaj ni eksportin pes.

### 1.2.9 — 2026-10-23

- Markdown: o URL le linkosqo (`[a](https://site/_x_/y)`) sas xarabime le regulenqe le sikavdipnaske (`_ * ~ ^ ==` paruvon ando `<em>`/`<sub>`/`<mark>` andro `href`); o taguri le putardipnaske le linkenqe thaj le fotografienqe akana si arakhde. Ni arakhlas XSS.

### 1.2.8 — 2026-10-23

- Audito fff-kit 1.2.0: o avertisment le i18n-paritetosqo si falso pozitivo (o čavi pherdon pes ando kerdipen); dokumentime sar čhačo exceptia ando `fff.config.json`. Bi funkcionalo paruvipe.

### 1.2.6 — 2026-10-22

fff-kit 1.1.4: tintele le atingipnaske thaj minimo baripen le čhandipnaske. Tintele/čhandipen paruvde ande aplikacia.

### 1.2.5 — 2026-10-22

fff-kit 1.1.2: PBKDF2 e 600.000 iteracii, arakhipen anglal clickjacking.

### 1.2.4 — 2026-10-22
- Jekh H1 pe pagina: "# Title" ando dokumento sikavel pes ando angloj dikhipen sar H2 e čhačo dikhipen.
- Pe čhandle ekranurja i bara le formatuimasqi phirdel pe aver rind, na čhindol pe rig; o butonja si maj bare (36 px).
- O nativo dialogurja confirm() (čhinipen dokumentosqo, čhinipen sa) si paruvde e jekh čhibardino dostupno dialogo.
- Mobil: bi čhandipen tele 12 px thaj tintele le atingipnaske ni tele 24 px (WCAG 2.5.8).

- **1.2.3 — 2026-10-22:** o butonja "Replace" thaj "All" le rodipnaskiri bara thaj i etiketa le dostupnostiski le alosaripnaske le čhibako akana si čhibardine ande sa o čhibi (ni maj si romanikane čhidipena).
- **1.1.0 — 2026-10-14:** lokali kontrolo le personalone datenqi angloj eksporto/kopiaripe (`FFF.pii`), "Check now" e neve maskosko dokumento, lokali rodipen pe mačhipen (`FFF.search`), indikatori le privatosqo, etiketa le transparencaki thaj šifripe backup (`FFF.bundle`), `role="dialog"` pe prozurja; testuri ande `tests/fff-r8.test.mjs`.
- 1.0.0 — 2026-10-12: i versia thaj i data le ultimo nevipnaski sikavel pes ande aplikacia
- Runda 7: `~sub~` kerel buti thaj ando maškar le lafengo (H~2~O, CO~2~); jekh neve dokumento lel korkoro o titlo le angluno kapitolosko Markdown (`# ...`) kana o titlo ni sas paruvdino vastesa; maj lačho kontrasto vaš ~~čhindo~~ čhandipen.
- Pe čhandle ekranurja (360 px) i bara opral thaj i bara le statuseski ni maj nakhen avri andar o ekrani; o titlo le dokumentosqo džal pe aver rind, thaj o buton Settings si dikhlo.
- O čhiv "Editor / Preview" akana sikavel pes pe mobil (garuvdino sas e jekh CSS čhindi pe opre).
- Dokumentura: rodipen ande titluri/čhandipen, Backup .json thaj Restore (e validacia thaj mesajo vaš čhorres); tuti tema pala trin ande erti punro te kerel o sistemo kodo; CSP `script-src` pala hash, na `'unsafe-inline'`.
- Čhivdo jekh kapitolo le anglune čhačipnaski (garuvdo e jakhenqa) vaš o ekranurja-čhandipnaskere; kontrolo axe-core: 0 violacii pe 1280 thaj 360 px.

## Licenca

MIT — dik o file LICENSE

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf

## Rezumato pe engleziko

MarkdownAtelier si jekh editori Markdown ande jekh file e dikhipen pe čhačo vrema, menadžeri dokumenturenqo, rodipen/paruvipen, ekvacii LaTeX-to-MathML, tabeli, nota tele thaj eksporto ando .md, .html thaj PDF (prin printo). O dokumentura ačhon ando localStorage le browserosqo. 8 čhibi le interfačaki. Bi čhande kereste ando mreža.
