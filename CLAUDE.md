# Pharos — Claude Code için proje notları

Bu dosya, claude.ai'deki uzun bir sohbetten (Aralık 2026) Claude Code'a devir için yazıldı. Claude Code bu klasörde açıldığında bu dosyayı kendiliğinden okur.

## Kullanıcı ve çalışma biçimi

- Kullanıcı Türkçe yazar; **her zaman Türkçe cevap ver.** Boğaziçi hazırlık öğrencisi; uygulamayı kendi okuma/kelime çalışması için yapıyor (sınav: BUEPT okuma bölümü).
- Kullanıcı işin tamamının, canlıya alma dahil, Claude tarafından yapılmasını istiyor. Kullanıcı verisi (listeler, ilerleme) **asla** kaybolmamalı.
- **Tasarım değişiklikleri:** bütünsel değiştirebilirsin, ama varsayılan olarak canlıya almadan önce kullanıcının onayını al. Yeniden tasarım isteklerinde gerçek referanslara bak (Dribbble, Behance, GitHub) ve ekranları **sıfırdan** kur; mevcut arayüzün üstüne sadece CSS giydirme (kullanıcı bunu birkaç kez düzeltti).
- Dürüst ol: neyin sıfırdan, neyin yeniden giydirme olduğunu açıkça söyle. Testlerin gerçek telefonda değil Chromium'da iPhone taklidiyle yapıldığını belirt.

## Güvenlik ve onay kuralları (değişmez)

- Eski ekran görüntülerinde bir GitHub erişim kodu göründü; **asla kullanma, isteme.** Kullanıcıya iptal etmesini önerdik.
- Vercel, Firebase, Google Cloud, Upstash gibi hesaplarda her değişiklikten önce kullanıcıya sor. Vercel ayarlarına kendin dokunma. Hiçbir yere kimlik bilgisi girme.
- Kullanıcıların kendi yapay zekâ anahtarları cihazda kalır (`ka_ai` buluta senkronlanmaz); `/api/relay` anahtarları saklamaz, kaydetmez.
- **Arayüzde "BUEPT" / "BÜYES" adı hiçbir yerde görünmemeli** (yapay zekâya giden gizli talimatlarda kalabilir). `ortak.js` sonunda bunu ekranda yakalayan bir temizleyici (MutationObserver) var; ama yeni metinleri kaynağında da "sınav" diye yaz.

## Yapı

- Statik site, Vercel'de: **https://pharosapp.vercel.app** · repo: `TrZielon/kelime-arenasi` (main dalı canlıya gider).
- Ana sayfa **Akış**: `/akis/` (TikTok tarzı dikey kart akışı). `/` (index.html) açılınca `/akis/`'e yönlenir; `index.html` aynı zamanda gizli iframe'de **liste motoru** olarak çalışır (`/index.html?yeni=0&motor=1`, `window.KA_MOTOR`). **index.html'i silme.**
- Bölümler (`akis/<ad>/index.html` + `akis/<ad>.js` + `akis/<ad>.css`):
  - `kamp` (Okuma Kampı, 7 soru tipi) · `atolye` (4 alıştırma) · `sinav` (deneme oluştur) · `pdf` (PDF sınavı çöz) · `seviye` (seviye testi: dinleme %30, okuma %40, yazma %30)
  - `dergi` · `dinle` · `konus` (Konuşma Koçu) · `sozluk` · `oyunlar` (Oyun Salonu) · `lab` · `takimada` · `dava` · `ari` · `ravenwood`
  - Dersler: kökteki `ders.html` + `akis/ders.js` + `akis/ders.css` (7 istasyon: Pusula, Dürbün, Seyir Defteri, Fırtına, Sinyal, Fener…; `?m=0..6`)
- Ortak: `ortak.js` (`KA` ad alanı: yapay zekâ, ses, sync, hesap, sanitizer, erişilebilirlik ve koyu mod kontrast koruyucusu), `akis/ortak-akis.css`, `akis/pencere.css` (modallar), `akis/eski-taban.css` (taban), `akis/alt.js` (alt menü), `akis/koyu.css` (koyu görünüm).
- Sunucu: `api/claude.js` (Gemini/Groq; origin kontrolü, IP başına hız sınırı, Upstash bağlıysa günlük ücretsiz hak), `api/tts.js`, `api/relay.js`. Ortam değişkenleri: `GEMINI_API_KEY`, `GROQ_API_KEY`, isteğe bağlı `ALLOWED_ORIGINS`, Upstash için `KV_REST_API_URL`/`KV_REST_API_TOKEN` (veya `UPSTASH_REDIS_REST_*`).
- Firebase (giriş yapınca senkron): `firebase-config.js`, `firestore.rules` (her kullanıcı yalnız kendi verisi).
- Eski `.html` sayfaları silindi; `vercel.json` içindeki `redirects` eski adresleri `/akis/...`'e yönlendirir.

## Tasarım dili: "Akış"

