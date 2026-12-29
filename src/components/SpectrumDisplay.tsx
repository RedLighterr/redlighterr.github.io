import { useEffect, useRef } from 'react'
import { useT } from '../lib/i18n'
import { startSpectrum, type Spectrum } from '../lib/spectrum'
import { useTheme } from '../lib/theme'

interface SpectrumDisplayProps {
  home: number
  /** İşaretçinin gösterdiği sayfa (menüde üzerine gelinen); yoksa `home`. */
  tuned: number
  tall: boolean
}

export function SpectrumDisplay({ home, tuned, tall }: SpectrumDisplayProps) {
  const t = useT()
  const theme = useTheme()
  const canvas = useRef<HTMLCanvasElement>(null)
  const spectrum = useRef<Spectrum>(null)

  useEffect(() => {
    spectrum.current = startSpectrum(canvas.current!, { home, tall })
    return () => spectrum.current?.destroy()
  }, [home, tall])

  useEffect(() => spectrum.current?.tune(tuned), [tuned, home, tall])
  useEffect(() => spectrum.current?.repaint(), [theme])

  return (
    <div className={tall ? 'spectrum spectrum-tall' : 'spectrum'}>
      <canvas ref={canvas} role="img" aria-label={t(home < 0 ? 'header.spectrumSilent' : 'header.spectrum')} />
    </div>
  )
}
