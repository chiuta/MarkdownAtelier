# MarkdownAtelier

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.4.3 · **Naposledy aktualizováno:** 2026-11-22

**Stav:** stabilní · **Offline:** plně

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Dílna pro psaní v Markdownu s náhledem, exportem a lokálně ukládanými dokumenty.

**Živě:** https://chiuta.github.io/MarkdownAtelier/

![Snímek obrazovky](screenshot.en.png)

## Co to je

MarkdownAtelier je editor Markdownu v jediném souboru HTML s náhledem vedle textu, správcem dokumentů, hledáním/nahrazováním a exportem do .md, .html a PDF (prostřednictvím tisku). Vaše dokumenty zůstávají ve vašem prohlížeči.

## Funkce

- Editor („Editor“) a náhled („Preview“), s volitelným synchronizovaným posouváním a „režimem soustředění“ („Focus mode“).
- Formátovací lišta (H1, H2, H3, B, I atd.), počítadlo slov, znaků a minut čtení, ukazatel „Řádek : sloupec“.
- Syntaxe: nadpisy, tučné písmo, kurzíva, přeškrtnutí, ==zvýraznění==, kód v řádku, ~dolní index~, ^horní index^, seznamy a kontrolní seznamy, citace, tabulky GFM, poznámky pod čarou, bloky kódu s jazykem, rovnice `$inline$` a `$$block$$` (LaTeX převedený na nativní MathML), automatický obsah `[[toc]]`, sbalitelné podrobnosti `::: details`.
- Nastavení: motiv, jazyk rozhraní (English, Română, Français, Italiano, Español, Português, Deutsch, Magyar), zalamování řádků, čísla řádků, automatické číslování nadpisů v obsahu, chytrá typografie, kódy emoji (`:rocket:` se změní na 🚀), velikost textu.
- Dokumenty: „Import .md“, „＋ New document“, seznam dokumentů s vyhledáváním (v názvech i v textu), „Backup .json“ (všechny dokumenty v jednom souboru) a „Restore“ (přidá dokumenty ze zálohy, aniž by přepsal stávající).
- Při prvním spuštění, bez uložených nastavení, aplikace zvolí tmavý motiv „midnight“, pokud ho systém upřednostňuje.
- Export: .md, samostatné .html, PDF (tisk), „Copy HTML to clipboard“; panel obsahu a nápověda k syntaxi.
- **Export do Wordu `.docx` (2.1.0):** „↓ .docx“ v panelu Export (zahrnutý také do kontroly osobních údajů). Vytvářen v prohlížeči bez knihovny: malý zapisovač ZIP (CRC-32) + WordprocessingML generovaný ze stejného HTML jako náhled. Zachovává nadpisy (Nadpis 1-6, takže funguje navigační podokno Wordu), tučné písmo/kurzívu/přeškrtnutí/zvýraznění/dolní a horní index, kód v řádku, odkazy, odrážkové a číslované seznamy (vnořené, každý `ol` začíná od 1), kontrolní seznamy (☑/☐), citace, tabulky (řádek záhlaví, zarovnání sloupců), bloky kódu (neproporcionální písmo, stínované), vodorovné čáry, poznámky pod čarou a sbalitelné bloky (jako prostý text). **Omezení:** obrázky se změní na svůj alternativní text v hranatých závorkách; rovnice se zapisují jako lineární text (`E=mc^2`, `(a)/(b)`), nikoli jako nativní rovnice Wordu; kód není barevně zvýrazněn; vnitřní odkazy (`#...`) se změní na prostý text; soubor není komprimován (ZIP „stored“). **Ověřeno** pomocí pandoc a LibreOffice (otevře se a převede do PDF); **netestováno v Microsoft Word** – je třeba ověřit na skutečné instalaci.
- **Již existuje (beze změny ve verzi 2.1.0):** *režim soustředění* (Nastavení → „Focus mode“) a *lokální historie verzí* (větve, slovní diff, trojcestné sloučení; viz 2.0.0).
- **Diagramy Mermaid (2.2.0, kompaktní podmnožina):** blok ```` ```mermaid ```` s `flowchart`/`graph` (TB/TD/BT/LR/RL, tvary uzlů `[ ] ( ) ([ ]) (( )) { }`, šipky `--> --- -.-> ==>` se popisky, řetězce, cykly) nebo `sequenceDiagram` (`participant`/`actor`, `->> -->> -> --> -x -)`, poznámky, zprávy sám sobě) se vykreslí lokálně jako vložené SVG, s použitím barev motivu a se správným tiskem. Nepodporovaná syntaxe (`subgraph`, `style`/`classDef`, `loop`/`alt`, `activate`, `&`, jiné typy diagramů) nebo překročení limitů (60 uzlů, 120 spojů, 24 účastníků, 150 událostí) zobrazí srozumitelnou zprávu s číslem řádku (8 jazyků; fr/it/es/pt/de/hu jsou automatické překlady) a zdroj zůstane blokem kódu. Rozvržení je naše vlastní a jednodušší než u oficiálního Mermaidu; nejde o úplnou implementaci Mermaidu.
- **PDF tiskem (již existuje):** tlačítko „PDF“ / Shift+P, tisková šablona stylů; export zůstává tiskem v prohlížeči → „Uložit jako PDF“.
- **Plánováno (neimplementováno):** další typy diagramů Mermaid (třídní, stavový, ER, Ganttův, koláčový...), `subgraph` a stylování a *nativní soubor PDF* (ručně psaný zapisovač PDF nestojí za riziko horší typografie).

## Nové funkce (1.1.0)

- **Lokální kontrola osobních údajů před exportem nebo kopírováním** (`FFF.pii`): při „↓ .md“, „↓ .html“, „🖨 PDF“ a „Copy HTML“ (a při Ctrl+Shift+P) aplikace v prohlížeči vyhledá e-maily, telefonní čísla, IBAN (mod 97), rodná čísla CNP (kontrolní číslice), karty (Luhn), IP adresy, klíče/tokeny, adresy a jména (ta s nízkou jistotou). Pokud cokoli najde, neexportuje, dokud nezvolíte: „Mask the checked ones and continue“, „Continue without masking“ nebo „Cancel“. **Dokument v editoru se nemění**: exportuje se pouze maskovaná kopie. Možnost lze vypnout v panelu Export (předvolba se uchovává).
- **„🛡 Check the document now“** (panel Export): prohledá aktuální dokument; pokud najde osobní údaje, můžete vytvořit **nový dokument** s maskovanými údaji (originál zůstane nedotčen).
- **Lokální vyhledávání podle významu napříč dokumenty** (`FFF.search`: BM25, normalizace diakritiky, blízké tvary, zvýrazněné úryvky; bez sítě). Nahrazuje jednoduché hledání podřetězce, se stejným rozhraním; pokud sada chybí, použije se původní varianta.
- **Ukazatel soukromí** v panelu „Documents“: dokumenty zůstávají v zařízení, aplikace nevytváří žádné síťové požadavky (CSP: `default-src 'self'`, žádné `connect-src`; ověřeno v testech: 0 požadavků). Štítek transparentnosti (stiskněte verzi v „About“) nabízí export/import/smazání `.fff.json` s volitelným šifrováním heslem (AES-GCM, PBKDF2).
- **Přístupnost:** modální okna mají nyní `role="dialog"`, `aria-modal` a název a oznámení (`#toast`) je oblast `status`; axe-core: 0 porušení (dříve měl panel Export jedno porušení „region“).

