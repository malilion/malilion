// Bento wall: flat rounded cards around a split-flap board. By day MaliLion works, by night it builds.

import { hero } from '../bento/hero.mjs'
import { bust } from '../bento/lion.mjs'

export default {
  fonts: 'family=Chiron+GoRound+TC:wght@700;900',
  icons: 'light',
  lion: 'lion.svg',
  lionSvg: bust(),
  shot: (s) => `../../../assets/brand/shots/${s}.webp`,
  words: {
    en: { universe: 'After hours', stack: 'Toolbox', experience: 'Day job', activity: 'Work log' },
    zh: { universe: '下班後做的', stack: '工具箱', experience: '上班獅履歷', activity: '開工紀錄' },
  },
  hero,
  css: `
:root{--ink:#1f1a24;--card:#eef0f4;--or:#ff6b3d;--go:#ffcb36;--bl:#56b0f2;--pi:#ff8fa8;--dk:#211d29}
body{font:700 16px/1.45 'Chiron GoRound TC';color:var(--ink)}h1,h2,h3,h4,h5,b{font-weight:900;font-family:'Chiron GoRound TC'}
.cta{border-radius:99px;background:var(--dk);color:#fff}.cta.a .arr{color:var(--go)}.cta.b{background:var(--go);color:var(--ink)}
.card{border-radius:20px;background:var(--card);padding:10px}.card .ttl{padding:2px 8px 6px}.card h3{font-size:20px;line-height:1.45}.card .pic{border-radius:13px}.card .bd{padding:9px 8px 2px}.card p{font-size:14.5px;line-height:1.4;color:#5a5866;max-height:42px;overflow:hidden}
.proj .bd{height:86px}.ft{font-size:15.5px}.ft .arr{width:34px;height:24px;padding:5px 9px;border-radius:99px;background:var(--ac,var(--dk));color:#fff}
.proj.b0{--ac:var(--or)}.proj.b1{--ac:#2f8fd8}.proj.b2{--ac:#e0557a}.proj.b3{--ac:#6a57b8}
.lionpic{background:var(--go)}.lionpic img{object-fit:contain!important;object-position:50% 100%}
.ui{background:var(--or);color:#fff}.ui h3{font-size:32px}.ui p{color:#fff;font-size:17px;max-height:none}.ui .pic img{object-position:50% 6%}.ui .bd{padding:11px 230px 8px 8px}.num{right:24px;bottom:14px;display:flex;align-items:baseline;gap:8px}.num b{font-size:58px;line-height:1.1}.isl{background:var(--go)}.isl p{color:var(--ink)}.r0{background:#9ad6fb}.r1{background:var(--dk);color:#fff}.r1 p{color:#c9c6d2}.r2{background:#b9e6a0}.r0 p,.r2 p{color:#37333f}.isl .bd,.r .bd{min-height:54px}
.m .card{border-radius:13px;padding:5px}.m .card .pic{border-radius:9px}.m .card .ttl{padding:2px 6px 3px}.m .proj .ttl h3{font-size:14px!important;line-height:18px}.m .card h3{font-size:17px}.m .ui h3{font-size:24px}.m .card.ui .bd{padding:7px 140px 6px 7px;min-height:84px}.m .ui p{font-size:15px}.m .num{right:14px;bottom:8px;flex-direction:column;align-items:flex-end;gap:0}.m .num b{font-size:40px;line-height:1}.m .card .bd{padding:5px 6px 2px}
.box,.role,.quo,.cer{border-radius:20px;background:var(--card)}.box{padding:20px 24px}.box h3{font-size:26px;line-height:1.4}.now li{font-size:18px;line-height:1.75;white-space:nowrap}.now ul li:before{content:'';display:inline-block;width:11px;height:11px;border-radius:50%;background:var(--or);margin-right:10px}.now ol li{border-radius:99px;padding:0 18px;margin-bottom:7px;line-height:1.75;font-size:16px;text-align:center;background:#fff}.now ol li:nth-child(2){background:#9ad6fb}.now ol li:nth-child(3){background:var(--pi)}.now ol li:nth-child(4){background:var(--go)}
.thr{background:var(--pi)}.thr h3{font-size:29px}.thr b{position:absolute;left:20px;right:20px;bottom:20px;background:var(--dk);color:#fff;border-radius:99px;text-align:center;font-size:20px;line-height:2.2;white-space:nowrap;overflow:hidden}.docs h3,.trl h3{font-size:21px;line-height:1.45}.docs{background:#9ad6fb}.trl{background:var(--dk);color:#fff}.play circle{fill:var(--or)}.docs p{color:#37333f}
.m .box{padding:13px 15px;border-radius:14px}.m .now h3{font-size:21px}.m .now li{font-size:16px}.m .thr h3{font-size:19px}.m .thr b{left:9px;right:9px;bottom:13px;font-size:14px;line-height:2.4}.m .docs,.m .trl{padding:0 13px}
.title{background:var(--dk);border-radius:18px;padding:11px 14px}.title h2{display:flex;gap:5px;color:#fff;font-size:33px;line-height:1.5}.title s{text-decoration:none;min-width:46px;padding:0 6px;text-align:center;border-radius:6px;background:linear-gradient(#37323f 49%,#1a1720 49% 51.5%,#37323f 51.5%)}.en .title s{min-width:38px;text-transform:uppercase}.title span{color:var(--go);font-size:18px}.title i{display:none}.m .title{padding:6px 8px;gap:9px;border-radius:13px}.m .title h2{font-size:21px;gap:3px}.m .title s{min-width:29px;padding:0 3px;border-radius:4px}.m.en .title s{min-width:21px}.m .title span{font-size:13.5px}.m.en .title{gap:6px}.m.en .title span{font-size:12px}
.band{border-radius:20px;padding:0 24px;background:var(--or);color:#fff}.band h2{font-size:27px;line-height:1.5}.band b{font-size:20px}.band small{font-size:15px}.band.b1{background:#9ad6fb;color:var(--ink)}.band.b2{background:var(--pi);color:var(--ink)}.band.b3{background:#5a4fa8}.m .band{padding:0 14px;border-radius:14px}.m .band h2{font-size:19px}.m .band b{font-size:16px}
.stack{background:var(--card)}.sg h4{font-size:17px;line-height:1.6;margin-bottom:8px}.ic span{border-radius:14px;background:var(--dk);padding:10px}
.role{padding:18px 20px}.role b{font-size:26px;line-height:1.4;display:block}.role h4{font-size:18px}.role span{color:#c2410c}.role p{font-size:15px;color:#5a5866}.o1{background:#9ad6fb}.o2{background:var(--go)}.o1 span,.o2 span{color:var(--ink)}.o1 p,.o2 p{color:#37333f}.quo{background:var(--dk);color:#fff;padding:20px 24px;font-size:20px;line-height:1.6}.cer{padding:18px 20px}.cer h4{font-size:21px;margin-bottom:10px}.m .role,.m .quo,.m .cer{border-radius:14px}
.bye{border-radius:22px;background:var(--go);padding:32px 36px 0}.bye h2{font-size:36px}.bye p{margin:10px 0 18px;font-size:18px}.bye li{background:var(--dk);color:#fff;border-radius:99px;padding:5px 16px;font-size:16px}.bye small{display:block;margin-top:22px;font-size:14px}.m .bye{padding:22px 20px 0;border-radius:16px}.m .bye h2{font-size:27px}`,
}
