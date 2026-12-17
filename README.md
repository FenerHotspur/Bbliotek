# Bbliotek

Kitapları oku, oyna ve gerçek dünyada keşfet. / Read, play and explore books in the real world.

**Web:** not published yet (GitHub Pages is not enabled for this repository; the key-free web version is [Holte](https://fenerhotspur.github.io/Holte/)) · **Android APK:** [Releases](../../releases/latest) (`Bbliotek.apk`)

## Özellikler / Features
- 📖 **Okuyucu** — kendi EPUB, PDF ve TXT kitapların; kaldığın yeri hatırlar. Project Gutenberg'den ücretsiz klasikler.
- 🔗 Açtığın her kitap otomatik olarak Kültür Level sorularına, Atlas'a, eleştirilere, karakter sohbetine ve film uyarlamalarına bağlanır.
- 🗺️ Atlas — kitaptaki olayların geçtiği gerçek yerler haritada.
- 🏛️ Mekanlar — yakındaki kütüphaneler, kitapçılar, **sahaflar** ve edebiyat müzeleri.
- 📰 Eleştiriler — güncel eleştiriler ve **eski gazete eleştirileri** (kitap ilk çıktığında basın ne dedi).
- 🎭 Karakter salonu, raf düzenleyici, kenar notları, hazine avı, oyunlar — Türkçe, Dansk, English.

## Yapay zekâ anahtarı / AI key
Yapay zekâ özellikleri Google Gemini kullanır. Her kullanıcı kendi ücretsiz anahtarını
**Ayarlar → Yapay zekâ anahtarı** bölümüne yapıştırır; anahtar sadece o cihazda saklanır ve
siteye/APK'ya gömülmez. Anahtar: https://aistudio.google.com/apikey

## Geliştirme / Development
```bash
npm install
npm run dev          # http://localhost:3000  (.env.local içinde GEMINI_API_KEY olabilir)
npm run build        # dist/
npm run android      # Android Studio ile aç
```
`main` dalına her push'ta GitHub Actions web sürümünü `gh-pages` dalına yayınlar ve yeni bir APK release'i oluşturur.
