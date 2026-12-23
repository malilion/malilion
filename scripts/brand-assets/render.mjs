// Draws the README's comic-style tiles into assets/brand/comic/.
//   node scripts/brand-assets/render.mjs        (no dependencies)
//
// Each tile comes as <name>-<lang>.svg and, for screens under 600px,
// <name>-m-<lang>.svg. The panels are solid colour fields that read on both
// GitHub themes, so there is no separate dark version.
//
// Units: a full desktop row is 1200 wide (about 846 CSS px on GitHub); a full
// phone row is 600 wide (about 360 CSS px). Words and lists live in data.mjs,
// drawing helpers in ../shared/kit.mjs.

import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { ACT, CATS, CERTS, COMPONENTS, CONTACTS, COPY, INDEX, STACK_ICONS } from './data.mjs'
import { AMBER, GOLD, INK, K, RED, WHITE, arrow, edge, halftone, id, image, lean, missing, panel, paw, rays, sizeFor, svg, tag, text, width, wrap } from '../shared/kit.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const brand = join(root, 'assets', 'brand')
const out = join(brand, 'comic')
rmSync(out, { recursive: true, force: true })
mkdirSync(out, { recursive: true })

const uri = (file, type) => `data:image/${type};base64,${readFileSync(file).toString('base64')}`
const shot = (slug) => uri(join(brand, 'shots', `${slug}.webp`), 'webp')
const LION = uri(join(brand, 'lion-sticker.webp'), 'webp')
const icon = (name, theme) => uri(join(brand, 'icons', `${name}-${theme}.svg`), 'svg+xml')

// ---------- The mascot ----------
// The sticker is 480 × 506; its eyelids are drawn on top so it can blink.
const lion = (x, y, w, cls = '') => {
  const k = w / 480
  const lid = (cx, cy, rx, ry, rot) =>
    `<g transform="translate(${cx} ${cy}) rotate(${rot})"><ellipse rx="${rx}" ry="${ry}" fill="#FFC83A"/><path d="M${-rx} 4Q0 ${ry * 0.75} ${rx} 4" fill="none" stroke="#2A1608" stroke-width="7" stroke-linecap="round"/></g>`
  return `<g transform="translate(${x} ${y}) scale(${k.toFixed(4)})"><g${cls ? ` class="${cls}"` : ''}><image href="${LION}" width="480" height="506"/><g class="blink" opacity="0">${lid(165, 219, 29, 33, 8)}${lid(271, 211, 34, 35, -6)}</g></g></g>`
}
const LION_CSS = `.blink{animation:blink 5.2s steps(1) infinite}@keyframes blink{0%,94%{opacity:0}95%,98%{opacity:1}99%{opacity:0}}.bob{animation:bob 4s ease-in-out infinite}@keyframes bob{50%{transform:translateY(5px)}}`
const RAYS_CSS = `.spin{animation:spin 90s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}`

// A scrolling strip of slogans. Two copies slide by exactly one copy's width.
function tape(items, y, W, h, fs, { bg = RED, fg = WHITE, dot = GOLD, angle = 0 } = {}) {
  let x = 0
  const one = items
    .map((s) => {
      const g = `${text(x, 0, s, { size: fs, face: 'D', fill: fg })}${paw(x + width(s, fs, 'D') + fs * 1.1, -fs * 0.36, fs / 32, dot, 20)}`
      x += width(s, fs, 'D') + fs * 2.2
      return g
    })
    .join('')
  const g = id()
  const copies = Math.ceil((W + 80) / x) + 1
  return {
    css: `.tape{animation:tape ${Math.round(x / (fs * 2))}s linear infinite}@keyframes tape{to{transform:translateX(${-Math.round(x)}px)}}`,
    svg: `<g transform="rotate(${angle} ${W / 2} ${y})"><rect x="-40" y="${y - h / 2}" width="${W + 80}" height="${h}" fill="${bg}"/><g transform="translate(0 ${y + fs * 0.37})"><g class="tape"><g id="${g}">${one}</g>${Array.from({ length: copies - 1 }, (_, i) => `<use href="#${g}" x="${Math.round(x) * (i + 1)}"/>`).join('')}</g></g></g>`,
  }
}

