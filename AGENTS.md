# nabzagore-site · AGENTS.md

## 1. Özet

Nabza Göre uygulamasının tanıtım sitesinin eski, bağımsız statik kopyası; 9 Aralık 2026'dan beri arşivdir. Güncel site ana depoda yaşar.

## 2. Son durum (2026-12-12)

- **Çalışan/aktif sürüm yok.** Bu depo hiçbir yere deploy edilmiyor. Canlı site https://nabzagore.com, Vercel projesi `nabzagore-landing`; kaynak `fatihdisci/nabzagore` (özel) içinde `apps/landing` klasörü, kök klasör ayarı `apps/landing`, derleme yok. Deploy hedefi doğrulaması: `nabzagore.com` yanıtı `server: Vercel`; `https://fatihdisci.github.io/nabzagore-site/` 404; bu depoda `vercel.json`/CNAME/workflow yok; `.nojekyll` eski Pages yayınından kalma.
- Kaynak kaydı (ana depo `docs/ACIK_ISLER.md` B2, `docs/STATUS.md` 9 Aralık): site 2 Aralık'ta bu depodan GitHub Pages'te yayımlandı, 9 Aralık'ta Vercel'e taşındı, Pages kapatıldı. Commit'ler: `cc4333c` (6 Aralık, katalog sayısı 68.791), `107c609` (4 Aralık, tasarım düzeltmeleri), `e068488` (4 Aralık, yeni tasarım, 68.907 şarkı), `37d3e90` (2 Aralık, 22.544), `7412ce7` (2 Aralık, ilk site).
- Bu kopya güncelden geride: katalog sayısı 68.791 (güncel ~108 bin), gizlilik sayfaları, marka yazısı değişikliği (ünlemsiz "nabzagöre"), Ayın Ritmi kaldırılması, iPhone + Android metni, Vercel başlıkları (`vercel.json`) yok.
- Yarım iş / bilinen sorun: yok.

## 3. Dosya haritası

`index.html` TR sayfa, `en.html` EN sayfa, `style.css` (içinde `tokens.css`, `base.css`), `language.js` (TR/EN seçimi), `site.js`, `assets/` görseller ve yazı tipleri, `.nojekyll`.

## 4. Komutlar

Yalnız önizleme: `python3 -m http.server 8000 --bind 127.0.0.1`. Test, build, deploy yok.

## 5. Ortam değişkenleri / gizli bilgiler

Yok.

## 6. Kurallar ve konvansiyonlar

Dil Türkçe. Site değişikliği **burada yapılmaz**; ana depoda `apps/landing` içinde yapılır (testler `node --test apps/landing/test/*.cjs`, gizlilik sayfaları `build-privacy.cjs` ile üretilir).

## 7. Dokunma / dikkat

- Bu depoya push etmek canlı siteyi değiştirmez; yanlış depoda çalışma riski vardır. Canlı site için `fatihdisci/nabzagore` `apps/landing`.
- Pages'i yeniden açmak eski, güncel olmayan içeriği (gizlilik sayfasız, eski sayı) yayına alır; kullanıcı kararı gerekir.

## 8. Sıradaki adımlar

Yok. İsteğe bağlı: kullanıcı onaylarsa depoyu GitHub'da arşivle (archive) veya sil; karar kullanıcıdadır.
