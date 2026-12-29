import { useT } from '../lib/i18n'
import type { RouteMatch } from '../lib/routes'

// GEÇİCİ: her sayfa için yer tutucu. Gerçek sayfalar tasarım onayından sonra bunun yerini alır.
export function SkeletonPage({ match }: { match: RouteMatch }) {
  const t = useT()
  return (
    <>
      <h1>{t(`page.${match.page}`)}</h1>
      <p>{t('skeleton.notice')}</p>
    </>
  )
}
