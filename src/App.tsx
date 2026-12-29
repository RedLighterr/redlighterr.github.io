import { useEffect } from 'react'
import { SkeletonShell } from './components/SkeletonShell'
import { pageTitle } from './lib/head'
import { DEFAULT_LOCALE, LocaleContext, preferredLocale } from './lib/i18n'
import { navigateTo, useLocation } from './lib/location'
import { localeFromPath, matchRoute, pathFor } from './lib/routes'
import { NotFoundPage } from './pages/NotFoundPage'
import { SkeletonPage } from './pages/SkeletonPage'

interface AppProps {
  /** Prerender edilen yol: sunucuda ve hydration'ın ilk çiziminde tarayıcı konumunun yerine geçer. */
  prerenderedPath?: string
}

function App({ prerenderedPath }: AppProps) {
  const { pathname } = useLocation(prerenderedPath)
  const match = matchRoute(pathname)
  const isRoot = pathname === '/'
  const lang = match?.lang ?? localeFromPath(pathname) ?? DEFAULT_LOCALE
  const title = pageTitle(match, lang)

  // `/` → tercih edilen dil. Yayında bunu dist/index.html (root-redirect.js) yapar; dev sunucusunda burada.
  useEffect(() => {
    if (isRoot) navigateTo(pathFor('home', preferredLocale(document.cookie, navigator.languages)), true)
  }, [isRoot])

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = title
  }, [lang, title])

  if (isRoot) return null

  return (
    <LocaleContext value={lang}>
      <SkeletonShell match={match}>{match ? <SkeletonPage match={match} /> : <NotFoundPage />}</SkeletonShell>
    </LocaleContext>
  )
}

export default App
