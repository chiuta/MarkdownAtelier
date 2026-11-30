# MarkdownAtelier

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.4.3 · **Ostatnia aktualizacja:** 2026-11-22

**Status:** stabilna · **Offline:** pełny

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Pracownia pisania w Markdownie z podglądem, eksportem i lokalnie zapisywanymi dokumentami.

**Na żywo:** https://chiuta.github.io/MarkdownAtelier/

![Zrzut ekranu](screenshot.en.png)

## Czym jest

MarkdownAtelier to edytor Markdown w jednym pliku HTML, z podglądem obok tekstu, menedżerem dokumentów, wyszukiwaniem/zamianą i eksportem do .md, .html oraz PDF (przez drukowanie). Twoje dokumenty pozostają w przeglądarce.

## Funkcje

- Edytor („Editor”) i podgląd („Preview”), z opcjonalnym zsynchronizowanym przewijaniem i „trybem skupienia” („Focus mode”).
- Pasek formatowania (H1, H2, H3, B, I itd.), licznik słów, znaków i minut czytania, wskaźnik „Wiersz : kolumna”.
- Składnia: nagłówki, pogrubienie, kursywa, przekreślenie, ==wyróżnienie==, kod w wierszu, ~indeks dolny~, ^indeks górny^, listy i listy kontrolne, cytaty, tabele GFM, przypisy, bloki kodu z językiem, równania `$inline$` i `$$block$$` (LaTeX konwertowany na natywny MathML), automatyczny spis treści `[[toc]]`, zwijane szczegóły `::: details`.
- Ustawienia: motyw, język interfejsu (English, Română, Français, Italiano, Español, Português, Deutsch, Magyar), zawijanie wierszy, numery wierszy, automatyczne numerowanie nagłówków w spisie treści, inteligentna typografia, kody emoji (`:rocket:` zamienia się w 🚀), rozmiar tekstu.
- Dokumenty: „Import .md”, „＋ New document”, lista dokumentów z wyszukiwaniem (w tytułach i w tekście), „Backup .json” (wszystkie dokumenty w jednym pliku) oraz „Restore” (dodaje dokumenty z kopii zapasowej, bez nadpisywania istniejących).
- Przy pierwszym uruchomieniu, bez zapisanych ustawień, aplikacja wybiera ciemny motyw „midnight”, jeśli preferuje go system.
- Eksport: .md, samodzielny .html, PDF (drukowanie), „Copy HTML to clipboard”; panel spisu treści i pomoc dotycząca składni.
- **Eksport do Worda `.docx` (2.1.0):** „↓ .docx” w panelu Export (objęty także kontrolą danych osobowych). Tworzony w przeglądarce bez biblioteki: mały zapisywacz ZIP (CRC-32) + WordprocessingML generowany z tego samego HTML co podgląd. Zachowuje nagłówki (Nagłówek 1-6, dzięki czemu działa okienko nawigacji Worda), pogrubienie/kursywę/przekreślenie/wyróżnienie/indeks dolny i górny, kod w wierszu, łącza, listy punktowane i numerowane (zagnieżdżone, każde `ol` zaczyna od 1), listy kontrolne (☑/☐), cytaty, tabele (wiersz nagłówka, wyrównanie kolumn), bloki kodu (czcionka o stałej szerokości, cieniowane), linie poziome, przypisy i zwijane bloki (jako zwykły tekst). **Ograniczenia:** obrazy zamieniają się w swój tekst alternatywny w nawiasach kwadratowych; równania są zapisywane jako tekst liniowy (`E=mc^2`, `(a)/(b)`), a nie jako natywne równania Worda; kod nie jest kolorowany składniowo; łącza wewnętrzne (`#...`) zamieniają się w zwykły tekst; plik nie jest kompresowany (ZIP „stored”). **Zweryfikowano** za pomocą pandoc i LibreOffice (otwiera się i konwertuje do PDF); **nie testowano w Microsoft Word** – do sprawdzenia na prawdziwej instalacji.
- **Już dostępne (bez zmian w 2.1.0):** *tryb skupienia* (Ustawienia → „Focus mode”) oraz *lokalna historia wersji* (gałęzie, diff na poziomie słów, scalanie trójstronne; zob. 2.0.0).
- **Diagramy Mermaid (2.2.0, zwarty podzbiór):** blok ```` ```mermaid ```` z `flowchart`/`graph` (TB/TD/BT/LR/RL, kształty węzłów `[ ] ( ) ([ ]) (( )) { }`, strzałki `--> --- -.-> ==>` z etykietami, łańcuchy, cykle) lub `sequenceDiagram` (`participant`/`actor`, `->> -->> -> --> -x -)`, notatki, komunikaty do samego siebie) jest rysowany lokalnie jako wbudowany SVG, z użyciem kolorów motywu i z poprawnym drukowaniem. Nieobsługiwana składnia (`subgraph`, `style`/`classDef`, `loop`/`alt`, `activate`, `&`, inne typy diagramów) lub przekroczenie limitów (60 węzłów, 120 połączeń, 24 uczestników, 150 zdarzeń) wyświetla czytelny komunikat z numerem wiersza (8 języków; fr/it/es/pt/de/hu to tłumaczenia automatyczne), a źródło pozostaje blokiem kodu. Układ jest nasz własny i prostszy niż w oficjalnym Mermaid; nie jest to pełna implementacja Mermaid.
- **PDF przez drukowanie (już dostępne):** przycisk „PDF” / Shift+P, arkusz stylów do druku; eksport pozostaje drukowaniem w przeglądarce → „Zapisz jako PDF”.
- **Planowane (niezaimplementowane):** inne typy diagramów Mermaid (klas, stanów, ER, Gantta, kołowe...), `subgraph` i stylizacja oraz *natywny plik PDF* (ręcznie pisany zapisywacz PDF nie jest wart ryzyka gorszej typografii).

## Nowe funkcje (1.1.0)

- **Lokalna kontrola danych osobowych przed eksportem lub skopiowaniem** (`FFF.pii`): przy „↓ .md”, „↓ .html”, „🖨 PDF” i „Copy HTML” (oraz przy Ctrl+Shift+P) aplikacja wyszukuje w przeglądarce adresy e-mail, numery telefonów, IBAN-y (mod 97), numery CNP (cyfra kontrolna), karty (Luhn), adresy IP, klucze/tokeny, adresy i imiona (te ostatnie z niską pewnością). Jeśli cokolwiek znajdzie, nie eksportuje, dopóki nie wybierzesz: „Mask the checked ones and continue”, „Continue without masking” lub „Cancel”. **Dokument w edytorze nie jest modyfikowany**: eksportowana jest tylko zamaskowana kopia. Opcję można wyłączyć w panelu Export (preferencja jest zapamiętywana).
- **„🛡 Check the document now”** (panel Export): skanuje bieżący dokument; jeśli znajdzie dane osobowe, możesz utworzyć **nowy dokument** z ich zamaskowaną wersją (oryginał pozostaje nietknięty).
- **Lokalne wyszukiwanie semantyczne we wszystkich dokumentach** (`FFF.search`: BM25, normalizacja znaków diakrytycznych, formy pokrewne, wyróżnione fragmenty; bez sieci). Zastępuje proste dopasowanie podciągu, z tym samym interfejsem; jeśli zestawu brakuje, używany jest stary wariant.
- **Wskaźnik prywatności** w panelu „Documents”: dokumenty pozostają na urządzeniu, aplikacja nie wykonuje żadnych żądań sieciowych (CSP: `default-src 'self'`, brak `connect-src`; zweryfikowano w testach: 0 żądań). Etykieta przejrzystości (naciśnij wersję w „About”) oferuje eksport/import/usuwanie `.fff.json` z opcjonalnym szyfrowaniem hasłem (AES-GCM, PBKDF2).
- **Dostępność:** okna modalne mają teraz `role="dialog"`, `aria-modal` i nazwę, a powiadomienie (`#toast`) jest regionem `status`; axe-core: 0 naruszeń (wcześniej panel Export miał jedno naruszenie „region”).