// Narration box: stacked lines on a leaning slab with a hard shadow.
function caption(x, y, lines, { bg = WHITE, fg = INK, shadow = INK, pad = 18, maxW = 9999 } = {}) {
  const fits = lines.map((l) => ({ ...l, size: Math.min(l.size, (l.size * (maxW - pad * 2 - 20)) / Math.max(1, width(l.s, l.size, l.face))) }))
  const w = Math.max(...fits.map((l) => width(l.s, l.size, l.face))) + pad * 2
  const h = fits.reduce((s, l) => s + l.size * 1.32, 0) + pad * 1.5
  let ty = y + pad * 0.72
  const rows = fits.map((l) => {
    ty += l.size * 1.32
    return text(edge(x + pad, y, h, ty) - K * h * 0.35, ty - l.size * 0.28, l.s, { size: l.size, face: l.face, fill: l.fill ?? fg })
  })
  const W = w + K * h * 0.65
  return { w: W, h, svg: `${shadow ? `<polygon points="${lean(x + 7, y + 7, W, h)}" fill="${shadow}"/>` : ''}<polygon points="${lean(x, y, W, h)}" fill="${bg}"/>${rows.join('')}` }
}
/** The same box, placed by its bottom edge. */
const captionUp = (x, bottom, lines, o) => caption(x, bottom - caption(x, 0, lines, o).h, lines, o).svg

// ---------- Hero ----------
function hero(c, lang) {
  const W = 1200, H = 640
  const clip = id()
  const t = tape(c.tape, 582, W, 58, 25, { angle: -1.4 })
  const big = lang === 'zh'
    ? (() => { const a = sizeFor(c.hero[0], 640), b = sizeFor(c.hero[1], 620); return `${text(40, 44 + a * 0.86, c.hero[0], { size: a, face: 'D', skew: -5 })}${text(44, 44 + a * 0.98 + b * 0.86, c.hero[1], { size: b, face: 'D', skew: -5 })}` })()
    : (() => { const a = sizeFor(c.hero[1], 600); return `${text(38, 40 + a * 0.86, c.hero[0], { size: a, face: 'D', skew: -5 })}${text(22, 40 + a * 1.74, c.hero[1], { size: a, face: 'D', skew: -5 })}` })()
  const body = `<clipPath id="${clip}"><path d="M0 0H1200V604L0 640Z"/></clipPath>
<g clip-path="url(#${clip})"><rect width="${W}" height="${H}" fill="${GOLD}"/>
${rays(900, 330, 1100, 34, '#FFC93F', 7, 'spin')}
${halftone(-10, 330, 1240, 26, 22, AMBER)}
${big}
${lion(658, 22, 520, 'bob')}
${captionUp(44, 536, [{ s: c.tag.join(lang === 'zh' ? '' : ' '), size: lang === 'zh' ? 40 : 30, face: 'D' }, ...c.sub.map((s) => ({ s, size: lang === 'zh' ? 22 : 19, face: 'B' }))], { maxW: 630 })}
${t.svg}</g>`
  return svg(W, H, `MaliLion. ${c.tag.join(' ')} ${c.sub.join(' ')}`, body, LION_CSS + RAYS_CSS + t.css)
}

function heroM(c, lang) {
  const W = 600, H = 960
  const clip = id()
  const t = tape(c.tape, 762, W, 60, 26, { angle: -2 })
  const a = sizeFor(c.hero[0], 530), b = sizeFor(c.hero[1], 530)
  const y1 = 34 + a * 0.86, y2 = y1 + b * 0.86 + 10
  const body = `<clipPath id="${clip}"><path d="M0 0H600V940L0 960Z"/></clipPath>
<g clip-path="url(#${clip})"><rect width="${W}" height="${H}" fill="${GOLD}"/>
${rays(300, 480, 900, 30, '#FFC93F', 7, 'spin')}
${halftone(-10, 420, 640, 24, 24, AMBER)}
${text(34, y1, c.hero[0], { size: a, face: 'D', skew: -5 })}${text(34, y2, c.hero[1], { size: b, face: 'D', skew: -5 })}
${lion(96, 330, 410, 'bob')}
${t.svg}
<path d="M0 803L600 782V960H0Z" fill="${INK}"/>
${text(34, 856, c.tag[0], { size: 38, face: 'D', fill: WHITE, fit: 530 })}${text(34, 908, c.tag[1], { size: 38, face: 'D', fill: GOLD, fit: 530 })}</g>`
  return svg(W, H, `MaliLion. ${c.tag.join(' ')} ${c.sub.join(' ')}`, body, LION_CSS + RAYS_CSS + t.css)
}

