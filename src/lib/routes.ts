import { LOCALES, isLocale, type Locale } from './i18n'

// Sayfa kimliği ↔ URL (dil önekinden sonraki kısım). Saf fonksiyonlar — DOM'a dokunmaz; prerender'da da çalışır.
// Her sayfa derlemede gerçek bir HTML dosyası olur (scripts/prerender.mjs). Proje/yazı detayları (`:slug`) içerikle
// birlikte eklenecek: web-portfolio apps/web/src/lib/routes.ts'teki parametreli kalıp.
export const PAGES = {
  home: '',
  about: 'about',
  projects: 'projects',
  blog: 'blog',
  contact: 'contact',
} as const

export type PageId = keyof typeof PAGES

export interface RouteMatch {
  lang: Locale
  page: PageId
}

/** `/tr/about` → `{ lang: 'tr', page: 'about' }`; bilinmeyen yol → `null`. Sondaki `/` önemsenmez. */
export function matchRoute(pathname: string): RouteMatch | null {
  const [lang, ...rest] = pathname.split('/').filter(Boolean)
  if (!isLocale(lang)) return null
  const path = rest.join('/')
  const page = (Object.keys(PAGES) as PageId[]).find((id) => PAGES[id] === path)
  return page ? { lang, page } : null
}

/** Kanonik yol: ana sayfa `/{lang}/`, diğerleri sonda `/` olmadan (GitHub Pages `/tr/about` için `about.html` verir). */
export function pathFor(page: PageId, lang: Locale): string {
  return `/${lang}/${PAGES[page]}`
}

/** Yolun başındaki dil (404 sayfası da doğru dilde çizilsin); yoksa `null`. */
export function localeFromPath(pathname: string): Locale | null {
  const first = pathname.split('/').find(Boolean)
  return isLocale(first) ? first : null
}

/** Prerender edilecek tüm yollar. */
export function allPaths(): string[] {
  return LOCALES.flatMap((lang) => (Object.keys(PAGES) as PageId[]).map((page) => pathFor(page, lang)))
}
