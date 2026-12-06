# MarkdownAtelier

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.4.3 · **Son güncelleme:** 2026-11-22

**Durum:** kararlı · **Çevrimdışı:** tam

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Önizleme, dışa aktarma ve yerel olarak kaydedilen belgelerle bir Markdown yazım atölyesi.

**Canlı:** https://chiuta.github.io/MarkdownAtelier/

![Screenshot](screenshot.en.png)

## Nedir

MarkdownAtelier, yan yana önizleme, belge yöneticisi, ara/değiştir ve .md, .html ile PDF'e (yazdırma yoluyla) dışa aktarma özelliklerine sahip, tek HTML dosyasında bir Markdown düzenleyicisidir. Belgeleriniz tarayıcınızda kalır.

## Özellikler

- Düzenleyici ("Editor") ve önizleme ("Preview"); isteğe bağlı senkronize kaydırma ve "Focus mode".
- Biçimlendirme çubuğu (H1, H2, H3, B, I vb.), sözcük, karakter ve okuma dakikası sayacı, "Satır : sütun" göstergesi.
- Sözdizimi: başlıklar, kalın, italik, üstü çizili, ==vurgulama==, satır içi kod, ~alt simge~, ^üst simge^, listeler ve kontrol listeleri, alıntılar, GFM tabloları, dipnotlar, dil belirtilmiş kod blokları, `$inline$` ve `$$block$$` denklemleri (yerel MathML'ye dönüştürülen LaTeX), otomatik içindekiler tablosu `[[toc]]`, açılır-kapanır ayrıntılar `::: details`.
- Ayarlar: tema, arayüz dili (English, Română, Français, Italiano, Español, Português, Deutsch, Magyar), sözcük kaydırma, satır numaraları, içindekiler tablosunda başlıkların otomatik numaralandırılması, akıllı tipografi, emoji kodları (`:rocket:` 🚀 olur), metin boyutu.
- Belgeler: "Import .md", "＋ New document", arama özellikli (başlıklarda ve metinde) belge listesi, "Backup .json" (tüm belgeler tek dosyada) ve "Restore" (yedekteki belgeleri, mevcut olanların üzerine yazmadan ekler).
- İlk çalıştırmada, kayıtlı ayar yoksa, sistem tercih ediyorsa uygulama koyu "midnight" temasını seçer.
- Dışa aktarma: .md, kendi kendine yeten .html, PDF (yazdırma), "Copy HTML to clipboard"; içindekiler tablosu paneli ve sözdizimi yardımı.
- **Word `.docx` dışa aktarma (2.1.0):** Dışa aktarma panelinde "↓ .docx" (kişisel veri denetimi kapsamında da). Tarayıcıda kütüphanesiz oluşturulur: küçük bir ZIP yazıcı (CRC-32) + önizlemeyle aynı HTML'den üretilen WordprocessingML. Şunları korur: başlıklar (Heading 1-6, böylece Word'ün gezinti bölmesi çalışır), kalın/italik/üstü çizili/vurgulama/alt ve üst simge, satır içi kod, bağlantılar, madde işaretli ve numaralı listeler (iç içe, her `ol` 1'den yeniden başlar), kontrol listeleri (☑/☐), alıntılar, tablolar (başlık satırı, sütun hizalaması), kod blokları (tek aralıklı yazı tipi, gölgeli), yatay çizgiler, dipnotlar ve açılır-kapanır bloklar (düz metin olarak). **Sınırlar:** görseller köşeli parantez içinde alternatif metinlerine dönüşür; denklemler yerel Word denklemleri olarak değil, doğrusal metin olarak yazılır (`E=mc^2`, `(a)/(b)`); kod sözdizimi renklendirmesi içermez; iç bağlantılar (`#...`) düz metne dönüşür; dosya sıkıştırılmaz (ZIP "stored"). pandoc ve LibreOffice ile **doğrulandı** (açılır ve PDF'e dönüştürülür); **Microsoft Word ile test edilmedi** — gerçek bir kurulumda denetlenmelidir.
- **Zaten mevcut (2.1.0'da değişiklik yok):** *odak modu* (Ayarlar → "Focus mode") ve *yerel sürüm geçmişi* (dallar, sözcük farkı, 3 yönlü birleştirme; bkz. 2.0.0).
- **Mermaid diyagramları (2.2.0, kompakt alt küme):** `flowchart`/`graph` (TB/TD/BT/LR/RL, düğüm şekilleri `[ ] ( ) ([ ]) (( )) { }`, etiketli oklar `--> --- -.-> ==>`, zincirler, döngüler) veya `sequenceDiagram` (`participant`/`actor`, `->> -->> -> --> -x -)`, notlar, kendine mesajlar) içeren bir ```` ```mermaid ```` bloğu, tema renkleri kullanılarak ve doğru yazdırılarak yerel olarak satır içi SVG olarak çizilir. Desteklenmeyen sözdizimi (`subgraph`, `style`/`classDef`, `loop`/`alt`, `activate`, `&`, diğer diyagram türleri) veya sınırların aşılması (60 düğüm, 120 bağlantı, 24 katılımcı, 150 olay) satır numarasıyla açık bir mesaj gösterir (8 dil; fr/it/es/pt/de/hu otomatik çevirilerdir) ve kaynak kod bloğu olarak kalır. Yerleşim bize aittir ve resmî Mermaid'inkinden daha basittir; tam bir Mermaid uygulaması değildir.
- **Yazdırarak PDF (zaten mevcut):** "PDF" düğmesi / Shift+P, yazdırma stil sayfası; dışa aktarma tarayıcının yazdır → "PDF olarak kaydet" işlevi olarak kalır.
- **Planlanan (uygulanmadı):** diğer Mermaid diyagram türleri (sınıf, durum, ER, gantt, pasta...), `subgraph` ve biçimlendirme ile *yerel bir PDF dosyası* (elle yazılmış bir PDF yazıcısı, daha kötü tipografi riskine değmez).

## Yeni özellikler (1.1.0)

- **Dışa aktarma veya kopyalamadan önce kişisel veriler için yerel denetim** (`FFF.pii`): "↓ .md", "↓ .html", "🖨 PDF" ve "Copy HTML" üzerinde (ve Ctrl+Shift+P ile) uygulama tarayıcıda e-postaları, telefon numaralarını, IBAN'ları (mod 97), CNP'leri (kontrol basamağı), kartları (Luhn), IP'leri, anahtarları/jetonları, adresleri ve adları (sonuncusu düşük güvenle) arar. Bir şey bulursa, siz seçene kadar dışa aktarmaz: "Mask the checked ones and continue", "Continue without masking" veya "Cancel". **Düzenleyicideki belge değiştirilmez**: yalnızca maskelenmiş bir kopya dışa aktarılır. Seçenek Dışa aktarma panelinden kapatılabilir (tercih saklanır).
- **"🛡 Check the document now"** (Dışa aktarma paneli): geçerli belgeyi tarar; kişisel veri bulursa, maskelenmiş haliyle **yeni bir belge** oluşturabilirsiniz (özgün belge dokunulmadan kalır).
- **Belgeler arasında yerel anlam tabanlı arama** (`FFF.search`: BM25, aksan normalleştirme, yakın biçimler, vurgulanmış parçalar; ağ yok). Aynı arayüzle basit alt dize eşleşmesinin yerini alır; kit yoksa eski varyant kullanılır.
- "Documents" panelinde **gizlilik göstergesi**: belgeler cihazda kalır, uygulama hiçbir ağ isteği yapmaz (CSP: `default-src 'self'`, `connect-src` yok; testlerde doğrulandı: 0 istek). Şeffaflık etiketi ("About" içinde sürüme basın), isteğe bağlı parola şifrelemesiyle (AES-GCM, PBKDF2) `.fff.json` dışa aktarma/içe aktarma/silme sunar.
- **Erişilebilirlik:** modal pencereler artık `role="dialog"`, `aria-modal` ve bir ada sahiptir, bildirim (`#toast`) ise bir `status` bölgesidir; axe-core: 0 ihlal (önceden Dışa aktarma panelinde bir "region" ihlali vardı).

### 1.2.2 — 2026-10-22
- Araç çubuğu ve arama ipuçları, erişilebilirlik etiketleri, düzenleyici yer tutucusu, sözdizimi yardımı, kod bloğu düğmeleri ve sayfa başlığı/açıklaması artık tüm dillere çevrilmiştir; değiştirilmemiş karşılama belgesi arayüz dilini izler.

### Sınırlar
- Kişisel veri algılama sezgiseldir: öğeleri kaçırabilir veya yanlış işaretleyebilir. Bir metni yayımlamadan önce kendi denetiminizin yerini tutmaz.
- Yalnızca Markdown metni taranır; görseller veya data-URI ile eklenen dosyalar taranmaz.
- Yeni metinlerin fr/it/es/pt/de/hu çevirileri otomatiktir ve **anadil konuşuru tarafından doğrulanmamıştır**.

**FFF kit.** `fff-kit` içinden (`index.html` içine yapıştırılmış, ağ yok) `core, label, bundle, pii, search` modülleri kullanılır. CSP politikası, satır içi betiklerin `sha256` özetleri dışında **değiştirilmemiştir** (kişisel veri iletişim kutusunun stili, mevcut `style-src 'unsafe-inline'` kapsamındaki `<style>` içine eklenir; yeni ana makine yok).

## Kullanım kılavuzu

Klavye kısayolları (uygulamada gösterilir):

- Ctrl B kalın, Ctrl I italik, Ctrl K bağlantı, Ctrl ` satır içi kod
- Ctrl F bul / değiştir
- Ctrl S kaydet
- Ctrl E dışa aktar
- Ctrl O belgeler
- Ctrl Alt N yeni belge
- Tab girinti

Adımlar:

1. "Markdown source" panelinde yazın; önizleme yanda görünür; ✍️ Editor ve 👁️ Preview düğmeleri görüntülenen paneli seçer.
2. Belgeleri "Documents" (Ctrl O) üzerinden yönetin: "Import .md" veya "＋ New document".
3. "Export" (Ctrl E) üzerinden dışa aktarın: "↓ .md", "↓ .html", "🖨 PDF" (yazdırma iletişim kutusunda "PDF olarak kaydet"i seçin) veya "⧉ Copy".
4. Temayı, dili ve seçenekleri "Settings" içinde ayarlayın.
5. Uygulamanın kaydettiği her şeyi silmek için Ayarlar'daki "Delete all data" seçeneğini kullanın.

## Gizlilik ve ağ

- Belgeler ve ayarlar `localStorage` içinde tutulur (`markdownatelier.v1` ve `markdownatelier.settings.v1` anahtarları); "Saved locally" göstergesi durumu gösterir.
- CSP politikası artık rastgele satır içi betiklere izin vermez (`script-src` SHA-256 özetiyle, `'unsafe-inline'` yok).
- Uygulama hiçbir ağ isteği yapmaz (`fetch`, CDN veya harici betik yok). Yalnızca, tıklandığında açılan, Buy Me a Coffee ve chiuta.github.io bağlantılarını içerir.
- Veriler cihazlar arasında eşitlenmez; yedekleme için dosyaları dışa aktarın.

## Yerel / çevrimdışı kullanım

`index.html` dosyasını indirin ve bir tarayıcıda açın; internet gerekmez.

## Geçmiş / Değişiklik günlüğü

### 2.2.0 — 2026-10-27
- Mermaid alt kümesi (flowchart/graph ve sequenceDiagram) yerel olarak SVG şeklinde çizilir; desteklenmeyen sözdizimi için açık bir mesaj verilir; testler `tests/mermaid.test.mjs` içinde (30 denetim). Yazdırarak PDF zaten vardı ve artık belgelenmiştir.

### 2.1.0 — 2026-10-27
- Kütüphanesiz Word `.docx` dışa aktarma (ZIP yazıcı + WordprocessingML), kişisel veri denetimi kapsamında da; testler `tests/docx.test.mjs` içinde (45 denetim; ayrıca pandoc ve LibreOffice ile doğrulandı).
- Belgelendi: odak modu ve sürüm geçmişi zaten mevcut; Mermaid ve yerel PDF dosyası planlanmış olarak işaretlendi.
- 8 dilde metinler (fr/it/es/pt/de/hu otomatiktir, anadil konuşuru tarafından doğrulanmamıştır).

### 2.0.0 — 2026-10-26

- **Dallanan sürümler** (History düğmesi): sürümleri kaydedin, geçerli metinden dal oluşturun, dallar arasında geçiş yapın, herhangi bir sürümü geçerli metinle karşılaştırın (sözcük farkı) ve geri yükleyin. Birleştirme 3 yönlüdür (ortak taban, satır tabanlı) ve `<<<<<<<` çakışma işaretleri kullanır. Belgenin içinde yerel olarak saklanır.
- Seçili parçaya **sabitlenmiş yorumlar**; belgede kalır ve dışa aktarılmaz.

### 1.2.9 — 2026-10-23

- Markdown: bir bağlantının URL'si (`[a](https://site/_x_/y)`) vurgu kuralları tarafından bozuluyordu (`_ * ~ ^ ==`, `href` içinde `<em>`/`<sub>`/`<mark>` oluyordu); bağlantıların ve görsellerin açılış etiketleri artık korunuyor. XSS bulunmadı.

### 1.2.8 — 2026-10-23

- fff-kit 1.2.0 denetimi: i18n eşitliği uyarısı yanlış pozitiftir (anahtarlar çalışma zamanında tamamlanır); `fff.config.json` içinde haklı bir istisna olarak belgelendi. İşlevsel değişiklik yok.

### 1.2.6 — 2026-10-22

fff-kit 1.1.4: dokunma hedefleri ve asgari metin boyutu. Uygulamada dokunma hedefleri/metin düzeltildi.

### 1.2.5 — 2026-10-22

fff-kit 1.1.2: 600.000 yinelemeli PBKDF2, tıklama hırsızlığına (clickjacking) karşı koruma.

### 1.2.4 — 2026-10-22
- Sayfa başına tek H1: belgedeki bir "# Title", önizlemede aynı görünüme sahip bir H2 olarak gösterilir.
- Dar ekranlarda biçimlendirme araç çubuğu yandan kırpılmak yerine alt satıra sarılır; düğmeleri daha büyüktür (36 px).
- Yerel confirm() iletişim kutuları (belge silme, her şeyi silme), çevrilmiş erişilebilir bir iletişim kutusuyla değiştirildi.
- Mobil: 12 px'in altında metin yok ve dokunma hedefleri en az 24 px (WCAG 2.5.8).

- **1.2.3 — 2026-10-22:** arama çubuğunun "Replace" ve "All" düğmeleri ile dil seçicinin erişilebilirlik etiketi artık tüm dillere çevrilmiştir (Rumence kalıntı yok).
- **1.1.0 — 2026-10-14:** dışa aktarma/kopyalamadan önce kişisel veriler için yerel denetim (`FFF.pii`), yeni maskelenmiş belgeli "Check now", yerel anlam tabanlı arama (`FFF.search`), gizlilik göstergesi, şeffaflık etiketi ve şifreli yedek (`FFF.bundle`), pencerelerde `role="dialog"`; testler `tests/fff-r8.test.mjs` içinde.
- 1.0.0 — 2026-10-12: sürüm ve son güncelleme tarihi uygulamada gösterilir
- 7. tur: `~sub~` sözcüklerin ortasında da çalışır (H~2~O, CO~2~); yeni bir belge, başlık elle düzenlenmediği sürece ilk Markdown başlığının (`# ...`) başlığını otomatik olarak alır; ~~üstü çizili~~ metin için daha iyi karşıtlık.
- Dar ekranlarda (360 px) üst çubuk ve durum çubuğu artık ekrandan taşmaz; belge başlığı ayrı bir satıra geçer ve Settings düğmesi görünür.
- "Editor / Preview" geçişi artık mobilde görünür (geçersiz kılınmış bir CSS kuralı tarafından gizleniyordu).
- Belgeler: başlıklarda/içerikte arama, Backup .json ve Restore (doğrulama ve hata mesajıyla); sistem tercih ediyorsa ilk çalıştırmada varsayılan olarak koyu tema; `'unsafe-inline'` yerine özetle CSP `script-src`.
- Ekran okuyucular için birinci düzey bir başlık (görsel olarak gizli) eklendi; axe-core denetimi: 1280 ve 360 px'te 0 ihlal.

## Lisans

MIT — LICENSE dosyasına bakın

## Yazar

Alexio — Alexandru-Ionuț Chiuță, iletişim: alexio@trom.tf

## İngilizce özet

MarkdownAtelier; canlı önizleme, belge yöneticisi, bul/değiştir, LaTeX'ten MathML'ye denklemler, tablolar, dipnotlar ve .md, .html ile PDF'e (yazdırma yoluyla) dışa aktarma özelliklerine sahip, tek dosyalı bir Markdown düzenleyicisidir. Belgeler tarayıcının localStorage alanında tutulur. 8 arayüz dili. Ağ isteği yok.
