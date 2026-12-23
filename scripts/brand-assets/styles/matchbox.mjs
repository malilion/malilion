// Lion Brand matchbox: an old matchbox label printed in five flat inks.

const sun = (cx, cy, R) => { let s = ''; for (let i = 0; i < 36; i++) { const a = (i * Math.PI) / 18, b = a + Math.PI / 36; s += `M${cx} ${cy}L${(cx + R * Math.cos(a)).toFixed(1)} ${(cy + R * Math.sin(a)).toFixed(1)}L${(cx + R * Math.cos(b)).toFixed(1)} ${(cy + R * Math.sin(b)).toFixed(1)}z` } return s }
const G = (m) => (m ? { cx: 200, cy: 238, r: 150 } : { cx: 450, cy: 292, r: 226 })

export default {
  fonts: 'family=Noto+Serif+TC:wght@900&family=Alfa+Slab+One&family=Noto+Sans+TC:wght@700;900',
  icons: 'light',
  lion: 'lion-wood.png',
  shot: (s) => `wood-${s}.png`,
  webp: { quality: 78 },
  words: {
    en: { universe: 'Fine goods', stack: 'Ingredients', experience: 'Since 2023', activity: 'Daily output' },
    zh: { universe: '各式名品', stack: '選用原料', experience: '老字號', activity: '每日產量' },
  },
  hero({ lang, m }) {
    const { cx, cy, r } = G(m), W = m ? 400 : 900, H = m ? 560 : 660, zh = lang === 'zh'
    let s = `<circle cx="${cx}" cy="${cy}" r="${r + 18}" fill="#172642"/><circle cx="${cx}" cy="${cy}" r="${r + 10}" fill="#fff1cd"/><circle cx="${cx}" cy="${cy}" r="${r - 4}" fill="#1f8a86"/>`
    for (let i = 0; i < 48; i++) s += `<circle cx="${cx + (r + 3) * Math.cos((i * Math.PI) / 24)}" cy="${cy + (r + 3) * Math.sin((i * Math.PI) / 24)}" r="${m ? 2.6 : 3.8}" fill="#d63a20"/>`
    const col = (t) => [...t].join('<br>')
    return `<div data-l="mid" style="inset:0"><svg width="${W}" height="${H}">${s}</svg></div><img data-l="lion" class="hl" src="lion-wood.png">
<div data-l="top" style="inset:0"><div class="frame"></div>${m ? '' : `<div class="v l">${col('碼力獅')}</div><div class="v rr">${zh ? col('做成真的作品') : col('開源良品')}</div>`}
${m && zh ? '<div class="mz">碼力獅</div>' : ''}<div class="q"><b>${zh ? '把小點子，做成真的作品' : 'Small ideas, real projects'}</b></div><div class="rib">MALILION</div></div>`
  },
  // The sunburst is a vector under everything else, so it can turn slowly.
  under: (W, H, m) => { const { cx, cy } = G(m); return `<rect width="${W}" height="${H}" fill="#d63a20"/><g class="sun" style="transform-origin:${cx}px ${cy}px"><path d="${sun(cx, cy, 900)}" fill="#fab81c"/></g>` },
  motion: () => '.sun{animation:r 120s linear infinite}@keyframes r{to{transform:rotate(360deg)}}',
  css: `
:root{--n:#172642;--r:#d63a20;--y:#fab81c;--c:#fff1cd;--t:#1f8a86}
body{font:700 17px/1.5 'Noto Sans TC';color:var(--n)}h1,h2,h3,h4{font-weight:900;font-family:'Alfa Slab One','Noto Serif TC'}.en h2,.en h3,.en h4{font-weight:400}
.hero{height:660px}.frame{position:absolute;inset:0;border:10px solid var(--n);box-shadow:inset 0 0 0 6px var(--c),inset 0 0 0 10px var(--n)}.hl{left:236px;top:92px;width:428px}
.v{position:absolute;top:52px;width:120px;height:430px;background:var(--c);border:6px solid var(--n);display:grid;place-content:center;font:900 96px/1.2 'Noto Serif TC';text-align:center;box-shadow:inset 0 0 0 5px var(--c),inset 0 0 0 8px var(--r)}.v.l{left:46px}.v.rr{right:46px;font-size:55px;line-height:1.17}.en .v.rr{font-size:76px;line-height:1.2}
.rib{position:absolute;left:46px;right:46px;bottom:36px;height:112px;background:var(--y);border:6px solid var(--n);text-align:center;font:70px/98px 'Alfa Slab One';letter-spacing:.05em}.q{position:absolute;left:0;right:0;bottom:134px;text-align:center;z-index:1}.q b{display:inline-block;background:var(--c);color:var(--r);border:5px solid var(--n);padding:4px 24px;font-size:23px;letter-spacing:.06em}
.m .hero{height:560px}.m .hl{left:58px;top:102px;width:284px}.m .rib{left:24px;right:24px;bottom:26px;height:82px;font-size:48px;line-height:70px}.m .q{bottom:98px}.m .q b{font-size:18px;padding:3px 14px;border-width:4px}.mz{position:absolute;left:0;right:0;top:20px;text-align:center;font:900 66px/1 'Noto Serif TC';color:var(--c);-webkit-text-stroke:12px var(--n);paint-order:stroke;letter-spacing:.1em}.m .frame{border-width:7px}
.cta{background:var(--r);color:var(--c);border:6px solid var(--n);font-family:'Alfa Slab One','Noto Serif TC';box-shadow:inset 0 0 0 4px var(--c)}.cta.b{background:var(--y);color:var(--n)}.cta b{font-weight:inherit}.en .cta b{font-weight:400}.m .cta{border-width:4px;box-shadow:inset 0 0 0 3px var(--c)}
.card{border:6px solid var(--n);background:var(--b,var(--y));box-shadow:inset 0 0 0 6px var(--b,var(--y)),inset 0 0 0 9px var(--n);padding:9px}
.card .ttl{background:var(--c);text-align:center;padding:4px 10px;border-bottom:5px solid var(--n)}.card h3{font-size:27px;line-height:1.5}.card .pic{background:var(--p,var(--c));border-bottom:5px solid var(--n)}.card .bd{padding:8px 12px;color:var(--k,var(--n));text-align:center}.card p{font-size:16px;line-height:1.4;max-height:46px;overflow:hidden}
.proj{height:336px}.proj .bd{height:92px}.ft{justify-content:center;gap:10px;font-size:16px}.ft b{background:var(--n);color:var(--c);padding:0 12px}.ft .arr{display:none}
.k0,.k5{--b:#fab81c;--p:#fff1cd}.k1{--b:#1f8a86;--p:#fab81c;--k:#fff1cd}.k2{--b:#d63a20;--p:#fff1cd;--k:#fff1cd}.k3{--b:#1f8a86;--p:#f3a08a;--k:#fff1cd}.k4{--b:#fab81c;--p:#9fd4cc}.proj.b1.k0,.proj.b3.k0,.proj.b1.k5,.proj.b3.k5{--b:#d63a20;--p:#fff1cd;--k:#fff1cd}.proj.b1.k2,.proj.b3.k2{--b:#fab81c;--p:#9fd4cc;--k:#172642}
.lionpic{background:var(--t)!important}.lionpic img{object-fit:contain!important;object-position:50% 100%}
.feat .ui,.feat .isl{height:420px}.feat .r{height:320px}.ui h3{font-size:44px}.ui .pic img{object-position:50% 9%}.ui .bd{text-align:left;padding:12px 130px 14px 18px}.ui p{font-size:18px;max-height:none}.isl .bd,.r .bd{min-height:64px;justify-content:center}
.num{right:26px;bottom:26px;width:104px;height:104px;border-radius:50%;background:var(--r);color:var(--c);border:5px solid var(--n);display:grid;place-content:center;text-align:center;line-height:1.1;font-size:14px}.num b{font:400 34px/1 'Alfa Slab One'}
.m .card{border-width:4px;padding:6px;box-shadow:inset 0 0 0 4px var(--b),inset 0 0 0 6px var(--n)}.m .card .ttl{padding:2px 6px;border-width:3px}.m .proj .ttl h3{justify-content:center;text-align:center}.m .card .pic{border-width:3px}.m .proj .pic{border:0}.m .card h3{font-size:22px}.m .ui h3{font-size:32px}.m .card.ui .bd{padding:6px 112px 8px 8px;min-height:84px}.m .card p{font-size:15px}.m .num{width:86px;height:86px;right:14px;bottom:14px;font-size:10.5px}.m .num b{font-size:28px}.m .card .bd{padding:5px 6px}
.box,.role,.quo,.cer{border:6px solid var(--n);background:var(--c)}.box{padding:20px 26px}.box h3{font-size:32px}.now li{font-size:19px;line-height:1.75;white-space:nowrap}.now ul li:before{content:'';display:inline-block;width:11px;height:11px;border-radius:50%;background:var(--r);margin-right:11px}.now ol li{background:var(--y);border:3px solid var(--n);margin-bottom:5px;padding:0 14px;line-height:1.55;font-size:17px;text-align:center}.now ol li:nth-child(even){background:var(--t);color:var(--c)}
.thr{background:var(--t);color:var(--c)}.thr h3{font-size:35px}.thr b{position:absolute;left:24px;right:24px;bottom:22px;background:var(--y);color:var(--n);border:4px solid var(--n);text-align:center;font-size:22px;line-height:1.7}
.docs,.trl{padding:0 26px}.docs{background:var(--y)}.docs h3,.trl h3{font-size:25px}.trl{background:var(--n);color:var(--c)}.play circle{fill:var(--r)}
.m .box{padding:14px 16px;border-width:4px}.m .now h3{font-size:25px}.m .now li{font-size:17px}.m .thr{padding:12px}.m .thr h3{font-size:22px}.m .thr b{left:10px;right:10px;bottom:12px;font-size:16px;white-space:nowrap;overflow:hidden;border-width:3px}.m .docs,.m .trl{padding:0 12px}
.title{background:var(--c);border:6px solid var(--n);padding:8px 22px}.title h2{font-size:38px;color:var(--r)}.title span{font-size:19px}.title i{height:14px;border-top:5px solid var(--n);border-bottom:2px solid var(--n)}.m .title{border-width:4px;padding:4px 12px;gap:10px}.m .title h2{font-size:26px}.m .title span{font-size:15px}
.band{border:6px solid var(--n);padding:0 28px;background:var(--t);color:var(--c);box-shadow:inset 0 0 0 4px var(--c)}.band h2{font-size:34px}.band b{font-size:21px}.band small{font-size:15px}.band.b1,.band.b3{background:var(--r)}.band.b2{background:var(--y);color:var(--n)}.m .band{border-width:4px;padding:0 16px}.m .band h2{font-size:24px}.m .band b{font-size:17px}
.stack{background:var(--t)}.sg h4{color:var(--c);font-size:21px;margin-bottom:8px}.ic span{background:var(--c);border:4px solid var(--n);padding:3px}.m .ic span{border-width:3px}
.role{padding:16px 22px}.role b{font:400 37px/1.2 'Alfa Slab One','Noto Serif TC';display:block}.role h4{font-size:20px}.role span{font-size:16px}.role p{font-size:15px}.o1{background:var(--y)}.o2{background:var(--r);color:var(--c)}.quo{background:var(--n);color:var(--c);padding:20px 26px;font-size:21px;line-height:1.55}.cer{padding:16px 20px}.cer h4{font-size:24px;margin-bottom:8px}.m .role,.m .quo,.m .cer{border-width:4px}
.bye{background:var(--n);color:var(--c);padding:30px 38px 0}.bye h2{font-size:44px;color:var(--y)}.bye p{margin:6px 0 16px;font-size:18px}.bye li{background:var(--c);color:var(--n);padding:3px 14px;font-size:16px}.bye small{display:block;margin-top:20px;font-size:14px}.bye>img{margin-right:-10px}.m .bye{padding:22px 20px 0}.m .bye h2{font-size:34px}`,
}
