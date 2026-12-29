/* oxlint-disable react/only-export-components -- sunucu girişi, Fast Refresh kullanılmaz */
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'
import { headTags } from './lib/head'
import { DEFAULT_LOCALE } from './lib/i18n'
import { localeFromPath, matchRoute } from './lib/routes'

// Derlemede scripts/prerender.mjs kullanır; tarayıcıya gitmez.
export { SITE_URL } from './lib/head'
export { allPaths } from './lib/routes'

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
