# redlighterr.github.io

Muhammed Furkan Yüce'nin kişisel sitesi: https://redlighterr.github.io (TR + EN).

[web-portfolio](https://github.com/RedLighterr/web-portfolio) projesinin yalnızca herkese açık, statik sürümü. GitHub Pages'ta sunucu olmadığı için giriş, özel alan, admin paneli ve iletişim formu burada yok.

> Arayüz geçici; tasarım onaylanınca değişecek. O zamana kadar site arama motorlarına kapalı (`noindex`).

## Çalıştırma

Node 22+ gerekir.

```bash
npm install
npm run dev       # http://localhost:5173
npm test
npm run build     # dist/: her sayfa için gerçek HTML dosyası
```

## Yayınlama

`main`'e push edilince `.github/workflows/pages.yml` lint, test ve derlemeyi çalıştırır, geçerse siteyi yayınlar.

## Lisans

- **Kod:** [Web Portfolio License 1.0](LICENSE)
- **İçerik** (ad, logo, CV, yazılar, görseller): [CC BY-NC-ND 4.0](LICENSE-CONTENT)
