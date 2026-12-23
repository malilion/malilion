// The comic-page drawing kit shared by both README generators
// (scripts/brand-assets and scripts/profile-cards). No dependencies.
//
// Two rules hold the look together:
//   1. Every panel leans by the same slope (K), so a row of separate images
//      still reads as one comic strip: the slanted edges of two neighbours form
//      the gutter between them.
//   2. Text is drawn as outlines from glyphs.json, because an SVG shown as an
//      image can't load web fonts. New characters? See build-glyphs.mjs.

import { readFileSync } from 'node:fs'

const GLYPHS = JSON.parse(readFileSync(new URL('./glyphs.json', import.meta.url), 'utf8'))

export const GOLD = '#FFB400'
export const AMBER = '#F39200'
export const RED = '#E5321B'
export const INK = '#16131A'
export const WHITE = '#FFFFFF'
export const K = 0.08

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

/** Display text sized to be exactly `w` wide; returns the size too, for stacking lines. */
export const sizeFor = (s, w, face = 'D') => (w * 1000) / [...s].reduce((sum, ch) => sum + glyph(ch, face, HEADLINE).a, 0)

/** Greedy wrap: words stay whole, CJK breaks between characters. */
export function wrap(str, size, maxW, face = 'B') {
  const tokens = str.match(/[\u2E80-\u9FFF\u3000-\u303F\uFF00-\uFFEF]|[^\s\u2E80-\u9FFF\u3000-\u303F\uFF00-\uFFEF]+|\s+/g) ?? []
  const lines = ['']
  for (const t of tokens) {
    const cur = lines[lines.length - 1]
    if (cur && width((cur + t).trimEnd(), size, face) > maxW && !/^[，。、：；！？）」]/.test(t)) lines.push(t.trimStart())
    else lines[lines.length - 1] = cur + t
  }
  return lines.map((l) => l.trim()).filter(Boolean)
}

/** Corner points of a leaning panel. */
export const lean = (x, y, w, h, k = K) => [[x + k * h, y], [x + w, y], [x + w - k * h, y + h], [x, y + h]].map((p) => p.map(r1).join(',')).join(' ')
/** x of a leaning panel's left edge at height `py`. */
export const edge = (x, y, h, py) => x + K * (y + h - py)

let uid = 0
export const id = () => `i${++uid}`

/** A leaning panel; `art` is clipped to it. */
export function panel(x, y, w, h, { fill = INK, line = fill === INK ? WHITE : INK, lw = 4, art = '' } = {}) {
  const pts = lean(x + lw / 2, y + lw / 2, w - lw, h - lw)
  const c = id()
  return `${art ? `<clipPath id="${c}"><polygon points="${pts}"/></clipPath>` : ''}<polygon points="${pts}" fill="${fill}"/>${art ? `<g clip-path="url(#${c})">${art}</g>` : ''}<polygon points="${pts}" fill="none" stroke="${line}" stroke-width="${lw}" stroke-linejoin="round"/>`
}

/** A small filled label that leans with the panels. Returns { svg, w }. */
export function tag(x, y, s, { size = 16, face = 'B', bg = GOLD, fg = INK, padX = 0.7, padY = 0.5, icon = '', iconW = 0, anchor = 'start', shadow = '' } = {}) {
  const w = width(s, size, face) + size * padX * 2 + iconW
  const h = size * (1 + padY * 2)
  const x0 = anchor === 'end' ? x - w : x
  const sh = shadow ? `<polygon points="${lean(x0 + 6, y + 6, w, h)}" fill="${shadow}"/>` : ''
  return {
    w,
    h,
    svg: `${sh}<polygon points="${lean(x0, y, w, h)}" fill="${bg}"/>${icon ? `<g transform="translate(${r1(x0 + size * padX + size * 0.35)} ${r1(y + h / 2)})">${icon}</g>` : ''}${text(x0 + size * padX + iconW, y + h / 2 + size * 0.36, s, { size, face, fill: fg })}`,
  }
}

/** Speed lines bursting from a point, as one path. */
export function rays(cx, cy, R, n, fill, seed = 1, cls = '') {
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
  return Array.from({ length: rows }, (_, i) => {
    const t = up ? (i + 1) / rows : 1 - i / rows
    return `<path d="M${r1(x + (i % 2 ? step / 2 : 0))} ${r1(y + (i * step) / 2)}h${w}" stroke="${fill}" stroke-width="${r1(step * max * t)}" stroke-linecap="round" stroke-dasharray="0 ${step}"/>`
  }).join('')
}

export const paw = (x, y, s, fill, rot = 0) =>
  `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" fill="${fill}"><ellipse cy="8" rx="9" ry="7.5"/><ellipse cx="-10" cy="-4" rx="3.6" ry="4.6"/><ellipse cx="-3.6" cy="-10" rx="3.6" ry="4.8"/><ellipse cx="3.6" cy="-10" rx="3.6" ry="4.8"/><ellipse cx="10" cy="-4" rx="3.6" ry="4.6"/></g>`

/** A chunky arrow pointing right, centred on x,y. */
export const arrow = (x, y, s, fill) => `<path transform="translate(${x} ${y}) scale(${s})" fill="${fill}" d="M-20 -5H2V-16L22 0L2 16V5H-20z"/>`

export const image = (href, x, y, w, h) => `<image href="${href}" x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" preserveAspectRatio="xMidYMid slice"/>`

export function svg(W, H, aria, body, style = '') {
  uid = 0
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(aria)}">
<title>${esc(aria)}</title>
${style ? `<style>${style}@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style>\n` : ''}${body}
</svg>
`
}
