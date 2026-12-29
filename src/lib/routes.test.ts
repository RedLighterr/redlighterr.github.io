import { describe, expect, it } from 'vitest'
import { allPaths, alternatePath, localeFromPath, matchRoute, pathFor } from './routes'

describe('rotalar', () => {
  it('eşler; sondaki / önemsenmez', () => {
    expect(matchRoute('/tr/')).toEqual({ lang: 'tr', page: 'home' })
    expect(matchRoute('/en')).toEqual({ lang: 'en', page: 'home' })
    expect(matchRoute('/tr/blog/')).toEqual({ lang: 'tr', page: 'blog' })
    expect(matchRoute('/tr/projects/uv-k1')).toEqual({ lang: 'tr', page: 'project', slug: 'uv-k1' })
    expect(matchRoute('/en/blog/morse-waterfall')).toEqual({ lang: 'en', page: 'post', slug: 'morse-waterfall' })
  })

  it('bilinmeyen yol, slug, dil ya da eksik önek → null', () => {
    const unknown = ['/', '/about', '/de/about', '/tr/unknown', '/tr/about/x', '/tr/projects/yok', '/tr/blog/uv-k1', '/tr/projects/:slug']
    for (const path of unknown) expect(matchRoute(path), path).toBeNull()
  })

  it('her yol için gidiş-dönüş, tekrar yok', () => {
    const paths = allPaths()
    expect(new Set(paths).size).toBe(paths.length)
    expect(paths).toContain('/en/projects/uv-k1')
    for (const path of paths) {
      const match = matchRoute(path)!
      expect(pathFor(match.page, match.lang, match.slug)).toBe(path)
    }
  })

  it('dil değişince detay sayfası korunur', () => {
    expect(alternatePath(matchRoute('/tr/projects/uv-k1')!, 'en')).toBe('/en/projects/uv-k1')
  })

  it('slug eksik ya da fazlaysa hata verir', () => {
    expect(() => pathFor('project', 'tr')).toThrow()
    expect(() => pathFor('about', 'tr', 'x')).toThrow()
  })

  it('localeFromPath', () => {
    expect(localeFromPath('/en/whatever/else')).toBe('en')
    expect(localeFromPath('/xx/about')).toBeNull()
  })
})
