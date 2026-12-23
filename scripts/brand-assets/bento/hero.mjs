// The animated dashboard: one 16-second loop, drawn entirely in SVG and CSS.
//   17:59 at work → 18:00 the lion leaps out and runs across the wall, and every card it
//   passes switches to side-project mode → it builds all night → 09:00 a rope hauls it back.
// With prefers-reduced-motion it is a still of the night, when every card shows its real value.

import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { COMPONENTS } from '../data.mjs'
import { INK, desk, hanging, paws, runner } from './lion.mjs'
import { text, width } from './type.mjs'

const shots = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '..', 'assets', 'brand', 'shots')
const LOOP = 16
const LEAP = 3.2, HOME = 8.6, ALARM = 13, ROPE = 13.5, BACK = 15.4
const CARD = '#eef0f4', ORANGE = '#ff6b3d', GOLD = '#ffcb36', BLUE = '#56b0f2', PINK = '#ff8fa8', GREEN = '#35b978', GREY = '#a7a9b6', NIGHT = '#2b2a5c', DARK = '#211d29'
const n1 = (v) => Math.round(v * 10) / 10

const T = {
  zh: {
    top: ['碼力獅　白天上班', '碼力獅　晚上開工'], status: ['MALILION', 'MALILION'],
    scene: ['認真上班', '認真做自己的'], sticky: ['急', '件'],
    battery: '獅子電量', ui: 'Malilion UI', unit: '個元件',
    chat: '訊息', day: ['PM：這個很簡單吧？', 'PM：今天能上嗎？'], night: ['GitHub：你有新的星星', 'Threads：這也太酷'],
    clock: ['剩 1 分鐘', '自由時間'], mode: ['企業系統', '自己的作品'],
    todo: ['今日待辦', '今晚待辦'], dayList: ['開會', '開另一個會', '改需求', '再改回來'], nightList: ['做 3D 遊戲', '擴充元件庫', '更新 AI Radar', '寫開發筆記'],
    photos: '作品快照', names: ['專案島', '霓虹台北', '富士櫻'], idea: '靈感', ideas: ['斷線中', '滿出來'],
    paws: '貢獻', city: '台北', sky: ['大晴天', '吹晚風'], song: 'Lo-fi 寫程式', nav: ['上班', '開工', '睡覺'],
  },
  en: {
    top: ['MALILION', 'MALILION'], status: [' AT WORK', 'BUILDING'],
    scene: ['Working hard', 'Working for me'], sticky: ['AS', 'AP'],
    battery: 'Lion battery', ui: 'Malilion UI', unit: 'components',
    chat: 'Messages', day: ['PM: quick fix?', 'PM: live today?'], night: ['GitHub: new star!', 'Threads: so cool'],
    clock: ['1 min left', 'Free time'], mode: ['Day job', 'Side project'],
    todo: ['Today', 'Tonight'], dayList: ['Meeting', 'Another meeting', 'Change the spec', 'Change it back'], nightList: ['Make a 3D game', 'Grow the UI kit', 'Update AI Radar', 'Write build notes'],
    photos: 'Snapshots', names: ['Project Island', 'Neon Taipei', 'Fuji Sakura'], idea: 'Ideas', ideas: ['Offline', 'Overflowing'],
    paws: 'Commits', city: 'Taipei', sky: ['Sunny', 'Night breeze'], song: 'Lo-fi coding', nav: ['Work', 'Build', 'Sleep'],
  },
}

const LAYOUT = {
  desktop: { W: 900, H: 640, lion: 0.62,
    board: [12, 12, 400, 106], scene: [12, 130, 400, 268], todo: [12, 410, 232, 218], paws: [256, 410, 156, 103], sky: [256, 525, 156, 103],
    battery: [424, 12, 232, 84], ui: [424, 108, 232, 132], photo: [424, 252, 232, 250], idea: [424, 514, 232, 114],
    chat: [668, 12, 220, 146], clock: [668, 170, 104, 124], mode: [784, 170, 104, 124], term: [668, 306, 220, 134], song: [668, 452, 220, 112], nav: [668, 576, 220, 52],
    run: [[212, 270], [300, 110], [470, 44], [640, 70], [790, 90], [800, 230], [770, 370], [775, 505], [640, 560], [530, 560], [500, 400], [540, 180], [440, 330], [340, 480], [330, 570], [130, 540], [120, 430], [212, 290]],
    drag: [[212, 262], [240, 110], [420, 80], [560, 170], [720, 130], [800, 250], [790, 420], [640, 500], [500, 380], [330, 500], [150, 480], [212, 262]] },
  phone: { W: 400, H: 772, lion: 0.5,
    board: [8, 8, 384, 96], scene: [8, 112, 250, 196], battery: [266, 112, 126, 66], ui: [266, 186, 126, 122],
    todo: [8, 316, 186, 178], photo: [202, 316, 190, 178], chat: [8, 502, 232, 118], clock: [248, 502, 144, 118],
    term: [8, 628, 186, 92], sky: [202, 628, 91, 92], mode: [301, 628, 91, 92], nav: [8, 728, 384, 36],
    run: [[133, 215], [180, 90], [270, 70], [330, 130], [330, 250], [300, 400], [330, 540], [345, 660], [240, 670], [100, 665], [110, 560], [100, 410], [133, 230]],
    drag: [[133, 210], [170, 100], [290, 130], [330, 260], [300, 410], [320, 560], [250, 660], [100, 640], [110, 540], [100, 400], [133, 210]] },
}

/** Points along a smooth curve, evenly spaced: [x, y] at 0…1. */
function curve(pts) {
  const out = [], p = (i) => pts[Math.max(0, Math.min(pts.length - 1, i))]
  for (let i = 0; i < pts.length - 1; i++) for (let k = 0; k < 24; k++) {
    const t = k / 24, [a, b, c, d] = [p(i - 1), p(i), p(i + 1), p(i + 2)]
    out.push([0, 1].map((j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3)))
  }
  out.push(pts.at(-1))
  const sum = [0]
  for (let i = 1; i < out.length; i++) sum.push(sum[i - 1] + Math.hypot(out[i][0] - out[i - 1][0], out[i][1] - out[i - 1][1]))
  const at = (u) => { const s = u * sum.at(-1); let i = sum.findIndex((v) => v >= s); if (i < 1) i = 1; const f = (s - sum[i - 1]) / (sum[i] - sum[i - 1] || 1); return [0, 1].map((j) => out[i - 1][j] + (out[i][j] - out[i - 1][j]) * f) }
  at.length_ = sum.at(-1)
  return at
}

