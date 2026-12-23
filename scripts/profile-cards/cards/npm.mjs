// Malilion UI npm tiles for the README, drawn with the shared kit.
//
//   npm-version    600 × 170  |  npm-downloads 600 × 170
//   *-m            300 × 200  (phone, half of a ~360px screen)

import { AMBER, GOLD, INK, INNER, K, MUTED, RED, WHITE, edge, halftone, lean, panel, svg, text, width } from '../../shared/kit.mjs'

const strings = {
  en: { latest: 'latest on npm', downloads: 'downloads, last 30 days', downloadsM: 'downloads / 30 days', install: 'npm i @malilion/ui' },
  zh: { latest: 'npm 最新版本', downloads: '次下載，近 30 天', downloadsM: '次下載 / 30 天', install: 'npm i @malilion/ui' },
}

function bars(values, x0, x1, bottom, height) {
  const max = Math.max(1, ...values)
  const best = values.lastIndexOf(max)
  const step = (x1 - x0) / values.length
  return values
    .map((v, i) => {
      const h = Math.max(3, (height * v) / max)
      return `<polygon points="${lean(x0 + i * step, bottom - h, step * 0.7 + K * h, h)}" fill="${i === best ? RED : GOLD}"/>`
    })
    .join('')
}

export function renderNpmCards(npm, lang) {
  const s = strings[lang]
  const v = `v${npm.version}`
  const dl = npm.monthly.toLocaleString(lang === 'zh' ? 'zh-TW' : 'en-US')
  const verAria = `@malilion/ui ${v}, ${s.latest}. ${s.install}`
  const dlAria = `@malilion/ui: ${dl} ${s.downloads}`
  const install = (x, y, size) => {
    const w = width(s.install, size) + size * 2, h = size * 2
    return `<polygon points="${lean(x, y, w, h)}" fill="${INK}"/>${text(x + size, y + h * 0.68, s.install, { size, fill: GOLD })}`
  }
  const version = (W, H, phone) => svg(W, H, verAria, `${panel(0, 0, W, H, { fill: GOLD, art: halftone(-10, H - 100, W + 40, 10, 20, AMBER) })}
${text(phone ? INNER + 10 : edge(30, 0, H, 70), phone ? 78 : 88, v, { size: phone ? 52 : 68, face: 'D', fit: phone ? 230 : 320 })}
${phone ? `${text(INNER + 10, 110, s.latest, { size: 22 })}${install(INNER + 10, 128, 19)}` : `${text(36, 130, s.latest, { size: 21 })}${install(284, 98, 21)}`}`)
  const downloads = (W, H, phone) => svg(W, H, dlAria, `${panel(0, 0, W, H, { fill: INK, art: phone ? bars(npm.daily, INNER + 10, 290 - INNER, H - INNER - 8, 50) : bars(npm.daily, 270, 566, H - 26, 116) })}
${text(phone ? INNER + 10 : edge(30, 0, H, 70), phone ? 74 : 88, dl, { size: phone ? 52 : 68, face: 'D', fill: WHITE, fit: phone ? 230 : 210 })}
${text(phone ? INNER + 10 : 36, phone ? 104 : 130, phone ? s.downloadsM : s.downloads, { size: phone ? 22 : 20, fill: MUTED, fit: phone ? 230 : 224 })}`)
  return {
    'npm-version': version(600, 170, false),
    'npm-downloads': downloads(600, 170, false),
    'npm-version-m': version(300, 200, true),
    'npm-downloads-m': downloads(300, 200, true),
  }
}
