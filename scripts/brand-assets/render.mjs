// Draws the README's tiles for one style into assets/brand/<style>/.
//   node render.mjs <style>    needs Playwright's Chromium and sharp;
//                              add tile names (hero, ui, now …) to redraw only those
//
// Every tile is a .webp, named <tile>-<lang> and, for phones, <tile>-m-<lang>.
// The hero is an animated .svg that the style draws itself (bento/hero.mjs).

import { mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import sharp from 'sharp'
import { LAYOUT, buildTiles } from './tiles.mjs'

const { chromium } = createRequire(import.meta.url)('playwright')
const here = dirname(fileURLToPath(import.meta.url))
const [name, ...only] = process.argv.slice(2)
const { default: S } = await import(`./styles/${name}.mjs`)
const out = join(here, '..', '..', 'assets', 'brand', name)
if (!only.length) rmSync(out, { recursive: true, force: true })
mkdirSync(out, { recursive: true })
mkdirSync(join(here, '.art'), { recursive: true })
writeFileSync(join(here, '.art', 'lion.svg'), S.lionSvg)

const browser = await chromium.launch()
const problems = []
let count = 0
await Promise.all(['en', 'zh'].flatMap((lang) => [false, true].map(async (m) => {
  const tiles = buildTiles(S, lang, m)
  const file = join(here, '.art', `${name}-${lang}${m ? '-m' : ''}.html`)
  writeFileSync(file, `<!DOCTYPE html><html lang="${lang === 'zh' ? 'zh-Hant' : 'en'}"><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?${S.fonts}&display=block"><style>${LAYOUT}${S.css}</style><body class="${lang}${m ? ' m' : ''}">${Object.values(tiles).join('\n')}</body></html>`)
  const scale = m ? 2.5 : 2
  const page = await browser.newPage({ viewport: { width: 900, height: 900 }, deviceScaleFactor: scale })
  page.on('requestfailed', (r) => problems.push(`${lang}${m ? '-m' : ''} failed: ${r.url().slice(0, 100)}`))
  await page.goto(pathToFileURL(file).href, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  // Shrink text that doesn't fit its box, then report anything still cut off.
  const cut = await page.evaluate(() => {
    for (const t of document.querySelectorAll('.t')) t.style.height = `${Math.ceil(t.getBoundingClientRect().height)}px`
    const over = (e) => e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 2
    for (const e of document.querySelectorAll('[data-fit]')) {
      let s = parseFloat(getComputedStyle(e).fontSize)
      const min = s * 0.55
      while (over(e) && s > min) e.style.setProperty('font-size', `${(s -= 0.5)}px`, 'important')
    }
    const bad = [...document.querySelectorAll('[data-fit],.box,.role,.quo,.cer,.bt,.band,.title,.bd')].filter(over).map((e) => `${e.closest('.t')?.id} ${e.className || e.tagName}: ${e.textContent.slice(0, 40)}`)
    return [...bad, ...[...document.images].filter((i) => !i.naturalWidth).map((i) => `missing ${i.src}`)]
  })
  problems.push(...cut.map((s) => `${lang}${m ? '-m' : ''} ${s}`))
  const webp = async (el, quality) => sharp(await el.screenshot({ omitBackground: true })).webp({ quality, alphaQuality: 90, effort: 5, ...S.webp }).toBuffer()
  for (const id of Object.keys(tiles).filter((t) => !only.length || only.includes(t))) {
    const el = page.locator(`[id="${id}"]`)
    const to = join(out, `${id}${m ? '-m' : ''}-${lang}`)
    if (id !== 'hero') writeFileSync(`${to}.webp`, await webp(el, 82))
    else writeFileSync(`${to}.svg`, await S.hero(lang, m))
    count++
  }
  await page.close()
})))
await browser.close()
if (problems.length) console.log(problems.join('\n'))
console.log(`${count} tiles written to ${out}`)
