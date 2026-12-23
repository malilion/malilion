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
const cheeks = E(-37, 22, 7, 4.5, '#ff8f5c', 0, ' opacity=".6"') + E(37, 22, 7, 4.5, '#ff8f5c', 0, ' opacity=".6"')

const MOOD = {
  tired: [-1, 1].map((s) => E(s * 23, 5, 11, 11, '#fff', 3) + E(s * 22, 8, 5.5, 5.5, INK, 0) + flat(`M${s * 23 - 13} 6V-9H${s * 23 + 13}V6z`, FUR) + line(`M${s * 23 - 11.5} 5H${s * 23 + 11.5}`, 3.6) + line(`M${s * 23 - 8} 20Q${s * 23} 24 ${s * 23 + 8} 20`, 2.4, '#c97d12') + line(`M${s * 32}-13L${s * 15}-11`, 4, MANE3)).join('') + nose(line('M0 28V34M-9 37Q0 33 9 37', 3)),
  joy: line('M-33 6Q-23-9-13 6', 4.6) + line('M33 6Q23-9 13 6', 4.6) + line('M-34-16Q-24-23-14-18', 4, MANE3) + line('M34-16Q24-23 14-18', 4, MANE3) + cheeks + nose(P('M-10 33Q0 36 10 33Q9 46 0 46Q-9 46-10 33z', '#c93a2e', 3) + flat('M-5 42Q0 38 5 42Q3 45 0 45Q-3 45-5 42z', '#ff9b8f')),
}

const silhouette = back + tuft + ears
export const head = (mood) => back + ears + face + tuft + MOOD[mood]

/** White sticker edge: the same shapes again, all white and fatter. */
const edge = (s) => `<g>${s.replace(/fill="(?!none)[^"]*"/g, 'fill="#fff"').replace(/stroke="[^"]*"/g, 'stroke="#fff"').replace(/stroke-width="[^"]*"/g, 'stroke-width="17"')}</g>`

const FEET = 160
const limb = (x, y, rot, sleeve, len = 34, cls = '') => `<g transform="translate(${x} ${y}) rotate(${rot})"><g class="${cls}">${P(`M-11-4C-12 14-10 24-11 ${len}H11C12 24 11 10 11-4z`, sleeve)}${P(`M-13 ${len - 2}C-14 ${len + 12}-6 ${len + 16} 0 ${len + 16}C6 ${len + 16} 14 ${len + 12} 13 ${len - 2}z`, FUR)}</g></g>`
const TRUNK = 'M-34 50C-42 78-38 112-28 122H28C38 112 42 78 34 50z'
const board = (tilt, c = '#ff6b3d') => `<g transform="translate(6 ${FEET + 2}) rotate(${tilt})">${P('M-128 4C-96-12 70-16 132-14C112 10 40 18-60 16C-100 15-120 12-128 4z', c)}${line('M-112 4C-60-4 60-8 116-9', 5, '#fff')}${P('M-92 15C-92 28-100 34-110 36C-106 26-108 20-106 13z', '#ffcb36')}</g>`

/** On a wave: swimming trunks, arms out for balance. The feet are at 0,160. */
export function surfer(wave = '') {
  const back = board(-7), tail = `<g transform="translate(-30 104)">${line('M0 0C-30 6-44-10-60-22', 15)}${line('M0 0C-30 6-44-10-60-22', 7.5, FUR)}${P('M-54-30C-70-42-86-34-92-20C-80-22-76-16-80-8C-66-8-54-12-52-22z', MANE)}</g>`
  const body = tail + limb(-22, 112, 26, '#2f9be8', 32) + limb(24, 112, -24, '#2f9be8', 32) + limb(-34, 66, 78, FUR, 30, wave) + limb(34, 66, -98, FUR, 30, wave) + P(TRUNK, FUR) + flat('M-18 62C-24 84-20 100-14 104H14C20 100 24 84 18 62z', '#fff0c2') + P('M-37 96C-20 102 20 102 37 96C38 108 34 116 29 124H4L0 116L-4 124H-29C-34 116-38 108-37 96z', '#2f9be8') + line('M-24 108L-18 114M18 108L24 114', 4, '#fff')
  return edge(back + body + silhouette) + back + body + head('joy')
}

/** On flat water in the rain: hoodie and umbrella. */
export function drifter(hold = '') {
  const umbrella = P('M58 64V-136', 'none', 11) + line('M58 64V-136', 5, '#fff') + P('M-72-112C-60-176-10-196 58-196C126-196 160-168 172-112C158-124 138-124 124-112C108-126 74-126 58-112C40-126 6-126-10-112C-24-124-58-124-72-112z', '#ffcb36') + flat('M-10-112C-2-150 24-184 58-196C92-184 116-150 124-112C108-126 74-126 58-112C40-126 6-126-10-112z', '#ff6b3d') + line('M-10-112C-2-150 24-184 58-196C92-184 116-150 124-112M58-196V-206', 4)
  const b = board(0), body = limb(-20, 114, 6, HOOD, 30) + limb(20, 114, -6, HOOD, 30) + limb(-36, 66, 16, HOOD, 32) + P(TRUNK, HOOD) + line('M-10 72V92M10 72V92', 4, '#e8e4ee')
  const arm = limb(36, 72, -142, HOOD, 14)
  return edge(b + body + umbrella + silhouette) + b + body + `<g class="${hold}">${umbrella}</g>` + head('tired') + arm
}

/** A bare head, for small places. */
export const portrait = (mood) => edge(silhouette) + head(mood)

/** The surfing lion on its own, for the tiles. */
export const badge = () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-146 -138 296 340" width="888" height="1020">${surfer()}</svg>`
