import { useEffect } from 'react'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { pageTitle } from './lib/head'
import { DEFAULT_LOCALE, LocaleContext, preferredLocale } from './lib/i18n'
import { navigateTo, useLocation } from './lib/location'
import { localeFromPath, matchRoute, pathFor, type RouteMatch } from './lib/routes'
import { AboutPage } from './pages/AboutPage'
import { BlogPage } from './pages/BlogPage'
import { ContactPage } from './pages/ContactPage'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { PostPage } from './pages/PostPage'
import { ProjectPage } from './pages/ProjectPage'
import { ProjectsPage } from './pages/ProjectsPage'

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
      <Header match={match} />
      <main>
        <Page match={match} />
      </main>
      <Footer />
    </LocaleContext>
  )
}

function Page({ match }: { match: RouteMatch | null }) {
  switch (match?.page) {
    case undefined:
      return <NotFoundPage />
    case 'home':
      return <HomePage />
    case 'about':
      return <AboutPage />
    case 'projects':
      return <ProjectsPage />
    case 'project':
      return <ProjectPage slug={match!.slug!} />
    case 'blog':
      return <BlogPage />
    case 'post':
      return <PostPage slug={match!.slug!} />
    case 'contact':
      return <ContactPage />
  }
}

export default App