- Fontlar: Bricolage Grotesque (başlık, `--fd`), Figtree (gövde, `--fb`), Source Serif 4 (okuma, `--fr`).
- Mürekkep `#0b0b0b` kalın çerçeve + ofset gölge, eğik "çıkartma" (`.stk`) etiketler.
- Renkler: lime `#c6f36b`, sun `#ffd23f`, bad `#ff5a5a`, blue `#2f5ce6`, mor `#7c4ddb`, paper `#fffaf0`. Her sayfanın zemini `--c` (Dinle mavi, Koç lavanta, Dergi pembe…).
- Logo "Kule ve Işık": koyu deniz `#10302b` karo, limon kule gövdeli + sarı ışık göbekli iki parçalı P (`favicon.svg`; ikonlar ve og-image bundan üretildi).
- Koyu görünüm: `localStorage.ka_gorunum` = `acik` / `koyu` / `oto`; Akış'ta profil (sağ üst) → Görünüm.

## Canlıya alma

1. Önbellek sürümlerini artır: HTML'deki `?v=N` referansları (özellikle `ortak.js?v=`, değişen `akis/*.css|js?v=`) ve `sw.js` içindeki `V='ka-vNNN'`.
2. Commit + push:
   ```
   git add -A && git commit -m "..." && git pull --rebase origin main && git push origin HEAD:main
   ```
3. Vercel durumunu bekle: `gh api repos/TrZielon/kelime-arenasi/commits/<sha>/statuses --jq '.[0].state'` → `success`.
4. Canlıda kontrol et.

## Yerel test

- `python3 -m http.server 8770` ile sun; Playwright Chromium, `p.devices['iPhone 13']`.
- `**/api/**` isteklerini taklit et, `**/fonts.g*/**` isteklerini iptal et. Örnek liste: `/akis/` sayfasında `[data-sample]`.
- Dikkat: `**/api/**` taklidi göreli yolları da yakalar; bu yüzden bir 404 hatası testte gizli kalmıştı (aşağıya bak).

## Öğrenilen tuzaklar (tekrar düşme)

- `fetch` her zaman **mutlak** `/api/...` olmalı; göreli yol `/akis/x/api/...`'e gidip 404 veriyordu.
- Sanitizer metin düğümlerini değiştirirken `SCRIPT`/`STYLE`/`TEXTAREA` içine dokunmamalı (satır içi script'i bozup liste oluşturmayı kırmıştı).
- CSS değişken çakışması: `ders.css` ve `kamp.css` `--tx`'i sayfa yazı rengi olarak kullanıyor. Koyu mod değişkenleri bu yüzden `--ktx`, `--ksf`, `--ksf2` adını taşıyor; yeni değişkenlerde önce `grep` ile çakışma ara.
- Sınıf adı çakışması: `pencere.css`'teki `.mk` (mini kart), PDF sayfasındaki şık halkalarını (`.qlay .mk`) örtüp harfleri gizlemişti (`pdf.css`'te ayrıştırıldı). `.right`, `.pill.w`, `.scope` çakışmaları da yaşandı.
- `sw.js` CORE listesine yönlendirilen adres koyma (kurulum bozulur); çalışma zamanında `res.redirected` yanıtlar önbelleğe alınmaz.
- PDF sınavı (`akis/pdf.js` `analyse()`): kaç şık seçileceği her sorunun **kendi kökünden** belirlenir; bölüm talimatı yalnız "Questions 20–21 Choose TWO…" gibi aralıklı satırlardan alınır. Şıklar A–H. PDF'in sonundaki tablo biçimli cevap anahtarı `tableKey()` ile yapay zekâsız okunur (hücre başına `⟨x⟩` sütun konumu); bulunamazsa yapay zekâ yedeği devreye girer. Analiz sürümü `EX.v=6`.
- Görsel değişiklik sonrası açık mod için önceki commit ile ekran görüntüsü farkı al (`git worktree` + ikinci port).

## Açık işler (26 Aralık 2026 itibarıyla)

- **Upstash bağlanmadı:** günlük 10 ücretsiz hak şu an sadece tarayıcıda sayılıyor. Kod hazır (`api/claude.js` → `quota()`); kullanıcı Vercel → Storage → Upstash for Redis (Free, Frankfurt) → Connect Project (pharosapp, Production) yapınca yeniden yayınla, canlıda `x-ka-left` başlığını kontrol et.
- Liste hazırlama (görünmez motor çerçevesi, `?motor=1`) günlük 10 haktan düşmez; ayrı kotası var: cihaz başına günde 40 (`ka_aiq_liste`, sunucuda `x-ka-kind: liste` → `q:l:` anahtarı). IP başına toplam sınır 250.
- Dinle oturum ekranı (bölmeli ilerleme `.segs2`, koyu dinleme kartı `.deck`, sabit cevap çubuğu `.dock`), Dergi okuyucu (geniş ekranda yanında sabit soru kartı `.rgrid/.rside`, yazı boyutu `ka_dergi_fs`) ve Koç sonuç ekranı (`.res`) yeniden kuruldu. Hâlâ eski yapıda olanlar: Dinle'nin ders/kampüs sohbeti ekranları, Koç'un kurulum ve sınav odası işaretlemesi (stilleri yeni).
- Gerçek telefonda (iOS Safari) test yapılmadı; kullanıcı ve arkadaşlarıyla deneme önerildi.
