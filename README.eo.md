# MarkdownAtelier

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.4.3 · **Laste ĝisdatigita:** 2026-11-22

**Stato:** stabila · **Senrete:** plene

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Verkejo de Markdown kun antaŭrigardo, eksportado kaj loke konservitaj dokumentoj.

**Rete:** https://chiuta.github.io/MarkdownAtelier/

![Ekrankopio](screenshot.en.png)

## Kio ĝi estas

MarkdownAtelier estas redaktilo de Markdown en unu sola HTML-dosiero, kun apudaj antaŭrigardo, dokumentadministrilo, serĉo/anstataŭigo kaj eksportado al .md, .html kaj PDF (per presado). Viaj dokumentoj restas en via foliumilo.

## Funkcioj

- Redaktilo („Editor“) kaj antaŭrigardo („Preview“), kun laŭvola sinkronigita ruliĝo kaj „Fokusa reĝimo“.
- Formata breto (H1, H2, H3, B, I ktp.), kalkulilo de vortoj, signoj kaj legminutoj, indikilo „Linio : kolumno“.
- Sintakso: titoloj, grasa, kursiva, trastrekita, ==emfazita==, enlinia kodo, ~suba indico~, ^supra indico^, listoj kaj kontrollistoj, citaĵoj, GFM-tabeloj, piednotoj, kodblokoj kun lingvo, ekvacioj `$inline$` kaj `$$block$$` (LaTeX konvertita al denaska MathML), aŭtomata enhavtabelo `[[toc]]`, faldeblaj detaloj `::: details`.
- Agordoj: etoso, interfaca lingvo (English, Română, Français, Italiano, Español, Português, Deutsch, Magyar), linifaldo, linionumeroj, aŭtomata numerado de titoloj en la enhavtabelo, saĝa tipografio, kodoj de emoĝioj (`:rocket:` fariĝas 🚀), teksta grando.
- Dokumentoj: „Import .md“, „＋ New document“, dokumentlisto kun serĉo (en titoloj kaj teksto), „Backup .json“ (ĉiuj dokumentoj en unu dosiero) kaj „Restore“ (aldonas la dokumentojn el sekurkopio, sen superskribi la ekzistantajn).
- Ĉe la unua ruliĝo, sen konservitaj agordoj, la aplikaĵo elektas la malhelan etoson „midnight“ se la sistemo preferas ĝin.
- Eksportado: .md, memstara .html, PDF (presado), „Copy HTML to clipboard“; panelo de enhavtabelo kaj helpo pri sintakso.
- **Eksportado al Word `.docx` (2.1.0):** „↓ .docx“ en la eksporta panelo (ankaŭ kovrita de la kontrolo de personaj datumoj). Konstruita en la foliumilo sen biblioteko: malgranda ZIP-verkilo (CRC-32) + WordprocessingML generita el la sama HTML kiel la antaŭrigardo. Konservas titolojn (Heading 1-6, tiel ke la navigada panelo de Word funkcias), grasan/kursivan/trastrekitan/emfazitan/subindican/supraindican tekston, enlinian kodon, ligilojn, punktlistojn kaj numeritajn listojn (nestitajn, ĉiu `ol` rekomencas ĉe 1), kontrollistojn (☑/☐), citaĵojn, tabelojn (kaplinio, kolumna ĝustigo), kodblokojn (egallarĝa, ombrita), horizontalajn liniojn, piednotojn kaj faldeblajn blokojn (kiel simpla teksto). **Limoj:** bildoj fariĝas sia alternativa teksto inter kvadrataj krampoj; ekvacioj estas skribitaj kiel linia teksto (`E=mc^2`, `(a)/(b)`), ne kiel denaskaj ekvacioj de Word; kodo ne havas sintaksan kolorigon; internaj ligiloj (`#...`) fariĝas simpla teksto; la dosiero ne estas densigita (ZIP „stored“). **Kontrolita** per pandoc kaj LibreOffice (malfermiĝas kaj konvertiĝas al PDF); **ne testita per Microsoft Word** - kontrolenda en reala instalaĵo.
- **Jam ekzistas (neniu ŝanĝo en 2.1.0):** *fokusa reĝimo* (Agordoj → „Fokusa reĝimo“) kaj *loka versihistorio* (branĉoj, vortodiferenco, trivoja kunfando; vidu 2.0.0).
- **Diagramoj Mermaid (2.2.0, kompakta subaro):** bloko ```` ```mermaid ```` kun `flowchart`/`graph` (TB/TD/BT/LR/RL, formoj de nodoj `[ ] ( ) ([ ]) (( )) { }`, sagoj `--> --- -.-> ==>` kun etikedoj, ĉenoj, cikloj) aŭ `sequenceDiagram` (`participant`/`actor`, `->> -->> -> --> -x -)`, notoj, mem-mesaĝoj) estas desegnita loke kiel enlinia SVG, per la koloroj de la etoso kaj presiĝas ĝuste. Nesubtenata sintakso (`subgraph`, `style`/`classDef`, `loop`/`alt`, `activate`, `&`, aliaj specoj de diagramoj) aŭ superado de la limoj (60 nodoj, 120 ligoj, 24 partoprenantoj, 150 eventoj) montras klaran mesaĝon kun la linionumero (8 lingvoj; fr/it/es/pt/de/hu estas aŭtomataj tradukoj), kaj la fonto restas kodbloko. La aranĝo estas nia propra kaj pli simpla ol tiu de la oficiala Mermaid; ĝi ne estas plena realigo de Mermaid.
- **PDF per presado (jam ekzistas):** butono „PDF“ / Shift+P, presa stilfolio; la eksportado restas la presado de la foliumilo → „Save as PDF“.
- **Planita (ne realigita):** aliaj specoj de diagramoj Mermaid (klasoj, statoj, ER, gantt, cirkla...), `subgraph` kaj stilado, kaj *denaska PDF-dosiero* (mane verkita PDF-verkilo ne valoras la riskon de pli malbona tipografio).

## Novaj funkcioj (1.1.0)

- **Loka kontrolo de personaj datumoj antaŭ eksportado aŭ kopiado** (`FFF.pii`): ĉe „↓ .md“, „↓ .html“, „🖨 PDF“ kaj „Copy HTML“ (kaj ĉe Ctrl+Shift+P), la aplikaĵo serĉas en la foliumilo retpoŝtadresojn, telefonnumerojn, IBAN-ojn (mod 97), CNP-ojn (kontrolcifero), kartojn (Luhn), IP-adresojn, ŝlosilojn/ĵetonojn, adresojn kaj nomojn (la lastaj kun malalta fidindeco). Se ĝi trovas ion, ĝi ne eksportas ĝis vi elektas: „Mask the checked ones and continue“, „Continue without masking“ aŭ „Cancel“. **La dokumento en la redaktilo ne estas modifita**: nur maskita kopio estas eksportita. La opcio povas esti malŝaltita el la eksporta panelo (la prefero estas memorata).
- **„🛡 Check the document now“** (eksporta panelo): skanas la nunan dokumenton; se ĝi trovas personajn datumojn, vi povas krei **novan dokumenton** kun ili maskitaj (la originalo restas netuŝita).
- **Loka senc-bazita serĉo tra dokumentoj** (`FFF.search`: BM25, normaligo de diakritaĵoj, proksimaj formoj, emfazitaj eltiraĵoj; sen reto). Ĝi anstataŭas la simplan subĉenan kongruon, kun sama interfaco; se la ilaro mankas, la malnova varianto estas uzata.
- **Indikilo de privateco** en la panelo „Documents“: la dokumentoj restas en la aparato, la aplikaĵo faras neniujn retajn petojn (CSP: `default-src 'self'`, sen `connect-src`; kontrolite en testoj: 0 petoj). La travidebla etikedo (premu la version en „About“) proponas eksportadon/importadon/forigon de `.fff.json` kun laŭvola pasvorta ĉifrado (AES-GCM, PBKDF2).
- **Alirebleco:** la modalaj fenestroj nun havas `role="dialog"`, `aria-modal` kaj nomon, kaj la sciigo (`#toast`) estas regiono `status`; axe-core: 0 malobservoj (antaŭe la eksporta panelo havis unu malobservon „region“).

