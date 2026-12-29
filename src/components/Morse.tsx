import { useT } from '../lib/i18n'
import './Morse.css'

// FURKAN, 57 birim: nokta 1, çizgi 3; harf içinde 1, harfler arasında 3 birim boşluk. Harf sütunları Morse.css'te.
const BLOCKS =
  'M0 0h1v1h-1zM2 0h1v1h-1zM4 0h3v1h-3zM8 0h1v1h-1zM12 0h1v1h-1zM14 0h1v1h-1zM16 0h3v1h-3zM22 0h1v1h-1zM24 0h3v1h-3zM28 0h1v1h-1zM32 0h3v1h-3zM36 0h1v1h-1zM38 0h3v1h-3zM44 0h1v1h-1zM46 0h3v1h-3zM52 0h3v1h-3zM56 0h1v1h-1z'

/** Adın Mors zaman çizelgesi: her harfin işaretleri harfin üstünde. */
export function Morse() {
  const t = useT()
  return (
    <div className="morse" role="img" aria-label={t('morse.label')}>
      <svg viewBox="0 0 57 1" preserveAspectRatio="none" shapeRendering="crispEdges" fill="currentColor" aria-hidden="true">
        <path d={BLOCKS} />
      </svg>
      <div className="morse-letters label" aria-hidden="true">
        {[...'FURKAN'].map((letter, i) => (
          <span key={i}>{letter}</span>
        ))}
      </div>
    </div>
  )
}
