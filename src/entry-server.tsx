/* oxlint-disable react/only-export-components -- sunucu girişi, Fast Refresh kullanılmaz */
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'
import { SITE_URL, headTags } from './lib/head'
import { DEFAULT_LOCALE } from './lib/i18n'
import { allPaths, localeFromPath, matchRoute } from './lib/routes'

// Derlemede scripts/prerender.mjs kullanır; tarayıcıya gitmez.
export { allPaths }

/** Bütün sayfaların kanonik adresleri. Dil eşleri (hreflang) burada değil, sayfaların `<head>`'inde. */
export function sitemap(): string {
  const urls = allPaths().map((path) => `  <url><loc>${SITE_URL}${path}</loc></url>\n`)
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('')}</urlset>\n`
}

export function render(path: string) {
  const lang = localeFromPath(path) ?? DEFAULT_LOCALE
  return {
    lang,
    head: headTags(matchRoute(path), lang),
    html: renderToString(
      <StrictMode>
        <App prerenderedPath={path} />
      </StrictMode>,
    ),
  }
}
