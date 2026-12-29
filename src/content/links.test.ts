/// <reference types="node" />
import { readFileSync } from 'node:fs'
import { constants, inflateSync } from 'node:zlib'
import { describe, expect, it } from 'vitest'
import { CV_URL } from './links'

/** PDF'in ham hali + açılmış akışları, ayrıca sayfada görünen metin (Word onu parantezli parçalara böler). */
function readPdf(url: string) {
  const raw = readFileSync(`public${url}`).toString('latin1')
  const streams = [...raw.matchAll(/(?<!end)stream\r?\n/g)].map((m) =>
    inflateSync(Buffer.from(raw.slice(m.index + m[0].length), 'latin1'), { finishFlush: constants.Z_SYNC_FLUSH }).toString('latin1'),
  )
  const page = streams.filter((s) => s.includes(' BDC')).join('')
  const text = [...page.matchAll(/\(((?:\\.|[^\\)])*)\)/g)].map((m) => m[1]).join('')
  return { all: raw + streams.join(''), text }
}

describe('CV dosyaları', () => {
  it.each(Object.values(CV_URL))('%s telefon numarası içermiyor (site herkese açık)', (url) => {
    const { all, text } = readPdf(url)
    expect(text).toContain('github.com/RedLighterr') // metin gerçekten okunuyor
    expect(all.includes('tel:')).toBe(false)
    expect(text.match(/5\d{2}[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}/)).toBeNull()
  })
})
