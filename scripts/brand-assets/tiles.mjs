// The README's tiles as HTML. Every style shares this markup; its look lives in styles/<name>.mjs.
// Full row = 900 px on desktop, 400 px on a phone (`m`).

import { ACT, CATS, CERTS, COMPONENTS, CONTACTS, COPY, INDEX, STACK_ICONS } from './data.mjs'

const CJK = /[\u3400-\u9FFF]/
export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
/** Joins lines of copy; Chinese needs no space, except before a Latin word. */
const join = (lines, lang) => lines.reduce((a, b) => a + (lang === 'zh' && !/^[A-Za-z]/.test(b) ? '' : ' ') + b)
/** "Cloud Dive 雲海跳傘" → the half that fits the language. */
export const shortName = (item, lang) => {
  if (lang === 'zh' && item.zhName) return item.zhName
  const parts = item.name.split(/ (?=[\u3400-\u9FFF])/)
  return parts.length < 2 ? item.name : lang === 'zh' ? parts.find((p) => CJK.test(p)) : parts[0]
}
export const ARROW = '<svg class="arr" viewBox="0 0 40 32"><path fill="currentColor" d="M0 11h22V0l18 16-18 16V21H0z"/></svg>'
const PLAY = '<svg class="play" viewBox="0 0 60 60"><circle cx="30" cy="30" r="30"/><path fill="#fff" d="M23 16l24 14-24 14z"/></svg>'

/** A word on the split-flap board, one cell per character. */
const flaps = (word) => [...word].map((ch) => `<s>${ch === ' ' ? '&nbsp;' : ch}</s>`).join('')

export function buildTiles(S, lang, m) {
  const c = COPY[lang], W = m ? 400 : 900, T = {}
  const words = S.words[lang]
  const put = (name, frac, html, cls = '') => { T[name] = `<div class="t ${cls}" id="${name}" style="width:${Math.floor(W * frac)}px">${html}</div>` }
  const pic = (slug) => `<div class="pic p-${slug}"><img src="${S.shot(slug)}"><i></i></div>`
  const card = (cls, { slug, name, desc, foot = '', extra = '' }, i = 0) =>
    `<div class="card ${cls} k${i}"><div class="ttl"><h3 data-fit>${esc(name)}</h3></div><div class="aw"></div>${slug === 'all-repos' ? `<div class="pic lionpic"><img src="${S.lion}"><i></i></div>` : pic(slug)}<div class="bd"><p data-fit>${esc(desc)}</p>${foot ? `<div class="ft"><b>${esc(foot)}</b>${ARROW}</div>` : ''}</div>${extra}</div>`

  T.hero = '' // animated: see bento/hero.mjs
  put('cta-explore', 0.5, `<div class="cta a"><b data-fit>${c.explore}</b>${ARROW}</div>`)
  put('cta-ui', 0.5, `<div class="cta b"><b data-fit>${c.tryUi}</b>${ARROW}</div>`)
  put('featured', 1, `<div class="feat">${[
    card('ui', { slug: 'malilion-ui', name: 'Malilion UI', desc: c.uiSub.join(lang === 'zh' ? '，' : ' ').replace(/ · /g, '・'), extra: `<div class="num"><b>${COMPONENTS}</b><span>${c.uiUnit}</span></div>` }),
    card('isl', { slug: 'island', name: c.island.name, desc: c.island.headM.join(lang === 'zh' ? '' : ' ') }, 1),
    ...c.row3.map((p, i) => card(`r r${i}`, { slug: p.slug, name: p.name, desc: p.head }, i + 2)),
  ].join('')}</div>`)
  put('now', 0.6, `<div class="box now"><h3 data-fit>${c.now}</h3><div class="two"><ul>${c.nowItems.map((s) => `<li>${esc(s)}</li>`).join('')}</ul><ol>${c.loop.map((s) => `<li>${s}</li>`).join('')}</ol></div></div>`)
  put('threads', 0.4, `<div class="box thr"><h3>${c.follow.join('<br>')}</h3><b data-fit>@malilion.dev</b></div>`)
  put('ui-docs', 0.5, `<div class="box docs"><div><h3 data-fit>${m ? c.docsShort : c.docs}</h3><p data-fit>${m ? 'Malilion UI' : 'malilion.github.io/MalilionUI'}</p></div>${ARROW}</div>`)
  put('ui-trailer', 0.5, `<div class="box trl"><div><h3>${m ? c.trailerShort : c.trailer.join('<br>')}</h3>${m ? '<p>YouTube</p>' : ''}</div>${PLAY}</div>`)
  for (const [k, s] of Object.entries(c.sections)) put(`title-${k}`, 1, `<div class="title"><h2>${flaps(words[k])}</h2>${words[k] === s ? '' : `<span>${s}</span>`}<i></i></div>`)
  CATS[lang].forEach((cat, ci) => {
    const items = INDEX[cat.slug], n = items.filter((i) => i.act !== 'more').length
    put(`band-${cat.slug}`, 1, `<div class="band b${ci}"><h2 data-fit>${m ? cat.name : cat.head}</h2><div><b>${ACT[lang].count(n)}</b>${m ? '' : `<small>${cat.sub}</small>`}</div></div>`)
    items.forEach((it, i) => put(`proj-${it.slug}`, S.projWidth ?? 1 / 3, card(`proj b${ci}`, { slug: it.slug, name: shortName(it, lang), desc: it[lang], foot: ACT[lang][it.act] }, i)))
  })
  put('stack', 1, `<div class="box stack">${Object.entries(STACK_ICONS).map(([k, l]) => `<div class="sg"><h4 data-fit>${c.stack[k]}</h4><div class="ic">${l.map((n) => `<span><img src="../../../assets/brand/icons/${n}-${S.icons}.svg"></span>`).join('')}</div></div>`).join('')}</div>`)
  put('career', 1, `<div class="car">${c.roles.map((r, i) => `<div class="role o${i}"><b>${r.years}</b><h4>${r.org}</h4><span>${c.role}</span><p>${r.tech.map(esc).join('<br>')}</p></div>`).join('')}<div class="quo"><p>${join(c.quote, lang)}</p></div><div class="cer"><h4>${c.certs}</h4><div>${CERTS.map((x) => `<span><img src="../../../assets/certifications/${x.file}.webp">${x.name.join('<br>')}</span>`).join('')}</div></div></div>`)
  put('bye', 1, `<div class="bye"><div class="bt"><h2>${c.thanks.join(lang === 'zh' ? '' : ' ')}</h2><p>${c.bye.join(lang === 'zh' ? '' : ' ')}</p><ul>${CONTACTS.map((s) => `<li>${s}</li>`).join('')}</ul><small>© 2026 MaliLion · ${c.made}</small></div><img src="${S.lion}"></div>`)
  return T
}

