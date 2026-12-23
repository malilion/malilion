// Writes scripts/shared/glyphs.json: the outlines of every character the README
// tiles use. Run it after adding new words (`npm run build` does both steps).
//
// Fonts are downloaded from Google Fonts into .fonts/ (not committed). All are
// under the SIL Open Font License: Dela Gothic One, Archivo, Noto Sans TC.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import opentype from 'opentype.js'

const here = dirname(fileURLToPath(import.meta.url))
const cache = join(here, '.fonts')
mkdirSync(cache, { recursive: true })

async function font(name, family) {
  const file = join(cache, `${name}.ttf`)
  if (!existsSync(file)) {
    // An old user agent makes Google Fonts answer with one full TTF.
    const css = await (await fetch(`https://fonts.googleapis.com/css2?family=${family}`, { headers: { 'User-Agent': 'Mozilla/4.0' } })).text()
    const url = css.match(/url\((https:[^)]+)\)/)?.[1]
    if (!url) throw new Error(`No font file found for ${family}`)
    writeFileSync(file, Buffer.from(await (await fetch(url)).arrayBuffer()))
  }
  const buf = readFileSync(file)
  return opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength))
}

const dela = await font('dela', 'Dela+Gothic+One')
const black = await font('noto-tc-900', 'Noto+Sans+TC:wght@900')
const bold = await font('noto-tc-700', 'Noto+Sans+TC:wght@700')
const archivo = await font('archivo-700', 'Archivo:wght@700')
const FACES = { D: [dela, black], B: [archivo, bold], H: [black] }

// Every character in the files that hold copy, plus printable ASCII.
const sources = ['data.mjs', '../profile-cards/cards/bento.mjs', '../profile-cards/cards/npm.mjs']
const ascii = Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i)).join('')
const chars = new Set(ascii + '©×·–—→，。、：（）' + sources.map((f) => readFileSync(join(here, f), 'utf8')).join('').replace(/[\x00-\x1f]/g, ''))

function outline(f, ch) {
  const g = f.charToGlyph(ch)
  const k = 1000 / f.unitsPerEm
  const n = (v) => Math.round(v * k)
  const contours = []
  let cur, px, py
  const rel = (cmd, ...pts) => {
    const out = pts.map(([x, y]) => `${n(x) - px} ${n(y) - py}`).join(' ')
    ;[px, py] = pts.at(-1).map(n)
    cur[2] += cmd + out
  }
  for (const c of g.path.commands) {
    if (c.type === 'M') {
      ;[px, py] = [n(c.x), n(c.y)]
      contours.push((cur = [px, py, '']))
    } else if (c.type === 'L') rel('l', [c.x, c.y])
    else if (c.type === 'Q') rel('q', [c.x1, c.y1], [c.x, c.y])
    else if (c.type === 'C') rel('c', [c.x1, c.y1], [c.x2, c.y2], [c.x, c.y])
  }
  for (const c of contours) c[2] = c[2].replace(/ -/g, '-')
  return { a: n(g.advanceWidth), c: contours }
}

const out = {}
for (const [face, fonts] of Object.entries(FACES)) {
  out[face] = {}
  for (const ch of [...chars].sort()) {
    if (face === 'H' && !/[\u2E80-\u9FFF\u3000-\u303F\uFF00-\uFFEF]/.test(ch)) continue
    const f = fonts.find((x) => x.charToGlyphIndex(ch) > 0)
    if (f) out[face][ch] = outline(f, ch)
  }
}
const file = join(here, '..', 'shared', 'glyphs.json')
writeFileSync(file, JSON.stringify(out))
console.log(`${chars.size} characters → ${file}`)
