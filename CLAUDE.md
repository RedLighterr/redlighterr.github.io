# CLAUDE.md

[web-portfolio](https://github.com/RedLighterr/web-portfolio) (yerelde `../web-portfolio`) projesinin GitHub Pages'ta yayınlanan statik sürümü: Vite + React 19 + TypeScript, TR + EN. Yapılacaklar: [TODO.md](TODO.md).

## Kurallar

- **Repo ve site herkese açık.** Özel veri (telefon, adres, referans, NDA proje, sır) hiçbir dosyaya yazılmaz. Giriş/özel alan/admin burada yok.
- **Tasarım:** önce Artifact ile kullanıcı onayı, sonra kod.
- **Tema:** renk, boyut, font `src/styles/theme.css` token'larından `var(--…)` ile okunur; sabit değer yazılmaz (`themeAudit.test.ts` denetler). Token rehberi: web-portfolio `docs/THEME.md`.
- **i18n:** arayüz metinleri `src/i18n/tr.json` + `en.json`'da, içerik `src/content/`'te (`Localized` tipi iki dili zorunlu tutar); ikisi birlikte eklenir.
- **Commit / push yalnızca kullanıcı isterse.** `main`'e push siteyi yayınlar. Mesajlara yapay zeka ibaresi eklenmez.

## Nasıl çalışır

- `src/content/`: hakkımda (CV), projeler, yazılar. Proje `slug` + `detail` alırsa detay sayfası olur; yeni yazı = `posts.ts` kaydı + `posts/{slug}.tsx` + `PostPage` `BODIES`.
- `src/lib/spectrum.ts`: header'daki canvas ekranı; renkleri `Header.css`'teki `color` / `outline` değerinden okur.
- `src/lib/routes.ts` `PAGES`: sayfa listesi; detay yolları içerikteki slug'lardan. `npm run build` → `scripts/prerender.mjs` her sayfayı iki dilde HTML dosyası olarak yazar (`/tr/about` → `tr/about.html`), ayrıca `404.html`, `sitemap.xml` ve `/` (`public/root-redirect.js` dile göre yönlendirir).
- Tarayıcıda `src/main.tsx` hazır HTML'i devralır (hydrate): ilk çizim sunucudakiyle aynı olmalı, `window`/`localStorage` render sırasında okunmaz.
- Pages özel HTTP başlığı veremez; CSP `prerender.mjs`'te `<meta>` ile. Dış kaynak (script, font, görsel) eklenirse önce orası. Prerender edilen HTML'de `style="…"` de engellenir: stil CSS dosyasında.
