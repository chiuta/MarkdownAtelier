# MarkdownAtelier

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.4.3 · **Ultima renovatio:** 2026-11-22

**Status:** stabilis · **Sine retis:** plene

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Officina scribendi in Markdown cum praevisione, exportatione et documentis localiter servatis.

**In rete:** https://chiuta.github.io/MarkdownAtelier/

![Imago tabulae](screenshot.en.png)

## Quid sit

MarkdownAtelier est editor Markdown in uno tantum fasciculo HTML, cum praevisione iuxta posita, administratore documentorum, quaestione/substitutione et exportatione in .md, .html et PDF (per impressionem). Documenta tua in navigatro tuo manent.

## Facultates

- Editor („Editor“) et praevisio („Preview“), cum volutatione synchronizata ad libitum et „Modo intento“.
- Taenia formandi (H1, H2, H3, B, I etc.), numerator verborum, litterarum et minutorum lectionis, index „Linea : columna“.
- Syntaxis: tituli, crassum, cursivum, deletum, ==illustratum==, codex in linea, ~index inferior~, ^index superior^, indices et indices probationis, citationes, tabulae GFM, adnotationes infimae, frusta codicis cum lingua, aequationes `$inline$` et `$$block$$` (LaTeX in MathML nativum conversum), index capitum automaticus `[[toc]]`, detalia plicabilia `::: details`.
- Optiones: thema, lingua interfaciei (English, Română, Français, Italiano, Español, Português, Deutsch, Magyar), involutio linearum, numeri linearum, numeratio automatica titulorum in indice capitum, typographia sollers, codices emoji (`:rocket:` fit 🚀), magnitudo textus.
- Documenta: „Import .md“, „＋ New document“, index documentorum cum quaestione (in titulis et textu), „Backup .json“ (omnia documenta in uno fasciculo) et „Restore“ (documenta ex exemplari tutelae addit, sine superscribendo ea quae iam sunt).
- Primo usu, sine optionibus servatis, applicatio thema obscurum „midnight“ eligit, si systema id mavult.
- Exportatio: .md, .html per se constans, PDF (impressio), „Copy HTML to clipboard“; tabula indicis capitum et auxilium syntaxis.
- **Exportatio in Word `.docx` (2.1.0):** „↓ .docx“ in tabula exportationis (etiam inspectione datorum personalium comprehensum). In navigatro aedificata sine bibliotheca: scriptor ZIP parvus (CRC-32) + WordprocessingML ex eodem HTML ac praevisio generatum. Servat titulos (Heading 1-6, ut tabula navigationis Word operetur), crassum/cursivum/deletum/illustratum/indicem inferiorem et superiorem, codicem in linea, nexus, indices punctatos et numeratos (inclusos, quisque `ol` ab 1 renovatur), indices probationis (☑/☐), citationes, tabulas (lineam capitis, ordinationem columnarum), frusta codicis (latitudine aequali, umbrata), lineas horizontales, adnotationes infimas et frusta plicabilia (ut textum simplicem). **Fines:** imagines fiunt textus eorum alternativus inter uncinos quadratos; aequationes ut textus linearis scribuntur (`E=mc^2`, `(a)/(b)`), non ut aequationes Word nativae; codex colore syntaxis caret; nexus interni (`#...`) fiunt textus simplex; fasciculus non comprimitur (ZIP „stored“). **Probatum** cum pandoc et LibreOffice (aperitur et in PDF convertitur); **cum Microsoft Word non temptatum** - in instalatione vera inspiciendum.
- **Iam adest (nulla mutatio in 2.1.0):** *modus intentus* (Optiones → „Modo intento“) et *historia versionum localis* (rami, differentia verborum, confusio trium partium; vide 2.0.0).
- **Diagrammata Mermaid (2.2.0, pars compacta):** frustum ```` ```mermaid ```` cum `flowchart`/`graph` (TB/TD/BT/LR/RL, formae nodorum `[ ] ( ) ([ ]) (( )) { }`, sagittae `--> --- -.-> ==>` cum titulis, catenae, cycli) vel `sequenceDiagram` (`participant`/`actor`, `->> -->> -> --> -x -)`, notae, nuntii ad se ipsum) localiter ut SVG in linea delineatur, coloribus themae utens et recte imprimitur. Syntaxis non sustentata (`subgraph`, `style`/`classDef`, `loop`/`alt`, `activate`, `&`, alia genera diagrammatum) vel fines excessi (60 nodi, 120 nexus, 24 participantes, 150 eventus) nuntium clarum cum numero lineae monstrat (8 linguae; fr/it/es/pt/de/hu sunt translationes automaticae), et fons frustum codicis manet. Dispositio nostra est et simplicior quam Mermaid officialis; non est plena Mermaid exsecutio.
- **PDF per impressionem (iam adest):** bulla „PDF“ / Shift+P, tabula stili impressionis; exportatio manet impressio navigatri → „Save as PDF“.
- **Destinatum (non exsecutum):** alia genera diagrammatum Mermaid (classes, status, ER, gantt, pie...), `subgraph` et ornatus, et *fasciculus PDF nativus* (scriptor PDF manu scriptus periculum typographiae deterioris non meretur).

## Novae facultates (1.1.0)

- **Inspectio localis datorum personalium ante exportationem vel exscriptionem** (`FFF.pii`): in „↓ .md“, „↓ .html“, „🖨 PDF“ et „Copy HTML“ (et in Ctrl+Shift+P), applicatio in navigatro quaerit inscriptiones electronicas, numeros telephonicos, IBAN (mod 97), CNP (nota probationis), tesseras (Luhn), IP, claves/signa, inscriptiones et nomina (haec cum fiducia exigua). Si quid invenit, non exportat donec eligas: „Mask the checked ones and continue“, „Continue without masking“ vel „Cancel“. **Documentum in editore non mutatur**: tantum exemplar obtectum exportatur. Optio ex tabula exportationis exstingui potest (electio servatur).
- **„🛡 Check the document now“** (tabula exportationis): documentum currens perscrutatur; si data personalia invenit, **novum documentum** cum eis obtectis creare potes (originale intactum manet).
- **Quaestio localis per significationem inter documenta** (`FFF.search`: BM25, normalizatio diacriticorum, formae propinquae, fragmenta illustrata; sine rete). Simplicem congruentiam subcatenae substituit, eadem interfacie; si instrumentorum copia deest, vetus varians adhibetur.
- **Index secreti** in tabula „Documents“: documenta in instrumento manent, applicatio nullas petitiones retis facit (CSP: `default-src 'self'`, sine `connect-src`; in probationibus verificatum: 0 petitiones). Tessera perspicuitatis (preme versionem in „About“) exportationem/importationem/deletionem `.fff.json` cum encryptione optionali per tesseram (AES-GCM, PBKDF2) praebet.
- **Accessibilitas:** fenestrae modales nunc habent `role="dialog"`, `aria-modal` et nomen, et notificatio (`#toast`) est regio `status`; axe-core: 0 violationes (antea tabula exportationis unam violationem „region“ habebat).