export async function hero(lang, m) {
  const L = LAYOUT[m ? 'phone' : 'desktop'], s = T[lang], zh = lang === 'zh'
  const css = new Map()
  /** A looping animation; stops are [second, declarations]. Returns its class. */
  const anim = (stops, { ease = 'linear', dur = LOOP, delay = 0, more = '' } = {}) => {
    const list = stops.map(([t, d]) => [Math.max(0, Math.min(100, (t / dur) * 100)), d]).sort((a, b) => a[0] - b[0])
    if (list[0][0] > 0) list.unshift([0, list[0][1]])
    if (list.at(-1)[0] < 100) list.push([100, list.at(-1)[1]])
    const key = `${list.map(([p, d]) => `${Math.round(p * 100) / 100}%{${d}}`).join('')}|${ease}|${dur}|${delay}|${more}`
    if (!css.has(key)) css.set(key, `a${css.size.toString(36)}`)
    return css.get(key)
  }
  const styles = () => [...css].map(([key, c]) => { const [frames, ease, dur, delay, more] = key.split('|'); return `@keyframes ${c}{${frames}}.${c}{animation:${c} ${dur}s ${ease} ${delay}s infinite;${more}}` }).join('')
  /** Shown only between `on` and `off`; ranges that wrap past the end of the loop are fine. */
  const during = (on, off, body, fade = 0.16) => {
    const wraps = on > off
    const cls = anim(wraps ? [[0, 'opacity:1'], [off, 'opacity:1'], [off + fade, 'opacity:0'], [on, 'opacity:0'], [on + fade, 'opacity:1']] : [[0, 'opacity:0'], [on, 'opacity:0'], [on + fade, 'opacity:1'], [off, 'opacity:1'], [off + fade, 'opacity:0']])
    return `<g class="${cls}"${wraps ? '' : ' opacity="0"'}>${body}</g>`
  }
  /** Frames stacked in a column behind a window; steps are [second, frame]. */
  const strip = (frames, lineH, steps) => `<g class="${anim(steps.map(([t, i]) => [t, `transform:translateY(${n1(-i * lineH)}px)`]), { ease: 'step-end' })}">${frames.map((f, i) => `<g transform="translate(0 ${n1(i * lineH)})">${f}</g>`).join('')}</g>`

  const run = curve(L.run), drag = curve(L.drag)
  const near = (path, [x, y, w, h], from, to) => { let best = [1e9, 0]; for (let u = 0.04; u <= 1; u += 0.01) { const [a, b] = path(u); const d = Math.hypot(a - x - w / 2, b - y - h / 2); if (d < best[0]) best = [d, u] } return from + best[1] * (to - from) }
  const HOP = LEAP + 0.35
  let ids = 0
  /** A card with a day face and a night face that flips when the lion comes by. */
  const card = (name, draw, { fill = CARD, dusk = fill, r = m ? 13 : 17, on, off } = {}) => {
    const box = L[name]
    if (!box) return ''
    const [x, y, w, h] = box
    on ??= near(run, box, HOP, HOME); off ??= near(drag, box, ROPE + 0.2, BACK)
    const pop = anim([[0, 'transform:none'], ...[on, off].flatMap((t) => [[t - 0.12, 'transform:none'], [t, 'transform:scale(.94)'], [t + 0.16, 'transform:scale(1.035)'], [t + 0.34, 'transform:none']])])
    const id = `c${ids++}`, rect = (f) => `<rect width="${w}" height="${h}" rx="${r}" fill="${f}"/>`
    const { base = '', day = '', night = '' } = draw(w, h, on, off)
    return `<g transform="translate(${n1(x + w / 2)} ${n1(y + h / 2)})"><g class="${pop}"><g transform="translate(${n1(-w / 2)} ${n1(-h / 2)})"><clipPath id="${id}">${rect('#000')}</clipPath><g clip-path="url(#${id})">${rect(fill)}${dusk === fill ? '' : during(on, off, rect(dusk))}${during(off, on, day)}${during(on, off, night)}${base}</g></g></g></g>`
  }
  const label = (x, y, str, o = {}) => text(x, y, str, { size: m ? 13 : 15, ...o })
  const pill = (x, y, w, h, fill) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}"/>`
  const pad = m ? 10 : 14, top = m ? 21 : 27

  // ---- split-flap board ----
  const board = card('board', (w, h) => {
    const cells = (str2, x0, y0, cw, ch, size, fill, gap, more = '') => {
      const [a, b] = str2.map((v) => [...v]), pool = zh && size > 30 ? [...'電碼獅光程夜星風'] : [...'KXR7NA4ZB']
      return a.map((ch0, i) => {
        const x = x0 + i * (cw + gap), id = `f${ids++}`, spin = (k) => pool[(i * 3 + k * 5) % pool.length]
        const draw = (c) => (/[\s　]/.test(c) ? '' : text(cw / 2, ch / 2 + size * 0.36, c, { size, fill, a: 'middle' }))
        const t = HOP + 0.05 + i * 0.045, t2 = ROPE + 0.1 + i * 0.045
        const frames = [ch0, spin(1), spin(2), spin(3), b[i]].map(draw)
        return `<g transform="translate(${n1(x)} ${y0})"><rect width="${n1(cw)}" height="${ch}" rx="4" fill="#37323f"/><clipPath id="${id}"><rect width="${n1(cw)}" height="${ch}"/></clipPath><g clip-path="url(#${id})">${strip(frames, ch, [[0, 0], [t, 1], [t + 0.1, 2], [t + 0.2, 3], [t + 0.3, 4], [t2, 3], [t2 + 0.1, 2], [t2 + 0.2, 1], [t2 + 0.3, 0]])}</g><path d="M0 ${ch / 2}H${n1(cw)}" stroke="${DARK}" stroke-width="1.6"/></g>`
      }).join('')
    }
    const p = m ? 10 : 12, cw = (w - 2 * p - 7 * 5) / 8, big = h * 0.52, sm = h - big - 2 * p - 7
    const c2 = (w - 2 * p - 13 * 4) / 14
    const time = (y0) => [...'17:59'].map((_, i) => {
      const id = `f${ids++}`, seq = ['17:59', '18:00', '21:30', '00:15', '02:40', '09:00', '13:20'].map((v) => text(c2 / 2, sm / 2 + 6.5, v[i], { size: 18, fill: GOLD, a: 'middle' }))
      return `<g transform="translate(${n1(p + i * (c2 + 4))} ${n1(y0)})"><rect width="${n1(c2)}" height="${n1(sm)}" rx="3" fill="#37323f"/><clipPath id="${id}"><rect width="${n1(c2)}" height="${n1(sm)}"/></clipPath><g clip-path="url(#${id})">${strip(seq, Math.ceil(sm), [[0, 0], [LEAP - 0.2, 1], [9.4, 2], [10.8, 3], [12, 4], [ALARM, 5], [14.6, 6], [15.5, 0]])}</g><path d="M0 ${n1(sm / 2)}H${n1(c2)}" stroke="${DARK}" stroke-width="1.4"/></g>`
    }).join('')
    const y2 = p + big + 7
    return { base: cells(s.top, p, p, cw, n1(big), zh ? 34 : 38, '#fff', 5) + time(y2) + cells(s.status, p + 6 * (c2 + 4), n1(y2), c2, n1(sm), 18, zh ? '#fff' : ORANGE, 4) }
  }, { fill: DARK, on: HOP, off: ROPE })

  // ---- the desk ----
  const typing = [anim([[0, 'transform:none'], [0.12, 'transform:translateY(-5px)'], [0.24, 'transform:none']], { dur: 0.24 }), anim([[0, 'transform:translateY(-5px)'], [0.12, 'transform:none'], [0.24, 'transform:translateY(-5px)']], { dur: 0.24 })]
  const slow = [anim([[0, 'transform:none'], [0.6, 'transform:translateY(-3px)'], [1.2, 'transform:none']], { dur: 1.2 }), anim([[0, 'transform:none'], [0.8, 'transform:translateY(-3px)'], [1.6, 'transform:none']], { dur: 1.6 })]
  const nod = anim([[0, 'transform:none'], [0.4, 'transform:translateY(4px) rotate(2deg)'], [0.8, 'transform:none']], { dur: 0.8, ease: 'ease-in-out' })
  const sink = anim([[0, 'transform:none'], [1.6, 'transform:translateY(5px)'], [3.2, 'transform:none']], { dur: 3.2, ease: 'ease-in-out' })
  const O = `stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"`
  const scene = card('scene', (w, h, on, off) => {
    const k = h / 268, dx = (w / k - 400) / 2
    const windowBox = (sky, inside) => `<g transform="translate(${n1(278 + Math.min(0, dx))} 34)"><rect width="100" height="92" rx="7" fill="${sky}" ${O}/><g>${inside}</g><rect width="100" height="92" rx="7" fill="none" stroke="#fff" stroke-width="8"/><rect x="-4" y="-4" width="108" height="100" rx="10" fill="none" ${O}/><path d="M50 4V88" stroke="#fff" stroke-width="6"/></g>`
    const city = (c) => `<path d="M4 88V62H16V50H28V66H40V40L45 32L46 14L47 32L52 40V60H64V52H78V70H96V88z" fill="${c}"/>`
    const shelf = (c) => `<g transform="translate(${n1(26 - Math.min(0, dx))} 92)">${[[0, 34, ORANGE], [13, 42, BLUE], [26, 30, GOLD], [39, 38, c]].map(([x, hh, f]) => `<rect x="${x}" y="${-hh}" width="13" height="${hh}" rx="2" fill="${f}" ${O}/>`).join('')}<rect x="-10" y="0" width="92" height="8" rx="3" fill="#fff" ${O}/></g>`
    const laptop = (lid, mark) => `<g transform="translate(200 0)"><path d="M-62 242L-56 186Q-55 178-47 178H47Q55 178 56 186L62 242z" fill="${lid}" ${O}/><rect x="-74" y="238" width="148" height="10" rx="5" fill="#d9dce4" ${O}/>${mark}</g>`
    const pawMark = (c) => `<g transform="translate(0 214)" fill="${c}"><ellipse cy="5" rx="9" ry="7"/><circle cx="-10" cy="-5" r="4"/><circle cx="-3.500" cy="-10" r="4"/><circle cx="4" cy="-10" r="4"/><circle cx="10.500" cy="-5" r="4"/></g>`
    const table = (c, d) => `<rect x="-60" y="242" width="520" height="40" fill="${c}"/><path d="M-60 242H460" ${O}/><rect x="-60" y="258" width="520" height="20" fill="${d}"/>`
    const steam = [0, 1].map((i) => `<path class="${anim([[0, 'opacity:0;transform:translateY(6px)'], [0.9, 'opacity:.9;transform:none'], [1.8, 'opacity:0;transform:translateY(-8px)']], { dur: 1.8, delay: -i * 0.9 })}" d="M${72 + i * 14} 200Q${66 + i * 14} 192 ${72 + i * 14} 185T${72 + i * 14} 171" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`).join('')
    const mug = `<path d="M98 214Q114 214 114 226T96 236" fill="none" stroke="${INK}" stroke-width="4"/><path d="M60 208H98L95 242H63z" fill="#fff" ${O}/><path d="M61.500 219H97L96 231H62.500z" fill="${ORANGE}"/>${steam}`
    const boba = `<g transform="translate(82 242)"><path d="M6-60L14-84" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="M6-60L14-84" stroke="${PINK}" stroke-width="5" stroke-linecap="round"/><path d="M-20-52H22L17 0H-15z" fill="#e8b98a" ${O}/><path d="M-19-38L-15 0H17L21-38z" fill="#c98b56"/>${[[-9, -6], [0, -5], [9, -6], [-5, -13], [5, -13]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="${INK}"/>`).join('')}<path d="M-20-52H22L17 0H-15z" fill="none" ${O}/><rect x="-24" y="-60" width="50" height="9" rx="4" fill="#fff" ${O}/></g>`
    const papers = `<g transform="translate(330 242)">${[0, 1, 2, 3, 4].map((i) => `<rect x="${-34 + (i % 2) * 5}" y="${-10 - i * 9}" width="64" height="9" rx="2" fill="#fff" ${O}/>`).join('')}<g transform="translate(-4 -72) rotate(-6)"><rect x="-19" y="-15" width="40" height="30" rx="3" fill="${GOLD}" ${O}/>${text(1, 7, s.sticky.join(''), { size: 17, a: 'middle', fit: 32 })}</g></g>`
    const gamepad = `<g transform="translate(330 226)"><path d="M-34 14C-38-14-26-20-14-18H14C26-20 38-14 34 14C30 22 22 16 16 6H-16C-22 16-30 22-34 14z" fill="${BLUE}" ${O}/><path d="M-20-10V2M-26-4H-14" stroke="#fff" stroke-width="4.500" stroke-linecap="round"/><circle cx="16" cy="-8" r="3.600" fill="${GOLD}"/><circle cx="24" cy="-1" r="3.600" fill="${ORANGE}"/></g>`
    const floaty = [['</>', 96, 0], ['{ }', 304, 1.1], ['3D', 118, 2.1], ['♥', 288, 2.8]].map(([str2, x, d]) => `<g transform="translate(${x} 160)"><g opacity="0" class="fl ${anim([[0, 'opacity:0;transform:translateY(14px) scale(.7)'], [0.6, 'opacity:1;transform:none'], [2.4, 'opacity:1;transform:translateY(-34px)'], [3.2, 'opacity:0;transform:translateY(-48px)']], { dur: 3.6, delay: -d })}">${str2 === '♥' ? `<path d="M0 8C-18-4-10-18 0-8C10-18 18-4 0 8z" fill="${PINK}"/>` : text(0, 0, str2, { size: 20, fill: GOLD, a: 'middle' })}</g></g>`).join('')
    const bulbs = `<path d="M-60 6Q40 40 130 12T280 14T460 6" fill="none" stroke="#15143a" stroke-width="3"/>${[[-10, 20], [40, 27], [92, 21], [146, 11], [196, 17], [240, 18]].map(([x, y], i) => `<circle class="${anim([[0, 'opacity:1'], [0.7, 'opacity:.35'], [1.4, 'opacity:1']], { dur: 1.4, delay: -i * 0.23 })}" cx="${x}" cy="${y + 6}" r="6" fill="${[GOLD, PINK, BLUE][i % 3]}"/>`).join('')}`
    const starry = [[18, 22], [32, 44], [70, 20], [86, 52], [22, 66], [64, 44]].map(([x, y], i) => `<circle class="${anim([[0, 'opacity:1'], [0.8, 'opacity:.2'], [1.6, 'opacity:1']], { dur: 1.6, delay: -i * 0.4 })}" cx="${x}" cy="${y}" r="2" fill="#fff"/>`).join('')
    const sticker = (cls, x, y, body) => `<g transform="translate(${x} ${y})"><g class="${cls}">${body}</g></g>`
    const zoom = (b) => `<g transform="scale(${n1(k * 100) / 100}) translate(${n1(dx)} 0)">${b}</g>`
    const lionDay = during(BACK, LEAP, `<g transform="translate(200 146)">${desk('tired', { nod: sink })}</g>`, 0.05)
    const lionNight = during(LEAP, ROPE, `<g transform="translate(200 146)">${desk('joy', { nod, phones: true })}</g>`, 0.05)
    const chip = (str2, f) => { const cw = width(str2, m ? 12 : 15) + (m ? 18 : 24), ch = m ? 23 : 28; return `<g transform="translate(${m ? 8 : 12} ${m ? 8 : 12})">${pill(0, 0, n1(cw), ch, f)}${text(cw / 2, ch / 2 + (m ? 4.4 : 5.4), str2, { size: m ? 12 : 15, a: 'middle' })}</g>` }
    const chair = `<path d="M150 242V160Q150 132 178 132H222Q250 132 250 160V242z" fill="#5b6377" ${O}/><path d="M164 160Q164 146 178 146H222Q236 146 236 160V178H164z" fill="#78819a"/>`
    return {
      day: zoom(`<rect x="-60" width="520" height="268" fill="#cfe7fb"/><rect x="-60" y="150" width="520" height="100" fill="#bcdcf6"/>${windowBox('#8fd0fa', `<circle cx="76" cy="26" r="12" fill="${GOLD}"/><path d="M8 34Q14 22 24 28Q34 22 38 34z" fill="#fff"/>${city('#5f9fd0')}`)}${shelf('#fff')}${chair}${lionDay}${table('#f4f6fa', '#dfe5ee')}${mug}${papers}${laptop('#c9ced9', pawMark('#8d94a6'))}${during(BACK, LEAP, sticker(slow[0], 132, 236, paws(0, 0)) + sticker(slow[1], 268, 236, paws(0, 0)), 0.05)}`) + chip(s.scene[0], '#fff'),
      night: zoom(`<rect x="-60" width="520" height="268" fill="${NIGHT}"/><circle cx="200" cy="170" r="150" fill="#403d86"/><circle cx="200" cy="180" r="104" fill="#5a4fa8"/>${windowBox('#15143a', `${starry}<path d="M78 14A15 15 0 1 0 90 38A17 17 0 0 1 78 14z" fill="${GOLD}"/>${city('#3a3880')}<path d="M20 58h3v3h-3zM45 48h3v3h-3zM68 58h3v3h-3zM86 76h3v3h-3zM32 72h3v3h-3zM56 66h3v3h-3z" fill="${GOLD}"/>`)}${shelf(PINK)}${bulbs}${floaty}${chair}${lionNight}${table('#6a57b8', '#54449c')}${boba}${gamepad}${laptop(GOLD, pawMark('#b26a08'))}${during(LEAP, ROPE, sticker(typing[0], 132, 236, paws(0, 0)) + sticker(typing[1], 268, 236, paws(0, 0)), 0.05)}`) + chip(s.scene[1], GOLD),
    }
  }, { fill: '#cfe7fb', on: HOME - 0.12, off: BACK - 0.3 })

  // ---- small cards ----
  const battery = card('battery', (w, h, on, off) => {
    const y = m ? 34 : 42, bh = m ? 22 : 28, bw = w - 2 * pad - 8, vals = [3, 21, 46, 74, 100], size = m ? 17 : 24
    const steps = [[0, 0], ...[1, 2, 3, 4].map((i) => [on + i * 0.13, i]), ...[3, 2, 1, 0].map((i, k) => [off + k * 0.13, i])]
    const id = `f${ids++}`
    const fill = anim([[0, 'transform:scaleX(.09)'], [on, 'transform:scaleX(.09)'], [on + 0.6, 'transform:scaleX(1)'], [off, 'transform:scaleX(1)'], [off + 0.6, 'transform:scaleX(.09)']])
    const blink = anim([[0, 'opacity:1'], [0.5, 'opacity:.35'], [1, 'opacity:1']], { dur: 1 })
    const bar = (c, cls = '') => `<g class="${cls}"><g transform="translate(${pad + 4} ${y + 4})"><g class="${fill}"><rect width="${bw - 8}" height="${bh - 8}" rx="6" fill="${c}" transform="scale(1)"/></g></g></g>`
    const shell = `<rect x="${pad}" y="${y}" width="${bw}" height="${bh}" rx="9" fill="#fff" stroke="${INK}" stroke-width="3"/><rect x="${pad + bw + 2}" y="${y + bh * 0.3}" width="5" height="${bh * 0.4}" rx="2" fill="${INK}"/>`
    return { day: shell + bar('#ef4a4a', blink), night: shell + bar(GREEN) + `<path d="M${w / 2 + 2} ${y + 3}l-9 ${bh / 2}h7l-3 ${bh / 2 - 5}l11-${bh / 2 + 1}h-7l3-${bh / 2 - 6}z" fill="#fff"/>`, base: label(pad, top, s.battery, { fit: w - 2 * pad - size * 2.75 }) + `<clipPath id="${id}"><rect x="0" y="0" width="${w}" height="${top + 6}"/></clipPath><g clip-path="url(#${id})">${strip(vals.map((v) => text(w - pad, top + 1, `${v}%`, { size, a: 'end', fill: v < 10 ? '#ef4a4a' : INK })), 40, steps)}</g>` }
  })
  const ui = card('ui', (w, h, on, off) => {
    const vals = [0, 9, 27, 52, 81, 112, 140, 163, 179, COMPONENTS], size = m ? 48 : 76, id = `f${ids++}`, base = m ? 82 : 100
    const steps = [[0, 0], ...vals.slice(1).map((_, i) => [on + (i + 1) * 0.09, i + 1]), ...[6, 3, 0].map((v, i) => [off + i * 0.1, v])]
    const blocks = [[0, 0, GOLD], [1, 0, '#fff'], [2, 0, BLUE], [1, 1, PINK], [2, 1, GOLD], [2, 2, '#fff']]
    const block = m ? '' : blocks.map(([i, j, f], k) => { const t = on + 0.15 + k * 0.1; return `<g transform="translate(${w - 76 + i * 21} ${22 + j * 21})"><g opacity="0" class="${anim([[0, 'opacity:0;transform:translateY(-40px)'], [t, 'opacity:0;transform:translateY(-40px)'], [t + 0.2, 'opacity:1;transform:none'], [off, 'opacity:1;transform:none'], [off + 0.2, 'opacity:0;transform:translateY(-40px)']])}"><rect width="18" height="18" rx="5" fill="${f}" stroke="${INK}" stroke-width="3"/></g></g>` }).join('')
    return { base: label(pad, top, s.ui, { fill: '#fff' }) + `<clipPath id="${id}"><rect y="${base - size * 0.82}" width="${w}" height="${size}"/></clipPath><g clip-path="url(#${id})">${strip(vals.map((v) => text(pad - 2, base, v, { size, fill: '#fff' })), size * 1.3, steps)}</g>` + text(pad, h - (m ? 14 : 13), s.unit, { size: m ? 14 : 16, fill: '#fff' }) + block }
  }, { fill: ORANGE })
  const chat = card('chat', (w, h, on) => {
    const y0 = m ? 32 : 42, bh = m ? 34 : 42, gap = m ? 6 : 7
    const row = (str2, i, icon, extra) => { const y = y0 + i * (bh + gap); return `<g transform="translate(0 ${y})"><g ${extra}>${pill(pad - 4, 0, w - 2 * pad + 8, bh, '#fff')}<g transform="translate(${pad + bh / 2 - 4} ${bh / 2}) scale(${m ? 0.82 : 1})">${icon}</g>${text(pad + bh + 2, bh / 2 + 5, str2, { size: m ? 13 : 14.5, fit: w - 2 * pad - bh - 8 })}</g></g>` }
    const pm = `<circle r="14" fill="#ffd9b8" stroke="${INK}" stroke-width="3"/><path d="M-13-4Q-8-16 6-13Q14-10 13-3Q4-8-13-4z" fill="${INK}"/><circle cx="-5" cy="1" r="1.800"/><circle cx="5" cy="1" r="1.800"/><path d="M-5 8Q0 4 5 8" fill="none" stroke="${INK}" stroke-width="2.400"/>`
    const star = `<circle r="14" fill="${INK}"/><path d="M0-9L2.600-3L9-2.500L4 1.700L5.600 8L0 4.500L-5.600 8L-4 1.700L-9-2.500L-2.600-3z" fill="${GOLD}"/>`
    const heart = `<circle r="14" fill="${PINK}"/><path d="M0 8C-16-3-8-14 0-5C8-14 16-3 0 8z" fill="#fff"/>`
    const badge = (n, f) => pill(w - pad - (m ? 34 : 38), top - (m ? 14 : 16), m ? 34 : 38, m ? 19 : 21, f) + text(w - pad - (m ? 17 : 19), top + (m ? 0.5 : 0), n, { size: 12.5, fill: '#fff', a: 'middle' })
    const inn = (i) => `class="${anim([[0, 'transform:translateX(30px);opacity:0'], [on + 0.2 + i * 0.5, 'transform:translateX(30px);opacity:0'], [on + 0.45 + i * 0.5, 'transform:none;opacity:1']])}"`
    const shake = `class="${anim([[0, 'transform:none'], [0.1, 'transform:translateX(3px)'], [0.2, 'transform:translateX(-3px)'], [0.3, 'transform:none'], [2, 'transform:none']], { dur: 2 })}"`
    return { base: label(pad, top, s.chat), day: badge('99+', '#ef4a4a') + s.day.map((v, i) => row(v, i, pm, i ? shake : '')).join(''), night: badge('2', GREEN) + s.night.map((v, i) => row(v, i, i ? heart : star, inn(i))).join('') }
  })
  const clock = card('clock', (w, h) => {
    const r = m ? 35 : 37, cx = w / 2, cy = m ? 48 : 54
    const ticks = Array.from({ length: 12 }, (_, i) => `<path d="M0-${r - 5}V-${r - (i % 3 ? 8 : 11)}" transform="rotate(${i * 30})" stroke="${INK}" stroke-width="${i % 3 ? 2 : 3.4}" stroke-linecap="round"/>`).join('')
    // Whole day in one loop, so both hands end where they began.
    const hours = [[0, 17.97], [LEAP - 0.2, 18], [HOME, 20], [ALARM - 0.2, 27], [ALARM + 0.3, 33], [15.4, 41.9], [16, 41.97]]
    const hand = (per, a, len, sw, c) => `<g class="${anim(hours.map(([t, v]) => [t, `transform:rotate(${n1(v * per)}deg)`]))}" transform="rotate(${a})"><path d="M0 4V-${len}" stroke="${c}" stroke-width="${sw}" stroke-linecap="round"/></g>`
    const ring = anim([[0, 'transform:none'], [ALARM, 'transform:none'], ...[1, 2, 3, 4, 5, 6, 7].map((i) => [ALARM + i * 0.08, `transform:rotate(${i % 2 ? 9 : -9}deg)`]), [ALARM + 0.65, 'transform:none']])
    const y = h - (m ? 13 : 13)
    return { base: `<g transform="translate(${cx} ${cy})"><g class="${ring}"><circle r="${r}" fill="#fff" stroke="${INK}" stroke-width="4"/>${ticks}${hand(30, 179, r * 0.5, 5, INK)}${hand(360, 349, r * 0.72, 4, INK)}<circle r="4" fill="${ORANGE}"/></g></g>`, day: text(cx, y, s.clock[0], { size: 14, a: 'middle', fit: w - 12 }), night: text(cx, y, s.clock[1], { size: 14, a: 'middle', fill: GREEN, fit: w - 12 }) }
  })
  const mode = card('mode', (w, h, on, off) => {
    const tw = m ? 62 : 74, th = m ? 34 : 40, x = (w - tw) / 2, y = m ? 16 : 26, go = tw - th
    const slide = anim([[0, 'transform:none'], [on, 'transform:none'], [on + 0.25, `transform:translateX(${go}px)`], [off, `transform:translateX(${go}px)`], [off + 0.25, 'transform:none']], { ease: 'ease-in-out' })
    const face = (b) => `<g transform="translate(${x + th / 2} ${y + th / 2})"><g class="${slide}"><circle r="${th / 2 - 4}" fill="#fff" stroke="${INK}" stroke-width="3"/>${b}</g></g>`
    const c = (str2, f) => text(w / 2, h - (m ? 16 : 26), str2, { size: m ? 13 : 14.5, a: 'middle', fill: f, fit: w - 12 })
    return { day: pill(x, y, tw, th, '#c3c7d2') + face(`<rect x="-7" y="-4" width="14" height="10" rx="2" fill="#6d7488"/><path d="M-3-4V-8H3V-4" fill="none" stroke="#6d7488" stroke-width="2.400"/>`) + c(s.mode[0], '#6d7488'), night: pill(x, y, tw, th, GREEN) + face(`<path d="M3-9L-6 2H0L-3 9L6-2H0z" fill="${ORANGE}"/>`) + c(s.mode[1], INK) }
  })
  const term = card('term', (w, h, on) => {
    const size = m ? 11.5 : 13.5, lh = m ? 18 : 24, y0 = m ? 40 : 56
    const lines = (l) => l.map(([str2, f], i) => text(pad, y0 + i * lh, str2, { size, fill: f, w: 7, fit: w - 2 * pad }))
    const dots = ['#ff5f57', '#febc2e', '#28c840'].map((f, i) => `<circle cx="${pad + 4 + i * 14}" cy="${m ? 16 : 20}" r="4.500" fill="${f}"/>`).join('')
    const night = lines([['$ npm run dev', '#fff'], [`ready in ${COMPONENTS} ms`, '#7ee2a8'], ['shipped!', GOLD]])
    const caret = `<rect class="${anim([[0, 'opacity:1'], [0.5, 'opacity:0'], [1, 'opacity:0']], { dur: 1, ease: 'step-end' })}" x="${pad + (m ? 58 : 68)}" y="${y0 + 2 * lh - size + 1}" width="${size * 0.55}" height="${size + 1}" fill="#fff"/>`
    return { base: dots, day: lines([['$ dotnet build', '#fff'], ['128 warnings', '#ffb37a'], ['waiting for VPN…', GREY]]).join(''), night: night.map((v, i) => `<g class="${anim([[0, 'opacity:0'], [on + 0.2 + i * 0.5, 'opacity:0'], [on + 0.25 + i * 0.5, 'opacity:1']])}">${v}</g>`).join('') + during(on + 1.4, ALARM, caret) }
  }, { fill: DARK })
  const todo = card('todo', (w, h, on, off) => {
    const y0 = m ? 32 : 40, lh = (h - y0 - (m ? 6 : 8)) / 4, tick = (i) => Math.max(on + 0.5, HOME + 0.6) + i * 0.85
    const rows = (l, end) => l.map((v, i) => `<g transform="translate(0 ${n1(y0 + i * lh)})"><rect x="${pad - 5}" width="${w - 2 * pad + 10}" height="${n1(lh - 5)}" rx="10" fill="#fff"/>${text(pad + 5, lh / 2 + 2.6, v, { size: m ? 13 : 15.5, fit: w - 2 * pad - 34 })}${end(i, w - pad - 10, n1(lh / 2 - 2.5))}</g>`).join('')
    const r = m ? 7.5 : 9
    const spin = anim([[0, 'transform:none'], [1.4, 'transform:rotate(360deg)']], { dur: 1.4 })
    return {
      day: label(pad, top, s.todo[0]) + pill(w - pad - 38, top - 15, 38, 21, '#fff') + text(w - pad - 19, top, '0/4', { size: 12.5, a: 'middle' }) + rows(s.dayList, (i, x, y) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="none" stroke="#dfe2ea" stroke-width="3.500"/><g class="${spin}"><path d="M0-${r}A${r} ${r} 0 0 1 ${r} 0" fill="none" stroke="${BLUE}" stroke-width="3.500" stroke-linecap="round"/></g></g>`),
      night: label(pad, top, s.todo[1]) + pill(w - pad - 38, top - 15, 38, 21, GOLD) + [0, 1, 2, 3, 4].map((i) => during(i ? tick(i - 1) : on, i < 4 ? tick(i) : off, text(w - pad - 19, top, `${i}/4`, { size: 12.5, a: 'middle' }), 0.02)).join('') + rows(s.nightList, (i, x, y) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="none" stroke="#dfe2ea" stroke-width="3.500"/><g opacity="0" class="${anim([[0, 'opacity:0;transform:scale(.2)'], [tick(i), 'opacity:0;transform:scale(.2)'], [tick(i) + 0.15, 'opacity:1;transform:scale(1.3)'], [tick(i) + 0.28, 'opacity:1;transform:none']])}"><circle r="${r + 1.5}" fill="${ORANGE}"/><path d="M-4 0L-1 3.500L4.500-3" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g></g>`),
    }
  })
  const pics = await Promise.all(['island', 'neon-taipei', 'fuji'].map(async (f) => (await sharp(join(shots, `${f}.webp`)).resize(m ? 230 : 260, m ? 150 : 170, { fit: 'cover' }).webp({ quality: 74 }).toBuffer()).toString('base64')))
  const photo = card('photo', (w, h, on, off) => {
    const k = m ? 0.72 : 1, cx = w / 2, slot = m ? 94 : 130, id = `f${ids++}`, pw = m ? 100 : 128, ph = m ? 56 : 84
    const t0 = Math.max(on + 0.3, HOME + 0.3), each = (ALARM - t0) / 3
    const prints = pics.map((b, i) => {
      const a = t0 + i * each, z = i < 2 ? a + each : off
      const cls = anim([[0, 'transform:translateY(-120px)'], [a, 'transform:translateY(-120px)'], [a + 0.7, 'transform:none'], [z - 0.12, 'transform:none'], [z + 0.12, `transform:translateY(${h}px) rotate(8deg)`], [z + 0.13, 'transform:translateY(-120px)']], { ease: 'ease-out' })
      return `<g transform="translate(${cx} ${slot})"><g class="${cls}" transform="translate(0 -160)"><rect x="${-pw / 2 - 6}" y="-14" width="${pw + 12}" height="${ph + (m ? 20 : 27) + 8}" rx="4" fill="#fff" stroke="${INK}" stroke-width="3"/><image href="data:image/webp;base64,${b}" x="${-pw / 2}" y="0" width="${pw}" height="${ph}" preserveAspectRatio="xMidYMid slice"/>${text(0, ph + (m ? 11 : 16), s.names[i], { size: m ? 10.5 : 13, a: 'middle', fit: pw })}</g></g>`
    }).join('')
    const flash = anim([[0, 'opacity:0'], ...[0, 1, 2].flatMap((i) => [[t0 + i * each - 0.2, 'opacity:0'], [t0 + i * each - 0.1, 'opacity:1'], [t0 + i * each + 0.15, 'opacity:0']])])
    const cam = `<g transform="translate(${cx} ${m ? 64 : 88}) scale(${k})"><g opacity="0" class="${flash}"><circle cx="44" cy="-34" r="26" fill="#fff3b0"/></g><rect x="-74" y="-40" width="148" height="84" rx="18" fill="#fff" ${O}/><path d="M-72 4V26Q-72 42-56 42H56Q72 42 72 26V4z" fill="${ORANGE}"/><rect x="-74" y="-40" width="148" height="84" rx="18" fill="none" ${O}/><rect x="-58" y="-52" width="26" height="14" rx="4" fill="${GOLD}" ${O}/><rect x="30" y="-32" width="30" height="18" rx="5" fill="#cfe7fb" ${O}/><circle r="29" fill="#4a4556" ${O}/><circle r="18" fill="${BLUE}" ${O}/><circle cx="-6" cy="-6" r="5" fill="#fff"/><rect x="-64" y="38" width="128" height="9" rx="4" fill="${INK}"/></g>`
    return { base: label(pad, top, s.photos) + `<clipPath id="${id}"><rect y="${slot}" width="${w}" height="${h - slot}"/></clipPath><g clip-path="url(#${id})">${prints}</g>` + cam }
  })
  const pawPrint = (f, sc = 1) => `<g fill="${f}" transform="scale(${sc})"><ellipse cy="4" rx="8" ry="6.500"/><circle cx="-9" cy="-4" r="3.600"/><circle cx="-3.200" cy="-9" r="3.800"/><circle cx="3.200" cy="-9" r="3.800"/><circle cx="9" cy="-4" r="3.600"/></g>`
  const commits = card('paws', (w, h, on, off) => {
    const heat = ['#ffe3a0', GOLD, '#ff9f3d', ORANGE]
    let out = ''
    for (let i = 0; i < 18; i++) {
      const x = 22 + (i % 6) * 22.4, y = 48 + Math.floor(i / 6) * 19, t = on + 0.2 + ((i * 7) % 18) * 0.12
      out += `<g transform="translate(${n1(x)} ${y})">${pawPrint('#d3d7e0', 0.72)}<g opacity="0" class="${anim([[0, 'opacity:0;transform:scale(.2)'], [t, 'opacity:0;transform:scale(.2)'], [t + 0.2, 'opacity:1;transform:none'], [off, 'opacity:1;transform:none'], [off + 0.2, 'opacity:0;transform:scale(.2)']])}">${pawPrint(heat[(i * 5) % 4], 0.72)}</g></g>`
    }
    return { base: label(pad, top, s.paws) + out }
  })
  const sky = card('sky', (w, h) => {
    const cx = w - (m ? 23 : 40), cy = m ? 46 : 46, z = m ? 0.6 : 1
    const rays = `<g class="${anim([[0, 'transform:none'], [12, 'transform:rotate(360deg)']], { dur: 12 })}">${Array.from({ length: 10 }, (_, i) => `<path d="M-6-22L0-34L6-22z" transform="rotate(${i * 36})" fill="${ORANGE}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`).join('')}</g>`
    const sun = `<g transform="translate(${cx} ${cy}) scale(${z})">${rays}<circle r="21" fill="${GOLD}" stroke="${INK}" stroke-width="3.500"/><circle cx="-7" cy="-2" r="2.400"/><circle cx="7" cy="-2" r="2.400"/><path d="M-6 6Q0 11 6 6" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/></g>`
    const moon = `<g transform="translate(${cx} ${cy}) scale(${z})"><g class="${anim([[0, 'transform:rotate(-6deg)'], [1.5, 'transform:rotate(8deg)'], [3, 'transform:rotate(-6deg)']], { dur: 3, ease: 'ease-in-out' })}"><path d="M8-26A27 27 0 1 0 26 14A24 24 0 0 1 8-26z" fill="${GOLD}" stroke="${INK}" stroke-width="3.500" stroke-linejoin="round"/></g></g><g fill="#fff">${[[0.56, 0.2], [0.93, 0.78], [0.5, 0.62]].map(([a, b], i) => `<circle class="${anim([[0, 'opacity:1'], [0.8, 'opacity:.2'], [1.6, 'opacity:1']], { dur: 1.6, delay: -i * 0.4 })}" cx="${n1(a * w)}" cy="${n1(b * h)}" r="2.200"/>`).join('')}</g>`
    const words = (deg, note, f) => text(pad, m ? 30 : 44, deg, { size: m ? 21 : 34, fill: f }) + text(pad, h - (m ? 24 : 32), s.city, { size: m ? 12 : 14.5, fill: f }) + text(pad, h - (m ? 9 : 13), note, { size: m ? 11 : 13, fill: f, w: 7, fit: w - 2 * pad })
    return { day: sun + words('29°', s.sky[0], INK), night: moon + words('23°', s.sky[1], '#fff') }
  }, { fill: '#9ad6fb', dusk: NIGHT })
  const idea = card('idea', (w, h) => {
    const bulb = (glass, on) => `<g transform="translate(${w - 62} 58)">${on ? `<g class="${anim([[0, 'transform:scale(.9)'], [0.5, 'transform:scale(1.1)'], [1, 'transform:scale(.9)']], { dur: 1, ease: 'ease-in-out' })}">${Array.from({ length: 9 }, (_, i) => `<path d="M0-40V-50" transform="translate(0 -8) rotate(${-112 + i * 28})" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`).join('')}</g>` : ''}<path d="M-13 22C-13 10-28 6-28-12A28 28 0 0 1 28-12C28 6 13 10 13 22z" fill="${glass}" ${O}/><path d="M-7 18V-4L0 2L7-4V18" fill="none" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M-13 22H13V34Q13 42 0 42Q-13 42-13 34z" fill="#c9ced9" ${O}/><path d="M-12 31H12" stroke="${INK}" stroke-width="3"/></g>`
    const say = (v) => text(pad, 74, v, { size: 30, fit: w - 140 })
    return { base: label(pad, top, s.idea), day: bulb('#fff') + say(s.ideas[0]) + `<rect x="${pad}" y="88" width="98" height="10" rx="5" fill="#ffffff88"/><rect x="${pad}" y="88" width="10" height="10" rx="5" fill="${INK}"/>`, night: bulb(GOLD, true) + say(s.ideas[1]) + `<rect x="${pad}" y="88" width="98" height="10" rx="5" fill="${INK}"/>` }
  }, { fill: '#c9cedb', dusk: PINK })
  const song = card('song', (w, h) => {
    const bars = Array.from({ length: 24 }, (_, i) => [pad + 50 + i * 6.3, 8 + ((i * 37) % 24)])
    const btn = (b, f) => `<circle cx="${pad + 18}" cy="70" r="18" fill="${f}" stroke="${INK}" stroke-width="3"/>${b}`
    return { base: label(pad, top, s.song), day: btn(`<path d="M${pad + 13} 62L${pad + 26} 70L${pad + 13} 78z" fill="#fff"/>`, GREY) + bars.map(([x]) => `<circle cx="${n1(x + 1.7)}" cy="70" r="1.700" fill="${GREY}"/>`).join(''), night: btn(`<path d="M${pad + 14} 63V77M${pad + 22} 63V77" stroke="#fff" stroke-width="4.500" stroke-linecap="round"/>`, ORANGE) + bars.map(([x, bh], i) => `<g transform="translate(${n1(x)} 70)"><rect class="${anim([[0, 'transform:scaleY(.35)'], [0.35, 'transform:scaleY(1.15)'], [0.7, 'transform:scaleY(.35)']], { dur: 0.7, delay: -((i * 13) % 7) / 10, ease: 'ease-in-out' })}" y="${-bh / 2}" width="3.600" height="${bh}" rx="1.800" fill="${INK}"/></g>`).join('') }
  })
  const nav = card('nav', (w, h, on, off) => {
    const p = m ? 4 : 6, cw = (w - 2 * p) / 3, go = anim([[0, 'transform:none'], [on, 'transform:none'], [on + 0.3, `transform:translateX(${n1(cw)}px)`], [off, `transform:translateX(${n1(cw)}px)`], [off + 0.3, 'transform:none']], { ease: 'ease-in-out' })
    const word = (i, f) => text(p + cw * (i + 0.5), h / 2 + 5.2, s.nav[i], { size: m ? 14 : 15, a: 'middle', fill: f })
    return { base: `<g class="${go}">${pill(p, p, n1(cw), h - 2 * p, GOLD)}</g>` + during(off, on, word(0, INK) + word(1, GREY)) + during(on, off, word(0, GREY) + word(1, INK)) + word(2, GREY) }
  }, { fill: DARK, r: m ? 18 : 26 })

  // ---- the run: trail, paw prints and the lion on top of everything ----
  const N = Math.round(run.length_ / (m ? 15 : 17)), when = (u) => HOP + u * (HOME - HOP)
  const fadeTrail = (t) => anim([[0, 'opacity:0'], [t, 'opacity:0'], [t + 0.06, 'opacity:1'], [t + 1.1, 'opacity:1'], [t + 1.6, 'opacity:0']])
  let trail = ''
  for (let i = 2; i < N - 1; i++) {
    const [x, y] = run(i / N), [x2, y2] = run((i + 0.55) / N), c = fadeTrail(when((i + 1) / N))
    trail += `<g class="${c}" opacity="0"><path d="M${n1(x)} ${n1(y)}L${n1(x2)} ${n1(y2)}" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M${n1(x)} ${n1(y)}L${n1(x2)} ${n1(y2)}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>${i % 5 === 0 ? `<g transform="translate(${n1(x)} ${n1(y)}) rotate(${n1((Math.atan2(y2 - y, x2 - x) * 180) / Math.PI + 90)})">${pawPrint('#fff', 1.15)}${pawPrint(ORANGE, 0.85)}</g>` : ''}</g>`
  }
  const steps = Math.round(run.length_ / 26), stops = []
  let face = 1
  for (let i = 0; i <= steps; i++) {
    const u = i / steps, [x, y] = run(u), [x2] = run(Math.min(1, u + 0.03)), [x1] = run(Math.max(0, u - 0.03)), dx = x2 - x1
    if (Math.abs(dx) > 9) { const f = Math.sign(dx); if (f !== face) { stops.push([when(u) - 0.05, `transform:translate(${n1(x)}px,${n1(y)}px) scale(${face},1)`]); face = f } }
    const grow = u < 0.06 ? 0.75 + u * 4 : u > 0.95 ? 1 - (u - 0.95) * 5 : 1
    stops.push([when(u), `transform:translate(${n1(x)}px,${n1(y)}px) scale(${n1(face * grow * 100) / 100},${n1(grow * 100) / 100})`])
  }
  stops.unshift([LEAP, `transform:translate(${L.run[0][0]}px,${L.run[0][1] - 10}px) scale(.8,.8)`])
  const gallop = [anim([[0, 'transform:rotate(42deg)'], [0.16, 'transform:rotate(-42deg)'], [0.32, 'transform:rotate(42deg)']], { dur: 0.32, ease: 'ease-in-out' }), anim([[0, 'transform:rotate(-42deg)'], [0.16, 'transform:rotate(42deg)'], [0.32, 'transform:rotate(-42deg)']], { dur: 0.32, ease: 'ease-in-out' }), anim([[0, 'transform:rotate(12deg)'], [0.16, 'transform:rotate(-14deg)'], [0.32, 'transform:rotate(12deg)']], { dur: 0.32, ease: 'ease-in-out' })]
  const bounce = anim([[0, 'transform:rotate(-3deg)'], [0.08, 'transform:translateY(-12px)'], [0.16, 'transform:rotate(3deg)'], [0.24, 'transform:translateY(-12px)'], [0.32, 'transform:rotate(-3deg)']], { dur: 0.32 })
  const runLion = during(LEAP, HOME, `<g class="${anim(stops)}"><g transform="scale(${L.lion})"><g class="${bounce}">${runner(...gallop)}</g></g></g>`, 0.05)
  const pull = []
  for (let i = 0; i <= 36; i++) { const u = i / 36, [x, y] = drag(u * u * (3 - 2 * u)); pull.push([ROPE + 0.35 + u * (BACK - ROPE - 0.35), `transform:translate(${n1(x)}px,${n1(y)}px)`]) }
  pull.unshift([ROPE, `transform:translate(${L.drag[0][0]}px,${L.drag[0][1]}px)`])
  const swing = anim([[0, 'transform:rotate(-13deg)'], [0.4, 'transform:rotate(13deg)'], [0.8, 'transform:rotate(-13deg)']], { dur: 0.8, ease: 'ease-in-out' })
  const kick = anim([[0, 'transform:rotate(-16deg)'], [0.15, 'transform:rotate(16deg)'], [0.3, 'transform:rotate(-16deg)']], { dur: 0.3, ease: 'ease-in-out' })
  const dragLion = during(ROPE, BACK, `<g class="${anim(pull)}"><g transform="scale(${L.lion})"><g transform="translate(0 -104)"><g class="${swing}"><g transform="translate(0 104)">${hanging(kick)}</g></g></g></g></g>`, 0.05)

  const aria = zh ? '碼力獅的動態儀表板：17:59 還在上班，18:00 一到就跳出格子跑過每張卡片，切換成自己的作品模式，隔天 09:00 又被拉回辦公桌。' : 'MaliLion\'s animated dashboard: at work until 17:59, then at 18:00 the lion runs across every card and switches it to side-project mode, until 09:00 pulls it back to the desk.'
  const wall = [board, scene, battery, ui, photo, idea, chat, clock, mode, term, song, nav, todo, commits, sky].join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${L.W} ${L.H}" width="${L.W}" height="${L.H}" role="img" aria-label="${aria}"><title>${aria}</title><style>${styles()}@media (prefers-reduced-motion:reduce){*{animation-play-state:paused!important}*:not(.fl){animation-delay:-12.7s!important}}</style>${wall}${trail}${runLion}${dragLion}</svg>\n`.replace(/(\d\.\d)00\b/g, '$1')
}
