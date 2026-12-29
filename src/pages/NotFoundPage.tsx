import { Link } from '../components/Link'
import { useLocale, useT } from '../lib/i18n'
import { pathFor } from '../lib/routes'
import './NotFoundPage.css'

export function NotFoundPage() {
  const t = useT()
  const lang = useLocale()

  return (
    <div className="page page-body">
      <h1 className="h1">{t('notFound.title')}</h1>
      <p className="lead not-found-body">{t('notFound.body')}</p>
      <Link href={pathFor('home', lang)} className="label button">
        {t('notFound.home')}
      </Link>
    </div>
  )
}
