// Pixel quest: the profile as a 16-bit RPG.

function scene(W, H, u, phone) {
  let s = '', k = 7
  const r = () => (k = (k * 16807) % 2147483647) / 2147483647
  const cols = Math.ceil(W / u), rows = Math.ceil(H / u)
  const R = (x, y, w, h, f) => (s += `<rect x="${x * u}" y="${y * u}" width="${w * u}" height="${h * u}" fill="${f}"/>`)
  const sx = Math.round(cols * (phone ? 0.5 : 0.75)), sy = Math.round(rows * (phone ? 0.42 : 0.43)), sr = phone ? 24 : 22
  for (let y = -sr; y <= sr; y++) { const w = Math.sqrt(sr * sr - y * y) | 0; R(sx - w, sy + y, w * 2, 1, y > 4 && y % 4 === 0 ? '#f58a5a' : '#fff0a8') }
  const hill = (b, a, f, c, t) => { for (let x = 0; x < cols; x++) { const h = b + Math.round(a * Math.sin(x / f) + a * 0.6 * Math.sin((x / f) * 2.3 + 1)); R(x, rows - h, 1, h, c); R(x, rows - h, 1, 2, t) } }
  hill(38, 8, 13, '#8b3f78', '#b85a86'); hill(26, 5, 9, '#5a2a6b', '#7d3d84'); hill(15, 3, 17, '#2f7a4f', '#6fd05a')
  R(0, rows - 9, cols, 9, '#3d9a50')
  for (let i = 0; i < cols / 2; i++) R((r() * cols) | 0, rows - 9 + ((r() * 8) | 0), 2, 1, '#7fe06a')
  return `<svg width="${W}" height="${H}" shape-rendering="crispEdges">${s}</svg>`
}

