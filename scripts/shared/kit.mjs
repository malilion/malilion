// The drawing kit of the npm and activity cards (../profile-cards). No dependencies.
// Colours, frame and fonts come from theme.mjs.
//
// Text is drawn as outlines from glyphs.json, because an SVG shown as an image
// can't load web fonts. New characters? See ../brand-assets/build-glyphs.mjs.

import { readFileSync } from 'node:fs'
import { FRAME, INK, PAD, RADIUS } from './theme.mjs'

export * from './theme.mjs'

const GLYPHS = JSON.parse(readFileSync(new URL('./glyphs.json', import.meta.url), 'utf8'))

/** Where the inside of a frame starts. */
export const INNER = Math.max(7, PAD + Math.max(0, ...FRAME.map(([, lw, at]) => at + lw)))
/** Slope of the bars and panels; 0 is upright. */
export const K = 0

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const r1 = (n) => Math.round(n * 10) / 10

/** Characters asked for but not in glyphs.json. */
export const missing = new Set()
// Dela Gothic One is too dense for Chinese below headline size, so small display
// text takes its Chinese characters from H (Noto Sans TC Black).
const HEADLINE = 64
const glyph = (ch, face, size) => {
  const g = (face === 'D' && size < HEADLINE && GLYPHS.H[ch]) || GLYPHS[face][ch]
  if (!g) missing.add(ch)
  return g ?? { a: 500, c: [] }
}

/** Width of a string. Faces: D = display (Dela Gothic One), B = body (Archivo + Noto Sans TC). */
export const width = (s, size, face = 'B') => ([...String(s)].reduce((w, ch) => w + glyph(ch, face, size).a, 0) * size) / 1000

/** One line of text as a single path. `fit` shrinks it to a maximum width. */
export function text(x, y, s, { size = 16, face = 'B', fill = INK, anchor = 'start', fit = 0, skew = 0, extra = '' } = {}) {
  s = String(s)
  const asked = size
  let w = width(s, size, face)
  if (fit && w > fit) {
    size *= fit / w
    w = fit
  }
  const x0 = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x
  let pen = 0
  let d = ''
  for (const ch of s) {
    const g = glyph(ch, face, asked)
    for (const [cx, cy, rest] of g.c) d += `M${cx + pen} ${cy}${rest}z`
    pen += g.a
  }
  const k = Math.round((size / 1000) * 1e5) / 1e5
  return `<path fill="${fill}" transform="translate(${r1(x0)} ${r1(y)})${skew ? ` skewX(${skew})` : ''} scale(${k} ${-k})" d="${d}"${extra}/>`
}

/** Corner points of a leaning panel. */
export const lean = (x, y, w, h, k = K) => [[x + k * h, y], [x + w, y], [x + w - k * h, y + h], [x, y + h]].map((p) => p.map(r1).join(',')).join(' ')
/** x of a leaning panel's left edge at height `py`. */
export const edge = (x, y, h, py) => x + PAD + K * (y + h - py)

let uid = 0
export const id = () => `i${++uid}`

/** A framed panel; `art` is clipped to it. */
export function panel(x, y, w, h, { fill = INK, art = '' } = {}) {
  const box = (inset, extra) => `<rect x="${r1(x + PAD + inset)}" y="${r1(y + PAD + inset)}" width="${r1(w - 2 * (PAD + inset))}" height="${r1(h - 2 * (PAD + inset))}" rx="${Math.max(0, RADIUS - inset)}" ${extra}/>`
  const c = id()
  return `<clipPath id="${c}">${box(0, '')}</clipPath>${box(0, `fill="${fill}"`)}<g clip-path="url(#${c})">${art}</g>${FRAME.map(([line, lw, at]) => box(at + lw / 2, `fill="none" stroke="${line}" stroke-width="${lw}"`)).join('')}`
}

/** Speed lines bursting from a point, as one path. */
export function rays(cx, cy, R, n, fill, seed = 1, cls = '') {
  if (!fill) return ''
  let s = seed
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647
  let d = ''
  for (let i = 0; i < n; i++) {
    const a = ((i + rnd() * 0.5) / n) * Math.PI * 2
    const b = a + ((0.25 + rnd() * 0.4) / n) * Math.PI * 2
    d += `M0 0L${r1(Math.cos(a) * R)} ${r1(Math.sin(a) * R)}L${r1(Math.cos(b) * R)} ${r1(Math.sin(b) * R)}z`
  }
  return `<g transform="translate(${cx} ${cy})"><path${cls ? ` class="${cls}"` : ''} d="${d}" fill="${fill}"/></g>`
}

/** Halftone dots that shrink row by row; each row is one dashed line of round caps. */
export function halftone(x, y, w, rows, step, fill, { up = true, max = 0.95 } = {}) {
  if (!fill) return ''
  return Array.from({ length: rows }, (_, i) => {
    const t = up ? (i + 1) / rows : 1 - i / rows
    return `<path d="M${r1(x + (i % 2 ? step / 2 : 0))} ${r1(y + (i * step) / 2)}h${w}" stroke="${fill}" stroke-width="${r1(step * max * t)}" stroke-linecap="round" stroke-dasharray="0 ${step}"/>`
  }).join('')
}

export function svg(W, H, aria, body, style = '') {
  uid = 0
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(aria)}">
<title>${esc(aria)}</title>
${style ? `<style>${style}@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style>\n` : ''}${body}
</svg>
`
}