// ---------- Buttons ----------
function button(s, primary, phone) {
  const W = phone ? 300 : 600, H = phone ? 96 : 108
  const fg = primary ? WHITE : GOLD
  const size = phone ? 26 : 36
  const body = `${panel(0, 0, W, H, { fill: primary ? RED : INK, line: primary ? INK : GOLD })}
${text(phone ? 26 : 44, H / 2 + size * 0.37, s, { size, face: 'D', fill: fg, fit: phone ? 196 : 440 })}${arrow(W - (phone ? 44 : 70), H / 2, phone ? 0.9 : 1.4, fg)}`
  return svg(W, H, s, body)
}

// ---------- Featured works: one comic page ----------
function uiPanel(c, x, y, w, h, phone) {
  const n = String(COMPONENTS)
  const imgW = phone ? w * 0.62 : w * 0.56
  const art = `${halftone(x - 10, y + h - 150, w * 0.7, 14, 20, '#4A3410')}
<svg x="${x + w - imgW}" y="${y}" width="${imgW}" height="${h}" viewBox="0 0 ${imgW} ${h}">${panel(4, -6, imgW + 60, h + 12, { fill: INK, line: GOLD, lw: 6, art: image(shot('malilion-ui'), 0, 0, imgW, h) })}</svg>`
  const L = (py) => edge(x + 30, y, h, py)
  const s1 = phone ? 42 : 54
  const sub = phone ? c.uiSub.slice(0, 2) : c.uiSub
  return `${panel(x, y, w, h, { fill: INK, line: GOLD, art })}
${text(L(y + 74), y + 76, 'Malilion', { size: s1, face: 'D', fill: WHITE, fit: w - imgW - 26 })}${text(L(y + 132), y + 134, 'UI', { size: s1, face: 'D', fill: WHITE })}
${sub.map((s, i) => text(L(y + 180 + i * 28), y + 180 + i * 28, s, { size: phone ? 20 : 19, fill: '#D9CDBB', fit: w - imgW - 20 })).join('')}
<g stroke="${INK}" stroke-width="60" stroke-linejoin="round" paint-order="stroke">${text(x + 18, y + h - 74, n, { size: phone ? 170 : 210, face: 'D', fill: GOLD, skew: -5, extra: ' paint-order="stroke"' })}</g>
${text(x + 34, y + h - 30, c.uiUnit, { size: 30, face: 'D', fill: WHITE })}`
}

const scene = (slug, x, y, w, h, line = INK) => panel(x, y, w, h, { line, art: image(shot(slug), x, y, w, h) })

function featured(c) {
  const W = 1200, H = 970, gap = 14
  const h1 = 550, w1 = 700, x2 = w1 - K * h1 + gap
  const y2 = h1 + gap, h2 = H - y2, step = (W + 2 * (K * h2 - gap)) / 3
  const box = [[WHITE, INK], [RED, WHITE], [GOLD, INK]]
  const body = `${uiPanel(c, 0, 0, w1, h1)}
${scene('island', x2, 0, W - x2, h1)}
${captionUp(x2 + 26, h1 - 26, [{ s: c.island.name, size: 38, face: 'D' }, ...c.island.headM.map((s) => ({ s, size: 19, face: 'B' }))], { maxW: 440 })}
${c.row3.map((p, i) => {
    const x = i * (step - K * h2 + gap)
    return `${scene(p.slug, x, y2, step, h2, i < 2 ? GOLD : INK)}${captionUp(x + 22, H - 22, [{ s: p.name, size: 30, face: 'D' }, { s: p.head, size: 18, face: 'B' }], { bg: box[i][0], fg: box[i][1], maxW: 380 })}`
  }).join('\n')}`
  return svg(W, H, `Malilion UI (${COMPONENTS} ${c.uiUnit}), ${c.island.name}, ${c.row3.map((p) => p.name).join(', ')}`, body)
}

