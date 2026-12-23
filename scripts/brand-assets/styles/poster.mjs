// Big type: orange, black and white. Projects are rows of a giant index.

export default {
  fonts: 'family=Archivo:wdth,wght@62..125,400..900&family=Noto+Sans+TC:wght@500;700;900',
  icons: 'light',
  lion: 'lion-ht.png',
  projWidth: 1,
  shot: (s) => `ht-${s}.png`,
  webp: { quality: 76 },
  words: {
    en: { universe: 'Work', stack: 'Stack', experience: 'Experience', activity: 'Activity' },
    zh: { universe: '作品', stack: '技術棧', experience: '經歷', activity: '活動' },
  },
  hero: ({ c, lang }) => `<div data-l="bg" style="inset:0;background:#ff4b14"></div><h1 data-l="type">${lang === 'zh' ? '碼力獅' : 'MALI<br>LION'}</h1><img data-l="lion" class="hl" src="lion-ht.png"><div data-l="type2" class="meta">${lang === 'zh' ? '把小點子，<br>做成<br>真的作品。' : c.tag[0].replace(' small', ' <br>small') + ' <br>' + c.tag[1].replace(' projects', ' <br>projects')}</div>`,
  // One quiet entrance, then still.
  motion: () => '.lion{animation:up 1.1s cubic-bezier(.2,.8,.2,1) both}@keyframes up{from{transform:translateY(90px)}}.type{animation:in .9s cubic-bezier(.2,.8,.2,1) both}@keyframes in{from{transform:translateX(-60px)}}',
  css: `
:root{--o:#ff4b14;--k:#0a0a0a}
body{font:500 19px/1.45 Archivo,'Noto Sans TC';color:var(--k)}h1,h2,h3,h4{font-weight:900}.t,.m .t{padding:0}
.hero{height:830px}.hero h1{left:20px;top:-40px;white-space:nowrap;font:900 304px/1.2 'Noto Sans TC';letter-spacing:-.06em}.en .hero h1{font:900 300px/.78 Archivo;font-stretch:88%;top:22px;left:24px;letter-spacing:-.06em}
.hl{width:760px;left:250px;top:262px}.meta{left:36px;top:352px;color:#fff;font:900 44px/1.22 'Noto Sans TC'}.en .hl{width:660px;left:330px;top:290px}.en .meta{font:900 40px/1.1 Archivo;top:520px}
.m .hero{height:600px}.m .hero h1{font-size:136px;left:8px;top:-14px}.m.en .hero h1{font-size:134px;top:14px;left:12px}.m .hl,.m.en .hl{width:400px;left:46px;top:172px}.m.en .hl{top:216px;left:60px}.m .meta{left:0;right:0;top:auto;bottom:0;background:var(--k);font-size:23px;padding:12px 16px}.m.en .meta{top:auto;font-size:22px}.m .meta br{display:none}
.cta{height:88px;font-size:34px;background:var(--k);color:#fff;padding:0 36px}.cta.b{background:#fff;color:var(--k);box-shadow:inset 0 0 0 6px var(--k)}.m .cta{height:60px;font-size:19px;padding:0 14px}.m .cta.b{box-shadow:inset 0 0 0 4px var(--k)}
.feat{gap:0;background:#fff}.m .feat{gap:0}.card{background:#fff}.feat .card{border-bottom:6px solid var(--k)}.feat .r0,.feat .r1{border-right:6px solid var(--k)}.card .pic{background:#fff}.feat h3{font-size:36px;font-stretch:85%;letter-spacing:-.02em;line-height:1.3}.feat .ttl{order:2;padding:10px 24px 0}.feat .bd{order:3;padding:0 24px 16px}.feat p{font-size:18px;line-height:1.4}
.feat .ui{height:460px}.feat .isl{height:460px;background:var(--o);color:#fff}.isl .pic{background:var(--o)}.ui .pic{position:absolute;right:0;top:0;bottom:0;width:50%}.ui .pic img{object-position:50% 0}.ui .ttl{order:0;padding:246px 0 0 36px;width:50%}.ui .bd{padding-left:36px;width:50%}.ui p{font-size:17px}.num{left:28px;top:18px}.num b{font:900 226px/1 Archivo;font-stretch:62%;letter-spacing:-.05em;display:block}.num span{position:absolute;left:10px;top:226px;font-weight:900;font-size:22px;white-space:nowrap}.ui .ttl{padding-top:282px}.feat .r{height:330px}
.m .feat .card{border-bottom-width:4px}.m .feat .r0{border-right:0}.m .feat .r1{border-right-width:4px}.m .feat .ui{height:350px}.m .num{left:14px;top:14px}.m .num b{font-size:150px}.m .num span{left:4px;top:136px;font-size:17px}.m .ui .ttl{padding:176px 0 0 16px;width:56%}.m .ui .bd{padding-left:16px;width:54%}.m .feat h3{font-size:27px}.m .feat p{font-size:15px}.m .feat .ttl{padding-left:16px;padding-right:12px}.m .feat .bd{padding:0 12px 12px 16px}.m .feat .isl{height:330px}
.proj{height:92px;display:grid;grid-template-columns:minmax(0,1fr) 150px;border-bottom:3px solid var(--k);padding-left:36px;column-gap:24px}.proj .ttl{grid-area:1/1;align-self:start;padding-top:7px}.proj h3{font-size:42px;line-height:1.2;font-stretch:82%;letter-spacing:-.025em}.proj .pic{grid-area:1/2;height:89px}.proj .bd{grid-area:1/1;align-self:end;padding-bottom:9px}.proj p{font-size:16px;line-height:1.4;white-space:nowrap;overflow:hidden}.proj .ft{display:none}
.proj.k5.b2,.proj.k0{background:var(--o);color:#fff;border-color:var(--o)}.proj.k0 .pic,.lionpic{background:var(--o)!important}.lionpic img{object-position:50% 20%}
.m .proj{height:82px;padding-left:16px;grid-template-columns:minmax(0,1fr) 92px;column-gap:12px;border-bottom-width:2px}.m .proj .pic{height:80px}.m .proj .bd{display:flex;padding-bottom:7px}.m .proj .ttl{padding-top:5px}.m .proj .ttl h3{height:auto;white-space:nowrap;display:block;font-size:25px!important;line-height:1.25}.m .proj p{font-size:13.5px;line-height:1.3;white-space:normal;max-height:36px}
.now,.thr{height:260px}.box{padding:28px 36px}.box h3{font-size:38px;line-height:1.2;letter-spacing:-.02em}.now{background:#fff}.now li{font-size:20px;font-weight:700;line-height:1.75;white-space:nowrap}.now ol{border-left:6px solid var(--o);padding-left:18px}.thr{background:var(--o);color:#fff}.thr h3{font-size:42px}.thr b{position:absolute;left:36px;right:24px;bottom:24px;font-size:28px;font-weight:900;white-space:nowrap;overflow:hidden}
.docs{background:#fff;border-top:6px solid var(--k);padding:0 36px}.trl{padding:0 36px;background:var(--k);color:#fff;border-top:6px solid var(--k)}.docs h3,.trl h3{font-size:27px}.docs p{font-size:18px}.play circle{fill:var(--o)}
.m .box{padding:16px}.m .now,.m .thr{height:220px}.m .now h3{font-size:27px}.m .now li{font-size:17px}.m .thr h3{font-size:25px}.m .thr b{left:16px;right:10px;bottom:14px;font-size:17px}.m .docs,.m .trl{padding:0 16px}
.title{height:112px;background:#fff;padding:14px 36px 8px;border-bottom:10px solid var(--k)}.title h2{font-size:72px;line-height:1.1;letter-spacing:-.04em}.m .title{height:68px;padding:10px 16px 6px;border-bottom-width:6px}.m .title h2{font-size:42px}
.band{background:var(--k);color:#fff;padding:0 36px}.band h2{font-size:38px;letter-spacing:-.02em}.band b{font-size:22px}.band small{font-size:16px;color:#ffb59c}.m .band{padding:0 16px}.m .band h2{font-size:25px}.m .band b{font-size:17px}
.stack{background:var(--k);color:#fff;padding:32px 36px;gap:30px}.sg h4{font-size:22px;margin-bottom:12px}.m .stack{padding:20px 16px;gap:20px}
.car{gap:0;background:#fff}.m .car{gap:0}.role{padding:0 20px 26px 36px;margin-top:26px}.role+.role{padding-left:20px}.role b{display:block;font-size:42px;line-height:1.2;font-stretch:75%;border-top:10px solid var(--k);padding-top:8px;white-space:nowrap}.role h4{font-size:20px}.role p{font-size:16px;margin-top:4px}.o2 b{color:var(--o);border-color:var(--o)}.quo{background:var(--o);color:#fff;padding:26px 36px;font-size:23px;font-weight:700;line-height:1.45}.cer{padding:22px 26px;border-top:6px solid var(--k)}.cer h4{font-size:26px;margin-bottom:12px}.m .role,.m .role+.role{padding:0 16px 18px;margin-top:14px}.m .role b{border-top-width:6px}
.bye{background:var(--o);color:#fff;padding:34px 36px 0;height:340px}.bye h2{font-size:58px;letter-spacing:-.03em;line-height:1.1}.bye p{margin:12px 0 18px;font-size:19px;font-weight:700}.bye li{background:var(--k);padding:6px 14px;font-size:16px;font-weight:700}.bye small{display:block;margin-top:26px;font-size:15px;font-weight:700}.m .bye{padding:22px 16px 0;height:auto}.m .bye h2{font-size:42px}`,
}
