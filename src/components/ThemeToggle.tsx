import { useT } from '../lib/i18n'
import { chooseTheme, currentTheme } from '../lib/theme'

/**
 * Diğer temaya geçer. Prerender'da ziyaretçinin teması bilinmediği için iki etiket de yazılır, hangisinin
 * görüneceğine CSS karar verir (Header.css) — hydration'da metin değişip satır kaymaz.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const t = useT()
  return (
    <button type="button" className={className} onClick={() => chooseTheme(currentTheme() === 'dark' ? 'light' : 'dark')}>
      <span className="on-dark">{t('theme.toLight')}</span>
      <span className="on-light">{t('theme.toDark')}</span>
    </button>
  )
}
