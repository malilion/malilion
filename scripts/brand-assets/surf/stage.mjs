// The parts of the animation that don't depend on the story: looping keyframes, flap strips and curves.

export const LOOP = 16
export const n1 = (v) => Math.round(v * 10) / 10

export function stage() {
  const css = new Map()
  let ids = 0
  const id = () => `i${(ids++).toString(36)}`
  /** A looping animation; stops are [second, declarations]. Returns its class. */
  const anim = (stops, { ease = 'linear', dur = LOOP, delay = 0 } = {}) => {
    const list = stops.map(([t, d]) => [Math.max(0, Math.min(100, (t / dur) * 100)), d]).sort((a, b) => a[0] - b[0])
    if (list[0][0] > 0) list.unshift([0, list[0][1]])
    if (list.at(-1)[0] < 100) list.push([100, list.at(-1)[1]])
    const key = `${list.map(([p, d]) => `${Math.round(p * 100) / 100}%{${d}}`).join('')}|${ease}|${dur}|${delay}`
    if (!css.has(key)) css.set(key, `a${css.size.toString(36)}`)
    return css.get(key)
  }
  const styles = () => [...css].map(([key, c]) => { const [frames, ease, dur, delay] = key.split('|'); return `@keyframes ${c}{${frames}}.${c}{animation:${c} ${dur}s ${ease} ${delay}s infinite}` }).join('')
  /** Shown only between `on` and `off`; ranges that wrap past the end of the loop are fine. */
  const during = (on, off, body, fade = 0.16) => {
    const wraps = on > off
    const cls = anim(wraps ? [[0, 'opacity:1'], [off, 'opacity:1'], [off + fade, 'opacity:0'], [on, 'opacity:0'], [on + fade, 'opacity:1']] : [[0, 'opacity:0'], [on, 'opacity:0'], [on + fade, 'opacity:1'], [off, 'opacity:1'], [off + fade, 'opacity:0']])
    return `<g class="${cls}"${wraps ? '' : ' opacity="0"'}>${body}</g>`
  }
  /** A window (x, y, w, h) over frames stacked in a column; steps are [second, frame]. */
  const strip = (frames, [x, y, w, h], steps) => {
    const c = id(), step = Math.ceil(h + 2)
    return `<clipPath id="${c}"><rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}"/></clipPath><g clip-path="url(#${c})"><g class="${anim(steps.map(([t, i]) => [t, `transform:translateY(${-i * step}px)`]), { ease: 'step-end' })}">${frames.map((f, i) => `<g transform="translate(0 ${i * step})">${f}</g>`).join('')}</g></g>`
  }
  return { anim, during, strip, styles, id }
}

/** Points along a smooth curve, evenly spaced: [x, y] at 0…1. */
export function curve(pts) {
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