### 1.2.2 — 2026-10-22
- Konsiletoj de la ilobreto kaj de la serĉo, alireblecaj etikedoj, loktenilo de la redaktilo, helpo pri sintakso, butonoj de kodblokoj kaj la paĝa titolo/priskribo nun estas tradukitaj en ĉiujn lingvojn; la nemodifita bonvena dokumento sekvas la interfacan lingvon.

### Limoj
- La detektado de personaj datumoj estas heŭristika: ĝi povas preterlasi aŭ erare marki erojn. Ĝi ne anstataŭas vian propran kontrolon antaŭ ol publikigi tekston.
- Nur la Markdown-teksto estas skanita, ne bildoj aŭ dosieroj alkroĉitaj per data-URI.
- La tradukoj de la novaj tekstoj en fr/it/es/pt/de/hu estas aŭtomataj kaj **ne kontrolitaj de denaskaj parolantoj**.

**Ilaro FFF.** El `fff-kit` (algluita en `index.html`, sen reto) estas uzataj la moduloj `core, label, bundle, pii, search`. La CSP-politiko **ne estis ŝanĝita**, krom la `sha256`-haŝoj de la enliniaj skriptoj (la stilo de la dialogo pri personaj datumoj estas injektita en `<style>`, kovrita de la jam ekzistanta `style-src 'unsafe-inline'`; neniu nova gastiga komputilo).

