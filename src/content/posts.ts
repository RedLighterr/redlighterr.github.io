import type { Localized } from './types'

export interface Post {
  slug: string
  title: Localized
  summary: Localized
  date: Localized
  topics: Localized
  source: string
}

/** En yeni yazı en üstte. Metinler: src/content/posts/{slug}.tsx, PostPage'teki `BODIES`'e eklenir. */
export const POSTS: readonly Post[] = [
  {
    slug: 'morse-waterfall',
    title: { tr: 'Adımı Mors koduyla şelaleye çizmek', en: 'Drawing my name on a waterfall in Morse code' },
    summary: {
      tr: 'GitHub profilimdeki telsiz ekranı bir SVG dosyası. İçindeki sinyal, adımın Mors kodu.',
      en: 'The radio screen on my GitHub profile is an SVG file, and the signal in it is my name in Morse code.',
    },
    date: { tr: 'Aralık 2026', en: 'December 2026' },
    topics: { tr: 'JavaScript, SVG, telsiz', en: 'JavaScript, SVG, radio' },
    source: 'https://github.com/RedLighterr/RedLighterr',
  },
]