function featuredM(c) {
  const W = 600, box = [[WHITE, INK], [RED, WHITE], [GOLD, INK]]
  let y = 500 + 12
  const parts = [uiPanel(c, 0, 0, W, 500, true)]
  parts.push(scene('island', 0, y, W, 440), captionUp(26, y + 416, [{ s: c.island.name, size: 42, face: 'D' }, ...c.island.headM.map((s) => ({ s, size: 23, face: 'B' }))], { maxW: 520 }))
  y += 452
  c.row3.forEach((p, i) => {
    const h = p.slug === 'ninefold-court' ? 410 : 340 // room for the title art above the caption
    parts.push(scene(p.slug, 0, y, W, h, i < 2 ? GOLD : INK), captionUp(22, y + h - 22, [{ s: p.name, size: 38, face: 'D' }, { s: p.head, size: 24, face: 'B' }], { bg: box[i][0], fg: box[i][1], maxW: 540 }))
    y += h + 12
  })
  return svg(W, y - 12, `Malilion UI (${COMPONENTS} ${c.uiUnit}), ${c.island.name}, ${c.row3.map((p) => p.name).join(', ')}`, parts.join('\n'))
}

// ---------- Now building / Threads ----------
function now(c, phone) {
  const W = phone ? 360 : 720, H = phone ? 380 : 320
  const x = (y) => edge(phone ? 24 : 40, 0, H, y)
  const fs = phone ? 22 : 24, y0 = phone ? 122 : 136, dy = 46
  const colors = [GOLD, AMBER, RED, INK]
  // The loop drawn as steps that climb to the right.
  const steps = phone ? '' : c.loop.map((s, i) => tag(396 + i * 34, 238 - i * 58, s, { size: 25, face: 'D', bg: colors[i], fg: i < 2 ? INK : WHITE, padX: 0.8, padY: 0.42 }).svg).join('')
  const body = `${panel(0, 0, W, H, { fill: WHITE, art: halftone(-10, phone ? 220 : 120, W + 40, phone ? 16 : 20, 22, '#FFE9BC') })}
${text(x(70), 74, c.now, { size: phone ? 34 : 44, face: 'D', fit: phone ? 280 : 360 })}
${c.nowItems.map((s, i) => `${paw(x(y0 + i * dy) + 12, y0 + i * dy - 8, 0.95, RED, 14)}${text(x(y0 + i * dy) + 36, y0 + i * dy, s, { size: fs, fit: phone ? W - 110 : 330 })}`).join('')}
${steps}`
  return svg(W, H, `${c.now}: ${c.nowItems.join(', ')}. ${c.loop.join(' → ')}`, body)
}

function threads(c, phone) {
  const W = phone ? 240 : 480, H = phone ? 380 : 320
  const fs = phone ? 34 : 50
  const L = phone ? 22 : 40
  const body = `${panel(0, 0, W, H, { fill: RED, art: rays(W * 0.8, H * 0.85, 700, 26, '#F0462D', 3) })}
${c.follow.map((s, i) => text(edge(L, 0, H, 80 + i * fs * 1.2), (phone ? 84 : 90) + i * fs * 1.24, s, { size: fs, face: 'D', fill: WHITE, fit: W - L * 2 - (phone ? 36 : 14) })).join('')}
<g transform="translate(${phone ? 24 : 46} ${phone ? 206 : 196})"><path d="M${phone ? 90 : 220} 60l${phone ? 24 : 44} 44 0-48z" fill="${INK}"/><polygon points="${lean(0, 0, phone ? 188 : 330, 68)}" fill="${INK}"/>${text(phone ? 98 : 168, 44, '@malilion.dev', { size: phone ? 20 : 30, face: 'D', fill: GOLD, anchor: 'middle', fit: phone ? 156 : 270 })}</g>
${paw(W - (phone ? 52 : 74), H - (phone ? 46 : 52), phone ? 1.6 : 2, WHITE, 18)}`
  return svg(W, H, `${c.follow.join(' ')}: @malilion.dev, Threads`, body)
}

