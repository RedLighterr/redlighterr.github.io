import { GITHUB_URL, LINKEDIN_URL } from '../content/links'
import { useT } from '../lib/i18n'
import './ContactLinks.css'

/** Sunucu olmadığı için form yok; ana sayfada ve iletişim sayfasında aynı bağlantılar. */
export function ContactLinks() {
  const t = useT()
  return (
    <>
      <p className="lead contact-lead">{t('contact.lead')}</p>
      <div className="actions">
        <a href={LINKEDIN_URL} className="label button">
          LinkedIn
        </a>
        <a href={GITHUB_URL} className="label button">
          GitHub
        </a>
      </div>
    </>
  )
}
