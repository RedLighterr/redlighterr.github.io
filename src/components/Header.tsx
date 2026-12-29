import { useState } from 'react'
import { useLocale, useT } from '../lib/i18n'
import { pathFor, type PageId, type RouteMatch } from '../lib/routes'
import { LanguageSwitch } from './LanguageSwitch'
import { Link } from './Link'
import { Logo } from './Logo'
import { SpectrumDisplay } from './SpectrumDisplay'
import { ThemeToggle } from './ThemeToggle'
import './Header.css'

const TABS = ['home', 'about', 'projects', 'blog', 'contact'] as const satisfies readonly PageId[]
const FREQUENCIES = ['144.050', '144.100', '144.150', '144.200', '144.250']
/** Detay sayfasında listesinin sekmesi seçili görünür. */
const PARENT: Partial<Record<PageId, (typeof TABS)[number]>> = { project: 'projects', post: 'blog' }

export function Header({ match }: { match: RouteMatch | null }) {
  const t = useT()
  const lang = useLocale()
  const page = match?.page
  const home = TABS.findIndex((tab) => tab === (page && (PARENT[page] ?? page)))
  // Üzerine gelinen sekme; hangi sayfadayken gelindiğiyle saklanır, sayfa değişince geçersiz olur.
  const [hover, setHover] = useState<{ on: string | undefined; tab: number } | null>(null)
  const here = match ? `${page}/${match.slug ?? ''}` : undefined
  const tuned = hover?.on === here && hover ? hover.tab : home
  const leave = () => setHover(null)

  return (
    <header>
      <div className="page status label">
        <div className="status-group">
          {page !== 'home' && (
            <Link href={pathFor('home', lang)} aria-label={t('header.home', { name: t('site.name') })}>
              <Logo />
            </Link>
          )}
          <span>{t('header.status', { freq: FREQUENCIES[tuned] ?? '---.---' })}</span>
        </div>
        <div className="status-group">
          <LanguageSwitch match={match} className="status-link" />
          <ThemeToggle className="status-link" />
          <svg className="battery" viewBox="0 0 18 7" width="54" height="21" shapeRendering="crispEdges" fill="currentColor" aria-hidden="true">
            <path d="M0 0h16v2h2v3h-2v2H0zM1 1v5h14V1zM2 2h9v3H2z" fillRule="evenodd" />
          </svg>
        </div>
      </div>
      {page === 'home' && (
        <div className="page masthead">
          <h1 className="h1">{t('site.name')}</h1>
          <p className="label">{t('home.role')}</p>
        </div>
      )}
      <nav className="tabs" aria-label={t('nav.label')}>
        {TABS.map((tab, i) => {
          const tune = () => setHover({ on: here, tab: i })
          const current = i !== home ? undefined : page === tab ? 'page' : 'true'
          return (
            <Link
              key={tab}
              href={pathFor(tab, lang)}
              className="tab"
              aria-current={current}
              onMouseEnter={tune}
              onFocus={tune}
              onMouseLeave={leave}
              onBlur={leave}
            >
              {t(`nav.${tab}`)}
            </Link>
          )
        })}
      </nav>
      <SpectrumDisplay home={home} tuned={tuned} tall={page === 'home' || !match} />
    </header>
  )
}
