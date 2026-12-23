// MaliLion as a vector sticker. The head is centred on 0,0 and about 170 wide.

export const INK = '#1f1a24'
const FUR = '#ffcb36', SHADE = '#f2a71b', MANE = '#b04c16', MANE2 = '#e88624', MANE3 = '#7c3010', HOOD = '#34303d', HOOD2 = '#4a4556'
const r1 = (n) => Math.round(n * 10) / 10
const P = (d, fill, w = 4, more = '') => `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${more}/>`
const E = (x, y, rx, ry, fill, w = 4, more = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}"${w ? ` stroke="${INK}" stroke-width="${w}"` : ''}${more}/>`
const flat = (d, fill) => `<path d="${d}" fill="${fill}"/>`
const line = (d, w = 3.5, c = INK) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`

/** A ring of locks, each swept to one side. */
function locks(rx, ry, n, reach, sweep, from = 0, to = 360) {
  const at = (deg, k) => { const a = (deg * Math.PI) / 180; return [r1(rx * k * Math.cos(a)), r1(6 + ry * k * Math.sin(a))] }
  const step = (to - from) / n
  let d = `M${at(from, 1)}`
  for (let i = 0; i < n; i++) {
    const a = from + i * step, long = reach * (i % 2 ? 0.8 : 1)
    d += `Q${at(a + step * 0.1, 1 + long * 0.75)} ${at(a + step * (0.5 + sweep), 1 + long)}Q${at(a + step * 0.85, 1 + long * 0.35)} ${at(a + step, 1)}`
  }
  return d + 'z'
}
const TUFT = 'M-34-40C-52-62-54-84-42-100C-41-88-35-80-28-76C-30-98-14-116 8-122C2-110 4-102 8-96C16-108 32-114 48-110C38-104 36-96 36-90C46-94 58-92 66-86C52-82 46-70 38-58C28-42 14-38 4-22C-4-36-18-34-34-40z'

const back = P(locks(66, 66, 17, 0.34, 0.25), MANE) + flat(locks(58, 58, 15, 0.26, 0.25), MANE2) + flat(locks(54, 54, 13, 0.14, 0.2), MANE3)
const ears = [-1, 1].map((s) => E(s * 48, -36, 18, 18, FUR) + E(s * 48, -34, 9.5, 9.5, '#8a3a12', 0)).join('')
const FACE = 'M-50 6C-52-26-30-40 0-40C30-40 52-26 50 6C49 36 28 54 0 54C-28 54-49 36-50 6z'
const face = P(FACE, FUR) + flat('M-46 18C-42 40-24 50 0 50C24 50 42 40 46 18C38 34 22 40 0 40C-22 40-38 34-46 18z', SHADE)
const tuft = P(TUFT, MANE) + flat('M-24-46C-34-60-24-88-2-106C-8-88-2-70-6-54C-10-48-16-44-24-46zM8-48C6-68 18-86 32-98C26-80 34-72 26-60C20-52 14-46 8-48z', MANE2)
const nose = (mouth) => E(0, 31, 25, 17, '#fff8ec', 0) + flat('M-11 17Q0 12 11 17Q12 24 0 29Q-12 24-11 17z', INK) + flat('M-6 18Q-1 16 3 17Q-2 20-6 20z', '#8b8494') + mouth
const smile = line('M0 28V33M-11 33Q-6 40 0 34Q6 40 11 33', 3)
const eye = (s) => E(s * 23, 3, 10.5, 13, '#fff', 3) + E(s * 22, 5, 7.6, 10, INK, 0) + E(s * 22 + 2.5, 0.5, 3, 3.6, '#fff', 0) + E(s * 22 - 2.5, 10, 2.4, 2.4, '#c98b1a', 0)
const cheeks = E(-37, 22, 7, 4.5, '#ff8f5c', 0, ' opacity=".6"') + E(37, 22, 7, 4.5, '#ff8f5c', 0, ' opacity=".6"')

const MOOD = {
  // 17:59, one minute to go.
  tired: [-1, 1].map((s) => E(s * 23, 5, 11, 11, '#fff', 3) + E(s * 22, 8, 5.5, 5.5, INK, 0) + flat(`M${s * 23 - 13} 6V-9H${s * 23 + 13}V6z`, FUR) + line(`M${s * 23 - 11.5} 5H${s * 23 + 11.5}`, 3.6) + line(`M${s * 23 - 8} 20Q${s * 23} 24 ${s * 23 + 8} 20`, 2.4, '#c97d12') + line(`M${s * 32}-13L${s * 15}-11`, 4, MANE3)).join('') + nose(line('M0 28V34M-9 37Q0 33 9 37', 3)),
  cool: eye(-1) + eye(1) + line('M-34-17Q-24-22-13-14', 4.5, MANE3) + line('M34-17Q24-22 13-14', 4.5, MANE3) + cheeks + nose(smile),
  joy: line('M-33 6Q-23-9-13 6', 4.6) + line('M33 6Q23-9 13 6', 4.6) + line('M-34-16Q-24-23-14-18', 4, MANE3) + line('M34-16Q24-23 14-18', 4, MANE3) + cheeks + nose(P('M-10 33Q0 36 10 33Q9 46 0 46Q-9 46-10 33z', '#c93a2e', 3) + flat('M-5 42Q0 38 5 42Q3 45 0 45Q-3 45-5 42z', '#ff9b8f')),
  sad: [-1, 1].map((s) => E(s * 23, 5, 12.5, 14, '#fff', 3) + E(s * 23, 7, 10, 11.5, INK, 0) + E(s * 23 + 3, 2, 4, 4.6, '#fff', 0) + E(s * 23 - 4, 12, 2.6, 2.6, '#fff', 0)).join('') + line('M-35-12Q-26-20-15-20', 4, MANE3) + line('M35-12Q26-20 15-20', 4, MANE3) + nose(line('M0 28V32M-9 38Q-4 32 0 36Q4 40 9 35', 3)),
}
const PHONES = line('M-66 0C-74-70-40-86 0-86C40-86 74-70 66 0', 13) + line('M-66 0C-74-70-40-86 0-86C40-86 74-70 66 0', 6, '#ff6b3d') + [-1, 1].map((s) => `<rect x="${s * 66 - 13}" y="-16" width="26" height="42" rx="12" fill="#ff6b3d" stroke="${INK}" stroke-width="4"/><rect x="${s * 66 - 5}" y="-8" width="6" height="26" rx="3" fill="#ffd0b8"/>`).join('')

const silhouette = back + tuft + ears
export const head = (mood, { phones = false } = {}) => back + (phones ? '' : '') + ears + face + tuft + MOOD[mood] + (phones ? PHONES : '')

/** White sticker edge: the same shapes again, all white and fatter. */
const edge = (s) => `<g>${s.replace(/fill="(?!none)[^"]*"/g, 'fill="#fff"').replace(/stroke="[^"]*"/g, 'stroke="#fff"').replace(/stroke-width="[^"]*"/g, 'stroke-width="17"').replace(/class="[^"]*"/g, (c) => c)}</g>`

const paw = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${P('M-17 6C-19-10-9-16 0-16C9-16 19-10 17 6C16 13-16 13-17 6z', FUR)}${line('M-5 1V9M5 1V9', 3)}</g>`

/** Behind a desk: hoodie, head and (separately, in front of the laptop) paws. */
export const desk = (mood, o) => P('M-84 118C-88 70-60 46-34 44H34C60 46 88 70 84 118z', HOOD) + flat('M-56 62C-40 48-20 52 0 72C20 52 40 48 56 62C44 74 20 78 0 96C-20 78-44 74-56 62z', HOOD2) + line('M-13 80V100M13 80V100', 4, '#e8e4ee') + `<g class="${o?.nod ?? ''}">${head(mood, o)}</g>`
export const paws = paw

/** Running to the right. `a` and `b` are the classes that swing the legs. */
export function runner(a, b, tail) {
  const leg = (x, y, cls, c) => `<g transform="translate(${x} ${y})"><g class="${cls}">${P('M-10-4C-11 14-9 24-10 32H12C13 20 12 8 11-4z', c)}${P('M-12 30C-13 40-8 43 2 43C13 43 19 41 18 35C17 30 12 29 8 29z', FUR)}</g></g>`
  const tl = `<g transform="translate(-84 44)"><g class="${tail}">${line('M4 4C-26 6-34-14-52-16', 15)}${line('M4 4C-26 6-34-14-52-16', 7.5, FUR)}${P('M-46-24C-62-34-78-28-84-14C-72-16-68-10-72-2C-58 2-46-4-44-14z', MANE)}</g></g>`
  const far = leg(-66, 62, b, '#2a2632') + leg(4, 64, a, '#2a2632')
  const near = leg(-54, 64, a, HOOD) + leg(18, 66, b, HOOD)
  const body = P('M-92 48C-94 20-64 14-30 16C6 16 40 24 40 50C40 76 10 84-28 82C-66 84-90 76-92 48z', HOOD)
  const all = tl + far + body
  return edge(all + near + `<g transform="translate(34 0)">${silhouette}</g>`) + all + near + flat('M-80 38C-64 24-30 24-8 28C-34 30-60 34-80 38z', HOOD2) + `<g transform="translate(34 0)">${head('joy')}</g>`
}

/** Dangling from a rope that is tied to the hood. */
export function hanging(kick) {
  const limb = (x, y, c, rot) => `<g transform="translate(${x} ${y}) rotate(${rot})"><g class="${kick}">${P('M-11-4C-12 14-10 24-11 34H11C12 24 11 10 11-4z', c)}${P('M-13 32C-14 46-6 50 0 50C6 50 14 46 13 32z', FUR)}</g></g>`
  const parts = limb(-36, 66, HOOD, 14) + limb(36, 66, HOOD, -14) + limb(-15, 112, HOOD, 3) + limb(16, 112, HOOD, -3) + P('M-34 50C-42 78-38 112-28 120H28C38 112 42 78 34 50z', HOOD)
  const rope = line('M0-900V-104', 12) + line('M0-900V-104', 6, '#e2b46a') + `<path d="M0-900V-104" fill="none" stroke="#a8742c" stroke-width="6" stroke-dasharray="3 9"/>`
  const knot = P('M-12-112H12V-96H-12z', '#e2b46a')
  return edge(parts + silhouette) + rope + parts + line('M-10 72V92M10 72V92', 4, '#e8e4ee') + head('sad') + knot
}

/** The lion on its own, for the closing tile. */
export const bust = () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-104 -134 208 250" width="832" height="1000">${edge(P('M-84 118C-88 70-60 46-34 44H34C60 46 88 70 84 118z', HOOD) + silhouette)}${desk('cool')}${paws(-34, 106, 1.1)}${paws(34, 106, 1.1)}</svg>`