// ---------- Malilion UI links ----------
function docs(c, phone) {
  const W = phone ? 300 : 600, H = phone ? 170 : 170
  const body = `${panel(0, 0, W, H, { fill: WHITE, art: halftone(-10, 30, W + 40, 16, 20, '#FFE9BC') })}
${text(phone ? 28 : 42, phone ? 82 : 84, phone ? c.docsShort : c.docs, { size: phone ? 44 : 38, face: 'D', fit: W - 110 })}
${text(phone ? 24 : 38, phone ? 126 : 124, phone ? 'Malilion UI' : 'malilion.github.io/MalilionUI', { size: phone ? 22 : 20 })}${arrow(W - 58, H - 48, 1.2, RED)}`
  return svg(W, H, `Malilion UI: ${c.docs}`, body)
}

function trailer(c, phone) {
  const W = phone ? 300 : 600, H = 170
  const px = phone ? 226 : 486, r = phone ? 38 : 52
  const lines = phone ? [c.trailerShort] : c.trailer
  const body = `${panel(0, 0, W, H, { fill: INK, line: GOLD, art: panel(W * 0.64, -6, W * 0.5, H + 12, { line: GOLD, art: image(shot('malilion-ui'), W * 0.6, -10, W * 0.42, 190) }) })}
<circle cx="${px}" cy="85" r="${r}" fill="${RED}" stroke="${WHITE}" stroke-width="5"/><path d="M${px - r * 0.28} ${85 - r * 0.45}L${px + r * 0.5} 85L${px - r * 0.28} ${85 + r * 0.45}Z" fill="${WHITE}"/>
${lines.map((s, i) => text((phone ? 28 : 42) - i * 4, (phone ? 82 : 76) + i * 46, s, { size: phone ? 38 : 36, face: 'D', fill: WHITE, fit: phone ? 146 : 332 })).join('')}${phone ? text(24, 126, 'YouTube', { size: 22, fill: GOLD }) : ''}`
  return svg(W, H, `${c.trailer.join(' ')} (YouTube)`, body)
}

// ---------- Section titles ----------
// Red reads on GitHub's light and dark page alike, so titles need no panel.
function section(s, phone) {
  const W = phone ? 600 : 1200, H = phone ? 92 : 104, size = phone ? 54 : 68
  const w = Math.min(width(s, size, 'D'), W - 60)
  const x = 6 + w + 34
  const lines = [[0, 14], [22, 10], [40, 6], [54, 3]]
  return svg(W, H, s, `${text(8, H - 26, s, { size, face: 'D', fill: RED, skew: -5, fit: W - 60 })}
${W - x < 80 ? '' : lines.map(([dy, h], i) => `<polygon points="${lean(x - dy * K, H - 80 + dy, Math.max(0, W - x - i * 60), h)}" fill="${GOLD}"/>`).join('')}`)
}

// ---------- Project index ----------
const CAT = {
  'ai-tools': { bg: INK, fg: WHITE, sub: '#C9C2D0', line: WHITE, ray: '#241F2B', accent: GOLD },
  games: { bg: RED, fg: WHITE, sub: '#FFE4DE', line: INK, ray: '#F0462D', accent: GOLD },
  worlds: { bg: GOLD, fg: INK, sub: '#4A3300', line: INK, ray: '#FFC93F', accent: RED },
  creative: { bg: WHITE, fg: INK, sub: '#55505C', line: INK, ray: '#F1EEF3', accent: RED },
}

function band(cat, count, lang, phone) {
  const W = phone ? 600 : 1200, H = phone ? 118 : 140
  const s = CAT[cat.slug]
  const head = phone ? cat.name : cat.head
  const body = `${panel(0, 0, W, H, { fill: s.bg, line: s.line, art: rays(W * 0.86, H * 0.5, 1300, 40, s.ray, 11) })}
${text(phone ? 34 : 48, H / 2 + (phone ? 16 : 21), head, { size: phone ? 44 : 58, face: 'D', fill: s.fg, fit: phone ? 390 : 800 })}
${phone
    ? text(W - 34, H / 2 + 9, ACT[lang].count(count), { size: 25, fill: s.fg, anchor: 'end' })
    : `${text(W - 48, H / 2 - 6, ACT[lang].count(count), { size: 30, face: 'D', fill: s.fg, anchor: 'end' })}${text(W - 52, H / 2 + 28, cat.sub, { size: 19, fill: s.sub, anchor: 'end' })}`}`
  return svg(W, H, `${cat.name}: ${cat.head}`, body)
}

