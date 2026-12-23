// Surf trip: every project is a boarding pass, every section title rides a wave.

import { hero } from '../surf/hero.mjs'
import { badge } from '../surf/lion.mjs'

export default {
  fonts: 'family=Chiron+GoRound+TC:wght@700;900',
  icons: 'light',
  lion: 'lion.svg',
  lionSvg: badge(),
  shot: (s) => `../../../assets/brand/shots/${s}.webp`,
  words: {
    en: { universe: 'Destinations', stack: 'Luggage', experience: 'Flight log', activity: 'Surf report' },
    zh: { universe: '航點', stack: '行李', experience: '飛行紀錄', activity: '浪況' },
  },
  hero,
  css: `
:root{--ink:#1f1a24;--card:#e8f3fa;--or:#ff6b3d;--go:#ffcb36;--bl:#2f9be8;--pi:#ff8fa8;--dk:#14264a;--sand:#ffe3a6}
body{font:700 16px/1.45 'Chiron GoRound TC';color:var(--ink)}h1,h2,h3,h4,h5,b{font-weight:900;font-family:'Chiron GoRound TC'}
.cta{border-radius:99px;background:var(--dk);color:#fff}.cta.a .arr{color:var(--go)}.cta.b{background:var(--go);color:var(--ink)}
.card{border-radius:20px;background:var(--card);padding:10px}.card .ttl{padding:2px 8px 6px}.card h3{font-size:20px;line-height:1.45}.card .pic{border-radius:13px}.card .bd{padding:9px 8px 2px}.card p{font-size:14.5px;line-height:1.4;color:#5a5866;max-height:42px;overflow:hidden}
.proj .bd{height:94px}.ft{font-size:15.5px}.ft .arr{width:34px;height:24px;padding:5px 9px;border-radius:99px;background:var(--ac,var(--dk));color:#fff}
.proj .ft{position:relative;height:36px;border-top:3px dotted #9db4c9;padding-top:2px}.proj{-webkit-mask:radial-gradient(circle 9px at 0 calc(100% - 46px),#0000 97%,#000) 0 0/51% 100% no-repeat,radial-gradient(circle 9px at 100% calc(100% - 46px),#0000 97%,#000) 100% 0/51% 100% no-repeat}.m .proj{-webkit-mask:none}.proj.b0{--ac:var(--or)}.proj.b1{--ac:#2f8fd8}.proj.b2{--ac:#e0557a}.proj.b3{--ac:#6a57b8}
.lionpic{background:linear-gradient(#8fd6fb 72%,#2f9be8 72%)}.lionpic img{object-fit:contain!important;object-position:50% 50%;padding:4px}
.ui{background:var(--or);color:#fff}.ui h3{font-size:32px}.ui p{color:#fff;font-size:17px;max-height:none}.ui .pic img{object-position:50% 6%}.ui .bd{padding:11px 230px 8px 8px}.num{right:24px;bottom:14px;display:flex;align-items:baseline;gap:8px}.num b{font-size:58px;line-height:1.1}.isl{background:var(--go)}.isl p{color:var(--ink)}.r0{background:#8fd6fb}.r1{background:var(--dk);color:#fff}.r1 p{color:#c9c6d2}.r2{background:#bfeedd}.r0 p,.r2 p{color:#37333f}.isl .bd,.r .bd{min-height:54px}
.m .card{border-radius:13px;padding:5px}.m .card .pic{border-radius:9px}.m .card .ttl{padding:2px 6px 3px}.m .proj .ttl h3{font-size:14px!important;line-height:18px}.m .card h3{font-size:17px}.m .ui h3{font-size:24px}.m .card.ui .bd{padding:7px 140px 6px 7px;min-height:84px}.m .ui p{font-size:15px}.m .num{right:14px;bottom:8px;flex-direction:column;align-items:flex-end;gap:0}.m .num b{font-size:40px;line-height:1}.m .card .bd{padding:5px 6px 2px}
.box,.role,.quo,.cer{border-radius:20px;background:var(--card)}.box{padding:20px 24px}.box h3{font-size:26px;line-height:1.4}.now li{font-size:18px;line-height:1.75;white-space:nowrap}.now ul li:before{content:'';display:inline-block;width:11px;height:11px;border-radius:50%;background:var(--or);margin-right:10px}.now ol li{border-radius:99px;padding:0 18px;margin-bottom:7px;line-height:1.75;font-size:16px;text-align:center;background:#fff}.now ol li:nth-child(2){background:#8fd6fb}.now ol li:nth-child(3){background:var(--pi)}.now ol li:nth-child(4){background:var(--go)}
.thr{background:var(--sand)}.thr h3{font-size:29px}.thr b{position:absolute;left:20px;right:20px;bottom:20px;background:var(--dk);color:#fff;border-radius:99px;text-align:center;font-size:20px;line-height:2.2;white-space:nowrap;overflow:hidden}.docs h3,.trl h3{font-size:21px;line-height:1.45}.docs{background:#8fd6fb}.trl{background:var(--dk);color:#fff}.play circle{fill:var(--or)}.docs p{color:#37333f}
.m .box{padding:13px 15px;border-radius:14px}.m .now h3{font-size:21px}.m .now li{font-size:16px}.m .thr h3{font-size:19px}.m .thr b{left:9px;right:9px;bottom:13px;font-size:14px;line-height:2.4}.m .docs,.m .trl{padding:0 13px}
.title{background:#8fd6fb;border-radius:18px;padding:12px 22px 24px;position:relative;overflow:hidden}.title h2{font-size:34px;line-height:1.4;position:relative;z-index:1}.title span{font-size:18px;position:relative;z-index:1}.title i{position:absolute;left:0;right:0;bottom:0;height:22px;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='90' height='22'%3E%3Cpath d='M0 12C22-2 34-2 45 8S74 18 90 12V22H0z' fill='%232f9be8'/%3E%3Cpath d='M0 18C22 8 34 8 45 14S74 22 90 18V22H0z' fill='%231767b3'/%3E%3C/svg%3E") 0 0/90px 22px}.m .title{padding:6px 14px 16px;gap:9px;border-radius:13px}.m .title h2{font-size:21px}.m .title span{font-size:14px}.m .title i{height:14px;background-size:57px 14px}
.band{border-radius:20px;padding:0 24px;background:var(--or);color:#fff}.band h2{font-size:27px;line-height:1.5}.band b{font-size:20px}.band small{font-size:15px}.band.b1{background:#8fd6fb;color:var(--ink)}.band.b2{background:var(--pi);color:var(--ink)}.band.b3{background:#5a4fa8}.m .band{padding:0 14px;border-radius:14px}.m .band h2{font-size:19px}.m .band b{font-size:16px}
.stack{background:var(--card)}.sg h4{font-size:17px;line-height:1.6;margin-bottom:8px}.ic span{border-radius:14px;background:var(--dk);padding:10px}
.role{padding:18px 20px}.role b{font-size:26px;line-height:1.4;display:block}.role h4{font-size:18px}.role span{color:#c2410c}.role p{font-size:15px;color:#5a5866}.o1{background:#8fd6fb}.o2{background:var(--go)}.o1 span,.o2 span{color:var(--ink)}.o1 p,.o2 p{color:#37333f}.quo{background:var(--dk);color:#fff;padding:20px 24px;font-size:20px;line-height:1.6}.cer{padding:18px 20px}.cer h4{font-size:21px;margin-bottom:10px}.m .role,.m .quo,.m .cer{border-radius:14px}
.bye{border-radius:22px;background:linear-gradient(#0000 0 0),url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='150' height='70'%3E%3Cpath d='M0 26C38 0 56 0 75 18S124 38 150 26V70H0z' fill='%232f9be8'/%3E%3Cpath d='M0 46C38 26 56 26 75 38S124 54 150 46V70H0z' fill='%231767b3'/%3E%3C/svg%3E") 0 100%/150px 70px repeat-x,#8fd6fb;padding:32px 36px 0}.bye h2{font-size:36px}.bye p{margin:10px 0 18px;font-size:18px}.bye li{background:var(--dk);color:#fff;border-radius:99px;padding:5px 16px;font-size:16px}.bye small{display:block;margin-top:22px;font-size:14px}.bye>img{height:96%;align-self:center;margin-right:20px}.m .bye>img{height:240px;margin:0 6px 8px auto}.m .bye small{margin-top:14px}.m .bye{padding:22px 20px 0;border-radius:16px}.m .bye h2{font-size:27px}`,
}