export default {
  fonts: 'family=DotGothic16&family=Press+Start+2P&family=Noto+Sans+TC:wght@500',
  icons: 'dark',
  lion: 'lion-px.png',
  shot: (s) => `px-${s}.png`,
  webp: { nearLossless: true },
  words: {
    en: { universe: 'Stage select', stack: 'Inventory', experience: 'Quest log', activity: 'High scores' },
    zh: { universe: '關卡選擇', stack: '道具欄', experience: '任務日誌', activity: '最高分' },
  },
  hero({ c, lang, m }) {
    const W = m ? 400 : 900, H = m ? 560 : 560
    const zh = lang === 'zh'
    const say = zh ? '把小點子，做成真的作品。<br>白天寫企業系統，下班後開始冒險！' : 'I turn small ideas into real projects.<br>Enterprise systems by day, side quests by night!'
    return `<div data-l="bg" class="sky" style="inset:0">${scene(W, H, m ? 5 : 6, m)}</div>
<img data-l="lion" class="hl" src="lion-px.png">
<div data-l="ui" style="inset:0"><h1>${zh ? '碼力獅' : 'MALILION'}</h1>${zh ? '<div class="en">MALILION</div>' : ''}
${m ? '' : `<ul class="win menu"><li>${c.explore}</li><li>${c.tryUi}</li><li>${zh ? '開發筆記' : 'Build notes'}</li></ul>`}
<div class="win talk"><b>${zh ? '碼力獅' : 'MaliLion'} Lv.187</b>${say}</div></div>`
  },
  over: {
    bg: (W, H) => { let k = 9, s = ''; const r = () => (k = (k * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 44; i++) s += `<rect class="s${i % 3}" x="${((r() * W) / 6 | 0) * 6}" y="${((r() * H * 0.3) / 6 | 0) * 6}" width="6" height="6" fill="#ffe9b0"/>`; return s },
    ui: (W, H, m) => `<path class="blink" d="${m ? 'M352 520h24l-12 14z' : 'M826 500h28l-14 17z'}" fill="#ffe14d"/>${m ? '' : `<path class="blink" d="M62 ${254}l15 10-15 10z" fill="#ffe14d"/>`}`,
  },
  motion: () => `.blink{animation:b 1s steps(1) infinite}@keyframes b{50%{opacity:0}}.s0,.s1,.s2{animation:b 2.4s steps(1) infinite}.s1{animation-delay:.8s}.s2{animation-delay:1.7s}.lion{animation:l 1.6s steps(1) infinite}@keyframes l{50%{transform:translateY(5px)}}`,
  css: `
body{font:20px/1.45 DotGothic16,'Noto Sans TC';color:#fff}h1,h2,h3,h4{font-weight:400}img{image-rendering:pixelated}.ic img,.cer img{image-rendering:auto}
.hero{height:560px}.sky{background:linear-gradient(#2b1d5c 0 12%,#4a2a7d 0 24%,#8a3a8c 0 36%,#d6536f 0 48%,#f58a5a 0 60%,#ffc46b 0)}
.hl{left:484px;top:44px;width:404px}
.hero h1{position:absolute;left:36px;top:34px;font-size:112px;line-height:1.1;white-space:nowrap;-webkit-text-stroke:5px #fff;text-shadow:6px 0 #2a1238,0 6px #2a1238,6px 6px #2a1238,-6px 0 #2a1238,0 -6px #2a1238,-6px -6px #2a1238,6px -6px #2a1238,-6px 6px #2a1238,0 14px #e5321b,6px 14px #e5321b,-6px 14px #e5321b}
.en .hero h1{font:58px/1 'Press Start 2P';top:78px;-webkit-text-stroke:0}.hero .en{position:absolute;left:36px;top:180px;font:24px 'Press Start 2P';color:#ffe14d;text-shadow:4px 4px #2a1238}
.win,.box,.role,.quo,.cer{background:#14204f;border:4px solid #fff;box-shadow:0 0 0 4px #0a0d24,inset 0 0 0 4px #0a0d24}
.menu{position:absolute;left:36px;top:228px;width:330px;font-size:24px;line-height:1.5;padding:16px 24px}.en .menu{top:200px;width:380px}.menu li{padding-left:26px;white-space:nowrap}
.en .menu{margin-top:28px}
.talk{position:absolute;left:28px;right:28px;bottom:24px;font-size:25px;line-height:1.5;padding:22px 28px 16px}.en .talk{font-size:23px}
.talk b{position:absolute;left:24px;top:-24px;background:#ffe14d;color:#14204f;padding:0 14px;font-weight:400;font-size:21px;border:4px solid #0a0d24}
.m .hl{left:36px;top:128px;width:330px}.m .hero h1{left:0;right:0;text-align:center;font-size:92px;top:20px}.m.en .hero h1{font-size:43px;top:52px}.m .hero .en{display:none}.m .talk{left:12px;right:12px;bottom:14px;font-size:20px;padding:22px 18px 16px;line-height:1.4}
.t{padding:10px}.m .t{padding:6px}
.cta{font-size:26px;border:4px solid #0a0d24;background:#e5321b;box-shadow:inset -4px -4px #8c1a10,inset 4px 4px #ff8d6b,0 0 0 4px #fff}.cta.b{background:#ffe14d;color:#2a1238;box-shadow:inset -4px -4px #c99a1c,inset 4px 4px #fff7c0,0 0 0 4px #2a1238}.cta b{font-weight:400}
.feat{gap:20px}.m .feat{gap:12px}
.card{background:#f4e9cf;color:#2a1238;border:4px solid #0a0d24;box-shadow:inset -4px -4px #c9a978,inset 4px 4px #fff,0 0 0 4px #5b4a8f;padding:12px}.card .ttl{order:2;margin-top:8px}.card .bd{order:3}.card .pic{border:4px solid #2a1238;background:#1b1430}
.card h3{font-size:24px;line-height:1.35}.card p{font-size:17px;line-height:1.35;color:#6a4a55;max-height:47px;overflow:hidden}.proj .bd{height:82px}.ft{color:#c4301c;font-size:18px}.ft b{font-weight:400}
.proj.b1{background:#ffdcd0;box-shadow:inset -4px -4px #d58c7c,inset 4px 4px #fff,0 0 0 4px #e5321b}.proj.b2{background:#dcf3d2;box-shadow:inset -4px -4px #8dbd86,inset 4px 4px #fff,0 0 0 4px #3d9a50}.proj.b3{background:#dfe6ff;box-shadow:inset -4px -4px #93a3dd,inset 4px 4px #fff,0 0 0 4px #3a55b8}
.lionpic{background:linear-gradient(#8a3a8c 50%,#f58a5a 0)!important}.lionpic img{object-fit:contain;object-position:50% 100%}
.ui{background:#5a1230;color:#fff;box-shadow:inset -4px -4px #350819,inset 4px 4px #a3365c,0 0 0 4px #ffe14d}.ui .pic{position:absolute;left:14px;top:14px;bottom:14px;width:46%}.ui .ttl,.ui .bd{margin-left:50%}.ui .ttl{margin-top:14px}.ui h3{font-size:44px;color:#ffe14d}.ui p{color:#ffd9c9;font-size:21px;max-height:none;margin-top:12px}
.num{left:51%;bottom:24px;display:flex;align-items:baseline;gap:12px;font-size:24px;padding-top:26px}.num:before{content:'';position:absolute;top:0;left:0;width:240px;height:18px;border:4px solid #0a0d24;background:linear-gradient(#ff8d6b 50%,#e5321b 0)}.num b{font:400 70px/1.1 DotGothic16;color:#fff}
.m .card{padding:7px}.m .card h3{font-size:21px}.m .card p{font-size:16px}.m .ui h3{font-size:29px;color:#ffe14d}.m .ui p{font-size:17px;margin-top:4px}.m .num b{font-size:52px}.m .num{font-size:18px;bottom:12px;gap:6px}.m .num:before{width:150px}
.box{padding:22px 26px}.box h3{font-size:32px;color:#ffe14d}.now li{font-size:20px;line-height:1.75;white-space:nowrap}.now ul li:before{content:'★ ';color:#ffe14d}.now ol{display:flex;flex-direction:column-reverse;gap:7px}.now ol li{font-size:17px;line-height:1.35;background:#3a55b8;padding:2px 12px;border:2px solid #0a0d24}.now ol li:nth-child(2){margin-left:14px}.now ol li:nth-child(3){margin-left:28px}.now ol li:nth-child(4){margin-left:42px;background:#e5321b}
.thr{background:#8a3a8c}.thr h3{color:#fff;font-size:36px}.thr b{position:absolute;left:26px;right:26px;bottom:24px;font-weight:400;font-size:23px;background:#0a0d24;color:#ffe14d;padding:6px 14px}
.docs h3,.trl h3{font-size:25px;color:#fff}.docs p{color:#ffe14d;font-size:18px}.docs{color:#ffe14d}.trl{background:#5a1230}.play circle{fill:#e5321b}.docs,.trl{padding:0 24px}
.m .box{padding:16px 16px}.m .now h3{font-size:26px}.m .now li{font-size:18px}.m .thr{padding:14px 12px}.m .thr h3{font-size:23px}.m .thr b{left:10px;right:10px;bottom:14px;font-size:17px;padding:4px 6px;white-space:nowrap;overflow:hidden}.m .docs h3,.m .trl h3{font-size:24px}.m .docs,.m .trl{padding:0 14px}
.title{background:#1b1430;padding:12px 20px;border:4px solid #5b4a8f}.title h2{font-size:36px;color:#ffe14d}.title span{color:#c9bdf0;font-size:20px}.title i{height:8px;background:repeating-linear-gradient(90deg,#5b4a8f 0 8px,#0000 0 16px)}.m .title{padding:6px 12px}.m .title h2{font-size:27px}.m .title span{font-size:17px}
.band{border:4px solid #0a0d24;padding:0 26px;box-shadow:0 0 0 4px #5b4a8f;background:#2b1d5c}.band h2{font-size:36px}.band b{font-weight:400;font-size:22px;color:#ffe14d}.band small{font-size:17px;opacity:.85}.band.b1{background:#8c1a10;box-shadow:0 0 0 4px #e5321b}.band.b2{background:#1f6a3c;box-shadow:0 0 0 4px #6fd05a}.band.b3{background:#22387f;box-shadow:0 0 0 4px #7f98ff}.m .band{padding:0 14px}.m .band h2{font-size:25px}.m .band b{font-size:18px}
.sg h4{color:#ffe14d;font-size:22px;margin-bottom:8px}.ic span{background:#0d1638;border:3px solid #3a55b8;padding:4px}
.role{padding:18px 22px}.role b{font-weight:400;font-size:34px;color:#ffe14d;display:block;line-height:1.2}.role h4{font-size:21px;margin-top:4px}.role span{color:#7df07a;font-size:18px}.role p{font-size:17px;color:#c9d3ff;margin-top:6px}.o2 span{color:#ff8d6b}.car{gap:20px}.quo{padding:20px 26px;font-size:23px;line-height:1.5;background:#5a1230}.cer{padding:18px 22px}.cer h4{color:#ffe14d;font-size:26px;margin-bottom:12px}.m .car{gap:14px}
.bye{background:linear-gradient(#4a2a7d 0 50%,#d6536f 0 75%,#f58a5a 0);border:4px solid #0a0d24;padding:26px 34px 0}.bye h2{font-size:46px}.bye p{font-size:20px;margin:6px 0 16px}.bye li{background:#0a0d24;color:#ffe14d;padding:5px 14px;font-size:18px}.bye small{display:block;margin-top:18px;font-size:16px}.bye>img{height:262px}.m .bye{padding:20px 18px 0}.m .bye h2{font-size:36px}`,
}
