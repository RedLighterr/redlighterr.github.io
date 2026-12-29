import { POSTS } from '../content/posts'
import { PROJECTS } from '../content/projects'
import { LOCALES, isLocale, type Locale } from './i18n'

// Sayfa kimliği ↔ URL (dil önekinden sonraki kısım). Saf fonksiyonlar — DOM'a dokunmaz; prerender'da da çalışır.
// Her yol derlemede gerçek bir HTML dosyası olur (scripts/prerender.mjs).
export const PAGES = {
  home: '',
  about: 'about',
  projects: 'projects',
  project: 'projects/:slug',
  blog: 'blog',
  post: 'blog/:slug',
  contact: 'contact',
} as const

export type PageId = keyof typeof PAGES

export interface RouteMatch {
  lang: Locale
  page: PageId
  /** Yalnızca detay sayfalarında (`project`, `post`). */
  slug?: string
}

// Site statik: var olan bütün slug'lar içerikten bilinir, listede olmayan yol 404'tür.
const PATHS = (Object.keys(PAGES) as PageId[]).flatMap((page): { path: string; page: PageId; slug?: string }[] => {
  if (!PAGES[page].includes(':slug')) return [{ path: PAGES[page], page }]
  const slugs = page === 'project' ? PROJECTS.flatMap((p) => p.slug ?? []) : POSTS.map((p) => p.slug)
  return slugs.map((slug) => ({ path: PAGES[page].replace(':slug', slug), page, slug }))
})

/** `/tr/projects/uv-k1` → `{ lang: 'tr', page: 'project', slug: 'uv-k1' }`; bilinmeyen yol → `null`. Sondaki `/` önemsenmez. */
export function matchRoute(pathname: string): RouteMatch | null {
  const [lang, ...rest] = pathname.split('/').filter(Boolean)
  if (!isLocale(lang)) return null
  const found = PATHS.find(({ path }) => path === rest.join('/'))
  if (!found) return null
  return found.slug ? { lang, page: found.page, slug: found.slug } : { lang, page: found.page }
}

/** Kanonik yol: ana sayfa `/{lang}/`, diğerleri sonda `/` olmadan (GitHub Pages `/tr/about` için `about.html` verir). */
export function pathFor(page: PageId, lang: Locale, slug?: string): string {
  const pattern = PAGES[page]
  if (pattern.includes(':slug') !== Boolean(slug)) throw new Error(`pathFor(${page}): slug ${slug ? 'fazla' : 'eksik'}`)
  return `/${lang}/${pattern.replace(':slug', slug ?? '')}`
}

/** Aynı sayfanın başka dildeki yolu (dil seçici, hreflang). */
export function alternatePath(match: RouteMatch, lang: Locale): string {
  return pathFor(match.page, lang, match.slug)
}

/** Yolun başındaki dil (404 sayfası da doğru dilde çizilsin); yoksa `null`. */
export function localeFromPath(pathname: string): Locale | null {
  const first = pathname.split('/').find(Boolean)
  return isLocale(first) ? first : null
}

/** Prerender edilecek tüm yollar. */
export function allPaths(): string[] {
  return LOCALES.flatMap((lang) => PATHS.map(({ page, slug }) => pathFor(page, lang, slug)))
}
