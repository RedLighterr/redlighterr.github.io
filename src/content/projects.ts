import type { Localized } from './types'

export const CATEGORIES = ['game', 'embedded', 'desktop', 'web'] as const
export type Category = (typeof CATEGORIES)[number]

export interface ProjectDetail {
  lead: Localized
  facts: { label: Localized; value: string }[]
  body: Localized
  apps: { name: string; text: Localized }[]
}

export interface Project {
  /** Detay sayfası olan projede URL parçası: `/tr/projects/{slug}`. */
  slug?: string
  name: Localized
  summary: Localized
  tech: string
  category: Category
  repo: string
  /** Ana sayfada da listelenir. */
  featured?: boolean
  detail?: ProjectDetail
}

const same = (text: string): Localized => ({ tr: text, en: text })

export const PROJECTS: readonly Project[] = [
  {
    slug: 'uv-k1',
    name: { tr: 'UV-K1 telsiz yazılımı', en: 'UV-K1 radio firmware' },
    summary: {
      tr: 'UV-K1 ve UV-K5 V3 telsizleri için açık kaynak yazılımın çatalı. İçine küçük uygulamalar yazıyorum.',
      en: 'A fork of the open-source firmware for the UV-K1 and UV-K5 V3 radios. I write small apps for it.',
    },
    tech: 'C',
    category: 'embedded',
    repo: 'https://github.com/RedLighterr/uv-k1-k5v3-firmware-custom',
    featured: true,
    detail: {
      lead: {
        tr: 'UV-K1 ve UV-K5 V3 el telsizleri için açık kaynak F4HWN yazılımının çatalı. İçine kendi küçük uygulamalarımı ekliyorum.',
        en: 'A fork of the open-source F4HWN firmware for the UV-K1 and UV-K5 V3 handheld radios. I add my own small apps to it.',
      },
      facts: [
        { label: { tr: 'Dil', en: 'Language' }, value: 'C' },
        { label: { tr: 'İşlemci', en: 'Processor' }, value: 'PY32F071' },
        { label: { tr: 'Temel', en: 'Based on' }, value: 'F4HWN' },
        { label: { tr: 'Lisans', en: 'License' }, value: 'Apache 2.0' },
      ],
      body: {
        tr: 'Uygulamalar ana yazılımın içine gömülü değil. Her biri ayrı bir parça olarak yükleniyor ve ana yazılımın üstünde çalışıyor. Böylece yeni bir uygulama denemek için ana yazılımı telsize yeniden yüklemek gerekmiyor.',
        en: 'The apps are not baked into the main firmware. Each one loads as an overlay and runs on top of it, so trying a new app does not mean flashing the radio again.',
      },
      apps: [
        { name: 'Deep Delve', text: { tr: 'Sıra tabanlı bir zindan oyunu.', en: 'A turn-based dungeon crawler.' } },
        {
          name: 'Melody Box',
          text: {
            tr: 'Telsizde melodi çalar. Listesinde Med Cezir ve Neyim Var Ki de var.',
            en: 'Plays melodies on the radio, Med Cezir and Neyim Var Ki among them.',
          },
        },
        { name: 'CSS Finder', text: { tr: 'Bir sinyalin CTCSS ya da DCS tonunu bulur.', en: 'Finds the CTCSS or DCS tone of a signal.' } },
        {
          name: 'CSS Scan',
          text: {
            tr: 'Bir frekans aralığını tarar, bulduğu her sinyalin tonunu gösterir.',
            en: 'Scans a frequency range and shows the tone of every signal it finds.',
          },
        },
        {
          name: 'APRS Link',
          text: { tr: 'APRS alma ve gönderme uygulamaları arasında geçiş sağlar.', en: 'Hands over between the APRS receive and send apps.' },
        },
        { name: 'FPS Test', text: { tr: 'LCD ekranın gerçek kare hızını ölçer.', en: 'Measures the real frame rate of the LCD.' } },
      ],
    },
  },
  {
    name: same('Knoll'),
    summary: {
      tr: 'Windows 11’de ekranın üst kenarında duran bir masaüstü uygulaması. İki kişilik ekiple geliştiriyoruz.',
      en: 'A Windows 11 desktop app that sits at the top edge of the screen. We are building it in a team of two.',
    },
    tech: 'Rust, React',
    category: 'desktop',
    repo: 'https://github.com/TA2PWD/knoll',
    featured: true,
  },
  {
    name: same('QuadCore'),
    summary: {
      tr: 'Satıcılara alış ve satış fiyatı öneren web uygulaması. Ekipte Python veri hattında çalıştım.',
      en: 'A web app that recommends purchase and sale prices to sellers. I worked on the team’s Python data pipeline.',
    },
    tech: 'React, Python',
    category: 'web',
    repo: 'https://github.com/RedLighterr/QuadCoreWebApp',
    featured: true,
  },
  {
    name: same('Kan Bağı'),
    summary: {
      tr: 'KBÜ Game Jam için bir oyun. Her kuşaktan biri, ailesinden kalan lanetli kaleyi korumak zorunda.',
      en: 'A game for the KBÜ Game Jam. One person from every generation must guard the family’s cursed castle.',
    },
    tech: 'Unity, C#',
    category: 'game',
    repo: 'https://github.com/RedLighterr/KBUGameJam_KanBagi',
    featured: true,
  },
  {
    name: same('Hastaneye Yetiş'),
    summary: { tr: 'Kıraathane Game Jam için yapılmış bir oyun.', en: 'A game made for the Kıraathane Game Jam.' },
    tech: 'Unity',
    category: 'game',
    repo: 'https://github.com/RedLighterr/hastaneye_yetis',
  },
  {
    name: { tr: 'Bilgi yarışması', en: 'Quiz game' },
    summary: {
      tr: 'Karabük Üniversitesi Maker Kulübü standında oynanan yarışma. Soru ekleme paneli var.',
      en: 'A quiz played at the Karabük University Maker Club stand, with a panel for adding questions.',
    },
    tech: 'Unity, C#',
    category: 'game',
    repo: 'https://github.com/RedLighterr/UnityBilgiYarismasi',
    featured: true,
  },
  {
    name: same('Sentor Ignition'),
    summary: {
      tr: 'Akıllı asistan projesi Sentor’un çalışan ilk sürümü.',
      en: 'The first working version of Sentor, an intelligent assistant.',
    },
    tech: 'C#',
    category: 'desktop',
    repo: 'https://github.com/RedLighterr/SentorIgnition',
  },
  {
    name: { tr: 'Otomatik ağ girişi', en: 'Auto portal login' },
    summary: {
      tr: 'Ortak ağların karşılama sayfasındaki girişi otomatik yapan program. Geliştirmesi sürüyor.',
      en: 'A program that signs in to captive portals for you. Still in development.',
    },
    tech: 'C#',
    category: 'desktop',
    repo: 'https://github.com/RedLighterr/AutoCaptivePortal',
  },
  {
    name: { tr: 'Bu site', en: 'This site' },
    summary: {
      tr: 'Şu an baktığın portfolyo. Kaynak kodu GitHub’da.',
      en: 'The portfolio you are looking at. The source is on GitHub.',
    },
    tech: 'React',
    category: 'web',
    repo: 'https://github.com/RedLighterr/redlighterr.github.io',
  },
]
