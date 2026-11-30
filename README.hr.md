# MarkdownAtelier

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.4.3 · **Posljednje ažuriranje:** 22. 11. 2026.

**Status:** stabilna · **Izvan mreže:** potpuno

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Radionica za pisanje u Markdownu s pregledom, izvozom i lokalno spremljenim dokumentima.

**Uživo:** https://chiuta.github.io/MarkdownAtelier/

![Snimka zaslona](screenshot.en.png)

## Što je to

MarkdownAtelier je uređivač Markdowna u jednoj HTML datoteci, s pregledom uz tekst, upraviteljem dokumenata, pretraživanjem i zamjenom te izvozom u .md, .html i PDF (putem ispisa). Vaši dokumenti ostaju u vašem pregledniku.

## Značajke

- Uređivač („Uređivač“) i pregled („Pregled“), s neobveznim sinkroniziranim pomicanjem i „Načinom fokusa“.
- Traka za oblikovanje (H1, H2, H3, B, I itd.), brojač riječi, znakova i minuta čitanja, pokazatelj „Redak : stupac“.
- Sintaksa: naslovi, podebljano, kurziv, precrtano, ==isticanje==, ugrađeni kod, ~donji indeks~, ^gornji indeks^, popisi i kontrolni popisi, citati, GFM tablice, bilješke, blokovi koda s jezikom, jednadžbe `$u retku$` i `$$blok$$` (LaTeX se pretvara u izvorni MathML), automatski sadržaj `[[toc]]`, sklopivi blokovi `::: details`.
- Postavke: tema, jezik sučelja (English, Română, Français, Italiano, Español, Português, Deutsch, Magyar), prijelom redaka, numeriranje redaka, automatsko numeriranje naslova u sadržaju, pametna tipografija, kodovi emojija (`:rocket:` postaje 🚀), veličina teksta.
- Dokumenti: „Uvezi .md“, „＋ Novi dokument“, popis dokumenata s pretraživanjem (u naslovima i tekstu), „Sigurnosna kopija .json“ (svi dokumenti u jednoj datoteci) i „Vrati“ (dodaje dokumente iz sigurnosne kopije, bez prepisivanja postojećih).
- Pri prvom pokretanju, ako nema spremljenih postavki, aplikacija bira tamnu temu „midnight“ ako je sustav preferira.
- Izvoz: .md, samostalni .html, PDF (ispis), „Kopiraj HTML u međuspremnik“; ploča sa sadržajem i pomoć o sintaksi.
- **Izvoz u Word `.docx` (2.1.0):** „↓ .docx“ u ploči izvoza (obuhvaćen je i provjerom osobnih podataka). Izrađuje se u pregledniku bez biblioteke: mali ZIP pisač (CRC-32) + WordprocessingML generiran iz istog HTML-a kao i pregled. Zadržava naslove (Naslov 1–6, pa radi navigacijsko okno Worda), podebljano/kurziv/precrtano/isticanje/donji i gornji indeks, ugrađeni kod, poveznice, popise s grafičkim oznakama i numerirane popise (ugniježđene, svaki `ol` počinje od 1), kontrolne popise (☑/☐), citate, tablice (redak zaglavlja, poravnanje stupaca), blokove koda (jednake širine znakova, zasjenjeni), vodoravne crte, bilješke i sklopive blokove (kao običan tekst). **Ograničenja:** slike postaju svoj zamjenski tekst u uglatim zagradama; jednadžbe se zapisuju linearnim tekstom (`E=mc^2`, `(a)/(b)`), a ne kao izvorne jednadžbe Worda; kod nije obojen prema sintaksi; unutarnje poveznice (`#...`) postaju običan tekst; datoteka nije komprimirana (ZIP „stored“). **Provjereno** pomoću pandoca i LibreOfficea (otvara se i pretvara u PDF); **nije testirano u programu Microsoft Word** – treba provjeriti na stvarnoj instalaciji.
- **Već postoji (bez promjene u 2.1.0):** *način fokusa* (Postavke → „Način fokusa“) i *lokalna povijest verzija* (grane, usporedba po riječima, trosmjerno spajanje; vidi 2.0.0).
- **Mermaid dijagrami (2.2.0, kompaktan podskup):** blok ```` ```mermaid ```` s `flowchart`/`graph` (TB/TD/BT/LR/RL, oblici čvorova `[ ] ( ) ([ ]) (( )) { }`, strelice `--> --- -.-> ==>` s oznakama, lanci, ciklusi) ili `sequenceDiagram` (`participant`/`actor`, `->> -->> -> --> -x -)`, bilješke, poruke samome sebi) crta se lokalno kao ugrađeni SVG, koristi boje teme i ispravno se ispisuje. Nepodržana sintaksa (`subgraph`, `style`/`classDef`, `loop`/`alt`, `activate`, `&`, drugi tipovi dijagrama) ili prekoračenje ograničenja (60 čvorova, 120 veza, 24 sudionika, 150 događaja) prikazuje jasnu poruku s brojem retka (8 jezika; fr/it/es/pt/de/hu su automatski prijevodi), a izvor ostaje blok koda. Raspored je naš vlastiti i jednostavniji od službenog Mermaida; nije potpuna implementacija Mermaida.
- **PDF ispisom (već postoji):** gumb „PDF“ / Shift+P, stilovi za ispis; izvoz i dalje ide preko ispisa preglednika → „Spremi kao PDF“.
- **Planirano (nije implementirano):** drugi tipovi Mermaid dijagrama (klasni, stanja, ER, Gantt, tortni itd.), `subgraph` i stiliziranje te *izvorna PDF datoteka* (ručno pisan PDF pisač ne vrijedi rizika lošije tipografije).

## Nove značajke (1.1.0)

- **Lokalna provjera osobnih podataka prije izvoza ili kopiranja** (`FFF.pii`): pri „↓ .md“, „↓ .html“, „🖨 PDF“ i „Kopiraj HTML“ (te pri Ctrl+Shift+P) aplikacija u pregledniku traži e-adrese, brojeve telefona, IBAN-ove (mod 97), CNP-ove (kontrolna znamenka), kartice (Luhn), IP adrese, ključeve/tokene, adrese i imena (potonja s niskom pouzdanošću). Ako nešto pronađe, ne izvozi dok ne odaberete: „Maskiraj označeno i nastavi“, „Nastavi bez maskiranja“ ili „Odustani“. **Dokument u uređivaču se ne mijenja**: izvozi se samo maskirana kopija. Opcija se može isključiti u ploči izvoza (postavka se pamti).
- **„🛡 Provjeri dokument sada“** (ploča izvoza): skenira trenutni dokument; ako pronađe osobne podatke, možete stvoriti **novi dokument** s maskiranim podacima (izvornik ostaje netaknut).
- **Lokalno pretraživanje dokumenata po značenju** (`FFF.search`: BM25, normalizacija dijakritika, bliski oblici, istaknuti ulomci; bez mreže). Zamjenjuje jednostavno podudaranje podniza, s istim sučeljem; ako komplet nedostaje, koristi se stara inačica.
- **Pokazatelj privatnosti** u ploči „Dokumenti“: dokumenti ostaju na uređaju, aplikacija ne šalje mrežne zahtjeve (CSP: `default-src 'self'`, bez `connect-src`; provjereno u testovima: 0 zahtjeva). Oznaka transparentnosti (pritisnite verziju u „O aplikaciji“) nudi izvoz/uvoz/brisanje `.fff.json` s neobveznim šifriranjem lozinkom (AES-GCM, PBKDF2).
- **Pristupačnost:** modalni prozori sada imaju `role="dialog"`, `aria-modal` i naziv, a obavijest (`#toast`) je regija `status`; axe-core: 0 povreda (prije je ploča izvoza imala jednu povredu „region“).