const playIcon = (fg, s = 1) => `<path d="M${-5 * s} ${-7 * s}L${8 * s} 0L${-5 * s} ${7 * s}Z" fill="${fg}"/>`

function card(item, cat, lang, phone) {
  const W = phone ? 200 : 400, H = phone ? 214 : 318
  const cut = phone ? 116 : 206
  const s = CAT[cat]
  const more = item.act === 'more'
  const name = lang === 'zh' && item.zhName ? item.zhName : item.name
  const art = more
    ? `<rect width="${W}" height="${H}" fill="${RED}"/>${rays(W / 2, cut * 0.7, 500, 26, '#F0462D', 5)}${lion(W / 2 - cut * 0.52, cut * 0.06, cut * 1.04)}`
    : image(shot(item.slug), 0, 0, W, cut + 4)
  const L = (y) => edge(phone ? 14 : 24, 0, H, y)
  const slab = `<path d="M-10 ${cut}L${W + 10} ${cut - (phone ? 8 : 14)}V${H + 10}H-10Z" fill="${s.bg}"/><path d="M-10 ${cut}L${W + 10} ${cut - (phone ? 8 : 14)}" stroke="${s.line}" stroke-width="4"/>`
  // Shrink a long description until it fits on two lines.
  let ds = 16.5, desc = wrap(item[lang], ds, 344)
  while (desc.length > 2 && ds > 13) desc = wrap(item[lang], (ds -= 0.25), 344)
  const label = phone
    ? (() => {
        // Keep a Chinese name together on its own line.
        const lines = name.split(/ (?=[\u4E00-\u9FFF])/).flatMap((part) => wrap(part, 21, W - 38, 'D')).slice(0, 3)
        const size = lines.length > 2 ? 18 : 21
        return lines.map((l, i) => text(L(cut + 32 + i * size * 1.24), cut + 32 + i * size * 1.24, l, { size, face: 'D', fill: s.fg, fit: W - 36 })).join('')
      })()
    : `${text(L(cut + 36), cut + 38, name, { size: 25, face: 'D', fill: s.fg, fit: 340 })}${desc.map((l, i) => text(L(cut + 66 + i * 23), cut + 67 + i * 23, l, { size: ds, fill: s.sub })).join('')}`
  const act = phone ? '' : tag(W - 20, 16, ACT[lang][item.act], {
    size: 16, anchor: 'end', bg: item.act === 'play' ? GOLD : item.act === 'more' ? GOLD : INK, fg: item.act === 'play' || more ? INK : WHITE,
    icon: item.act === 'play' ? playIcon(INK, 0.85) : '', iconW: item.act === 'play' ? 18 : 0,
  }).svg
  const body = `${panel(0, 0, W, H, { fill: s.bg, line: s.line, art: art + slab })}${label}${act}`
  return svg(W, H, `${name}: ${item[lang]}`, body, more ? LION_CSS : '')
}

// ---------- Stack ----------
function stack(c, phone) {
  const keys = Object.keys(STACK_ICONS)
  const W = phone ? 600 : 1200, rowH = phone ? 268 : 248, gap = 12
  const cols = phone ? 2 : 4
  const pw = (W + (cols - 1) * (K * rowH - gap)) / cols
  const style = [[INK, WHITE, 'dark', WHITE], [RED, WHITE, 'light', INK], [GOLD, INK, 'light', INK], [WHITE, INK, 'light', INK]]
  const order = phone ? [0, 1, 3, 2] : [0, 1, 2, 3]
  const size = phone ? 57 : 52, g = 9
  const body = keys.map((k, i) => {
    const [bg, fg, theme, line] = style[order[i]]
    const x = (i % cols) * (pw - K * rowH + gap), y = Math.floor(i / cols) * (rowH + gap)
    const L = (py) => edge(x + 24, y, rowH, py)
    return `${panel(x, y, pw, rowH, { fill: bg, line })}${text(L(y + 58), y + 60, c.stack[k], { size: 29, face: 'D', fill: fg, fit: pw - 60 })}
${STACK_ICONS[k].map((n, j) => {
      const r = j < 4 ? 0 : 1, iy = y + 90 + r * (size + 14)
      return `<image href="${icon(n, theme)}" x="${(L(iy + size) + (r ? j - 4 : j) * (size + g)).toFixed(1)}" y="${iy}" width="${size}" height="${size}"/>`
    }).join('')}`
  }).join('\n')
  return svg(W, phone ? rowH * 2 + gap : rowH, keys.map((k) => `${c.stack[k]}: ${STACK_ICONS[k].join(', ')}`).join('. '), body)
}

