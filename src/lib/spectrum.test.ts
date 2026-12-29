import { describe, expect, it } from 'vitest'
import { morseKey } from './spectrum'

describe('morseKey', () => {
  it('nokta 1, çizgi 3 birim; işaretler arası 1, harfler arası 3', () => {
    // A = .-   N = -.
    expect(morseKey('AN').join('')).toBe('10111' + '000' + '11101' + '000' + '0000')
  })

  it('FURKAN 57 birim + 7 sessizlik = 64 (yazıda ve Morse.tsx’te geçen sayı)', () => {
    const key = morseKey('FURKAN')
    expect(key).toHaveLength(64)
    expect(key.lastIndexOf(1)).toBe(56)
  })
})
