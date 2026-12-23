// Text as outlines: an SVG shown as an image can't load web fonts.
// Chiron GoRound TC (SIL Open Font License) is downloaded into .fonts/ and not committed.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import opentype from 'opentype.js'

const cache = join(dirname(fileURLToPath(import.meta.url)), '..', '.fonts')
mkdirSync(cache, { recursive: true })
async function font(weight) {
  const file = join(cache, `goround-${weight}.ttf`)
  if (!existsSync(file)) {
    const css = await (await fetch(`https://fonts.googleapis.com/css2?family=Chiron+GoRound+TC:wght@${weight}`, { headers: { 'User-Agent': 'Mozilla/4.0' } })).text()
    writeFileSync(file, Buffer.from(await (await fetch(css.match(/url\((https:[^)]+)\)/)[1])).arrayBuffer()))
  }
  const b = readFileSync(file)
  return opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength))
}
const FONT = { 9: await font(900), 7: await font(700) }

const glyphs = (s, w) => [...String(s)].map((ch) => FONT[w].charToGlyph(ch))
export const width = (s, size, w = 9) => glyphs(s, w).reduce((n, g) => n + g.advanceWidth, 0) * (size / FONT[w].unitsPerEm)
export function text(x, y, s, { size = 16, fill = '#1f1a24', w = 9, a = 'start', fit = 0 } = {}) {
  let full = width(s, size, w)
  if (fit && full > fit) { size *= fit / full; full = fit }
  let at = x - (a === 'middle' ? full / 2 : a === 'end' ? full : 0), d = ''
  for (const g of glyphs(s, w)) {
    if (!g.index) throw new Error(`No glyph in "${s}"`)
    d += g.getPath(at, y, size).toPathData(1)
    at += g.advanceWidth * (size / FONT[w].unitsPerEm)
  }
  return d ? `<path d="${d}" fill="${fill}"/>` : ''
}
