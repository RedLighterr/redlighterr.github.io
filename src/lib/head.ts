import { POSTS } from '../content/posts'
import { PROJECTS } from '../content/projects'
import { DEFAULT_LOCALE, LOCALES, translate, type Locale } from './i18n'
import { alternatePath, type RouteMatch } from './routes'

export const SITE_URL = 'https://redlighterr.github.io'

/** Sayfanın başlığı ve açıklaması: detay sayfasında projeden/yazıdan, diğerlerinde sözlükten. */
function describe(match: RouteMatch | null, lang: Locale): { title: string; description: string } {
  const description = translate(lang, 'site.description')
  if (!match) return { title: translate(lang, 'notFound.title'), description }
  if (match.page === 'project') {
    const project = PROJECTS.find((p) => p.slug === match.slug)!
    return { title: project.name[lang], description: project.summary[lang] }
  }
  if (match.page === 'post') {
    const post = POSTS.find((p) => p.slug === match.slug)!
    return { title: post.title[lang], description: post.summary[lang] }
  }
  return { title: translate(lang, match.page === 'home' ? 'home.role' : `nav.${match.page}`), description }
}

export function pageTitle(match: RouteMatch | null, lang: Locale): string {
  const name = translate(lang, 'site.name')
  const { title } = describe(match, lang)
  return match?.page === 'home' ? `${name} · ${title}` : `${title} · ${name}`
}

const escapeHtml = (s: string) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`)

/** Prerender edilen sayfanın `<head>` etiketleri (başlık, açıklama, canonical, hreflang, paylaşım kartı). */
export function headTags(match: RouteMatch | null, lang: Locale): string {
  const title = escapeHtml(pageTitle(match, lang))
  const tags = [`<title>${title}</title>`]
  if (!match) tags.push('<meta name="robots" content="noindex" />')
  if (match) {
    const urlIn = (l: Locale) => SITE_URL + alternatePath(match, l)
    const description = escapeHtml(describe(match, lang).description)
    tags.push(
      `<meta name="description" content="${description}" />`,
      `<link rel="canonical" href="${urlIn(lang)}" />`,
      ...LOCALES.map((l) => `<link rel="alternate" hreflang="${l}" href="${urlIn(l)}" />`),
      `<link rel="alternate" hreflang="x-default" href="${urlIn(DEFAULT_LOCALE)}" />`,
      `<meta property="og:type" content="${match.page === 'post' ? 'article' : 'website'}" />`,
      `<meta property="og:title" content="${title}" />`,
      `<meta property="og:description" content="${description}" />`,
      `<meta property="og:url" content="${urlIn(lang)}" />`,
      `<meta property="og:locale" content="${lang === 'tr' ? 'tr_TR' : 'en_US'}" />`,
      // public/og-tr.png, og-en.png: üstünde ad ve `home.role` yazar; onlar değişirse görsel de yenilenir.
      `<meta property="og:image" content="${SITE_URL}/og-${lang}.png" />`,
      `<meta property="og:image:width" content="1200" />`,
      `<meta property="og:image:height" content="630" />`,
      `<meta property="og:image:alt" content="${escapeHtml(`${translate(lang, 'site.name')}, ${translate(lang, 'home.role')}`)}" />`,
      `<meta name="twitter:card" content="summary_large_image" />`,
    )
  }
  return tags.join('\n    ')
}
