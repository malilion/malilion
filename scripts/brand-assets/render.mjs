// Draws the README's tiles for one style into assets/brand/<style>/.
//   python3 prep.py            once, or after changing a picture
//   node render.mjs <style>    needs Playwright's Chromium and sharp;
//                              add tile names (hero, ui, now …) to redraw only those
//
// Every tile is a .webp, named <tile>-<lang> and, for phones, <tile>-m-<lang>.
// The hero is an animated .svg: its layers (data-l="…") are pictures moved by the style's CSS.

import { mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import sharp from 'sharp'
import { COPY } from './data.mjs'
import { LAYOUT, buildTiles, esc } from './tiles.mjs'

const { chromium } = createRequire(import.meta.url)('playwright')
const here = dirname(fileURLToPath(import.meta.url))
const [name, ...only] = process.argv.slice(2)
const { default: S } = await import(`./styles/${name}.mjs`)
const out = join(here, '..', '..', 'assets', 'brand', name)
if (!only.length) rmSync(out, { recursive: true, force: true })
mkdirSync(out, { recursive: true })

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
    else {
      const layers = await page.evaluate(() => [...new Set([...document.querySelectorAll('#hero>[data-l]')].map((e) => e.dataset.l))])
      const box = await el.boundingBox()
      const parts = [S.under?.(box.width, box.height, m) ?? '']
      for (const l of layers) {
        await page.evaluate((l) => { for (const e of document.querySelectorAll('#hero>*')) e.style.visibility = e.dataset.l === l ? '' : 'hidden' }, l)
        const img = `<g class="${l}"><image href="data:image/webp;base64,${(await webp(el, 86)).toString('base64')}" width="${box.width}" height="${box.height}"/></g>`
        parts.push(img, S.over?.[l]?.(box.width, box.height, m) ?? '')
      }
      const c = COPY[lang], aria = esc(`MaliLion. ${c.tag.join(' ')} ${c.sub.join(' ')}`)
      writeFileSync(`${to}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${box.width} ${box.height}" width="${box.width}" height="${box.height}" role="img" aria-label="${aria}"><title>${aria}</title><style>${S.motion(m)}@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style>${parts.join('')}</svg>\n`)
    }
    count++
  }
  await page.close()
})))
await browser.close()
if (problems.length) console.log(problems.join('\n'))
console.log(`${count} tiles written to ${out}`)
