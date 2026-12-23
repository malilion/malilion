// GitHub activity as comic panels that match the README's brand tiles
// (scripts/brand-assets/render.mjs), drawn with the same kit.
//
//   pulse      1200 × 340   (the year: total, streaks, best day, weekly bars)
//   languages   400 × 300  |  shipped 400 × 300  |  community 400 × 300
//   *-m         phone versions (100% → 600 units, 33% → 200)
//
// The panels look the same in GitHub's light and dark themes.

import { GOLD, INK, K, RED, WHITE, edge, halftone, lean, panel, rays, svg, text, width } from '../../shared/kit.mjs'

const strings = {
  en: {
    contributions: 'contributions in the past year',
    contributionsM: 'contributions, past year',
    allTime: (n, y) => `${n} all time, since ${y}`,
    current: 'Current streak', longest: 'Longest streak', best: 'Best day',
    days: (n) => `${n} ${n === 1 ? 'day' : 'days'}`,
    languages: 'Languages', shipped: 'Shipped this year', shippedM: 'Shipped', community: 'Community',
    commits: 'commits', prs: 'pull requests', prsM: 'PRs', issues: 'issues',
    stars: 'stars earned', starsM: 'stars', repos: 'public repos', reposM: 'repos', followers: 'followers',
    numberLocale: 'en-US', dateFmt: { month: 'short', day: 'numeric' },
  },
  zh: {
    contributions: '次貢獻，近一年',
    contributionsM: '次貢獻，近一年',
    allTime: (n, y) => `累計 ${n} 次，${y} 年加入`,
    current: '目前連續', longest: '最長連續', best: '單日最多',
    days: (n) => `${n} 天`,
    languages: '常用語言', shipped: '今年產出', shippedM: '今年產出', community: '社群',
    commits: 'commits', prs: 'pull requests', prsM: 'PRs', issues: 'issues',
    stars: '顆星星', starsM: '星星', repos: '個公開專案', reposM: '專案', followers: '位追蹤者', followersM: '追蹤者',
    numberLocale: 'zh-TW', dateFmt: { month: 'numeric', day: 'numeric' },
  },
}

/** Sum the daily counts into weeks (Sunday-start, as GitHub's calendar). */
function weeks(days) {
  const out = []
  for (const d of days) {
    const dow = new Date(`${d.date}T00:00:00Z`).getUTCDay()
    if (dow === 0 || out.length === 0) out.push(0)
    out[out.length - 1] += d.count
  }
  return out
}

/** One leaning bar per week; the best week is red. */
function bars(values, x0, x1, bottom, height) {
  const max = Math.max(1, ...values)
  const step = (x1 - x0) / values.length
  return values
    .map((v, i) => {
      const h = Math.max(4, (height * v) / max)
      return `<polygon points="${lean(x0 + i * step, bottom - h, step * 0.72 + K * h, h)}" fill="${v === max ? RED : v ? GOLD : '#4A4350'}"/>`
    })
    .join('')
}

const pctText = (p) => `${p < 10 ? p.toFixed(1) : Math.round(p)}%`