// ---------- Experience: three rising steps, then the quote and certificates ----------
const certImg = Object.fromEntries(CERTS.map((x) => [x.file, uri(join(root, 'assets', 'certifications', `${x.file}.webp`), 'webp')]))
const ROLE_STYLE = [[WHITE, INK, '#55505C'], [GOLD, INK, '#4A3300'], [RED, WHITE, '#FFE4DE']]

function role(c, i, x, y, w, h, k = 1) {
  const r = c.roles[i], [bg, fg, sub] = ROLE_STYLE[i]
  const L = (py) => edge(x + 26, y, h, py)
  const b = y + h
  const at = (up, s, o) => text(L(b - up * k), b - up * k, s, { fit: w - 70, ...o, size: o.size * k })
  const art = i === 2 ? rays(x + w * 0.8, y + h * 0.2, 700, 30, '#F0462D', 9) : halftone(x - 10, y - 10, w + 40, 14, 22, i ? '#FFC93F' : '#F3EEF6', { up: false })
  return `${panel(x, y, w, h, { fill: bg, art })}${at(146, r.years, { size: 44, face: 'D', fill: fg })}${at(112, c.role, { size: 21, fill: fg })}${at(86, r.org, { size: 18, fill: fg })}${r.tech.map((s, j) => at(52 - j * 25, s, { size: 17, fill: sub })).join('')}`
}

function quoteBox(c, x, y, w, h, fs) {
  const n = c.quote.length, y0 = y + h / 2 - ((n - 1) * fs * 1.36) / 2 + fs * 0.36
  return `${panel(x, y, w, h, { fill: INK, line: GOLD })}${c.quote.map((s, i) => text(edge(x + 34, y, h, y0 + i * fs * 1.36), y0 + i * fs * 1.36, s, { size: fs, fill: WHITE, fit: w - 80 })).join('')}`
}

function certBox(c, x, y, w, h, size, perRow, fs) {
  const L = (py) => edge(x + 34, y, h, py)
  const cell = (w - K * h - 50) / perRow
  return `${panel(x, y, w, h, { fill: WHITE })}${text(L(y + 52), y + 54, c.certs, { size: 32, face: 'D' })}
${CERTS.map((ct, i) => {
    const r = Math.floor(i / perRow), rowN = r ? CERTS.length - perRow : Math.min(perRow, CERTS.length)
    const top = y + 80 + r * (size + fs * 2.6 + 16)
    const cx = L(top + size) - 8 + cell * (i % perRow) + cell / 2 + ((perRow - rowN) * cell) / 2
    return `<image href="${certImg[ct.file]}" x="${(cx - size / 2).toFixed(1)}" y="${top}" width="${size}" height="${size}"/>${ct.name.map((s, j) => text(cx - 2, top + size + fs * (1.3 + j * 1.2), s, { size: fs, anchor: 'middle', fit: cell - 6 })).join('')}`
  }).join('')}`
}

function career(c, phone) {
  const aria = `${c.roles.map((r) => `${r.years}: ${c.role}, ${r.org} (${r.tech.join(', ')})`).join('. ')}. ${c.quote.join(' ')} ${c.certs}: ${CERTS.map((x) => x.name.join(' ')).join(', ')}`
  const gap = 12
  if (phone) {
    const hs = [250, 250, 270]
    let y = 0
    const steps = hs.map((h, i) => { const s = role(c, i, 0, y, 600, h, 1.2); y += h + gap; return s }).join('')
    const q = quoteBox(c, 0, y, 600, 230, 28); y += 230 + gap
    return svg(600, y + 440, aria, `${steps}${q}${certBox(c, 0, y, 600, 440, 104, 3, 19)}`)
  }
  const hs = [204, 262, 320], H1 = 320
  let x = 0
  const w = (1200 + K * (hs[0] + hs[1]) - 2 * gap) / 3
  const steps = hs.map((h, i) => { const s = role(c, i, x, H1 - h, w, h); x += w - K * h + gap + (hs[i + 1] ? 0 : 0); return s }).join('')
  const y2 = H1 + gap, h2 = 262, qw = 470
  const cx = qw - K * h2 + gap
  return svg(1200, y2 + h2, aria, `${steps}${quoteBox(c, 0, y2, qw, h2, 24)}${certBox(c, cx, y2, 1200 - cx, h2, 108, 5, 16)}`)
}