### 1.2.2 — 2026-10-22
- Monita taeniae instrumentorum et quaestionis, tesserae accessibilitatis, locum tenens editoris, auxilium syntaxis, bullae frustorum codicis et titulus/descriptio paginae nunc in omnes linguas translata sunt; documentum salutationis immutatum linguam interfaciei sequitur.

### Fines
- Detectio datorum personalium heuristica est: res omittere vel perperam signare potest. Inspectionem tuam ante textum publicandum non substituit.
- Tantum textus Markdown perscrutatur, non imagines vel fasciculi per data-URI adnexi.
- Translationes textuum novorum in fr/it/es/pt/de/hu automaticae sunt et **a locutoribus nativis non verificatae**.

**Instrumentarium FFF.** Ex `fff-kit` (in `index.html` inserto, sine rete) moduli `core, label, bundle, pii, search` adhibentur. Consilium CSP **non mutatum est** praeter notas `sha256` scriptorum in linea (stilus dialogi datorum personalium in `<style>` infunditur, quod iam praesenti `style-src 'unsafe-inline'` comprehenditur; nullus hospes novus).

## Manuale usoris

Compendia tabulae clavium (in applicatione monstrata):

- Ctrl B crassum, Ctrl I cursivum, Ctrl K nexus, Ctrl ` codex in linea
- Ctrl F quaerere / substituere
- Ctrl S servare
- Ctrl E exportare
- Ctrl O documenta
- Ctrl Alt N novum documentum
- Tab indentare

Gradus:

1. Scribe in tabula „Markdown source“; praevisio iuxta apparet; commutatores ✍️ Editor et 👁️ Preview tabulam monstrandam eligunt.
2. Documenta administra ex „Documents“ (Ctrl O): „Import .md“ vel „＋ New document“.
3. Exporta ex „Export“ (Ctrl E): „↓ .md“, „↓ .html“, „🖨 PDF“ (elige „Save as PDF“ in dialogo impressionis) vel „⧉ Copy“.
4. Thema, linguam et optiones in „Settings“ accommoda.
5. Ut omnia quae applicatio servavit deleas, „Delete all data“ in Optionibus utere.

## Secretum et rete

- Documenta et optiones in `localStorage` servantur (claves `markdownatelier.v1` et `markdownatelier.settings.v1`); index „Saved locally“ statum monstrat.
- Consilium CSP scripta in linea arbitraria iam non permittit (`script-src` per notam SHA-256, sine `'unsafe-inline'`).
- Applicatio nullas petitiones retis facit (nullum `fetch`, CDN vel scripta externa). Nexus tantum continet, ad clicum apertos, ad Buy Me a Coffee et chiuta.github.io.
- Data inter instrumenta non synchronizantur; ad exemplar tutelae, fasciculos exporta.

## Usus localis / sine rete

Descarica `index.html` et in navigatro aperi; interrete non requiritur.

## Historia / Index mutationum

### 2.2.0 — 2026-10-27
- Pars Mermaid (flowchart/graph et sequenceDiagram) localiter ut SVG delineata, cum nuntio claro de syntaxi non sustentata; probationes in `tests/mermaid.test.mjs` (30 verificationes). PDF per impressionem iam aderat et nunc documentatum est.

### 2.1.0 — 2026-10-27
- Nova exportatio in Word `.docx` sine bibliotheca (scriptor ZIP + WordprocessingML), etiam inspectione datorum personalium comprehensa; probationes in `tests/docx.test.mjs` (45 verificationes; etiam cum pandoc et LibreOffice validatum).
- Documentatum: modus intentus et historia versionum iam adsunt; Mermaid et fasciculus PDF nativus ut destinata notantur.
- Textus in 8 linguis (fr/it/es/pt/de/hu automatici sunt, a locutoribus nativis non verificati).

### 2.0.0 — 2026-10-26

- **Versiones ramosae** (bulla History): versiones serva, ex textu currenti ramifica, ramos muta, quamlibet versionem cum textu currenti compara (differentia verborum) et restitue. Confusio trium partium est (basis communis, per lineas) cum notis conflictus `<<<<<<<`. Localiter intra documentum servatur.
- **Commentaria ancorata** in loco selecto; in documento manent et non exportantur.

### 1.2.9 — 2026-10-23

- Markdown: URL nexus (`[a](https://site/_x_/y)`) regulis emphasis corrumpebatur (`_ * ~ ^ ==` fiebant `<em>`/`<sub>`/`<mark>` intra `href`); notae aperientes nexuum et imaginum nunc protectae sunt. Nullum XSS inventum est.

### 1.2.8 — 2026-10-23

- Recognitio fff-kit 1.2.0: monitum de paritate i18n falsum positivum est (claves tempore exsecutionis complentur); ut exceptio iustificata in `fff.config.json` documentatum est. Nulla mutatio functionalis.

### 1.2.6 — 2026-10-22

fff-kit 1.1.4: areae tactus et magnitudo minima textus. Areae tactus/textus in applicatione correctae.

### 1.2.5 — 2026-10-22

fff-kit 1.1.2: PBKDF2 cum 600 000 iterationibus, protectio contra clickjacking.

### 1.2.4 — 2026-10-22
- Unum tantum H1 per paginam: „# Title“ in documento in praevisione ut H2 eiusdem speciei monstratur.
- In tabulis angustis taenia formandi in novam lineam involvitur loco ut a latere praecidatur; bullae eius maiores sunt (36 px).
- Dialogi nativi confirm() (documentum delere, omnia delere) dialogo translato et accessibili substituti sunt.
- Mobile: nullus textus infra 12 px et areae tactus saltem 24 px (WCAG 2.5.8).

- **1.2.3 — 2026-10-22:** bullae „Replace“ et „All“ taeniae quaestionis et tessera accessibilitatis selectoris linguae nunc in omnes linguas translatae sunt (nullae iam reliquiae Romanicae).
- **1.1.0 — 2026-10-14:** inspectio localis datorum personalium ante exportationem/exscriptionem (`FFF.pii`), „Check now“ cum novo documento obtecto, quaestio localis per significationem (`FFF.search`), index secreti, tessera perspicuitatis et exemplar tutelae encryptum (`FFF.bundle`), `role="dialog"` in fenestris; probationes in `tests/fff-r8.test.mjs`.
- 1.0.0 — 2026-10-12: versio et dies ultimae renovationis in applicatione monstrantur
- Circuitus 7: `~sub~` etiam in medio verborum operatur (H~2~O, CO~2~); novum documentum titulum primi tituli Markdown (`# ...`) automatice accipit, dum titulus manu non est mutatus; contrastus melior pro textu ~~deleto~~.
- In tabulis angustis (360 px) taenia superior et taenia status tabulam non iam excedunt; titulus documenti in lineam separatam transit, et bulla Optionum conspicua est.
- Commutator „Editor / Preview“ nunc in mobili apparet (regula CSS superscripta eum celaverat).
- Documenta: quaestio in titulis/contentis, Backup .json et Restore (cum validatione et nuntio erroris); thema obscurum per defaltam primo usu si systema id mavult; CSP `script-src` per notam loco `'unsafe-inline'`.
- Titulus gradus primi (visu occultus) pro lectoribus tabulae additus; verificatio axe-core: 0 violationes in 1280 et 360 px.

## Licentia

MIT — vide fasciculum LICENSE

## Auctor

Alexio — Alexandru-Ionuț Chiuță, contactus: alexio@trom.tf

## Summarium Anglicum

MarkdownAtelier est editor Markdown in uno fasciculo cum praevisione viva, administratore documentorum, quaestione/substitutione, aequationibus LaTeX in MathML, tabulis, adnotationibus infimis et exportatione in .md, .html et PDF (per impressionem). Documenta in localStorage navigatri servantur. 8 linguae interfaciei. Nullae petitiones retis.
