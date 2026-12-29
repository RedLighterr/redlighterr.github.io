import { rememberLocale, translate, useLocale } from '../lib/i18n'
import { alternatePath, pathFor, type RouteMatch } from '../lib/routes'
import { Link } from './Link'

interface LanguageSwitchProps {
  /** Geçerli rota; yoksa (404) diğer dilin ana sayfasına gider. */
  match: RouteMatch | null
  className?: string
}

/** Aynı sayfanın diğer dildeki sürümüne geçer ve seçimi `lang` cookie'sine yazar (`/` yönlendirmesi okur). */
export function LanguageSwitch({ match, className }: LanguageSwitchProps) {
  const other = useLocale() === 'tr' ? 'en' : 'tr'
  const href = match ? alternatePath(match, other) : pathFor('home', other)
  // Etiket hedef dilde yazılır: dili bilmeyen ziyaretçi kendi dilini tanısın.
  return (
    <Link
      href={href}
      hrefLang={other}
      lang={other}
      className={className}
      aria-label={translate(other, 'lang.name')}
      onClick={() => rememberLocale(other)}
    >
      {translate(other, 'lang.short')}
    </Link>
  )
}
