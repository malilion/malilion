// The animated travel wall: one 16-second loop, drawn entirely in SVG and CSS.
// A paper plane carries it between two of MaliLion's own worlds: Project Island (sun, big waves)
// and Neon Taipei (night, rain, flat water). Every card changes as the plane flies over it.
// With prefers-reduced-motion it is a still of Project Island.

import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { COMPONENTS, COPY, INDEX } from '../data.mjs'
import { INK, drifter, portrait, surfer } from './lion.mjs'
import { curve, n1, stage } from './stage.mjs'
import { text, width } from './type.mjs'

const brand = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..', 'assets', 'brand')
// The two flights: there and back.
const GO = [2.6, 6.2], RETURN = [10.6, 14.2]
const CARD = '#e8f3fa', NAVY = '#14264a', CELL = '#233a66', CORAL = '#ff6b3d', SUN = '#ffcb36', SKY = '#8fd6fb', SEA = '#2f9be8', DEEP = '#1767b3', SAND = '#ffe3a6', PINK = '#ff8fa8', MINT = '#2fb58a', NIGHT = '#241c54', GREY = '#8b9bb5'

const T = {
  zh: {
    top: ['碼力獅', '專案島', '霓虹台北'], status: ['ON TIME', 'DEPARTED', 'LANDED'],
    waves: '浪況', where: ['專案島', '霓虹台北'], height: ['2.1 m', '0.1 m'], note: ['大浪', '平靜'],
    pass: '登機證', trip: ['點子', '作品'], fields: [['框架', 'Vue・React'], ['語言', 'TypeScript'], ['座位', '1A']], unit: '個元件',
    sky: ['大晴天', '下小雨'], passport: '護照：證照頁', luggage: '行李', camera: '專案快照', tasks: '最近在做',
    mood: '今天的浪如何？', feel: ['太爽了', '還可以'], mode: '飛航模式', games: '款遊戲',
  },
  en: {
    top: ['MALILION'], status: ['PROJECT ISLAND', '  DEPARTED    ', ' NEON TAIPEI  '],
    waves: 'Surf report', where: ['Project Island', 'Neon Taipei'], height: ['2.1 m', '0.1 m'], note: ['Big sets', 'Flat'],
    pass: 'Boarding pass', trip: ['IDEA', 'SHIP'], fields: [['For', 'Vue + React'], ['Written in', 'TypeScript'], ['Seat', '1A']], unit: 'components',
    sky: ['Sunny', 'Light rain'], passport: 'Passport: certificates', luggage: 'Luggage', camera: 'Project snaps', tasks: 'Now building',
    mood: 'How are the waves?', feel: ['Epic', 'Okay'], mode: 'Flight mode', games: 'games',
  },
}

const LAYOUT = {
  desktop: { W: 900, H: 640, plane: 0.62,
    scene: [12, 12, 560, 310], board: [584, 12, 304, 104], pass: [584, 128, 304, 194],
    passport: [12, 334, 268, 162], luggage: [12, 508, 268, 120], photo: [292, 334, 190, 294],
    sky: [494, 334, 186, 126], tasks: [692, 334, 196, 176], mood: [494, 472, 186, 156], mode: [692, 522, 92, 106], games: [796, 522, 92, 106],
    go: [[738, 566], [842, 470], [860, 300], [800, 110], [640, 60], [440, 80], [260, 60], [90, 130], [70, 300], [130, 450], [230, 570], [360, 560], [450, 420], [570, 390], [610, 520], [738, 566]],
    back: [[738, 566], [600, 590], [560, 420], [420, 370], [390, 540], [220, 580], [80, 520], [110, 380], [90, 200], [250, 70], [460, 160], [620, 230], [690, 80], [830, 90], [850, 280], [810, 420], [738, 566]] },
  phone: { W: 400, H: 820, plane: 0.5,
    board: [8, 8, 384, 88], scene: [8, 104, 384, 232], pass: [8, 344, 238, 174], sky: [254, 344, 138, 83], mode: [254, 435, 138, 83],
    photo: [8, 526, 172, 206], passport: [188, 526, 204, 122], tasks: [188, 656, 204, 156], mood: [8, 740, 172, 72],
    go: [[323, 476], [350, 390], [310, 220], [180, 60], [70, 180], [60, 380], [170, 440], [90, 560], [80, 700], [130, 780], [280, 750], [330, 600], [323, 476]],
    back: [[323, 476], [290, 590], [330, 730], [200, 770], [80, 760], [70, 600], [140, 500], [70, 400], [90, 220], [200, 60], [330, 160], [340, 330], [323, 476]] },
}

/** A sea surface: sine-like swells every `period`, filled down to `floor`. */
function swell(y, amp, period, w, floor, fill, more = '') {
  let d = `M${-period} ${y}`
  for (let x = -period; x < w + period; x += period) d += `C${x + period * 0.3} ${y - amp} ${x + period * 0.45} ${y - amp} ${x + period * 0.55} ${y}S${x + period * 0.85} ${y + amp * 0.55} ${x + period} ${y}`
  return `<path d="${d}V${floor}H${-period}z" fill="${fill}"${more}/>`
}

