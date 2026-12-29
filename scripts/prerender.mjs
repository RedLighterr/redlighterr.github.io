// `vite build` çıktısını (dist/index.html) şablon alıp her sayfayı gerçek HTML dosyası olarak yazar. GitHub Pages'ta
// sunucu yok: adres doğrudan açıldığında, botlarda ve JS kapalıyken içerik bu dosyalardan gelir.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const dist = join(root, 'dist')
const { allPaths, render, sitemap } = await import(pathToFileURL(join(root, 'dist-ssr/entry-server.js')).href)

// Pages özel HTTP başlığı gönderemez; CSP `<meta>` ile verilir (frame-ancestors burada desteklenmez).
const csp = `<meta http-equiv="Content-Security-Policy" content="default-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'" />`

const template = await readFile(join(dist, 'index.html'), 'utf8')

function fill(replacements) {
  let html = template
  for (const [from, to] of replacements) {
    if (html.split(from).length !== 2) throw new Error(`Şablonda tam bir kez olmalı: ${from}`)
    html = html.replace(from, () => to)
  }
  return html
}

function page(path, rootAttributes) {
  const { lang, head, html } = render(path)
  return fill([
    ['<html lang="en">', `<html lang="${lang}">`],
    ['<meta charset="UTF-8" />', `<meta charset="UTF-8" />\n    ${csp}`],
    ['<!--head-->', head],
    ['<div id="root"></div>', `<div id="root"${rootAttributes}>${html}</div>`],
  ])
}

async function write(file, html) {
  await mkdir(dirname(join(dist, file)), { recursive: true })
  await writeFile(join(dist, file), html)
}

const paths = allPaths()
for (const path of paths) await write(path.endsWith('/') ? `${path}index.html` : `${path}.html`, page(path, ` data-path="${path}"`))
await write('404.html', page('/404', ''))
await write('sitemap.xml', sitemap())

// `/`: dile göre yönlendirir; JS yoksa İngilizceye gider, bağlantılar her durumda çalışır.
// Etiketleri İngilizce ana sayfanınki: adres böyle paylaşılınca da kart dolu çıkar.
await write(
  'index.html',
  `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    ${csp}
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    ${render('/en/').head}
    <script src="/root-redirect.js"></script>
    <noscript><meta http-equiv="refresh" content="0; url=/en/" /></noscript>
  </head>
  <body>
    <p><a href="/en/">English</a> · <a href="/tr/" lang="tr">Türkçe</a></p>
  </body>
</html>
`,
)
await rm(join(root, 'dist-ssr'), { recursive: true, force: true })
console.log(`prerender: ${paths.length} sayfa + 404 + / + sitemap.xml`)