### 1.2.2 — 2026-10-22
- Podpowiedzi paska narzędzi i wyszukiwania, etykiety dostępności, tekst zastępczy edytora, pomoc dotycząca składni, przyciski bloków kodu oraz tytuł/opis strony są teraz przetłumaczone na wszystkie języki; niezmodyfikowany dokument powitalny podąża za językiem interfejsu.

### Ograniczenia
- Wykrywanie danych osobowych jest heurystyczne: może pomijać elementy lub oznaczać je błędnie. Nie zastępuje Twojej własnej kontroli przed opublikowaniem tekstu.
- Skanowany jest tylko tekst Markdown, nie obrazy ani pliki dołączone przez data-URI.
- Tłumaczenia nowych tekstów na fr/it/es/pt/de/hu są automatyczne i **nie zostały zweryfikowane przez native speakerów**.

**Zestaw FFF.** Z `fff-kit` (wklejonego do `index.html`, bez sieci) używane są moduły `core, label, bundle, pii, search`. Polityka CSP **nie została zmieniona** poza skrótami `sha256` skryptów wbudowanych (styl okna danych osobowych jest wstrzykiwany do `<style>`, objętego już obecnym `style-src 'unsafe-inline'`; brak nowego hosta).

## Podręcznik użytkownika

Skróty klawiszowe (wyświetlane w aplikacji):

