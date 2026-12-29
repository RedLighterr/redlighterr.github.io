import { describe, expect, it } from 'vitest'
import { allPaths, render } from './entry-server'

describe('prerender', () => {
  it('her sayfa kendi dilinde, başlığı ve canonical/hreflang etiketleriyle çizilir', () => {
    for (const path of allPaths()) {
      const page = render(path)
      expect(page.lang, path).toBe(path.slice(1, 3))
      expect(page.html, path).toMatch(/<h1>[^<]+<\/h1>/)
      expect(page.head, path).toContain(`<link rel="canonical" href="https://redlighterr.github.io${path}" />`)
      expect(page.head.match(/hreflang=/g), path).toHaveLength(3)
    }
    expect(render('/tr/about').html).toContain('<h1>Hakkımda</h1>')
  })

  it('bilinmeyen yol 404 içeriği verir, arama motoruna kapalıdır', () => {
    const page = render('/404')
    expect(page.html).toContain('Page not found')
    expect(page.head).toContain('noindex')
    expect(page.head).not.toContain('canonical')
  })
})