export async function hero(lang, m) {
  const L = LAYOUT[m ? 'phone' : 'desktop'], s = T[lang], zh = lang === 'zh'
  const { anim, during, strip, styles, id } = stage()
  const go = curve(L.go), back = curve(L.back)
  const near = (path, [x, y, w, h], [from, to]) => { let best = [1e9, 0]; for (let u = 0.06; u <= 0.97; u += 0.01) { const [a, b] = path(u); const d = Math.hypot(a - x - w / 2, b - y - h / 2); if (d < best[0]) best = [d, u] } return from + best[1] * (to - from) }
  const O = `stroke="${INK}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"`

  /** A card with an island face and a Taipei face that change as the plane comes over. */
  const card = (name, draw, { fill = CARD, dusk = fill, r = m ? 14 : 18 } = {}) => {
    const box = L[name]
    if (!box) return ''
    const [x, y, w, h] = box, on = near(go, box, GO), off = near(back, box, RETURN)
    const pop = anim([[0, 'transform:none'], ...[on, off].flatMap((t) => [[t - 0.12, 'transform:none'], [t, 'transform:scale(.95) rotate(-.8deg)'], [t + 0.16, 'transform:scale(1.03) rotate(.6deg)'], [t + 0.34, 'transform:none']])])
    const c = id(), rect = (f) => `<rect width="${w}" height="${h}" rx="${r}" fill="${f}"/>`
    const { base = '', day = '', night = '' } = draw(w, h, on, off)
    return `<g transform="translate(${n1(x + w / 2)} ${n1(y + h / 2)})"><g class="${pop}"><g transform="translate(${n1(-w / 2)} ${n1(-h / 2)})"><clipPath id="${c}">${rect('#000')}</clipPath><g clip-path="url(#${c})">${rect(fill)}${dusk === fill ? '' : during(on, off, rect(dusk))}${during(off, on, day)}${during(on, off, night)}${base}</g></g></g></g>`
  }
  const pad = m ? 11 : 14, top = m ? 22 : 27
  const label = (x, y, str, o = {}) => text(x, y, str, { size: m ? 13 : 15, ...o })
  const pill = (x, y, w, h, fill) => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" rx="${n1(h / 2)}" fill="${fill}"/>`
  const twinkle = (i) => anim([[0, 'opacity:1'], [0.8, 'opacity:.25'], [1.6, 'opacity:1']], { dur: 1.6, delay: -i * 0.4 })

  // ---- the sea ----
  const scene = card('scene', (w, h) => {
    const k = h / 310, vw = w / k, dx = m ? (vw - 556) / 2 - 14 : 0
    const art = (b) => `<g transform="scale(${Math.round(k * 1000) / 1000}) translate(${n1(dx)} 0)">${b}</g>`
    const roll = (period, dur, body, dir = 1) => `<g class="${anim([[0, `transform:translateX(${dir > 0 ? 0 : -period}px)`], [dur, `transform:translateX(${dir > 0 ? -period : 0}px)`]], { dur })}">${body}</g>`
    const drift = (x, dur, delay, body) => `<g class="${anim([[0, 'transform:translateX(-24px)'], [dur / 2, 'transform:translateX(24px)'], [dur, 'transform:translateX(-24px)']], { dur, delay, ease: 'ease-in-out' })}"><g transform="translate(${x})">${body}</g></g>`
    const cloud = (f) => `<path d="M-46 14C-60 14-60-8-42-8C-40-28-12-30-6-14C4-26 28-20 26-4C44-8 48 14 32 14z" fill="${f}"/>`
    // Project Island on the horizon, with a palm and a lighthouse
    const island = `<g transform="translate(476 150)"><path d="M-74 30C-60 4-34 6-20-8C-4-22 22-18 34-2C52 0 66 14 74 30z" fill="#6fcf7c" ${O}/><path d="M-80 30C-50 20 50 20 80 30L70 42H-70z" fill="${SAND}" ${O}/><path d="M26 0L30-46H46L50 0z" fill="#fff" ${O}/><path d="M28-22H48L49-10H27z" fill="${CORAL}"/><path d="M28-46H48L38-60z" fill="${CORAL}" ${O}/><path d="M-30 10Q-34-18-26-38" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M-30 10Q-34-18-26-38" fill="none" stroke="#b8763a" stroke-width="4" stroke-linecap="round"/><path d="M-26-38C-44-54-58-46-62-34C-50-42-40-38-26-38C-46-34-46-20-42-12C-38-26-32-32-26-38C-22-22-10-18-2-20C-12-26-16-34-26-38C-10-46 0-40 4-30C6-48-10-56-26-38z" fill="${MINT}" ${O}/></g>`
    const bob = anim([[0, 'transform:translate(0,0) rotate(-3deg)'], [0.9, 'transform:translate(7px,-10px) rotate(3deg)'], [1.8, 'transform:translate(12px,2px) rotate(6deg)'], [2.7, 'transform:translate(3px,9px) rotate(0deg)'], [3.6, 'transform:translate(0,0) rotate(-3deg)']], { dur: 3.6, ease: 'ease-in-out' })
    const heave = anim([[0, 'transform:none'], [1.8, 'transform:translate(8px,7px)'], [3.6, 'transform:none']], { dur: 3.6, ease: 'ease-in-out' })
    const arms = anim([[0, 'transform:rotate(-9deg)'], [0.45, 'transform:rotate(9deg)'], [0.9, 'transform:rotate(-9deg)']], { dur: 0.9, ease: 'ease-in-out' })
    const spray = Array.from({ length: 12 }, (_, i) => { const a = -2.7 + (i % 6) * 0.2, d = 34 + ((i * 17) % 30); return `<g transform="translate(${252 - (i % 4) * 8} ${232 + (i % 3) * 5})"><circle opacity="0" class="${anim([[0, 'opacity:1;transform:none'], [0.55, `opacity:1;transform:translate(${n1(Math.cos(a) * d)}px,${n1(Math.sin(a) * d)}px)`], [1, `opacity:0;transform:translate(${n1(Math.cos(a) * d * 1.5)}px,${n1(Math.sin(a) * d * 0.6 + 8)}px)`]], { dur: 1, delay: -((i * 5) % 12) / 12 })}" r="${3 + (i % 3) * 1.6}" fill="#fff"/></g>` }).join('')
    const lines = (d, c, sw = 5) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round"/>`
    const wave = `<g class="${heave}"><path d="M-70 340V104C-6 34 118 4 214 40C262 58 284 96 268 124C250 100 212 100 200 134C184 184 240 236 330 250C430 264 540 252 660 246V340z" fill="${SEA}" ${O}/><path d="M-70 340V190C10 120 90 100 150 126C140 200 200 262 330 274C430 282 540 272 660 268V340z" fill="${DEEP}"/>${lines('M-20 130C40 78 110 56 172 66M-30 176C30 128 74 112 124 114M8 204C40 176 70 162 104 158', '#8fd6fb')}<path d="M-70 104C-6 34 118 4 214 40C262 58 284 96 268 124C258 108 244 104 232 106C240 84 214 66 190 74C176 50 140 50 124 60C96 42 62 60 50 74C18 66-30 100-70 130z" fill="#fff" ${O}/><g fill="#fff"><circle cx="284" cy="112" r="7"/><circle cx="296" cy="92" r="5"/><circle cx="282" cy="78" r="4"/></g></g>`
    const day = `<rect x="-60" width="700" height="320" fill="${SKY}"/><circle cx="350" cy="86" r="62" fill="#fff" opacity=".35"/><circle cx="350" cy="86" r="40" fill="#fff" opacity=".5"/>${drift(420, 22, 0, `<g transform="translate(0 66)">${cloud('#fff')}</g>`)}${drift(536, 17, -5, `<g transform="translate(0 100) scale(.7)">${cloud('#fff')}</g>`)}${island}${roll(120, 5, swell(192, 10, 120, 700, 330, '#5cbcf3'), -1)}${wave}${spray}<g transform="translate(364 132)"><g class="${bob}"><g transform="scale(.7)">${surfer(arms)}</g></g></g>${roll(140, 3.6, `<g transform="translate(0 288)">${swell(0, 13, 140, 700, 60, SEA)}${swell(12, 11, 140, 700, 60, DEEP)}</g>`)}`
    // Neon Taipei: the 101 tower, night-market signs and their reflections
    const tower = `<g transform="translate(150 0)"><path d="M0 26V58" ${O}/><path d="M-9 74L-5 58H5L9 74z" fill="#3fd6c8" ${O}/>${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M-15 ${92 + i * 19}L-21 ${74 + i * 19}H21L15 ${92 + i * 19}z" fill="${i % 2 ? '#2fb5b0' : '#3fd6c8'}" ${O}/>`).join('')}<path d="M-22 188H22L28 230H-28z" fill="#2fb5b0" ${O}/></g>`
    const block = (x, hh, bw, f, seed) => { let win = ''; for (let r = 0; r * 15 + 26 < hh; r++) for (let q = 0; q * 14 + 18 < bw; q++) if ((r * 7 + q * 5 + seed) % 3) win += `<rect x="${x + 8 + q * 14}" y="${226 - hh + 12 + r * 15}" width="7" height="8" rx="1.500" fill="${['#ffcb36', '#ff8fa8', '#7be0ff'][(r + q + seed) % 3]}"/>`; return `<rect x="${x}" y="${226 - hh}" width="${bw}" height="${hh + 10}" rx="3" fill="${f}" ${O}/>${win}` }
    const sign = (x, y, str, c, i) => { const h2 = [...str].length * 22 + 12; return `<g transform="translate(${x} ${y})"><rect x="-15" width="30" height="${h2}" rx="6" fill="${INK}"/><g class="${anim([[0, 'opacity:1'], [1.7, 'opacity:1'], [1.78, 'opacity:.3'], [1.86, 'opacity:1'], [1.94, 'opacity:.4'], [2.02, 'opacity:1'], [3.4, 'opacity:1']], { dur: 3.4, delay: -i * 1.1 })}"><rect x="-15" width="30" height="${h2}" rx="6" fill="none" stroke="${c}" stroke-width="3.500"/>${[...str].map((ch, j) => text(0, 24 + j * 22, ch, { size: 18, fill: c, a: 'middle' })).join('')}</g></g>` }
    const rain = Array.from({ length: 26 }, (_, i) => `<g transform="translate(${-10 + ((i * 67) % 620)} -30)"><path class="${anim([[0, 'transform:none'], [0.8, 'transform:translate(-70px,350px)']], { dur: 0.8, delay: -((i * 11) % 26) / 32 })}" d="M0 0L-5 24" stroke="#a9c8ff" stroke-width="3" stroke-linecap="round" opacity=".75"/></g>`).join('')
    const glow = [[90, PINK], [150, '#3fd6c8'], [262, SUN], [420, PINK], [500, '#7be0ff'], [330, '#7be0ff']].map(([x, c], i) => `<g class="${twinkle(i)}"><path d="M${x - 22} ${246 + (i % 3) * 14}H${x + 22}M${x - 12} ${258 + (i % 3) * 14}H${x + 12}" stroke="${c}" stroke-width="4.500" stroke-linecap="round"/></g>`).join('')
    const sway = anim([[0, 'transform:rotate(-2deg)'], [1.6, 'transform:translateY(5px) rotate(2deg)'], [3.2, 'transform:rotate(-2deg)']], { dur: 3.2, ease: 'ease-in-out' })
    const night = `<rect x="-60" width="700" height="320" fill="${NIGHT}"/><rect x="-60" y="120" width="700" height="120" fill="#4a2f86"/><rect x="-60" y="176" width="700" height="60" fill="#8a3f92"/>${drift(300, 20, -3, `<g transform="translate(0 62)">${cloud('#3a3078')}</g>`)}${drift(520, 26, -9, `<g transform="translate(0 84) scale(.8)">${cloud('#3a3078')}</g>`)}${block(-40, 96, 66, '#35276e', 1)}${block(34, 132, 62, '#43328a', 2)}${tower}${block(196, 104, 60, '#35276e', 0)}${block(438, 110, 60, '#43328a', 2)}${block(504, 146, 70, '#35276e', 1)}${sign(110, 118, zh ? '夜市' : '101', PINK, 0)}${sign(258, 128, zh ? '遊戲' : 'PLAY', '#7be0ff', 1)}${sign(476, 100, zh ? '霓虹' : 'NEON', SUN, 2)}<rect x="-60" y="232" width="700" height="100" fill="#2b2a78"/><path d="M-60 232H640" ${O}/>${glow}<g transform="translate(340 152)"><g class="${sway}"><g transform="scale(.6)">${drifter()}</g></g></g>${roll(90, 6, `<g transform="translate(0 272)">${swell(0, 3, 90, 700, 60, '#35379a')}${swell(14, 3, 90, 700, 60, '#23246a')}</g>`)}${rain}`
    const ts = m ? 14 : 18, big = m ? 26 : 40
    const words = (i, f, tag) => { const tag2 = `${s.waves}${zh ? '：' : ': '}${s.where[i]}`, tw = width(tag2, ts - 2) + 24; return `<g transform="translate(${pad} ${pad - 1})">${pill(0, 0, tw, ts + 9, tag)}${text(tw / 2, ts + 3, tag2, { size: ts - 2, fill: tag === SUN ? INK : '#fff', a: 'middle' })}</g>${text(w - pad, big * 0.95 + 4, s.height[i], { size: big, fill: f, a: 'end' })}${text(w - pad, big * 0.95 + (m ? 19 : 25), s.note[i], { size: m ? 11 : 13.5, fill: f, w: 7, a: 'end' })}` }
    return { day: art(day) + words(0, INK, NAVY), night: art(night) + words(1, '#fff', SUN) }
  }, { fill: SKY, dusk: NIGHT, r: m ? 16 : 22 })

  // ---- split-flap board ----
  const board = card('board', (w, h) => {
    const p = m ? 10 : 12, cw = (w - 2 * p - 7 * 5) / 8, big = h * (m ? 0.5 : 0.5), sm = h - big - 2 * p - 7, c2 = (w - 2 * p - 13 * 4) / 14
    const pool = zh ? [...'海島獅浪航夜光風飛'] : [...'KXR7NA4ZB'], pool2 = [...'QX4ZKB7RN']
    // `seq` is one row at three moments: island, in the air, Taipei. The board rolls through letters between them.
    const row = (seq, x0, y0, cwid, ch, size, fill, gap, bank) => [...seq[0]].map((_, i) => {
      const x = x0 + i * (cwid + gap), spin = (k) => bank[(i * 3 + k * 5) % bank.length], d = i * 0.05
      const draw = (c) => (/[\s　]/.test(c) ? '' : c === '→' ? `<path d="M${cwid / 2 - 13} ${ch / 2 - 3.500}H${cwid / 2 + 1}V${ch / 2 - 12}L${cwid / 2 + 14} ${ch / 2}L${cwid / 2 + 1} ${ch / 2 + 12}V${ch / 2 + 3.500}H${cwid / 2 - 13}z" fill="${CORAL}"/>` : text(cwid / 2, ch / 2 + size * 0.36, c, { size, fill, a: 'middle' }))
      const frames = [seq[0][i], spin(1), spin(2), seq[1][i], spin(3), spin(4), seq[2][i]].map(draw)
      const turn = (t, a, b, z) => [[t + d, a], [t + d + 0.09, b], [t + d + 0.18, z]]
      return `<g transform="translate(${n1(x)} ${n1(y0)})"><rect width="${n1(cwid)}" height="${n1(ch)}" rx="4" fill="${CELL}"/>${strip(frames, [0, 0, cwid, ch], [[0, 0], ...turn(GO[0], 1, 2, 3), ...turn(GO[1] - 0.3, 4, 5, 6), ...turn(RETURN[0], 5, 4, 3), ...turn(RETURN[1] - 0.3, 2, 1, 0)])}<path d="M0 ${n1(ch / 2)}H${n1(cwid)}" stroke="${NAVY}" stroke-width="1.6"/></g>`
    }).join('')
    const line = (a, b) => [...(a + '→' + b).padEnd(8, ' ')]
    const main = zh ? [line(s.top[0], s.top[1]), line(s.top[0], '起飛中'), line(s.top[0], s.top[2])] : [0, 1, 2].map(() => [...s.top[0]])
    const sub = zh ? s.status.map((v) => [...`UI${COMPONENTS} ${v.padEnd(8, ' ')}`]) : s.status.map((v) => [...v])
    return { base: row(main, p, p, cw, big, zh ? (m ? 32 : 28) : 34, '#fff', 5, pool) + row(sub, p, p + big + 7, c2, sm, m ? 17 : 16, SUN, 4, pool2) }
  }, { fill: NAVY })

  // ---- boarding pass for Malilion UI ----
  const pass = card('pass', (w, h, on, off) => {
    const cut = h - (m ? 46 : 52), big = m ? 27 : 37, y1 = m ? 66 : 82
    const plane = (x, y, z) => `<g transform="translate(${x} ${y}) scale(${z})"><path d="M22 0L-18-15L-9 0L-18 15z" fill="#fff" ${O}/></g>`
    const trip = (a, b) => text(pad, y1, a, { size: big, fill: '#fff' }) + plane(w / 2, y1 - big * 0.36, m ? 0.75 : 1) + text(w - pad, y1, b, { size: big, fill: '#fff', a: 'end' })
    const flight = `UI ${COMPONENTS}`, fw = width(flight, m ? 12 : 14) + 20
    const cols = s.fields.map(([a, b], i) => { const x = pad + [0, 0.42, 0.84][i] * (w - 2 * pad) * (m ? 1 : 0.98); return text(x, y1 + (m ? 21 : 27), a, { size: m ? 10 : 12, fill: '#ffe0d2', w: 7 }) + text(x, y1 + (m ? 36 : 45), b, { size: m ? 12 : 15, fill: '#fff' }) }).join('')
    const bars = Array.from({ length: 40 }, (_, i) => { const x = pad + i * ((w * (zh ? 0.52 : m ? 0.3 : 0.42)) / 40); return `<rect x="${n1(x)}" y="${cut + 11}" width="${1.4 + ((i * 7) % 3) * 0.9}" height="${h - cut - 21}" fill="${INK}"/>` }).join('')
    // The stub is torn off at each departure and a fresh one slides in.
    const tear = anim([GO[0], RETURN[0]].reduce((a, t) => [...a, [t - 0.5, 'transform:none;opacity:1'], [t - 0.2, 'transform:translate(-3px,5px) rotate(3deg);opacity:1'], [t + 0.35, 'transform:translate(10px,70px) rotate(16deg);opacity:1'], [t + 0.36, `transform:translateX(${w}px);opacity:0`], [t + 0.7, `transform:translateX(${w}px);opacity:1`], [t + 1.1, 'transform:none;opacity:1']], [[0, 'transform:none;opacity:1']]), { ease: 'ease-in-out' })
    const stub = `<g class="${tear}"><rect y="${cut}" width="${w}" height="${h - cut + 4}" fill="${CORAL}"/><path d="M${pad} ${cut}H${w - pad}" stroke="#fff" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round"/><g>${bars}</g>${text(w - pad, h - (m ? 14 : 15), COMPONENTS, { size: m ? 26 : 32, fill: '#fff', a: 'end' })}${text(w - pad - width(COMPONENTS, m ? 26 : 32) - 6, h - (m ? 15 : 17), s.unit, { size: m ? 11 : 13, fill: '#fff', a: 'end' })}</g>`
    return { day: trip(...s.trip), night: trip(s.trip[1], s.trip[0]), base: label(pad, top, `${s.pass}${zh ? '：' : ': '}Malilion UI`, { fill: '#fff', fit: w - 2 * pad - fw - 6 }) + pill(w - pad - fw, top - (m ? 15 : 17), fw, m ? 21 : 24, '#fff') + text(w - pad - fw / 2, top + (m ? 0.5 : 0.5), flight, { size: m ? 12 : 14, a: 'middle' }) + cols + stub }
  }, { fill: CORAL })

  // ---- passport: real certificates, stamped one by one in Taipei ----
  const passport = card('passport', (w, h, on, off) => {
    const y = m ? 32 : 40, bw = w - 2 * pad, bh = h + 14 - y, k = m ? 0.74 : 1
    const stamps = [['AWS', 'CLOUD', '#c2410c', 0.13, 0.32, -9, 1], ['AWS', 'AI', '#7a3ad0', 0.37, 0.62, 7, 1], ['MTA', 'DATABASE', '#1767b3', 0.63, 0.22, -5, 0], ['MTA', 'NETWORK', '#0f8a63', 0.84, 0.5, 6, 0], ['MTA', 'SOFTWARE', '#d02f5a', 0.63, 0.78, 5, 0]]
    const t = (i) => GO[1] + 0.5 + i * 0.75, clear = on
    const at = (i) => [pad + stamps[i][3] * bw, y + 6 + stamps[i][4] * (h - y)]
    const marks = stamps.map(([a, b, c, , , rot, round], i) => { const [x, yy] = at(i); const shape = round ? `<circle r="25" fill="none" stroke="${c}" stroke-width="3"/><circle r="20.500" fill="none" stroke="${c}" stroke-width="1.300"/>` : `<rect x="-31" y="-16" width="62" height="32" rx="5" fill="none" stroke="${c}" stroke-width="3"/>`; const cls = anim([[0, 'opacity:1'], [clear, 'opacity:1'], [clear + 0.2, 'opacity:0'], [t(i) + 0.2, 'opacity:0'], [t(i) + 0.22, 'opacity:1']]); return `<g class="${cls}"><g transform="translate(${n1(x)} ${n1(yy)}) rotate(${rot}) scale(${k})">${shape}${text(0, -1.5, a, { size: 13, fill: c, a: 'middle' })}${text(0, 10, b, { size: 9, fill: c, a: 'middle', fit: round ? 34 : 54 })}</g></g>` }).join('')
    const move = stamps.flatMap((_, i) => { const [x, yy] = at(i), p = (dy) => `transform:translate(${n1(x)}px,${n1(yy + dy)}px)`; return [[t(i) - 0.15, p(-26)], [t(i) + 0.12, p(-26)], [t(i) + 0.2, p(0)], [t(i) + 0.3, p(0)], [t(i) + 0.42, p(-26)]] })
    const tool = during(t(0) - 0.2, t(4) + 0.4, `<g class="${anim(move)}"><g transform="scale(${k})"><path d="M-9-14C-9-28-15-32-15-42A15 15 0 0 1 15-42C15-32 9-28 9-14z" fill="${CORAL}" ${O}/><rect x="-26" y="-16" width="52" height="13" rx="4" fill="${SUN}" ${O}/><rect x="-22" y="-4" width="44" height="6" rx="2" fill="${INK}"/></g></g>`, 0.12)
    const count = Array.from({ length: 6 }, (_, i) => text(w - pad - 21, top, `${i}/5`, { size: m ? 12 : 13, a: 'middle' }))
    return { base: label(pad, top, s.passport, { fit: w - 2 * pad - 52 }) + pill(w - pad - 42, top - (m ? 15 : 16), 42, m ? 20 : 22, SUN) + strip(count, [w - pad - 42, top - 14, 42, 18], [[0, 5], [clear + 0.15, 0], ...stamps.map((_, i) => [t(i) + 0.22, i + 1])]) + `<rect x="${pad}" y="${y}" width="${bw}" height="${bh}" rx="11" fill="${SEA}" ${O}/><rect x="${pad + 6}" y="${y + 6}" width="${bw - 12}" height="${bh}" rx="6" fill="#fffaf0"/><path d="M${w / 2} ${y + 6}V${h}" stroke="#d9cfb8" stroke-width="2.500"/>` + marks + tool }
  })

  // ---- luggage: the everyday stack as stickers ----
  const luggage = card('luggage', (w, h, on) => {
    const icons = ['vue', 'react', 'ts', 'dotnet', 'threejs'], x0 = 112, step = (w - x0 - pad - 26) / 4
    const file = (n) => readFileSync(join(brand, 'icons', `${n}-light.svg`)).toString('base64')
    const spots = [[62, 50, -8], [92, 62, 7], [64, 82, 6], [94, 92, -7], [40, 64, 10]], t = (i) => GO[1] + 0.4 + i * 0.8
    const box = `<path d="M48 26V14Q48 8 54 8H80Q86 8 86 14V26" fill="none" ${O.replace('3.5', '5')}/><rect x="18" y="26" width="98" height="80" rx="13" fill="${SUN}" ${O}/><path d="M32 28V104M102 28V104" stroke="${INK}" stroke-width="3" opacity=".25"/><circle cx="36" cy="110" r="6" fill="${INK}"/><circle cx="98" cy="110" r="6" fill="${INK}"/>`
    const img = (n, z) => `<circle r="${z * 0.72}" fill="#fff" stroke="${INK}" stroke-width="2.500"/><image href="data:image/svg+xml;base64,${file(n)}" x="${-z / 2}" y="${-z / 2}" width="${z}" height="${z}"/>`
    // Each icon hops from the shelf on the right onto the case.
    const items = icons.map((n, i) => { const [ex, ey, rot] = spots[i], sx = 148 + (i % 3) * 38, sy = i < 3 ? 56 : 92; const end = `transform:translate(${ex}px,${ey - 2}px) rotate(${rot}deg)`, start = `transform:translate(${sx}px,${sy}px)`; const mid = `transform:translate(${n1((sx + ex) / 2)}px,${Math.min(sy, ey) - 34}px) rotate(-90deg)`; return `<g class="${anim([[0, end], [on, end], [on + 0.4, start], [t(i), start], [t(i) + 0.25, mid], [t(i) + 0.5, end]], { ease: 'ease-in-out' })}" transform="translate(${ex} ${ey})">${img(n, 20)}</g>` }).join('')
    const shelf = icons.map((_, i) => `<circle cx="${148 + (i % 3) * 38}" cy="${i < 3 ? 56 : 92}" r="14" fill="none" stroke="#b9cfde" stroke-width="2.500" stroke-dasharray="4 4"/>`).join('')
    return { base: label(136, top, s.luggage) + shelf + box + items }
  })

  // ---- snapshots of the two places ----
  const pics = await Promise.all(['island', 'neon-taipei'].map(async (f) => (await sharp(join(brand, 'shots', `${f}.webp`)).resize(280, 200, { fit: 'cover' }).webp({ quality: 76 }).toBuffer()).toString('base64')))
  const photo = card('photo', (w, h, on, off) => {
    const cx = w / 2, slot = m ? 98 : 142, pw = m ? 112 : 136, ph = m ? 68 : 92, c = id(), k = m ? 0.68 : 0.98
    const print = (i, a, z) => { // out at `a`, dropped at `z`
      const up = `transform:translateY(${-ph - 60}px)`, wrap = a > z, seq = [[a, up], [a + 0.9, 'transform:none'], [z - 0.05, 'transform:none'], [z + 0.25, `transform:translateY(${h}px) rotate(9deg)`], [z + 0.26, up]]
      return `<g transform="translate(${cx} ${slot})"><g class="${anim(wrap ? [[0, 'transform:none'], ...seq] : [[0, up], ...seq], { ease: 'ease-out' })}"${wrap ? '' : ` transform="translate(0 ${-ph - 60})"`}><rect x="${-pw / 2 - 7}" y="-14" width="${pw + 14}" height="${ph + (m ? 34 : 44)}" rx="4" fill="#fff" stroke="${INK}" stroke-width="3"/><image href="data:image/webp;base64,${pics[i]}" x="${-pw / 2}" y="0" width="${pw}" height="${ph}" preserveAspectRatio="xMidYMid slice"/>${text(0, ph + (m ? 14 : 20), s.where[i], { size: m ? 12 : 15, a: 'middle', fit: pw })}</g></g>`
    }
    const flash = anim([[0, 'opacity:0'], ...[on, off].flatMap((t) => [[t + 0.1, 'opacity:0'], [t + 0.2, 'opacity:1'], [t + 0.5, 'opacity:0']])])
    const cam = `<g transform="translate(${cx} ${m ? 66 : 92}) scale(${k})"><g opacity="0" class="${flash}"><circle cx="42" cy="-32" r="28" fill="#fff3b0"/></g><path d="M-54-40L-44-54H-14L-4-40z" fill="${CORAL}" ${O}/><rect x="-74" y="-42" width="148" height="88" rx="22" fill="${SEA}" ${O}/><path d="M-72-14H72V10H-72z" fill="#fff"/><rect x="-74" y="-42" width="148" height="88" rx="22" fill="none" ${O}/><rect x="28" y="-34" width="32" height="16" rx="5" fill="${SUN}" ${O}/><circle r="31" fill="${NAVY}" ${O}/><circle r="20" fill="${SKY}" ${O}/><path d="M-10-4A11 11 0 0 1 0-12" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><rect x="-64" y="40" width="128" height="9" rx="4" fill="${INK}"/></g>`
    return { base: label(pad, top, s.camera) + `<clipPath id="${c}"><rect y="${slot}" width="${w}" height="${h - slot}"/></clipPath><g clip-path="url(#${c})">${print(0, off + 0.35, on)}${print(1, on + 0.35, off)}</g>` + cam }
  }, { fill: SAND })

  const sky = card('sky', (w, h) => {
    const z = m ? 0.62 : 1, cx = w - (m ? 32 : 50), cy = m ? 36 : 54
    const rays = `<g class="${anim([[0, 'transform:none'], [14, 'transform:rotate(360deg)']], { dur: 14 })}">${Array.from({ length: 8 }, (_, i) => `<path d="M0-31V-40" transform="rotate(${i * 45})" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="M0-31V-40" transform="rotate(${i * 45})" stroke="${CORAL}" stroke-width="4.500" stroke-linecap="round"/>`).join('')}</g>`
    const sun = `<g transform="translate(${cx} ${cy}) scale(${z})">${rays}<circle r="24" fill="#fff3b0" ${O}/><path d="M-19-6H-2L-4 3Q-10 9-16 3zM2-6H19L16 3Q10 9 4 3z" fill="${INK}"/><path d="M-19-6H19" stroke="${INK}" stroke-width="3"/><path d="M-7 12Q0 17 7 12" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/></g>`
    const drop = [[-18, 0], [0, 0.35], [18, 0.7]].map(([x, d]) => `<g transform="translate(${x} 20)"><path class="${anim([[0, 'opacity:0;transform:translateY(-4px)'], [0.3, 'opacity:1;transform:translateY(4px)'], [1, 'opacity:0;transform:translateY(22px)']], { dur: 1, delay: -d })}" d="M0-5C5 2 5 9 0 9C-5 9-5 2 0-5z" fill="#7be0ff" stroke="${INK}" stroke-width="2.500"/></g>`).join('')
    const cloud = `<g transform="translate(${cx} ${cy}) scale(${z})">${drop}<path d="M-28 16C-44 16-44-8-26-8C-24-30 6-32 12-14C32-20 42 16 24 16z" fill="#fff" ${O}/><path d="M-12 0V3M6 0V3M-6 8Q-3 5 0 8" fill="none" ${O.replace('3.5', '3')}/></g>`
    const words = (deg, i, f) => text(pad, m ? 38 : 54, deg, { size: m ? 30 : 42, fill: f }) + text(pad, h - (m ? 25 : 35), s.where[i], { size: m ? 12.5 : 16, fill: f, fit: w - 2 * pad - (m ? 50 : 60) }) + text(pad, h - (m ? 10 : 15), s.sky[i], { size: m ? 11 : 13.5, fill: f, w: 7 })
    return { day: sun + words('29°', 0, INK), night: cloud + words('22°', 1, '#fff') }
  }, { fill: SUN, dusk: '#5a4fa8' })

  const tasks = card('tasks', (w, h, on) => {
    const y0 = m ? 32 : 40, lh = (h - y0 - (m ? 5 : 7)) / 4, t = (i) => GO[1] + 0.6 + i * 0.95, r = m ? 7.5 : 8.5
    const rows = COPY[lang].nowItems.map((v, i) => `<g transform="translate(0 ${n1(y0 + i * lh)})"><rect x="${pad - 5}" width="${w - 2 * pad + 10}" height="${n1(lh - 5)}" rx="9" fill="#fff"/>${text(pad + 3, lh / 2 + 2.2, v, { size: 13.5, fit: w - 2 * pad - 24 })}<g transform="translate(${w - pad - 5} ${n1(lh / 2 - 2.5)})"><circle r="${r}" fill="none" stroke="#cfdfea" stroke-width="3"/><g class="${anim([[0, 'opacity:1;transform:none'], [on, 'opacity:1;transform:none'], [on + 0.2, 'opacity:0;transform:scale(.2)'], [t(i), 'opacity:0;transform:scale(.2)'], [t(i) + 0.15, 'opacity:1;transform:scale(1.35)'], [t(i) + 0.3, 'opacity:1;transform:none']])}"><circle r="${r + 1.5}" fill="${MINT}"/><path d="M-4 0L-1 3.500L4.500-3" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g></g></g>`).join('')
    const count = Array.from({ length: 5 }, (_, i) => text(w - pad - 19, top, `${i}/4`, { size: 12.5, a: 'middle' }))
    return { base: label(pad, top, s.tasks) + pill(w - pad - 38, top - 15, 38, 21, '#fff') + strip(count, [w - pad - 38, top - 14, 38, 18], [[0, 4], [on + 0.1, 0], ...[0, 1, 2, 3].map((i) => [t(i) + 0.1, i + 1])]) + rows }
  })

  const mood = card('mood', (w, h, on, off) => {
    const y = m ? h - 24 : 88, x0 = pad + 4, x1 = w - pad - (m ? 14 : 22), at = [0.94, 0.3].map((v) => x0 + v * (x1 - x0))
    const slide = anim([[0, `transform:translateX(${n1(at[0])}px)`], [on, `transform:translateX(${n1(at[0])}px)`], [on + 0.6, `transform:translateX(${n1(at[1])}px)`], [off, `transform:translateX(${n1(at[1])}px)`], [off + 0.6, `transform:translateX(${n1(at[0])}px)`]], { ease: 'ease-in-out' })
    const fill = anim([[0, `transform:scaleX(1)`], [on, 'transform:scaleX(1)'], [on + 0.6, `transform:scaleX(${n1((at[1] - x0) / (at[0] - x0) * 100) / 100})`], [off, `transform:scaleX(${n1((at[1] - x0) / (at[0] - x0) * 100) / 100})`], [off + 0.6, 'transform:scaleX(1)']], { ease: 'ease-in-out' })
    const z = m ? 0.17 : 0.27, th = (mo) => `<g transform="scale(${z})">${portrait(mo)}</g>`
    const feel = (i) => (m ? '' : text(pad, h - 17, s.feel[i], { size: 24, fit: w - 2 * pad }))
    return { base: label(pad, top, s.mood, { fit: w - 2 * pad }) + pill(x0, y - (m ? 5 : 7), x1 - x0 + 10, m ? 10 : 14, '#ffffff99') + `<g transform="translate(${x0} ${y - (m ? 5 : 7)})"><g class="${fill}"><rect width="${n1(at[0] - x0)}" height="${m ? 10 : 14}" rx="${m ? 5 : 7}" fill="${INK}"/></g></g><g transform="translate(0 ${y})"><g class="${slide}" transform="translate(${n1(at[0])} 0)">${during(off + 0.3, on + 0.2, th('joy'), 0.05)}${during(on + 0.2, off + 0.3, th('tired'), 0.05)}</g></g>`, day: feel(0), night: feel(1) }
  }, { fill: PINK })

  // The switch is on while the plane is in the air.
  const mode = card('mode', (w, h) => {
    const tw = m ? 76 : 66, th = m ? 34 : 36, x = (w - tw) / 2, y = m ? 13 : 20, dx = tw - th
    const fly = [GO, RETURN], slide = anim([[0, 'transform:none'], ...fly.flatMap(([a, b]) => [[a - 0.6, 'transform:none'], [a - 0.35, `transform:translateX(${dx}px)`], [b, `transform:translateX(${dx}px)`], [b + 0.25, 'transform:none']])], { ease: 'ease-in-out' })
    const lit = fly.map(([a, b]) => during(a - 0.5, b + 0.1, pill(x, y, tw, th, SEA))).join('')
    return { base: pill(x, y, tw, th, '#b9cfde') + lit + `<g transform="translate(${x + th / 2} ${y + th / 2})"><g class="${slide}"><circle r="${th / 2 - 4}" fill="#fff" stroke="${INK}" stroke-width="3"/><path d="M9 0L-8-7L-4 0L-8 7z" fill="${CORAL}"/></g></g>` + text(w / 2, h - (m ? 13 : 20), s.mode, { size: m ? 13 : 14.5, a: 'middle', fit: w - 14 }) }
  })
  const games = card('games', (w, h) => {
    const wig = anim([[0, 'transform:rotate(-7deg)'], [0.5, 'transform:translateY(-3px) rotate(7deg)'], [1, 'transform:rotate(-7deg)']], { dur: 1, ease: 'ease-in-out' })
    return { base: `<g transform="translate(${w / 2} 38)"><g class="${wig}"><path d="M-32 12C-36-14-24-20-13-18H13C24-20 36-14 32 12C28 20 20 15 15 6H-15C-20 15-28 20-32 12z" fill="${CORAL}" ${O}/><path d="M-19-10V2M-25-4H-13" stroke="#fff" stroke-width="4.500" stroke-linecap="round"/><circle cx="15" cy="-8" r="3.600" fill="${SUN}"/><circle cx="23" cy="-1" r="3.600" fill="#7be0ff"/></g></g>${text(w / 2, h - 18, `${INDEX.games.length} ${s.games}`, { size: 16, a: 'middle', fit: w - 14 })}` }
  }, { fill: '#bfeedd' })

  // ---- the paper plane and its trail ----
  const paper = `<path d="M66 0L-56-46L-30-4L-46 34L-18 12L-56 46z" fill="#fff" stroke="#fff" stroke-width="16" stroke-linejoin="round"/><path d="M66 0L-56-46L-30-2z" fill="${SUN}" ${O}/><path d="M66 0L-56 46L-30 2z" fill="#f2a71b" ${O}/><path d="M66 0L-30-2L-42 24z" fill="#fff3c4" ${O}/>`
  const flight = (path, [from, to]) => {
    const when = (u) => from + u * (to - from), N = Math.round(path.length_ / (m ? 15 : 17)), steps = Math.round(path.length_ / 22)
    let trail = '', turn = null
    for (let i = 1; i < N - 1; i++) {
      const [x, y] = path(i / N), [x2, y2] = path((i + 0.55) / N), t = when((i + 2.4) / N)
      trail += `<g opacity="0" class="${anim([[0, 'opacity:0'], [t, 'opacity:0'], [t + 0.06, 'opacity:1'], [t + 0.8, 'opacity:1'], [t + 1.3, 'opacity:0']])}"><path d="M${n1(x)} ${n1(y)}L${n1(x2)} ${n1(y2)}" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M${n1(x)} ${n1(y)}L${n1(x2)} ${n1(y2)}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/></g>`
    }
    const stops = []
    for (let i = 0; i <= steps; i++) {
      const u = i / steps, [x, y] = path(u), [a, b] = path(Math.max(0, u - 0.012)), [c, d] = path(Math.min(1, u + 0.012))
      let r = (Math.atan2(d - b, c - a) * 180) / Math.PI
      if (turn !== null) while (r - turn > 180) r -= 360
      if (turn !== null) while (r - turn < -180) r += 360
      turn = r
      const z = Math.min(1, 0.25 + u * 9, 0.25 + (1 - u) * 9)
      stops.push([when(u), `transform:translate(${n1(x)}px,${n1(y)}px) rotate(${n1(r)}deg) scale(${Math.round(z * 100) / 100})`])
    }
    return trail + during(from, to, `<g class="${anim(stops)}"><g transform="scale(${L.plane})">${paper}</g></g>`, 0.05)
  }

  const aria = zh ? `碼力獅的動態旅行儀表板：碼力獅在專案島衝浪，紙飛機飛過整面卡片後，換到下雨的霓虹台北，再飛回來。Malilion UI 有 ${COMPONENTS} 個元件。` : `MaliLion's animated travel wall: the lion surfs at Project Island, a paper plane crosses every card and takes it to rainy Neon Taipei, then back. Malilion UI has ${COMPONENTS} components.`
  const wall = [scene, board, pass, passport, luggage, photo, sky, tasks, mood, mode, games].join('') + flight(go, GO) + flight(back, RETURN)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${L.W} ${L.H}" width="${L.W}" height="${L.H}" role="img" aria-label="${aria}"><title>${aria}</title><style>${styles()}@media (prefers-reduced-motion:reduce){*{animation-play-state:paused!important}}</style>${wall}</svg>\n`.replace(/(\d\.\d)00\b/g, '$1')
}
