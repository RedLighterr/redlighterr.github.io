import { DEFAULT_LOCALE, LOCALES, translate, type Locale } from './i18n'
import { pathFor, type RouteMatch } from './routes'

export const SITE_URL = 'https://redlighterr.github.io'

/** GEÇİCİ: içerik ve tasarım gelene kadar arama motorlarına kapalı. Yayına hazır olunca `true` yap. */
export const INDEXABLE = false

export function pageTitle(match: RouteMatch | null, lang: Locale): string {
  return `${translate(lang, match ? `page.${match.page}` : 'notFound.title')} · ${translate(lang, 'site.name')}`
}

const escapeHtml = (s: string) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`)

/** Prerender edilen sayfanın `<head>` etiketleri (başlık, açıklama, canonical, hreflang, paylaşım kartı). */
export function headTags(match: RouteMatch | null, lang: Locale): string {
  const title = escapeHtml(pageTitle(match, lang))
  const tags = [`<title>${title}</title>`]
  if (!match || !INDEXABLE) tags.push('<meta name="robots" content="noindex" />')
  if (match) {
    const url = SITE_URL + pathFor(match.page, lang)
    const description = escapeHtml(translate(lang, 'site.description'))
    tags.push(
      `<meta name="description" content="${description}" />`,
      `<link rel="canonical" href="${url}" />`,
      ...LOCALES.map((l) => `<link rel="alternate" hreflang="${l}" href="${SITE_URL}${pathFor(match.page, l)}" />`),
      `<link rel="alternate" hreflang="x-default" href="${SITE_URL}${pathFor(match.page, DEFAULT_LOCALE)}" />`,
      '<meta property="og:type" content="website" />',
      `<meta property="og:title" content="${title}" />`,
      `<meta property="og:description" content="${description}" />`,
      `<meta property="og:url" content="${url}" />`,
      `<meta property="og:locale" content="${lang === 'tr' ? 'tr_TR' : 'en_US'}" />`,
    )
  }
  return tags.join('\n    ')
}
