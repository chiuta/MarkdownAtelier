# MarkdownAtelier

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.4.3 · **Posledná aktualizácia:** 22. 11. 2026

**Stav:** stabilná · **Offline:** úplne

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Dielňa na písanie v Markdowne s ukážkou, exportom a lokálne uloženými dokumentmi.

**Naživo:** https://chiuta.github.io/MarkdownAtelier/

![Snímka obrazovky](screenshot.en.png)

## Čo to je

MarkdownAtelier je editor Markdownu v jedinom súbore HTML, s ukážkou vedľa textu, správcom dokumentov, vyhľadávaním a nahrádzaním a exportom do .md, .html a PDF (cez tlač). Vaše dokumenty zostávajú vo vašom prehliadači.

## Funkcie

- Editor („Editor“) a ukážka („Ukážka“) s voliteľným synchronizovaným posúvaním a „Režimom sústredenia“.
- Panel formátovania (H1, H2, H3, B, I atď.), počítadlo slov, znakov a minút čítania, ukazovateľ „Riadok : stĺpec“.
- Syntax: nadpisy, tučné písmo, kurzíva, prečiarknutie, ==zvýraznenie==, vložený kód, ~dolný index~, ^horný index^, zoznamy a kontrolné zoznamy, citácie, tabuľky GFM, poznámky pod čiarou, bloky kódu s jazykom, rovnice `$v riadku$` a `$$blokové$$` (LaTeX sa prevádza na natívny MathML), automatický obsah `[[toc]]`, rozbaľovacie bloky `::: details`.
- Nastavenia: téma, jazyk rozhrania (English, Română, Français, Italiano, Español, Português, Deutsch, Magyar), zalamovanie riadkov, číslovanie riadkov, automatické číslovanie nadpisov v obsahu, inteligentná typografia, kódy emoji (`:rocket:` sa zmení na 🚀), veľkosť textu.
- Dokumenty: „Importovať .md“, „＋ Nový dokument“, zoznam dokumentov s vyhľadávaním (v názvoch a v texte), „Záloha .json“ (všetky dokumenty v jednom súbore) a „Obnoviť“ (pridá dokumenty zo zálohy bez prepísania existujúcich).
- Pri prvom spustení, ak nie sú uložené nastavenia, aplikácia zvolí tmavú tému „midnight“, ak ju systém uprednostňuje.
- Export: .md, samostatný .html, PDF (tlač), „Kopírovať HTML do schránky“; panel s obsahom a pomocník k syntaxi.
- **Export do Wordu `.docx` (2.1.0):** „↓ .docx“ v paneli exportu (zahrnutý je aj do kontroly osobných údajov). Vytvára sa v prehliadači bez knižnice: malý zapisovač ZIP (CRC-32) + WordprocessingML generovaný z rovnakého HTML ako ukážka. Zachováva nadpisy (Nadpis 1–6, takže funguje navigačné okno Wordu), tučné písmo/kurzívu/prečiarknutie/zvýraznenie/dolný a horný index, vložený kód, odkazy, odrážkové a číslované zoznamy (vnorené, každý `ol` začína od 1), kontrolné zoznamy (☑/☐), citácie, tabuľky (riadok hlavičky, zarovnanie stĺpcov), bloky kódu (neproporcionálne písmo, tieňované), vodorovné čiary, poznámky pod čiarou a rozbaľovacie bloky (ako obyčajný text). **Obmedzenia:** obrázky sa zmenia na svoj alternatívny text v hranatých zátvorkách; rovnice sa zapisujú lineárnym textom (`E=mc^2`, `(a)/(b)`), nie ako natívne rovnice Wordu; kód nemá farebné zvýraznenie syntaxe; interné odkazy (`#...`) sa zmenia na obyčajný text; súbor nie je komprimovaný (ZIP „stored“). **Overené** pomocou pandoc a LibreOffice (otvorí sa a prevedie na PDF); **netestované v Microsoft Word** – treba skontrolovať na skutočnej inštalácii.
- **Už existuje (bez zmeny v 2.1.0):** *režim sústredenia* (Nastavenia → „Režim sústredenia“) a *lokálna história verzií* (vetvy, rozdiel po slovách, trojcestné zlúčenie; pozri 2.0.0).
- **Diagramy Mermaid (2.2.0, kompaktná podmnožina):** blok ```` ```mermaid ```` s `flowchart`/`graph` (TB/TD/BT/LR/RL, tvary uzlov `[ ] ( ) ([ ]) (( )) { }`, šípky `--> --- -.-> ==>` s popismi, reťazce, cykly) alebo `sequenceDiagram` (`participant`/`actor`, `->> -->> -> --> -x -)`, poznámky, správy samému sebe) sa kreslí lokálne ako vložený SVG, používa farby témy a správne sa tlačí. Nepodporovaná syntax (`subgraph`, `style`/`classDef`, `loop`/`alt`, `activate`, `&`, iné typy diagramov) alebo prekročenie limitov (60 uzlov, 120 spojení, 24 účastníkov, 150 udalostí) zobrazí zrozumiteľnú správu s číslom riadka (8 jazykov; fr/it/es/pt/de/hu sú automatické preklady) a zdroj zostane blokom kódu. Rozloženie je naše vlastné a jednoduchšie než v oficiálnom Mermaide; nie je to úplná implementácia Mermaidu.
- **PDF cez tlač (už existuje):** tlačidlo „PDF“ / Shift+P, štýl pre tlač; export zostáva tlačou prehliadača → „Uložiť ako PDF“.
- **Plánované (neimplementované):** ďalšie typy diagramov Mermaid (triedy, stavy, ER, Gantt, koláčový atď.), `subgraph` a štýlovanie a *natívny súbor PDF* (ručne napísaný zapisovač PDF nestojí za riziko horšej typografie).

## Nové funkcie (1.1.0)

- **Lokálna kontrola osobných údajov pred exportom alebo kopírovaním** (`FFF.pii`): pri „↓ .md“, „↓ .html“, „🖨 PDF“ a „Kopírovať HTML“ (a pri Ctrl+Shift+P) aplikácia v prehliadači hľadá e-maily, telefónne čísla, IBAN (mod 97), CNP (kontrolná číslica), karty (Luhn), IP adresy, kľúče/tokeny, adresy a mená (tie posledné s nízkou istotou). Ak niečo nájde, nevyexportuje, kým nezvolíte: „Zamaskovať označené a pokračovať“, „Pokračovať bez maskovania“ alebo „Zrušiť“. **Dokument v editore sa nemení**: exportuje sa iba zamaskovaná kópia. Možnosť sa dá vypnúť v paneli exportu (preferencia sa zachová).
- **„🛡 Skontrolovať dokument teraz“** (panel exportu): prehľadá aktuálny dokument; ak nájde osobné údaje, môžete vytvoriť **nový dokument** so zamaskovanými údajmi (originál zostane nedotknutý).
- **Lokálne vyhľadávanie podľa významu naprieč dokumentmi** (`FFF.search`: BM25, normalizácia diakritiky, blízke tvary, zvýraznené úryvky; bez siete). Nahrádza jednoduchú zhodu podreťazca s rovnakým rozhraním; ak súprava chýba, použije sa starší variant.
- **Ukazovateľ súkromia** v paneli „Dokumenty“: dokumenty zostávajú v zariadení, aplikácia nevykonáva žiadne sieťové požiadavky (CSP: `default-src 'self'`, bez `connect-src`; overené v testoch: 0 požiadaviek). Štítok transparentnosti (stlačte verziu v „O aplikácii“) ponúka export/import/vymazanie `.fff.json` s voliteľným šifrovaním heslom (AES-GCM, PBKDF2).
- **Prístupnosť:** modálne okná majú teraz `role="dialog"`, `aria-modal` a názov a oznámenie (`#toast`) je oblasť `status`; axe-core: 0 porušení (predtým mal panel exportu jedno porušenie „region“).

