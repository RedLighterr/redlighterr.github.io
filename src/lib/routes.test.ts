import { describe, expect, it } from 'vitest'
import { allPaths, localeFromPath, matchRoute, pathFor } from './routes'

describe('rotalar', () => {
  it('eşler; sondaki / önemsenmez', () => {
    expect(matchRoute('/tr/')).toEqual({ lang: 'tr', page: 'home' })
    expect(matchRoute('/en')).toEqual({ lang: 'en', page: 'home' })
    expect(matchRoute('/tr/blog/')).toEqual({ lang: 'tr', page: 'blog' })
  })

  it('bilinmeyen yol, dil ya da eksik önek → null', () => {
    for (const path of ['/', '/about', '/de/about', '/tr/unknown', '/tr/about/x', '/tr/private']) expect(matchRoute(path), path).toBeNull()
  })

  it('her yol için gidiş-dönüş, tekrar yok', () => {
    const paths = allPaths()
    expect(new Set(paths).size).toBe(10)
    for (const path of paths) {
      const match = matchRoute(path)!
      expect(pathFor(match.page, match.lang)).toBe(path)
    }
  })

  it('localeFromPath', () => {
    expect(localeFromPath('/en/whatever/else')).toBe('en')
    expect(localeFromPath('/xx/about')).toBeNull()
  })
})