// ---------- Sign-off ----------
function bye(c, lang, phone) {
  const W = phone ? 600 : 1200, H = phone ? 720 : 400
  const fs = phone ? sizeFor(c.thanks[1], lang === 'zh' ? 380 : 490) : lang === 'zh' ? 88 : 80
  const y0 = 44 + fs * 0.9
  const L = (y) => edge(phone ? 26 : 46, 0, H, y)
  let x = L(phone ? 0 : 350)
  const links = CONTACTS.map((s, i) => {
    const o = { size: phone ? 25 : 21, bg: [INK, RED, WHITE][i], fg: [GOLD, WHITE, INK][i], padX: 0.9, padY: 0.55 }
    const t = phone ? tag(L(400 + i * 66), 372 + i * 66, s, o) : tag(x, 316, s, o)
    x += t.w + 8
    return t.svg
  }).join('')
  const by = y0 + fs * 1.12 + (phone ? 50 : 46)
  const body = `${panel(0, 0, W, H, { fill: GOLD, art: `${rays(phone ? 400 : 960, phone ? 560 : 230, 1300, 34, '#FFC93F', 13, 'spin')}${halftone(-10, H - 200, W + 40, 19, 22, AMBER)}${phone ? lion(252, 392, 330) : lion(790, 22, 370)}` })}
${c.thanks.map((s, i) => text(L(y0 + i * fs * 1.12) - 4, y0 + i * fs * 1.12, s, { size: fs, face: 'D' })).join('')}
${c.bye.map((s, i) => text(L(by + i * 28), by + i * 28, s, { size: phone ? 25 : 21, fit: phone ? 490 : 700 })).join('')}
${links}
${text(phone ? 30 : 48, H - 14, `© 2026 MaliLion${phone ? '' : ` · ${c.made}`}`, { size: phone ? 18 : 15 })}`
  return svg(W, H, `${c.thanks.join(' ')} ${c.bye.join(' ')} ${CONTACTS.join(' · ')}`, body, LION_CSS + RAYS_CSS)
}

// ---------- Write ----------
let n = 0
for (const [lang, c] of Object.entries(COPY)) {
  const files = {
    hero: hero(c, lang), 'hero-m': heroM(c, lang),
    featured: featured(c), 'featured-m': featuredM(c),
  }
  const both = (name, draw) => { files[name] = draw(false); files[`${name}-m`] = draw(true) }
  both('cta-explore', (m) => button(c.explore, true, m))
  both('cta-ui', (m) => button(c.tryUi, false, m))
  both('now', (m) => now(c, m))
  both('threads', (m) => threads(c, m))
  both('ui-docs', (m) => docs(c, m))
  both('ui-trailer', (m) => trailer(c, m))
  both('stack', (m) => stack(c, m))
  both('career', (m) => career(c, m))
  both('bye', (m) => bye(c, lang, m))
  for (const [k, s] of Object.entries(c.sections)) both(`title-${k}`, (m) => section(s, m))
  for (const cat of CATS[lang]) {
    const items = INDEX[cat.slug]
    both(`band-${cat.slug}`, (m) => band(cat, items.filter((i) => i.act !== 'more').length, lang, m))
    for (const item of items) both(`proj-${item.slug}`, (m) => card(item, cat.slug, lang, m))
  }
  for (const [name, data] of Object.entries(files)) {
    writeFileSync(join(out, `${name}-${lang}.svg`), data)
    n++
  }
}
if (missing.size) throw new Error(`No outline for: ${[...missing].join(' ')} — run "npm run build" in scripts/brand-assets`)
console.log(`${n} tiles written to ${out}`)