## Uzgvidilo

Fulmklavoj (montrataj en la aplikaĵo):

- Ctrl B grasa, Ctrl I kursiva, Ctrl K ligilo, Ctrl ` enlinia kodo
- Ctrl F serĉi / anstataŭigi
- Ctrl S konservi
- Ctrl E eksporti
- Ctrl O dokumentoj
- Ctrl Alt N nova dokumento
- Tab krommarĝeno

Paŝoj:

1. Skribu en la panelo „Markdown source“; la antaŭrigardo aperas apude; la ŝaltiloj ✍️ Editor kaj 👁️ Preview elektas la montratan panelon.
2. Administru dokumentojn el „Documents“ (Ctrl O): „Import .md“ aŭ „＋ New document“.
3. Eksportu el „Export“ (Ctrl E): „↓ .md“, „↓ .html“, „🖨 PDF“ (elektu „Save as PDF“ en la presa dialogo) aŭ „⧉ Copy“.
4. Ĝustigu la etoson, lingvon kaj opciojn en „Settings“.
5. Por forigi ĉion, kion la aplikaĵo konservis, uzu „Delete all data“ en Agordoj.

## Privateco kaj reto

- Dokumentoj kaj agordoj estas konservitaj en `localStorage` (ŝlosiloj `markdownatelier.v1` kaj `markdownatelier.settings.v1`); la indikilo „Saved locally“ montras la staton.
- La CSP-politiko ne plu permesas arbitrajn enliniajn skriptojn (`script-src` per SHA-256-haŝo, sen `'unsafe-inline'`).
- La aplikaĵo faras neniujn retajn petojn (neniu `fetch`, CDN aŭ eksteraj skriptoj). Ĝi enhavas nur ligilojn, malfermatajn per klako, al Buy Me a Coffee kaj chiuta.github.io.
- Datumoj ne estas sinkronigitaj inter aparatoj; por sekurkopio, eksportu la dosierojn.

## Loka / senreta uzo

Elŝutu `index.html` kaj malfermu ĝin en foliumilo; interreto ne necesas.

## Historio / Ŝanĝoprotokolo

### 2.2.0 — 2026-10-27
- Subaro de Mermaid (flowchart/graph kaj sequenceDiagram) desegnita loke kiel SVG, kun klara mesaĝo pri nesubtenata sintakso; testoj en `tests/mermaid.test.mjs` (30 kontroloj). PDF per presado jam ekzistis kaj nun estas dokumentita.

### 2.1.0 — 2026-10-27
- Nova eksportado al Word `.docx` sen biblioteko (ZIP-verkilo + WordprocessingML), ankaŭ kovrita de la kontrolo de personaj datumoj; testoj en `tests/docx.test.mjs` (45 kontroloj; ankaŭ validigita per pandoc kaj LibreOffice).
- Dokumentita: fokusa reĝimo kaj versihistorio jam ekzistas; Mermaid kaj denaska PDF-dosiero estas markitaj kiel planitaj.
- Tekstoj en 8 lingvoj (fr/it/es/pt/de/hu estas aŭtomataj, ne kontrolitaj de denaskaj parolantoj).

### 2.0.0 — 2026-10-26

- **Branĉantaj versioj** (butono History): konservu versiojn, branĉigu el la nuna teksto, ŝanĝu branĉojn, komparu ajnan version kun la nuna teksto (vortodiferenco) kaj restarigu. La kunfando estas trivoja (komuna bazo, linia) kun konfliktaj markoj `<<<<<<<`. Konservita loke ene de la dokumento.
- **Ankritaj komentoj** sur la elektita trairejo; ili restas en la dokumento kaj ne estas eksportitaj.

### 1.2.9 — 2026-10-23

- Markdown: la URL de ligilo (`[a](https://site/_x_/y)`) estis difektita de la reguloj pri emfazo (`_ * ~ ^ ==` fariĝis `<em>`/`<sub>`/`<mark>` ene de `href`); la malfermaj etikedoj de ligiloj kaj bildoj nun estas protektitaj. Neniu XSS estis trovita.

### 1.2.8 — 2026-10-23

- Revizio de fff-kit 1.2.0: la averto pri i18n-pariteco estas falsa pozitivo (la ŝlosiloj estas kompletigitaj dum rulado); dokumentita kiel pravigita escepto en `fff.config.json`. Neniu funkcia ŝanĝo.

### 1.2.6 — 2026-10-22

fff-kit 1.1.4: tuŝcelaj areoj kaj minimuma teksta grando. Tuŝceloj/teksto korektitaj en la aplikaĵo.

### 1.2.5 — 2026-10-22

fff-kit 1.1.2: PBKDF2 kun 600 000 iteracioj, protekto kontraŭ clickjacking.

### 1.2.4 — 2026-10-22
- Unu sola H1 por paĝo: „# Title“ en la dokumento aperas en la antaŭrigardo kiel H2 kun la sama aspekto.
- Sur mallarĝaj ekranoj la formata breto faldiĝas al nova linio anstataŭ esti tranĉita flanke; ĝiaj butonoj estas pli grandaj (36 px).
- La denaskaj dialogoj confirm() (forigi dokumenton, forigi ĉion) estis anstataŭitaj de tradukita alirebla dialogo.
- Movebla: neniu teksto sub 12 px kaj tuŝceloj de almenaŭ 24 px (WCAG 2.5.8).

- **1.2.3 — 2026-10-22:** la butonoj „Replace“ kaj „All“ de la serĉa breto kaj la alirebleca etikedo de la lingvoelektilo nun estas tradukitaj en ĉiujn lingvojn (ne plu rumanaj restaĵoj).
- **1.1.0 — 2026-10-14:** loka kontrolo de personaj datumoj antaŭ eksportado/kopiado (`FFF.pii`), „Check now“ kun nova maskita dokumento, loka senc-bazita serĉo (`FFF.search`), indikilo de privateco, travidebla etikedo kaj ĉifrita sekurkopio (`FFF.bundle`), `role="dialog"` sur fenestroj; testoj en `tests/fff-r8.test.mjs`.
- 1.0.0 — 2026-10-12: la versio kaj la dato de la lasta ĝisdatigo estas montrataj en la aplikaĵo
- Rondo 7: `~sub~` funkcias ankaŭ meze de vortoj (H~2~O, CO~2~); nova dokumento aŭtomate ricevas la titolon de la unua Markdown-titolo (`# ...`) kondiĉe ke la titolo ne estis mane redaktita; pli bona kontrasto por ~~trastrekita~~ teksto.
- Sur mallarĝaj ekranoj (360 px) la supra breto kaj la statusa breto ne plu superfluas la ekranon; la dokumenta titolo moviĝas al aparta linio, kaj la butono Agordoj estas videbla.
- La ŝaltilo „Editor / Preview“ nun aperas sur movebla (ĝi estis kaŝita de superregita CSS-regulo).
- Dokumentoj: serĉo en titoloj/enhavo, Backup .json kaj Restore (kun validigo kaj erarmesaĝo); malhela etoso defaŭlte ĉe la unua ruliĝo se la sistemo preferas ĝin; CSP `script-src` per haŝo anstataŭ `'unsafe-inline'`.
- Aldonita titolo de nivelo 1 (vide kaŝita) por ekranlegiloj; kontrolo per axe-core: 0 malobservoj ĉe 1280 kaj 360 px.

## Licenco

MIT — vidu la dosieron LICENSE

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf

## Resumo angla

MarkdownAtelier estas unudosiera redaktilo de Markdown kun viva antaŭrigardo, dokumentadministrilo, serĉo/anstataŭigo, ekvacioj de LaTeX al MathML, tabeloj, piednotoj kaj eksportado al .md, .html kaj PDF (per presado). Dokumentoj estas konservitaj en la localStorage de la foliumilo. 8 interfacaj lingvoj. Neniuj retaj petoj.
