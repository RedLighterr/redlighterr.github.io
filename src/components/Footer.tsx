import { GITHUB_URL, LINKEDIN_URL } from '../content/links'
import { useT } from '../lib/i18n'
import './Footer.css'

/** Açıktan koyuya noktalı geçiş (4×4 Bayer), 12×48'lik desen. */
const DITHER =
  'M0 12h3v3h-3zM6 12h3v3h-3zM0 18h3v3h-3zM6 18h3v3h-3zM9 21h3v3h-3zM0 24h3v3h-3zM6 24h3v3h-3zM3 27h3v3h-3zM9 27h3v3h-3zM0 30h3v3h-3zM6 30h3v3h-3zM3 33h3v3h-3zM9 33h3v3h-3zM0 36h12v3h-12zM3 39h3v3h-3zM9 39h3v3h-3zM0 42h12v3h-12zM3 45h9v3h-9z'

export function Footer() {
  const t = useT()
  return (
    <footer>
      <svg className="dither" width="100%" height="48" shapeRendering="crispEdges" aria-hidden="true">
        <defs>
          <pattern id="dither" width="12" height="48" patternUnits="userSpaceOnUse">
            <path d={DITHER} fill="currentColor" />
          </pattern>
        </defs>
        <rect width="100%" height="48" fill="url(#dither)" />
      </svg>
      <div className="footer-line">
        <div className="page footer-content">
          <span>{t('site.name')}</span>
          <span className="footer-links">
            <a href={GITHUB_URL}>GitHub</a>
            <a href={LINKEDIN_URL}>LinkedIn</a>
          </span>
        </div>
      </div>
    </footer>
  )
}
