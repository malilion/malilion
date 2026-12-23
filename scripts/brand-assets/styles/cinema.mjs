// Midnight cinema: velvet curtain, a bulb-lit marquee, one film poster per project.

const bulbs = (W, H, m) => {
  const x0 = m ? 20 : 52, x1 = W - x0, y0 = m ? 388 : 372, y1 = H - (m ? 24 : 38), n = m ? 22 : 44, v = m ? 9 : 10
  const p = []
  for (let i = 0; i <= n; i++) { const x = x0 + ((x1 - x0) * i) / n; p.push([x, y0], [x, y1]) }
  for (let i = 1; i < v; i++) { const y = y0 + ((y1 - y0) * i) / v; p.push([x0, y], [x1, y]) }
  return p.map(([x, y], i) => `<circle class="u${((i / 2) | 0) % 2}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${m ? 3.6 : 4.6}" fill="#fff6c4"/>`).join('')
}

export default {
  fonts: 'family=Anton&family=Noto+Serif+TC:wght@900&family=Noto+Sans+TC:wght@500;700;900&family=Limelight&family=Oswald:wght@400;600',
  icons: 'light',
  lion: 'lion.png',
  shot: (s) => `../../../assets/brand/shots/${s}.webp`,
  words: {
    en: { universe: 'Now showing', stack: 'The crew', experience: 'Filmography', activity: 'Box office' },
    zh: { universe: '現正熱映', stack: '製作班底', experience: '主演經歷', activity: '票房紀錄' },
  },
  hero: ({ c, lang }) => `<div data-l="cur" class="cur"></div><div data-l="spot" class="spot"></div><img data-l="lion" class="hl" src="lion.png">
<div data-l="mq" class="mq"><div class="board"><h1>${lang === 'zh' ? '碼力獅' : 'MALILION'}</h1><p>${lang === 'zh' ? '把小點子做成<b>真的作品</b>' : 'Small ideas, <b>real projects</b>'}</p></div></div>`,
  over: { mq: bulbs },
  motion: () => `.u0,.u1{animation:u 1.2s steps(1) infinite}.u1{animation-delay:.6s}@keyframes u{0%{fill:#fff6c4}50%{fill:#e08a3a}}.spot{animation:g 5s ease-in-out infinite}@keyframes g{50%{opacity:.82}}.lion{animation:l 4.5s ease-in-out infinite}@keyframes l{50%{transform:translateY(6px)}}`,
  css: `
body{font:500 17px/1.5 Oswald,'Noto Sans TC';color:#fff3df}.zh{font-family:'Noto Sans TC'}h1,h2,h3,h4{font-weight:900}
.hero{height:640px;border-radius:10px}.cur{inset:0;background:radial-gradient(ellipse 62% 75% at 50% 42%,#0000 40%,#2a0308e0),repeating-linear-gradient(90deg,#4a0710 0,#9c1424 22px,#c81e30 34px,#8a101e 50px,#4a0710 64px)}
.spot{left:210px;top:26px;width:480px;height:480px;border-radius:50%;background:radial-gradient(#fff6d8,#ffd98a 55%,#ff9d3c);box-shadow:0 0 80px #ff9d3c99}.hl{left:242px;top:36px;width:416px}
.mq{left:34px;right:34px;top:354px;bottom:20px;background:#d11f2f;border:5px solid #ffe2a6;border-radius:16px;padding:26px;box-shadow:0 8px 20px #2a0308}
.board{height:100%;background:repeating-linear-gradient(#0000 0 58px,#d8c596 58px 60px),linear-gradient(#fffdf2,#fff0c9);color:#171012;border-radius:4px;text-align:center;padding-top:8px}
.board h1{font:900 106px/124px 'Noto Serif TC';letter-spacing:.12em;margin-right:-.12em}.en .board h1{font:400 118px/126px Anton;letter-spacing:.05em}.board p{font:900 42px/56px 'Noto Sans TC';letter-spacing:.08em;color:#d11f2f}.en .board p{font:400 44px/58px Anton;letter-spacing:.04em}.board b{color:#171012;font-weight:inherit}
.m .hero{height:580px}.m .spot{left:20px;top:28px;width:360px;height:360px;box-shadow:0 0 50px #ff9d3c99}.m .hl{left:36px;top:40px;width:328px}.m .mq{left:10px;right:10px;top:378px;bottom:14px;padding:20px}.m .board{padding-top:6px}.m .board h1{font-size:74px;line-height:84px}.m.en .board h1{font-size:72px;line-height:86px}.m .board p{font-size:24px;line-height:36px}.m.en .board p{font-size:26px;line-height:40px}
.cta{background:#d11f2f;border:4px solid #ffe2a6;border-radius:10px;color:#fff}.cta.b{background:#ffe9bd;color:#4a0710;border-color:#d11f2f}
.card{background:#0e0b0d;border:7px solid #e8b765;outline:2px solid #2a0308;outline-offset:-2px;color:#fff}.card .pic{flex:none;height:230px}.card .pic img{height:100%}.card .pic i{background:linear-gradient(#0000 45%,#0e0b0dcc 78%,#0e0b0d)}
.card .ttl{order:2;margin-top:-58px;height:62px;display:flex;align-items:flex-end;justify-content:center;position:relative;z-index:1;padding:0 14px;text-align:center}.card .bd{order:3;flex:1;padding:4px 16px 12px;text-align:center}
.card h3{width:100%;font:400 42px/1.35 Anton,'Noto Serif TC';text-transform:uppercase;text-shadow:0 2px 12px #000;letter-spacing:.01em}.zh .card h3{font-family:Anton,'Noto Serif TC';font-weight:900}.card p{font-size:15px;line-height:1.4;color:#f3dcc2;max-height:63px;overflow:hidden}
.proj{height:372px}.ft{justify-content:center;gap:10px;color:#ffd98a;font-size:16px}.proj.b1 h3{color:#ffd25e}.proj.b2 h3{color:#aef0ff}.proj.b3 h3{color:#ff9d8a}.lionpic{background:radial-gradient(#ffd98a,#d11f2f 70%)}.lionpic img{object-fit:contain!important;object-position:50% 0}
.feat .ui,.feat .isl{height:410px}.feat .r{height:318px}.ui .pic{position:absolute;right:0;top:0;bottom:0;width:62%;height:100%}.ui .pic img{object-position:50% 0}.ui .pic i{background:linear-gradient(90deg,#0e0b0d,#0000 50%)}.ui .ttl{margin:20px 0 0;height:auto;z-index:2;text-align:left;width:52%;padding-left:28px}.ui h3{font-size:84px!important;line-height:1.18;white-space:normal!important;overflow:visible;color:#ffc34a;text-shadow:none}.ui .bd{position:relative;z-index:2;text-align:left;padding-left:28px;width:48%}.ui p{font-size:18px;max-height:none}
.num{left:28px;bottom:18px;display:flex;align-items:baseline;gap:10px;font-size:20px;font-weight:700}.num b{font:400 62px/1 Anton;color:#fff}
.isl .pic{height:285px}.r .pic{height:232px}.r1 .pic i{background:linear-gradient(#0000 70%,#0e0b0d)}
.r1 .ttl{margin-top:0;height:50px}.r1 .pic{height:216px}
.m .card{border-width:4px}.m .proj .pic{height:98px}.m .proj .ttl{margin-top:-8px;height:46px;padding:0 4px}.m .proj .ttl h3{justify-content:center;font-size:16px!important;line-height:19px;height:42px}.m .proj .pic i{background:linear-gradient(#0000 60%,#0e0b0d)}
.m .feat .ui{height:320px}.m .ui h3{font-size:50px!important}.m .ui .ttl{height:auto;padding-left:14px;margin-top:14px}.m .ui .bd{padding-left:14px;width:54%}.m .ui p{font-size:15px}.m .num{left:14px;bottom:10px;font-size:16px}.m .num b{font-size:50px}.m .feat .isl .pic,.m .feat .r0 .pic{height:200px}.m .feat .r0{height:270px}.m .feat .r .pic{height:150px}.m .feat .r0 .pic{height:190px}.m .card h3{font-size:30px}.m .card .bd{padding:2px 8px 8px}.m .r2 .ttl,.m .r1 .ttl{height:44px}.m .r2 .ttl{margin-top:-40px}.m .r1 .pic{height:146px}
.box,.role,.quo,.cer{background:#ffe9bd;color:#4a0710;border-radius:8px}.box{padding:24px 30px}.box h3{font:900 32px/1.25 'Noto Serif TC'}.en .box h3{font:400 34px/1.2 Anton}
.now li{font-size:19px;line-height:1.75;font-weight:700;white-space:nowrap}.en .now li{font-weight:600}.now ul li:before{content:'';display:inline-block;width:9px;height:9px;border-radius:50%;background:#d11f2f;margin-right:12px;vertical-align:2px}.now ol{border-left:3px dashed #b0505a;padding-left:22px}.now ol li:before{content:'';}.now ol li+li:before{content:'↓ ';color:#d11f2f}
.thr{background:#d11f2f;color:#fff;border:4px solid #ffe2a6}.thr h3{font-size:36px!important}.thr b{position:absolute;left:28px;right:28px;bottom:24px;background:#fff0c9;color:#171012;font:600 24px/1.7 Oswald;text-align:center;border-radius:4px}
.docs h3,.trl h3{font-size:25px!important}.docs p{font:600 17px Oswald}.docs{color:#d11f2f}.docs h3,.docs p{color:#4a0710}.trl{background:#0e0b0d;color:#ffd98a;border:4px solid #e8b765}.play circle{fill:#d11f2f}
.m .box{padding:16px 18px}.m .now h3{font-size:26px!important}.m .now li{font-size:17px}.m .thr{padding:14px}.m .thr h3{font-size:23px!important}.m .thr b{left:12px;right:12px;bottom:16px;font-size:17px}.m .docs,.m .trl{padding:0 16px}
.title{background:#4a0710;border-radius:8px;padding:12px 26px;justify-content:center}.title h2{font:900 40px/1.3 'Noto Serif TC';color:#ffe2a6;order:1}.en .title h2{font:400 42px/1.25 Limelight}.title span{order:2;color:#ffc9a8;font-size:19px}.title i{order:3;height:9px;background:radial-gradient(circle,#ffe2a6 3px,#0000 3.6px) 0 0/18px 9px}.title:before{content:'';flex:1;height:9px;background:radial-gradient(circle,#ffe2a6 3px,#0000 3.6px) 0 0/18px 9px}.m .title{padding:6px 14px;gap:10px}.m .title h2{font-size:26px!important}.m .title span{font-size:15px}
.band{background:repeating-linear-gradient(90deg,#6d0b18 0,#b01a2a 20px,#7a0c18 40px);border-bottom:6px solid #e8b765;padding:0 30px}.band h2{font:900 36px/1.35 'Noto Serif TC'}.en .band h2{font:400 38px/1.35 Anton}.band b{color:#ffe2a6;font-size:21px}.band small{color:#ffd9c2;font-size:15px}.m .band{padding:0 16px}.m .band h2{font-size:24px!important}.m .band b{font-size:17px}
.stack{gap:0;padding:22px 10px}.sg{padding:0 18px;border-left:3px dashed #b0505a}.sg:first-child{border:0}.sg h4{font:900 20px/1.4 'Noto Serif TC';margin-bottom:10px}.en .sg h4{font:600 20px/1.4 Oswald}.m .sg:nth-child(odd){border:0}.m .stack{gap:16px 0;padding:16px 4px}.m .sg{padding:0 12px}
.role{background:#0e0b0d;color:#fff;border:6px solid #e8b765;border-radius:0;padding:18px 22px}.role b{font:400 40px/1.15 Anton;color:#ffd98a;display:block}.role h4{font-size:19px;margin-top:4px}.role span{color:#ff9d8a}.role p{font-size:15px;color:#f3dcc2;margin-top:4px}.quo{background:#d11f2f;color:#fff;padding:22px 28px;font:900 23px/1.5 'Noto Serif TC'}.en .quo{font:400 24px/1.4 Oswald}.cer{padding:20px 22px}.cer h4{font-size:23px;margin-bottom:10px}
.bye{background:linear-gradient(#4a0710,#1c0206 60%);border-radius:10px;padding:34px 40px 0}.bye h2{font:900 46px/1.25 'Noto Serif TC'}.en .bye h2{font:400 50px/1.2 Anton}.bye p{color:#ffc9a8;margin:8px 0 18px;font-size:18px}.bye li{background:#ffe9bd;color:#4a0710;font-weight:700;padding:5px 14px;border-radius:4px;font-size:16px}.bye small{display:block;margin-top:22px;color:#ffc9a8;font-size:14px}.bye>img{filter:drop-shadow(0 0 30px #ff9d3c66)}.m .bye{padding:24px 22px 0}.m .bye h2{font-size:36px!important}`,
}