### 1.2.2 — 2026-10-22
- Opisi alatne trake i pretraživanja, oznake pristupačnosti, rezervirani tekst uređivača, pomoć o sintaksi, gumbi blokova koda i naslov/opis stranice sada su prevedeni na sve jezike; neizmijenjeni uvodni dokument prati jezik sučelja.

### Ograničenja
- Otkrivanje osobnih podataka je heurističko: može propustiti ili pogrešno označiti stavke. Ne zamjenjuje vašu vlastitu provjeru prije objave teksta.
- Skenira se samo tekst Markdowna, ne i slike ni datoteke priložene putem data-URI.
- Prijevodi novih tekstova na fr/it/es/pt/de/hu su automatski i **nisu provjereni od izvornih govornika**.

**FFF komplet.** Iz `fff-kit` (umetnutog u `index.html`, bez mreže) koriste se moduli `core, label, bundle, pii, search`. CSP pravilnik **nije mijenjan**, osim `sha256` sažetaka ugrađenih skripti (stil dijaloga za osobne podatke ubacuje se u `<style>`, što pokriva već postojeći `style-src 'unsafe-inline'`; nema novog hosta).

## Korisnički vodič

Tipkovnički prečaci (prikazani u aplikaciji):

- Ctrl B podebljano, Ctrl I kurziv, Ctrl K poveznica, Ctrl ` ugrađeni kod
- Ctrl F traži / zamijeni
- Ctrl S spremi
- Ctrl E izvoz
- Ctrl O dokumenti
- Ctrl Alt N novi dokument
- Tab uvlaka

Koraci:

1. Pišite u ploči „Markdown izvor“; pregled se pojavljuje uz nju; prekidači ✍️ Uređivač i 👁️ Pregled biraju prikazanu ploču.
2. Upravljajte dokumentima iz „Dokumenti“ (Ctrl O): „Uvezi .md“ ili „＋ Novi dokument“.
3. Izvezite iz „Izvoz“ (Ctrl E): „↓ .md“, „↓ .html“, „🖨 PDF“ (u dijalogu ispisa odaberite „Spremi kao PDF“) ili „⧉ Kopiraj“.
4. Prilagodite temu, jezik i opcije u „Postavkama“.
5. Za brisanje svega što je aplikacija spremila koristite „Izbriši sve podatke“ u Postavkama.

## Privatnost i mreža

- Dokumenti i postavke čuvaju se u `localStorage` (ključevi `markdownatelier.v1` i `markdownatelier.settings.v1`); pokazatelj „Spremljeno lokalno“ prikazuje stanje.
- CSP pravilnik više ne dopušta proizvoljne ugrađene skripte (`script-src` po SHA-256 sažetku, bez `'unsafe-inline'`).
- Aplikacija ne šalje mrežne zahtjeve (nema `fetch`, CDN-a ni vanjskih skripti). Sadrži samo poveznice, otvorene klikom, na Buy Me a Coffee i chiuta.github.io.
- Podaci se ne sinkroniziraju među uređajima; za sigurnosnu kopiju izvezite datoteke.

## Lokalna uporaba / izvan mreže

Preuzmite `index.html` i otvorite ga u pregledniku; internet nije potreban.

## Povijest / popis promjena

### 2.2.0 — 2026-10-27
- Podskup Mermaida (flowchart/graph i sequenceDiagram) crta se lokalno kao SVG, s jasnom porukom za nepodržanu sintaksu; testovi u `tests/mermaid.test.mjs` (30 provjera). PDF ispisom već je postojao i sada je dokumentiran.

### 2.1.0 — 2026-10-27
- Novi izvoz u Word `.docx` bez biblioteke (ZIP pisač + WordprocessingML), također obuhvaćen provjerom osobnih podataka; testovi u `tests/docx.test.mjs` (45 provjera; potvrđeno i pomoću pandoca i LibreOfficea).
- Dokumentirano: način fokusa i povijest verzija već postoje; Mermaid i izvorna PDF datoteka označeni su kao planirani.
- Tekstovi na 8 jezika (fr/it/es/pt/de/hu su automatski, nisu provjereni od izvornih govornika).

### 2.0.0 — 2026-10-26

- **Verzije s granama** (gumb Povijest): spremajte verzije, granajte od trenutnog teksta, prebacujte grane, usporedite bilo koju verziju s trenutnim tekstom (usporedba po riječima) i vraćajte. Spajanje je trosmjerno (zajednička osnova, po retcima) s oznakama sukoba `<<<<<<<`. Pohranjuje se lokalno unutar dokumenta.
- **Usidreni komentari** na odabrani odlomak; ostaju u dokumentu i ne izvoze se.

### 1.2.9 — 2026-10-23

- Markdown: URL poveznice (`[a](https://site/_x_/y)`) bio je unakažen pravilima isticanja (`_ * ~ ^ ==` postajali su `<em>`/`<sub>`/`<mark>` unutar `href`); početne oznake poveznica i slika sada su zaštićene. XSS nije pronađen.

### 1.2.8 — 2026-10-23

- Revizija fff-kit 1.2.0: upozorenje o paritetu i18n je lažno pozitivno (ključevi se dopunjuju tijekom izvođenja); dokumentirano kao opravdana iznimka u `fff.config.json`. Bez funkcionalne promjene.

### 1.2.6 — 2026-10-22

fff-kit 1.1.4: površine dodira i minimalna veličina teksta. Površine dodira/tekst ispravljeni u aplikaciji.

### 1.2.5 — 2026-10-22

fff-kit 1.1.2: PBKDF2 sa 600 000 iteracija, zaštita od clickjackinga.

### 1.2.4 — 2026-10-22
- Jedan H1 po stranici: „# Naslov“ u dokumentu prikazuje se u pregledu kao H2 istog izgleda.
- Na uskim zaslonima traka za oblikovanje se prelama umjesto da bude odrezana sa strane; njezini su gumbi veći (36 px).
- Izvorni dijalozi confirm() (brisanje dokumenta, brisanje svega) zamijenjeni su prevedenim pristupačnim dijalogom.
- Mobilni: bez teksta ispod 12 px i s površinama dodira od najmanje 24 px (WCAG 2.5.8).

- **1.2.3 — 2026-10-22:** gumbi „Zamijeni“ i „Sve“ trake za pretraživanje i oznaka pristupačnosti birača jezika sada su prevedeni na sve jezike (više nema rumunjskih ostataka).
- **1.1.0 — 2026-10-14:** lokalna provjera osobnih podataka prije izvoza/kopiranja (`FFF.pii`), „Provjeri sada“ s novim maskiranim dokumentom, lokalno pretraživanje po značenju (`FFF.search`), pokazatelj privatnosti, oznaka transparentnosti i šifrirana sigurnosna kopija (`FFF.bundle`), `role="dialog"` na prozorima; testovi u `tests/fff-r8.test.mjs`.
- 1.0.0 — 2026-10-12: verzija i datum posljednjeg ažuriranja prikazuju se u aplikaciji
- Krug 7: `~donji indeks~` radi i usred riječi (H~2~O, CO~2~); novi dokument automatski dobiva naslov prvog Markdown naslova (`# ...`) dok naslov nije ručno izmijenjen; bolji kontrast ~~precrtanog~~ teksta.
- Na uskim zaslonima (360 px) gornja traka i statusna traka više ne izlaze izvan zaslona; naslov dokumenta prelazi u zaseban redak, a gumb Postavke je vidljiv.
- Prekidač „Uređivač / Pregled“ sada se pojavljuje na mobitelu (bio je skriven nadjačanim CSS pravilom).
- Dokumenti: pretraživanje u naslovima/sadržaju, Sigurnosna kopija .json i Vrati (s validacijom i porukom o pogrešci); tamna tema prema zadanim postavkama pri prvom pokretanju ako je sustav preferira; CSP `script-src` po sažetku umjesto `'unsafe-inline'`.
- Dodan je naslov prve razine (vizualno skriven) za čitače zaslona; provjera axe-core: 0 povreda pri 1280 i 360 px.

## Licencija

MIT — vidi datoteku LICENSE

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Sažetak

MarkdownAtelier je uređivač Markdowna u jednoj datoteci sa živim pregledom, upraviteljem dokumenata, pretraživanjem i zamjenom, jednadžbama iz LaTeXa u MathML, tablicama, bilješkama i izvozom u .md, .html i PDF (putem ispisa). Dokumenti se čuvaju u localStorageu preglednika. 8 jezika sučelja. Bez mrežnih zahtjeva.