### 1.2.2 — 2026-10-22
- Popisky panela nástrojov a vyhľadávania, štítky prístupnosti, zástupný text editora, pomocník k syntaxi, tlačidlá blokov kódu a názov/popis stránky sú teraz preložené do všetkých jazykov; nezmenený uvítací dokument sleduje jazyk rozhrania.

### Obmedzenia
- Zisťovanie osobných údajov je heuristické: môže niečo prehliadnuť alebo omylom označiť. Nenahrádza vašu vlastnú kontrolu pred zverejnením textu.
- Skenuje sa iba text Markdownu, nie obrázky ani súbory pripojené cez data-URI.
- Preklady nových textov do fr/it/es/pt/de/hu sú automatické a **nie sú overené rodenými hovorcami**.

**Súprava FFF.** Z `fff-kit` (vloženého do `index.html`, bez siete) sa používajú moduly `core, label, bundle, pii, search`. Politika CSP **nebola zmenená**, okrem hashov `sha256` vložených skriptov (štýl dialógu osobných údajov sa vkladá do `<style>`, na čo stačí už prítomné `style-src 'unsafe-inline'`; žiadny nový hostiteľ).

## Používateľská príručka

Klávesové skratky (zobrazené v aplikácii):

- Ctrl B tučné, Ctrl I kurzíva, Ctrl K odkaz, Ctrl ` vložený kód
- Ctrl F nájsť / nahradiť
- Ctrl S uložiť
- Ctrl E export
- Ctrl O dokumenty
- Ctrl Alt N nový dokument
- Tab odsadenie

Kroky:

1. Píšte v paneli „Zdroj Markdown“; ukážka sa zobrazí vedľa; prepínače ✍️ Editor a 👁️ Ukážka vyberajú zobrazený panel.
2. Spravujte dokumenty v časti „Dokumenty“ (Ctrl O): „Importovať .md“ alebo „＋ Nový dokument“.
3. Exportujte v časti „Export“ (Ctrl E): „↓ .md“, „↓ .html“, „🖨 PDF“ (v dialógu tlače zvoľte „Uložiť ako PDF“) alebo „⧉ Kopírovať“.
4. Tému, jazyk a možnosti upravte v „Nastaveniach“.
5. Ak chcete vymazať všetko, čo aplikácia uložila, použite „Vymazať všetky údaje“ v Nastaveniach.

## Súkromie a sieť

- Dokumenty a nastavenia sa uchovávajú v `localStorage` (kľúče `markdownatelier.v1` a `markdownatelier.settings.v1`); ukazovateľ „Uložené lokálne“ zobrazuje stav.
- Politika CSP už nepovoľuje ľubovoľné vložené skripty (`script-src` podľa hashu SHA-256, bez `'unsafe-inline'`).
- Aplikácia nevykonáva žiadne sieťové požiadavky (žiadny `fetch`, CDN ani externé skripty). Obsahuje len odkazy, otvárané kliknutím, na Buy Me a Coffee a chiuta.github.io.
- Údaje sa medzi zariadeniami nesynchronizujú; na zálohu exportujte súbory.

## Lokálne použitie / offline

Stiahnite si `index.html` a otvorte ho v prehliadači; internet nie je potrebný.

## História / zoznam zmien

### 2.2.0 — 2026-10-27
- Podmnožina Mermaidu (flowchart/graph a sequenceDiagram) kreslená lokálne ako SVG, so zrozumiteľnou správou pri nepodporovanej syntaxi; testy v `tests/mermaid.test.mjs` (30 kontrol). PDF cez tlač už existovalo a teraz je zdokumentované.

### 2.1.0 — 2026-10-27
- Nový export do Wordu `.docx` bez knižnice (zapisovač ZIP + WordprocessingML), zahrnutý aj do kontroly osobných údajov; testy v `tests/docx.test.mjs` (45 kontrol; overené aj pomocou pandoc a LibreOffice).
- Zdokumentované: režim sústredenia a história verzií už existujú; Mermaid a natívny súbor PDF sú označené ako plánované.
- Texty v 8 jazykoch (fr/it/es/pt/de/hu sú automatické, neoverené rodenými hovorcami).

### 2.0.0 — 2026-10-26

- **Vetvené verzie** (tlačidlo História): ukladajte verzie, vetvte z aktuálneho textu, prepínajte vetvy, porovnávajte ľubovoľnú verziu s aktuálnym textom (rozdiel po slovách) a obnovujte. Zlúčenie je trojcestné (spoločný základ, po riadkoch) so značkami konfliktu `<<<<<<<`. Ukladá sa lokálne v dokumente.
- **Ukotvené komentáre** k vybranému úseku; zostávajú v dokumente a neexportujú sa.

### 1.2.9 — 2026-10-23

- Markdown: URL odkazu (`[a](https://site/_x_/y)`) bola poškodená pravidlami zvýraznenia (`_ * ~ ^ ==` sa v `href` zmenili na `<em>`/`<sub>`/`<mark>`); otváracie značky odkazov a obrázkov sú teraz chránené. Nebola nájdená žiadna zraniteľnosť XSS.

### 1.2.8 — 2026-10-23

- Audit fff-kit 1.2.0: upozornenie na paritu i18n je falošne pozitívne (kľúče sa dopĺňajú za behu); zdokumentované ako opodstatnená výnimka v `fff.config.json`. Žiadna funkčná zmena.

### 1.2.6 — 2026-10-22

fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu. Dotykové plochy/text opravené v aplikácii.

### 1.2.5 — 2026-10-22

fff-kit 1.1.2: PBKDF2 so 600 000 iteráciami, ochrana proti clickjackingu.

### 1.2.4 — 2026-10-22
- Jediné H1 na stránku: „# Názov“ v dokumente sa v ukážke zobrazí ako H2 s rovnakým vzhľadom.
- Na úzkych obrazovkách sa panel formátovania zalamuje namiesto orezania do strán; jeho tlačidlá sú väčšie (36 px).
- Natívne dialógy confirm() (vymazanie dokumentu, vymazanie všetkého) boli nahradené preloženým prístupným dialógom.
- Mobil: žiadny text pod 12 px a dotykové plochy najmenej 24 px (WCAG 2.5.8).

- **1.2.3 — 2026-10-22:** tlačidlá „Nahradiť“ a „Všetko“ vyhľadávacieho panela a štítok prístupnosti voliča jazyka sú teraz preložené do všetkých jazykov (už žiadne rumunské zvyšky).
- **1.1.0 — 2026-10-14:** lokálna kontrola osobných údajov pred exportom/kopírovaním (`FFF.pii`), „Skontrolovať teraz“ s novým zamaskovaným dokumentom, lokálne vyhľadávanie podľa významu (`FFF.search`), ukazovateľ súkromia, štítok transparentnosti a šifrovaná záloha (`FFF.bundle`), `role="dialog"` na oknách; testy v `tests/fff-r8.test.mjs`.
- 1.0.0 — 2026-10-12: verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii
- Kolo 7: `~dolný index~` funguje aj uprostred slov (H~2~O, CO~2~); nový dokument automaticky dostane názov prvého nadpisu Markdownu (`# ...`), kým sa názov neupraví ručne; lepší kontrast ~~prečiarknutého~~ textu.
- Na úzkych obrazovkách (360 px) horný panel a stavový riadok už nepretekajú obrazovku; názov dokumentu sa presunie do samostatného riadka a tlačidlo Nastavenia je viditeľné.
- Prepínač „Editor / Ukážka“ sa teraz zobrazuje na mobile (skrývalo ho prepísané pravidlo CSS).
- Dokumenty: vyhľadávanie v názvoch/obsahu, Záloha .json a Obnoviť (s validáciou a chybovým hlásením); tmavá téma predvolene pri prvom spustení, ak ju systém uprednostňuje; CSP `script-src` podľa hashu namiesto `'unsafe-inline'`.
- Pridaný nadpis prvej úrovne (vizuálne skrytý) pre čítačky obrazovky; kontrola axe-core: 0 porušení pri 1280 a 360 px.

## Licencia

MIT — pozri súbor LICENSE

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Zhrnutie

MarkdownAtelier je editor Markdownu v jedinom súbore so živou ukážkou, správcom dokumentov, vyhľadávaním a nahrádzaním, rovnicami z LaTeXu do MathML, tabuľkami, poznámkami pod čiarou a exportom do .md, .html a PDF (cez tlač). Dokumenty sa uchovávajú v localStorage prehliadača. 8 jazykov rozhrania. Žiadne sieťové požiadavky.
