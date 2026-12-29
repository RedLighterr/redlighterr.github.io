// Header'daki telsiz ekranı: üstte spektrum çubukları, ana sayfada altında akan şelale, üçgen işaretçi.
// Menüdeki her sayfa bantta bir sinyal (kendi adını Mors koduyla gönderir). Saf canvas; React'e bağlı değil.

/** Bir ekran noktası kaç CSS pikseli (theme.css `--dot`). */
const DOT = 3
const SIGNALS = ['FURKAN', 'HAKKIMDA', 'PROJELER', 'BLOG', 'ILETISIM']
const TOP = 6
const TICK_MS = 40
const TICKS_PER_ROW = 4

// prettier-ignore
const MORSE: Record<string, string> = { A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.', G: '--.', H: '....', I: '..', J: '.---', K: '-.-', L: '.-..', M: '--', N: '-.', O: '---', P: '.--.', R: '.-.', S: '...', T: '-', U: '..-' }

/** Kelimenin Mors zaman çizelgesi: 1 verici açık, 0 kapalı; nokta 1, çizgi 3 birim, sonda sessizlik. */
export function morseKey(word: string): number[] {
  const key: number[] = []
  for (const letter of word) {
    for (const mark of MORSE[letter]) key.push(...(mark === '.' ? [1, 0] : [1, 1, 1, 0]))
    key.push(0, 0)
  }
  return [...key, 0, 0, 0, 0]
}

const KEYS = SIGNALS.map(morseKey)
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]

/** Tekrarlanabilir gürültü, 0..1. */
function noise(x: number, t: number): number {
  let n = Math.imul(x + 1, 374761393) ^ Math.imul(t + 7, 668265263)
  n = Math.imul(n ^ (n >>> 13), 1274126177)
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296
}

const bump = (x: number, center: number, width: number) => Math.exp(-(((x - center) / width) ** 2))

export interface SpectrumOptions {
  /** Açık sayfanın menüdeki sırası; menüde yoksa (404) -1: bantta sinyal yok, yalnızca gürültü. */
  home: number
  /** Yüksek ekran + şelale (ana sayfa, 404); değilse ince şerit. */
  tall: boolean
}

export interface Spectrum {
  /** İşaretçiyi menüdeki bir sayfanın sinyaline götürür. */
  tune(index: number): void
  /** Renkleri CSS'ten yeniden okuyup çizer (tema değişince). */
  repaint(): void
  destroy(): void
}

/** Renkler canvas'ın CSS'inden gelir: `color` çizim, `outline-color` işaretçi. */
export function startSpectrum(canvas: HTMLCanvasElement, { home, tall }: SpectrumOptions): Spectrum {
  const g = canvas.getContext('2d')!
  const frame = canvas.parentElement!
  const bars = tall ? 40 : 16
  const fall = tall ? 60 : 0
  const height = TOP + bars + 2 + fall
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')

  let width = 0
  let time = 500
  let tick = 0
  let rows: number[][] = []
  let target = home
  let position = 0
  let timer: ReturnType<typeof setInterval> | undefined

  const goal = () => Math.round((target < 0 ? 0.8 : (target + 0.5) / SIGNALS.length) * width)

  /** Bandın `t` anındaki gücü; her iki noktada bir sütun. */
  function level(t: number): number[] {
    const a = t / 10
    const row: number[] = []
    for (let i = 0; i * 2 < width; i++) {
      const x = i * 2
      let v = 0.1 + 0.13 * noise(i, t)
      if (home >= 0) {
        KEYS.forEach((key, k) => {
          if (key[t % key.length]) v += (k === home ? 0.85 : 0.5) * bump(x, ((k + 0.5) * width) / KEYS.length, k === home ? 2.6 : 1.8)
        })
        v += (0.3 + 0.12 * Math.sin(a * 0.7)) * bump(x, width * 0.2 + 5 * Math.sin(a * 0.4), 9)
        v += 0.3 * bump(x, width * 0.41, 1.6)
        if (Math.sin(a * 0.5 + 1) > 0.2) v += 0.36 * bump(x, width * 0.79, 5)
      }
      row.push(v)
    }
    return row
  }

  function paint(jump: boolean) {
    if (!width) return
    const distance = goal() - position
    position = jump ? goal() : position + Math.sign(distance) * Math.ceil(Math.abs(distance) / 4)

    const style = getComputedStyle(canvas)
    g.clearRect(0, 0, width, height)
    g.fillStyle = style.color
    rows[0].forEach((v, i) => {
      const h = Math.max(1, Math.min(bars, Math.round(v * bars)))
      g.fillRect(i * 2, TOP + bars - h, 1, h)
    })
    g.fillRect(0, TOP + bars + 1, width, 1)
    for (let r = 0; r < fall; r++) {
      for (let x = 0; x < width; x++) {
        const threshold = (BAYER[((time - r) % 4) * 4 + (x % 4)] + 1.5) / 17
        if ((rows[r][x >> 1] - 0.15) * 1.4 > threshold) g.fillRect(x, TOP + bars + 2 + r, 1, 1)
      }
    }
    g.fillStyle = style.outlineColor
    for (let i = 0; i < 4; i++) g.fillRect(position - i, 3 - i, i * 2 + 2, 1)
  }

  function fit() {
    const next = Math.ceil(frame.clientWidth / DOT)
    if (!next || next === width) return
    width = next
    canvas.width = width
    canvas.height = height
    canvas.style.width = `${width * DOT}px`
    rows = Array.from({ length: fall + 1 }, (_, r) => level(time - r))
    paint(true)
  }

  function run() {
    clearInterval(timer)
    if (reducedMotion.matches) return paint(true)
    timer = setInterval(() => {
      const step = ++tick % TICKS_PER_ROW === 0
      if (!width || (!step && position === goal())) return
      if (step) {
        rows.unshift(level(++time))
        rows.pop()
      }
      paint(false)
    }, TICK_MS)
  }

  fit()
  const resize = new ResizeObserver(fit)
  resize.observe(frame)
  reducedMotion.addEventListener('change', run)
  run()

  return {
    tune(index) {
      target = index
      if (reducedMotion.matches) paint(true)
    },
    repaint: () => paint(false),
    destroy() {
      clearInterval(timer)
      resize.disconnect()
      reducedMotion.removeEventListener('change', run)
    },
  }
}
