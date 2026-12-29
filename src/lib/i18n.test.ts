import { describe, expect, it } from 'vitest'
import en from '../i18n/en.json'
import tr from '../i18n/tr.json'
import { DEFAULT_LOCALE, preferredLocale, translate } from './i18n'

describe('çeviri sözlükleri', () => {
  it('tr ve en aynı anahtarları taşır', () => {
    expect(Object.keys(en).sort()).toEqual(Object.keys(tr).sort())
  })

  it('boş çeviri yok', () => {
    for (const [locale, dict] of Object.entries({ tr, en })) {
      for (const [key, value] of Object.entries(dict)) expect(value.trim(), `${locale}: ${key}`).not.toBe('')
    }
  })

  it('iki dilde aynı yer tutucular kullanılır', () => {
    const placeholders = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort()
    for (const [key, value] of Object.entries(en)) {
      expect(placeholders(value), key).toEqual(placeholders(tr[key as keyof typeof tr]))
    }
  })
})

describe('translate', () => {
  it('dile göre metin döner', () => {
    expect(translate('tr', 'nav.about')).toBe('Hakkımda')
    expect(translate('en', 'nav.about')).toBe('About')
  })
})

describe('preferredLocale (`/` yönlendirmesi; root-redirect.js ile aynı mantık)', () => {
  it('önce lang cookie’si', () => {
    expect(preferredLocale('a=1; lang=tr; b=2', ['en-US'])).toBe('tr')
    expect(preferredLocale('lang=en', ['tr-TR'])).toBe('en')
  })

  it('geçersiz cookie yok sayılır, tarayıcının ilk dili Türkçeyse tr', () => {
    expect(preferredLocale('lang=de', ['tr-TR', 'en'])).toBe('tr')
    expect(preferredLocale('', ['TR'])).toBe('tr')
  })

  it('aksi halde varsayılan (en)', () => {
    expect(DEFAULT_LOCALE).toBe('en')
    expect(preferredLocale('', ['de-DE', 'tr'])).toBe('en')
    expect(preferredLocale('', [])).toBe('en')
  })
})
