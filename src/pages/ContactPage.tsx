import { ContactLinks } from '../components/ContactLinks'
import { useT } from '../lib/i18n'

export function ContactPage() {
  const t = useT()
  return (
    <div className="page page-body">
      <h1 className="h1">{t('nav.contact')}</h1>
      <ContactLinks />
    </div>
  )
}