export function renderBentoCards(profile, lang) {
  const s = strings[lang]
  const n = (v) => Number(v).toLocaleString(s.numberLocale)
  const wk = weeks(profile.yearDays)
  const bestDay = profile.yearDays.reduce((b, d) => (d.count > b.count ? d : b), { count: 0, date: profile.yearDays[0]?.date ?? '1970-01-01' })
  const bestDate = new Intl.DateTimeFormat(s.numberLocale, { ...s.dateFmt, timeZone: 'UTC' }).format(new Date(`${bestDay.date}T00:00:00Z`))
  const { current, longest } = profile.streak
  const total = n(profile.year.contributions)
  const langs = profile.languages.top
  const langTotal = langs.reduce((sum, l) => sum + l.value, 0) + profile.languages.rest || 1
  const pct = (l) => (l.value / langTotal) * 100

  const stats = [[s.longest, s.days(longest)], [s.current, s.days(current)], [`${s.best} (${bestDate})`, n(bestDay.count)]]
  const ship = [[n(profile.year.commits), s.commits], [n(profile.year.pullRequests), s.prs], [n(profile.year.issues), s.issues]]
  const comm = [[n(profile.repos), s.repos], [n(profile.stars), s.stars], [n(profile.followers), s.followers]]

  const pulseAria = `${total} ${s.contributions}. ${stats.map(([k, v]) => `${k}: ${v}`).join(', ')}.`
  const langAria = `${s.languages}: ${langs.map((l) => `${l.label} ${pctText(pct(l))}`).join(', ')}`
  const shipAria = `${s.shipped}: ${ship.map((r) => r.join(' ')).join(', ')}`
  const commAria = `${s.community}: ${comm.map((r) => r.join(' ')).join(', ')}`

  // ---------- desktop ----------
  const H = 340
  const L = (y, x = 46) => edge(x, 0, H, y)
  const pulse = svg(1200, H, pulseAria, `${panel(0, 0, 1200, H, { fill: INK, line: GOLD, art: bars(wk, 40, 1150, H - 24, 150) })}
${text(L(120), 128, total, { size: 112, face: 'D', fill: GOLD })}
${text(L(164), 168, s.contributions, { size: 24, fill: WHITE })}${text(L(196), 198, s.allTime(n(profile.allTime), new Date(profile.since).getUTCFullYear()), { size: 18, fill: '#C9C2D0' })}
${stats.map(([k, v], i) => `${text(640 + i * 184, 82, v, { size: 36, face: 'D', fill: WHITE, fit: 168 })}${text(638 + i * 184, 110, k, { size: 17, fill: '#C9C2D0', fit: 170 })}`).join('')}`)

  const tileH = 300
  const l = (y, x = 28) => edge(x, 0, tileH, y)
  const maxPct = Math.max(1, ...langs.map(pct))
  const languages = svg(400, tileH, langAria, `${panel(0, 0, 400, tileH, { fill: WHITE, art: halftone(-10, 150, 440, 18, 22, '#FFE9BC') })}
${text(l(54), 56, s.languages, { size: 28, face: 'D' })}
${langs.map((g, i) => {
    const y = 96 + i * 42
    return `${text(l(y), y, g.label, { size: 18 })}${text(l(y, 356), y, pctText(pct(g)), { size: 18, anchor: 'end' })}<polygon points="${lean(l(y + 16), y + 8, Math.max(8, (322 * pct(g)) / maxPct), 11)}" fill="${[RED, GOLD, INK, '#8D8595', '#C4BECB'][i]}"/>`
  }).join('')}`)

  const numbers = (title, rows, aria, { fill, fg, ray }) => svg(400, tileH, aria, `${panel(0, 0, 400, tileH, { fill, art: rays(360, 40, 600, 28, ray, 5) })}
${text(l(54), 56, title, { size: 28, face: 'D', fill: fg })}
${rows.map(([v, k], i) => {
    const y = 122 + i * 66
    return `${text(l(y), y, v, { size: 50, face: 'D', fill: fg })}${text(l(y) + width(v, 50, 'D') + 12, y, k, { size: 20, fill: fg, fit: 340 - width(v, 50, 'D') })}`
  }).join('')}`)
  const redLook = { fill: RED, fg: WHITE, ray: '#F0462D' }
  const goldLook = { fill: GOLD, fg: INK, ray: '#FFC93F' }

  // ---------- phone ----------
  const pulseM = svg(600, 440, pulseAria, `${panel(0, 0, 600, 440, { fill: INK, line: GOLD, art: bars(wk, 30, 570, 418, 130) })}
${text(edge(28, 0, 440, 110), 122, total, { size: 100, face: 'D', fill: GOLD, fit: 500 })}
${text(edge(28, 0, 440, 162), 164, s.contributionsM, { size: 27, fill: WHITE })}
${stats.map(([k, v], i) => `${text(52 + i * 180, 224, v, { size: 32, face: 'D', fill: WHITE, fit: 164 })}${text(48 + i * 180, 256, k.replace(/ \(.*/, ''), { size: 21, fill: '#C9C2D0', fit: 160 })}`).join('')}`)

  const small = (y) => edge(14, 0, 240, y)
  const languagesM = svg(200, 240, langAria, `${panel(0, 0, 200, 240, { fill: WHITE })}
${text(small(40), 42, s.languages, { size: 22, face: 'D', fit: 150 })}
${langs.slice(0, 4).map((g, i) => `${text(small(80 + i * 42), 80 + i * 42, g.label, { size: 20, fit: 152 })}<polygon points="${lean(small(96 + i * 42), 88 + i * 42, Math.max(6, (150 * pct(g)) / maxPct), 9)}" fill="${[RED, GOLD, INK, '#8D8595'][i]}"/>`).join('')}`)
  const numbersM = (title, rows, aria, { fill, fg, ray }) => svg(200, 240, aria, `${panel(0, 0, 200, 240, { fill, art: rays(190, 20, 400, 22, ray, 5) })}
${text(small(40), 42, title, { size: 22, face: 'D', fill: fg, fit: 150 })}
${rows.map(([v, k], i) => `${text(small(92 + i * 56), 92 + i * 56, v, { size: 34, face: 'D', fill: fg, fit: 150 })}${text(small(114 + i * 56), 113 + i * 56, k, { size: 19, fill: fg, fit: 150 })}`).join('')}`)

  return {
    'activity-pulse': pulse,
    'activity-languages': languages,
    'activity-shipped': numbers(s.shipped, ship, shipAria, redLook),
    'activity-community': numbers(s.community, comm, commAria, goldLook),
    'activity-pulse-m': pulseM,
    'activity-languages-m': languagesM,
    'activity-shipped-m': numbersM(s.shippedM, [ship[0], [ship[1][0], s.prsM], ship[2]], shipAria, redLook),
    'activity-community-m': numbersM(s.community, [[comm[0][0], s.reposM], [comm[1][0], s.starsM], [comm[2][0], s.followersM ?? s.followers]], commAria, goldLook),
  }
}