/** Layout shared by all styles; each style only adds colour, type and ornament. */
export const LAYOUT = `
*{box-sizing:border-box;margin:0;padding:0}html,body{background:transparent}img,svg{display:block}ul,ol{list-style:none}
.t{padding:6px;position:relative;margin-bottom:8px}.m .t{padding:3px}
h2,h3,h4{line-height:1.15}.pic{position:relative;overflow:hidden}.pic img{width:100%;height:100%;object-fit:cover}.pic i{position:absolute;inset:0}
.arr{width:34px;flex:none}.aw{display:none}
.cta{height:74px;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:0 28px;font-size:29px}.cta b{flex:1;white-space:nowrap;overflow:hidden;line-height:1.4}
.feat{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.ui{grid-column:span 2}
.card{position:relative;display:flex;flex-direction:column;overflow:hidden}.card .pic{flex:1;min-height:0}.ttl h3{white-space:nowrap;overflow:hidden}.bd{display:flex;flex-direction:column}
.feat .ui,.feat .isl{height:400px}.feat .r{height:300px}.proj{height:310px}.num{position:absolute}
.ft{display:flex;justify-content:space-between;align-items:center;margin-top:auto}.ft .arr{width:22px}
.now,.thr{height:236px}.box{position:relative;overflow:hidden}.two{display:flex;gap:18px;justify-content:space-between}.docs,.trl{height:122px;display:flex;align-items:center;justify-content:space-between}.docs>div,.trl>div{flex:1;min-width:0}.docs h3{white-space:nowrap;overflow:hidden;line-height:1.35}.docs p{white-space:nowrap;overflow:hidden}.play{width:66px;flex:none}
.title{display:flex;align-items:center;gap:16px;white-space:nowrap}.title i{flex:1}.band{height:92px;display:flex;align-items:center;justify-content:space-between;gap:20px}.band h2{flex:1;white-space:nowrap;overflow:hidden;line-height:1.35}.band>div{text-align:right;white-space:nowrap}.band small{display:block}
.stack{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}.sg{min-width:0}.sg h4{white-space:nowrap;overflow:hidden;line-height:1.4}.ic{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.ic img{width:100%}
.car{display:grid;grid-template-columns:repeat(30,1fr);gap:12px}.role{grid-column:span 10}.quo{grid-column:span 11;display:flex;align-items:center}.cer{grid-column:span 19}.cer>div{display:flex;justify-content:space-between;gap:6px}.cer span{flex:1;text-align:center;font-size:13px;line-height:1.3}.cer img{width:84px;margin:0 auto 6px}
.bye{height:290px;position:relative;overflow:hidden;display:flex;justify-content:space-between}.bye ul{display:flex;gap:8px}.bye>img{height:104%;align-self:flex-end;flex:none}
.m .arr{width:22px}.m .cta{height:56px;padding:0 12px;font-size:19px}
.m .feat{grid-template-columns:1fr 1fr;gap:6px}.m .isl,.m .r0{grid-column:span 2}.m .feat .ui{height:330px}.m .feat .isl{height:300px}.m .feat .r{height:230px}
.m.en .now{padding-left:12px!important;padding-right:6px!important}.m.en .now li{font-size:14px!important}.m.en .now ul li:before{margin-right:6px!important}.m .proj{height:150px}.m .proj .bd{display:none}.m .proj .ttl h3{white-space:normal;height:38px;font-size:15px!important;line-height:19px;display:flex;align-items:center}
.m .now,.m .thr{height:236px}.m .now ol{display:none}.m .docs,.m .trl{height:88px}.m .play{width:44px}.m .band{height:66px}
.m .stack{grid-template-columns:1fr 1fr;gap:12px}.m .car{display:flex;flex-direction:column;gap:6px}.m .cer>div{flex-wrap:wrap;justify-content:center}.m .cer span{flex:0 0 31%;font-size:14px}.m .cer img{width:70px}
.m .bye{height:auto;display:block}.m .bye ul{flex-direction:column;align-items:flex-start;gap:6px}.m .bye>img{height:230px;margin:0 0 -8px auto}
`
