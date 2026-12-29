/// <reference types="node" />
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { allPaths, render, sitemap } from './entry-server'

describe('prerender', () => {
  it('her sayfa kendi dilinde, başlığı ve canonical/hreflang etiketleriyle çizilir', () => {
    for (const path of allPaths()) {
      const page = render(path)
      expect(page.lang, path).toBe(path.slice(1, 3))
      expect(page.html, path).toMatch(/^(?:(?!<h1).)*<h1[^>]*>[^<]+<\/h1>(?:(?!<h1).)*$/s)
      expect(page.head, path).toContain(`<link rel="canonical" href="https://redlighterr.github.io${path}" />`)
      expect(page.head.match(/hreflang=/g), path).toHaveLength(3)
      expect(page.head, path).not.toContain('noindex')
    }
    expect(render('/tr/about').html).toContain('>Hakkımda</h1>')
    expect(render('/en/projects/uv-k1').head).toContain('<title>UV-K1 radio firmware · Muhammed Furkan Yüce</title>')
  })

  it('her sayfanın paylaşım görseli kendi dilinde ve etiketteki boyutta', () => {
    for (const path of allPaths()) {
      const { head, lang } = render(path)
      expect(head, path).toContain(`<meta property="og:image" content="https://redlighterr.github.io/og-${lang}.png" />`)
      const png = readFileSync(`public/og-${lang}.png`)
      expect(head, path).toContain(`<meta property="og:image:width" content="${png.readUInt32BE(16)}" />`)
      expect(head, path).toContain(`<meta property="og:image:height" content="${png.readUInt32BE(20)}" />`)
    }
  })

  it('telefon ve e-posta hiçbir sayfada yok (site herkese açık)', () => {
    for (const path of allPaths()) {
      const { head, html } = render(path)
      expect(head + html, path).not.toMatch(/tel:|mailto:|[\w.]+@[\w-]+\.\w/i)
      expect(html.replace(/<[^>]*>/g, ' '), path).not.toMatch(/\b5\d{2}[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}\b/)
    }
  })

  it('satır içi stil yok: CSP, prerender edilmiş style niteliğini engeller', () => {
    for (const path of allPaths()) expect(render(path).html, path).not.toContain(' style="')
  })

  it('site haritası her sayfanın canonical adresini içerir, robots.txt onu gösterir', () => {
    const locs = [...sitemap().matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
    expect(locs).toEqual(allPaths().map((path) => /rel="canonical" href="([^"]+)"/.exec(render(path).head)![1]))
    expect(readFileSync('public/robots.txt', 'utf8')).toContain('Sitemap: https://redlighterr.github.io/sitemap.xml')
  })

  it('bilinmeyen yol 404 içeriği verir, arama motoruna kapalıdır', () => {
    const page = render('/404')
    expect(page.html).toContain('Page not found')
    expect(page.head).toContain('noindex')
    expect(page.head).not.toContain('canonical')
  })
})