- Ctrl B pogrubienie, Ctrl I kursywa, Ctrl K łącze, Ctrl ` kod w wierszu
- Ctrl F znajdź / zamień
- Ctrl S zapisz
- Ctrl E eksport
- Ctrl O dokumenty
- Ctrl Alt N nowy dokument
- Tab wcięcie

Kroki:

1. Pisz w panelu „Markdown source”; podgląd pojawia się obok; przełączniki ✍️ Editor i 👁️ Preview wybierają wyświetlany panel.
2. Zarządzaj dokumentami z poziomu „Documents” (Ctrl O): „Import .md” lub „＋ New document”.
3. Eksportuj z poziomu „Export” (Ctrl E): „↓ .md”, „↓ .html”, „🖨 PDF” (w oknie drukowania wybierz „Zapisz jako PDF”) lub „⧉ Copy”.
4. Dostosuj motyw, język i opcje w „Settings”.
5. Aby usunąć wszystko, co aplikacja zapisała, użyj „Delete all data” w Ustawieniach.

## Prywatność i sieć

- Dokumenty i ustawienia są przechowywane w `localStorage` (klucze `markdownatelier.v1` i `markdownatelier.settings.v1`); wskaźnik „Saved locally” pokazuje stan.
- Polityka CSP nie zezwala już na dowolne skrypty wbudowane (`script-src` według skrótu SHA-256, bez `'unsafe-inline'`).
- Aplikacja nie wykonuje żadnych żądań sieciowych (żadnych `fetch`, CDN ani skryptów zewnętrznych). Zawiera tylko łącza, otwierane po kliknięciu, do Buy Me a Coffee i chiuta.github.io.
- Dane nie są synchronizowane między urządzeniami; aby zrobić kopię zapasową, wyeksportuj pliki.

## Użytkowanie lokalne / offline

Pobierz `index.html` i otwórz go w przeglądarce; internet nie jest potrzebny.

## Historia / Dziennik zmian

### 2.2.0 — 2026-10-27
- Podzbiór Mermaid (flowchart/graph i sequenceDiagram) rysowany lokalnie jako SVG, z czytelnym komunikatem dla nieobsługiwanej składni; testy w `tests/mermaid.test.mjs` (30 kontroli). PDF przez drukowanie już istniał i jest teraz udokumentowany.

### 2.1.0 — 2026-10-27
- Nowy eksport do Worda `.docx` bez biblioteki (zapisywacz ZIP + WordprocessingML), objęty także kontrolą danych osobowych; testy w `tests/docx.test.mjs` (45 kontroli; zweryfikowano także za pomocą pandoc i LibreOffice).
- Udokumentowano: tryb skupienia i historia wersji już istnieją; Mermaid i natywny plik PDF oznaczono jako planowane.
- Teksty w 8 językach (fr/it/es/pt/de/hu są automatyczne, niezweryfikowane przez native speakerów).

### 2.0.0 — 2026-10-26

- **Wersje z rozgałęzieniami** (przycisk Historia): zapisuj wersje, twórz gałęzie z bieżącego tekstu, przełączaj gałęzie, porównuj dowolną wersję z bieżącym tekstem (diff na poziomie słów) i przywracaj. Scalanie jest trójstronne (wspólna baza, wierszami) ze znacznikami konfliktu `<<<<<<<`. Przechowywane lokalnie wewnątrz dokumentu.
- **Zakotwiczone komentarze** do zaznaczonego fragmentu; pozostają w dokumencie i nie są eksportowane.

### 1.2.9 — 2026-10-23

- Markdown: adres URL łącza (`[a](https://site/_x_/y)`) był psuty przez reguły wyróżnień (`_ * ~ ^ ==` zamieniały się w `<em>`/`<sub>`/`<mark>` wewnątrz `href`); znaczniki otwierające łączy i obrazów są teraz chronione. Nie znaleziono XSS.

### 1.2.8 — 2026-10-23

- Audyt fff-kit 1.2.0: ostrzeżenie o parytecie i18n jest fałszywie pozytywne (klucze są uzupełniane w czasie działania); udokumentowano jako uzasadniony wyjątek w `fff.config.json`. Bez zmian funkcjonalnych.

### 1.2.6 — 2026-10-22

fff-kit 1.1.4: cele dotykowe i minimalny rozmiar tekstu. Cele dotykowe/tekst poprawione w aplikacji.

### 1.2.5 — 2026-10-22

fff-kit 1.1.2: PBKDF2 z 600 000 iteracji, ochrona przed clickjackingiem.

### 1.2.4 — 2026-10-22
- Jedno H1 na stronę: „# Tytuł” w dokumencie jest pokazywany w podglądzie jako H2 o tym samym wyglądzie.
- Na wąskich ekranach pasek formatowania zawija się zamiast być przycinany z boku; jego przyciski są większe (36 px).
- Natywne okna confirm() (usunięcie dokumentu, wymazanie wszystkiego) zastąpiono przetłumaczonym, dostępnym oknem dialogowym.
- Mobile: brak tekstu poniżej 12 px i cele dotykowe co najmniej 24 px (WCAG 2.5.8).

- **1.2.3 — 2026-10-22:** przyciski „Replace” i „All” paska wyszukiwania oraz etykieta dostępności selektora języka są teraz przetłumaczone na wszystkie języki (koniec rumuńskich pozostałości).
- **1.1.0 — 2026-10-14:** lokalna kontrola danych osobowych przed eksportem/kopiowaniem (`FFF.pii`), „Check now” z nowym zamaskowanym dokumentem, lokalne wyszukiwanie semantyczne (`FFF.search`), wskaźnik prywatności, etykieta przejrzystości i szyfrowana kopia zapasowa (`FFF.bundle`), `role="dialog"` w oknach; testy w `tests/fff-r8.test.mjs`.
- 1.0.0 — 2026-10-12: w aplikacji wyświetlane są wersja i data ostatniej aktualizacji
- Runda 7: `~sub~` działa także w środku wyrazów (H~2~O, CO~2~); nowy dokument automatycznie otrzymuje jako tytuł pierwszy nagłówek Markdown (`# ...`), dopóki tytuł nie został edytowany ręcznie; lepszy kontrast tekstu ~~przekreślonego~~.
- Na wąskich ekranach (360 px) górny pasek i pasek stanu nie wychodzą już poza ekran; tytuł dokumentu przenosi się do osobnego wiersza, a przycisk Ustawień jest widoczny.
- Przełącznik „Editor / Preview” pojawia się teraz na urządzeniach mobilnych (był ukryty przez nadpisaną regułę CSS).
- Dokumenty: wyszukiwanie w tytułach/treści, Backup .json i Restore (z walidacją i komunikatem o błędzie); domyślnie ciemny motyw przy pierwszym uruchomieniu, jeśli preferuje go system; CSP `script-src` według skrótu zamiast `'unsafe-inline'`.
- Dodano nagłówek poziomu 1 (wizualnie ukryty) dla czytników ekranu; kontrola axe-core: 0 naruszeń przy 1280 i 360 px.

## Licencja

MIT — zob. plik LICENSE

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Podsumowanie

MarkdownAtelier to edytor Markdown w jednym pliku z podglądem na żywo, menedżerem dokumentów, wyszukiwaniem/zamianą, równaniami LaTeX na MathML, tabelami, przypisami i eksportem do .md, .html oraz PDF (przez drukowanie). Dokumenty są przechowywane w localStorage przeglądarki. 8 języków interfejsu. Brak żądań sieciowych.
