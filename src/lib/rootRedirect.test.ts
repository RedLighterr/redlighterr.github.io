/// <reference types="node" />
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { preferredLocale } from './i18n'

// public/root-redirect.js modül sistemi dışında: mantığı elle yazar, preferredLocale ile aynı sonucu vermeli.
const source = readFileSync(fileURLToPath(new URL('../../public/root-redirect.js', import.meta.url)), 'utf8')

function redirectTarget(cookie: string, languages: string[]): string {
  let target = ''
  new Function('document', 'navigator', 'location', source)({ cookie }, { languages }, { replace: (url: string) => (target = url) })
  return target
}

describe('root-redirect.js', () => {
  it('preferredLocale ile aynı dile gider', () => {
    const cookies = ['', 'lang=tr', 'lang=en', 'a=1; lang=tr; b=2', 'lang=de', 'xlang=tr', 'lang=trx']
    const languages = [[], ['tr-TR', 'en'], ['TR'], ['en-US', 'tr'], ['de-DE']]
    for (const c of cookies)
      for (const l of languages) expect(redirectTarget(c, l), `${c} | ${l.join()}`).toBe(`/${preferredLocale(c, l)}/`)
  })
})