### 1.2.2 — 2026-10-22
- Popisky nástrojové lišty a vyhledávání, štítky přístupnosti, zástupný text editoru, nápověda k syntaxi, tlačítka bloků kódu a název/popis stránky jsou nyní přeloženy do všech jazyků; neupravený uvítací dokument následuje jazyk rozhraní.

### Omezení
- Detekce osobních údajů je heuristická: může položky přehlédnout nebo označit omylem. Nenahrazuje vaši vlastní kontrolu před zveřejněním textu.
- Prohledává se pouze text Markdownu, nikoli obrázky ani soubory připojené přes data-URI.
- Překlady nových textů do fr/it/es/pt/de/hu jsou automatické a **nebyly ověřeny rodilými mluvčími**.

**Sada FFF.** Ze `fff-kit` (vložené do `index.html`, bez sítě) se používají moduly `core, label, bundle, pii, search`. Politika CSP **nebyla změněna** kromě hashů `sha256` vložených skriptů (styl dialogu osobních údajů se vkládá do `<style>`, na které se vztahuje již přítomné `style-src 'unsafe-inline'`; žádný nový hostitel).

## Uživatelská příručka

Klávesové zkratky (zobrazené v aplikaci):

- Ctrl B tučné, Ctrl I kurzíva, Ctrl K odkaz, Ctrl ` kód v řádku
- Ctrl F najít / nahradit
- Ctrl S uložit
- Ctrl E export
- Ctrl O dokumenty
- Ctrl Alt N nový dokument
- Tab odsazení

Postup:

1. Pište v panelu „Markdown source“; náhled se zobrazí vedle; přepínače ✍️ Editor a 👁️ Preview určují zobrazený panel.
2. Spravujte dokumenty v části „Documents“ (Ctrl O): „Import .md“ nebo „＋ New document“.
3. Exportujte v části „Export“ (Ctrl E): „↓ .md“, „↓ .html“, „🖨 PDF“ (v tiskovém dialogu zvolte „Uložit jako PDF“) nebo „⧉ Copy“.
4. Motiv, jazyk a možnosti upravte v části „Settings“.
5. Chcete-li smazat vše, co aplikace uložila, použijte „Delete all data“ v Nastavení.

## Soukromí a síť

- Dokumenty a nastavení se uchovávají v `localStorage` (klíče `markdownatelier.v1` a `markdownatelier.settings.v1`); ukazatel „Saved locally“ zobrazuje stav.
- Politika CSP již nepovoluje libovolné vložené skripty (`script-src` podle hashe SHA-256, bez `'unsafe-inline'`).
- Aplikace nevytváří žádné síťové požadavky (žádné `fetch`, CDN ani externí skripty). Obsahuje pouze odkazy, otevírané kliknutím, na Buy Me a Coffee a chiuta.github.io.
- Data se mezi zařízeními nesynchronizují; pro zálohu exportujte soubory.

## Lokální / offline použití

Stáhněte `index.html` a otevřete ho v prohlížeči; internet není potřeba.

## Historie / Seznam změn

### 2.2.0 — 2026-10-27
- Podmnožina Mermaid (flowchart/graph a sequenceDiagram) vykreslovaná lokálně jako SVG, se srozumitelnou zprávou pro nepodporovanou syntaxi; testy v `tests/mermaid.test.mjs` (30 kontrol). PDF tiskem již existovalo a nyní je zdokumentováno.

### 2.1.0 — 2026-10-27
- Nový export do Wordu `.docx` bez knihovny (zapisovač ZIP + WordprocessingML), zahrnutý také do kontroly osobních údajů; testy v `tests/docx.test.mjs` (45 kontrol; ověřeno také pomocí pandoc a LibreOffice).
- Zdokumentováno: režim soustředění a historie verzí již existují; Mermaid a nativní soubor PDF jsou označeny jako plánované.
- Texty v 8 jazycích (fr/it/es/pt/de/hu jsou automatické, neověřené rodilými mluvčími).

### 2.0.0 — 2026-10-26

- **Větvené verze** (tlačítko Historie): ukládejte verze, vytvářejte větve z aktuálního textu, přepínejte mezi větvemi, porovnávejte libovolnou verzi s aktuálním textem (slovní diff) a obnovujte. Sloučení je trojcestné (společný základ, po řádcích) se značkami konfliktu `<<<<<<<`. Ukládá se lokálně uvnitř dokumentu.
- **Ukotvené komentáře** k vybrané pasáži; zůstávají v dokumentu a neexportují se.

### 1.2.9 — 2026-10-23

- Markdown: URL odkazu (`[a](https://site/_x_/y)`) byla poškozována pravidly zvýraznění (`_ * ~ ^ ==` se uvnitř `href` změnily na `<em>`/`<sub>`/`<mark>`); úvodní značky odkazů a obrázků jsou nyní chráněny. Nebylo nalezeno žádné XSS.

### 1.2.8 — 2026-10-23

- Audit fff-kit 1.2.0: varování o paritě i18n je falešně pozitivní (klíče se doplňují za běhu); zdokumentováno jako odůvodněná výjimka v `fff.config.json`. Žádná funkční změna.

### 1.2.6 — 2026-10-22

fff-kit 1.1.4: dotykové cíle a minimální velikost textu. Dotykové cíle/text opraveny v aplikaci.

### 1.2.5 — 2026-10-22

fff-kit 1.1.2: PBKDF2 s 600 000 iteracemi, ochrana proti clickjackingu.

### 1.2.4 — 2026-10-22
- Jediné H1 na stránku: „# Název“ v dokumentu se v náhledu zobrazí jako H2 se stejným vzhledem.
- Na úzkých obrazovkách se formátovací lišta zalamuje, místo aby byla oříznuta do strany; její tlačítka jsou větší (36 px).
- Nativní dialogy confirm() (smazání dokumentu, vymazání všeho) byly nahrazeny přeloženým přístupným dialogem.
- Mobil: žádný text pod 12 px a dotykové cíle alespoň 24 px (WCAG 2.5.8).

- **1.2.3 — 2026-10-22:** tlačítka „Replace“ a „All“ vyhledávacího panelu a štítek přístupnosti výběru jazyka jsou nyní přeloženy do všech jazyků (už žádné rumunské zbytky).
- **1.1.0 — 2026-10-14:** lokální kontrola osobních údajů před exportem/kopírováním (`FFF.pii`), „Check now“ s novým maskovaným dokumentem, lokální vyhledávání podle významu (`FFF.search`), ukazatel soukromí, štítek transparentnosti a šifrovaná záloha (`FFF.bundle`), `role="dialog"` u oken; testy v `tests/fff-r8.test.mjs`.
- 1.0.0 — 2026-10-12: v aplikaci se zobrazuje verze a datum poslední aktualizace
- Kolo 7: `~sub~` funguje i uprostřed slov (H~2~O, CO~2~); nový dokument automaticky získá jako název první nadpis Markdownu (`# ...`), dokud nebyl název upraven ručně; lepší kontrast textu ~~přeškrtnutí~~.
- Na úzkých obrazovkách (360 px) horní lišta a stavový řádek již nepřetékají obrazovku; název dokumentu se přesune na samostatný řádek a tlačítko Nastavení je viditelné.
- Přepínač „Editor / Preview“ se nyní zobrazuje na mobilu (byl skrytý přepsaným pravidlem CSS).
- Dokumenty: vyhledávání v názvech/obsahu, Backup .json a Restore (s validací a chybovou zprávou); tmavý motiv ve výchozím nastavení při prvním spuštění, pokud ho systém upřednostňuje; CSP `script-src` podle hashe místo `'unsafe-inline'`.
- Přidán nadpis úrovně 1 (vizuálně skrytý) pro čtečky obrazovky; kontrola axe-core: 0 porušení při 1280 a 360 px.

## Licence

MIT — viz soubor LICENSE

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Souhrn

MarkdownAtelier je editor Markdownu v jediném souboru s živým náhledem, správcem dokumentů, hledáním/nahrazováním, rovnicemi LaTeX na MathML, tabulkami, poznámkami pod čarou a exportem do .md, .html a PDF (prostřednictvím tisku). Dokumenty se uchovávají v localStorage prohlížeče. 8 jazyků rozhraní. Žádné síťové požadavky.
