// All words, links and lists the README tiles are drawn from.
// Changed a word here? Run `npm run build` in this folder (see README.md).

const GHU = 'https://github.com/malilion/'
const PG = 'https://malilion.github.io/'

// One card per project. `act` decides the tag; the picture is assets/brand/shots/<slug>.webp.
export const INDEX = {
  'ai-tools': [
    { slug: 'aura-rec', name: 'AURA REC', href: `${PG}AURA-REC/`, act: 'site', en: 'Free, privacy-first screen recorder and tutorial editor for macOS, Windows and the browser.', zh: '免費開源、隱私優先的螢幕錄影與教學剪輯工具，桌面與瀏覽器都能用。' },
    { slug: 'stocklion', name: 'StockLion 股力獅', href: `${GHU}StockLion`, act: 'repo', en: 'Browser extension: Taiwan stock quotes and watchlists on any page.', zh: '瀏覽器擴充功能：在任何網頁看台股報價與自選清單。' },
    { slug: 'ai-radar', name: 'Malilion AI Radar', href: `${PG}Malilion-AI-Radar/`, act: 'site', en: 'Hourly news and AI intelligence site, built and updated automatically.', zh: '每小時自動更新的新聞與 AI 情報網站。' },
    { slug: 'devtrace', name: 'DevTrace Lion', href: `${GHU}DevTraceLion`, act: 'repo', en: 'Local-first API debugging inside DevTools, zero permissions.', zh: '在 DevTools 內做 Local-first API 除錯，不需任何權限。' },
    { slug: 'landing-skill', name: 'Repo Landing Page Skill', href: `${PG}github-repo-landing-page-skill/`, act: 'site', en: 'Agent skill that turns any GitHub repo into a landing page.', zh: '把任何 GitHub repo 變成形象頁的 agent skill。' },
    { slug: 'photo-skills', name: 'Codex photo skills', href: `${GHU}editorial-photo-poster`, act: 'repo', en: 'Photos into editorial posters, jewelry concepts and travel bookmarks.', zh: '照片轉成編輯風海報、珠寶概念與旅行書籤。' },
  ],
  games: [
    { slug: 'powder-rush', name: 'POWDER RUSH 粉雪狂飆', href: `${PG}Snowboarding/`, act: 'play', en: '3D snowboarding: a 3,200 m run, 18 kickers, tricks and gates.', zh: '單板滑雪 3D 動作遊戲：3,200 公尺賽道、18 個跳台。' },
    { slug: 'neon-taipei', name: 'Neon Taipei Overdrive', href: `${PG}neon-taipei-overdrive/`, act: 'play', en: 'Cyberpunk action on a rainy Taipei night, in one HTML file.', zh: '雨夜台北的賽博龐克動作遊戲，只有一個 HTML 檔。' },
    { slug: 'shuangyue', name: '霜月問劍', href: `${PG}shuangyue-wenjian/`, act: 'play', en: 'Top-down wuxia action: three stages, two-phase bosses.', zh: '俯視角武俠動作，三關，每關有兩階段 Boss。' },
    { slug: 'cloud-dive', name: 'Cloud Dive 雲海跳傘', href: `${PG}prachute/`, act: 'play', en: 'Skydive from 4,000 m through golden clouds onto the target.', zh: '從 4,000 公尺穿越金色雲海，降落在靶心。' },
    { slug: 'star-garden', name: 'Star Garden Rumble', href: `${PG}star-garden-rumble/`, act: 'play', en: 'Low-poly physics defence on a floating island.', zh: '浮島上的低面數 3D 物理防守遊戲。' },
    { slug: 'polar-bbq', name: 'Polar Bear BBQ 3D', href: `${PG}Polar-Bear-BBQ-Game/`, act: 'play', en: 'A grill-shop game modelled in Blender, played in Three.js.', zh: 'Blender 建模、Three.js 呈現的北極熊烤肉店。' },
  ],
  worlds: [
    { slug: 'nocturne', name: 'The Nocturne Atlas', href: `${PG}The-Nocturne-Atlas/`, act: 'site', en: 'Seed-driven 3D wizarding world in Three.js and TypeScript.', zh: '由種子驅動的 3D 魔法世界，Three.js + TypeScript。' },
    { slug: 'meadow', name: 'Painterly Meadow', zhName: '風之草原', href: `${PG}Painterly-Meadow/`, act: 'site', en: 'Hand-painted NPR nature sandbox in one Three.js file.', zh: '單一 Three.js 檔案的手繪風 NPR 自然沙盒。' },
    { slug: 'fuji', name: 'Fuji Sakura Vista', href: `${PG}fuji-sakura-vista/`, act: 'site', en: 'Procedural Blender scene of Fuji at dawn, with a Three.js showcase.', zh: 'Blender 程式生成的富士山黎明場景，附 Three.js 展示。' },
    { slug: 'bee', name: 'Realistic Bee & Flowers', href: `${PG}bee_scene/`, act: 'site', en: 'A honeybee forages a 3D meadow, in one offline HTML file.', zh: '蜜蜂在草原採花的互動 3D 場景，單一離線 HTML 檔。' },
    { slug: 'gummy', name: 'Gummy/Bears.', href: `${PG}my-bear-jelly/`, act: 'site', en: 'Wobbly gummy bears, every pixel raymarched in one shader.', zh: '會晃動的軟糖熊，每個像素都由 shader 算出。' },
    { slug: 'all-repos', name: 'All repos', zhName: '全部 repo', href: 'https://github.com/malilion?tab=repositories', act: 'more', en: 'Everything else, from experiments to tools.', zh: '其他實驗、工具與作品都在這裡。' },
  ],
  creative: [
    { slug: 'blockui', name: 'BlockUI', href: 'https://malilion.github.io/BlockUI/', act: 'site', en: 'Pixel-crafting React UI, five themes, WCAG 2.2 AA.', zh: '像素合成遊戲風 React 元件庫，五種主題，WCAG 2.2 AA。' },
    { slug: 'lyricreel', name: 'lyricreel', href: `${GHU}lyricreel`, act: 'repo', en: 'Song + lyrics in, beat-synced lyric video out.', zh: '輸入歌曲與歌詞，輸出跟著節拍走的歌詞 MV。' },
    { slug: 'riso', name: 'riso-mv-kit', href: `${GHU}riso-mv-kit`, act: 'repo', en: 'Riso-print picture-book music videos drawn in code.', zh: '用程式繪製的 Riso 印刷風繪本 MV。' },
    { slug: 'inkfx', name: 'InkFX', href: `${PG}inkfx/`, act: 'site', en: 'Procedural ink and wuxia effects: 132 seeded effects.', zh: '程式生成的水墨武俠特效：132 種可重現效果。' },
    { slug: 'oledfx', name: 'oledfx', href: `${PG}oledfx/`, act: 'site', en: 'Small-screen animations exported as C headers for OLEDs.', zh: '小螢幕動畫，匯出成 OLED 可用的 C 標頭檔。' },
    { slug: 'fx-skill-kit', name: 'fx-skill-kit', href: `${PG}fx-skill-kit/`, act: 'site', en: 'Zero-dependency FX suite with quality gates and MCP tools.', zh: '零依賴特效套件，含品質檢查與 MCP 工具。' },
  ],
}
export const STACK_ICONS = {
  core: ['html', 'css', 'js', 'ts', 'php', 'cs', 'dotnet'],
  frontend: ['laravel', 'vue', 'react', 'nextjs', 'vite', 'pinia', 'tailwind'],
  cloud: ['aws', 'docker', 'vercel', 'cloudflare', 'supabase', 'postgres', 'mysql'],
  tools: ['git', 'github', 'gitlab', 'pnpm', 'obsidian', 'threejs', 'godot'],
}

/** Components in @malilion/ui, as stated on malilion.com and the docs site. */
export const COMPONENTS = 187

export const ACT = {
  en: { play: 'Play', site: 'Site', repo: 'Repo', more: 'View all', count: (n) => `${n} projects` },
  zh: { play: '試玩', site: '網站', repo: 'Repo', more: '看全部', count: (n) => `${n} 個作品` },
}

export const CATS = {
  en: [
    { slug: 'ai-tools', name: 'AI & dev tools', head: 'Tools that stay local.', sub: 'Desktop · extensions · skills' },
    { slug: 'games', name: 'Games', head: 'Games to play right now.', sub: 'Three.js · Rapier · Blender' },
    { slug: 'worlds', name: 'Interactive worlds', head: 'Worlds to walk into.', sub: 'Three.js · Blender · NPR' },
    { slug: 'creative', name: 'Creative code', head: 'Code that draws.', sub: 'React UI · lyric MV · FX' },
  ],
  zh: [
    { slug: 'ai-tools', name: 'AI 與開發工具', head: '留在本機的工具', sub: '桌面 App · 擴充功能 · Skills' },
    { slug: 'games', name: '遊戲', head: '打開就能玩的遊戲', sub: 'Three.js · Rapier · Blender' },
    { slug: 'worlds', name: '互動世界', head: '走得進去的世界', sub: 'Three.js · Blender · NPR' },
    { slug: 'creative', name: '創意程式', head: '會畫畫的程式', sub: 'React UI · 歌詞 MV · FX' },
  ],
}

export const COPY = {
  en: {
    hero: ['MALI', 'LION'],
    tag: ['I turn small ideas', 'into real projects.'],
    sub: ['Software engineer by day.', 'Component libraries, dev tools and 3D worlds by night.'],
    tape: ['BUILD IN PUBLIC', 'CREATIVE CODING', 'OPEN SOURCE', 'AI × CODE × GAME', 'LOCAL-FIRST TOOLS', '3D WORLDS'],
    explore: 'Explore my work',
    tryUi: 'Try Malilion UI',
    uiUnit: 'components',
    uiSub: ['Lion × tech × metal UI', 'for Vue 3 and React.', 'TypeScript · 2 themes,', '0 runtime deps'],
    island: { name: 'Project Island', head: 'An island shaped like a lion. Every side project is a tile.', headM: ['An island shaped like a lion.', 'Every side project is a tile.'] },
    row3: [
      { slug: 'contextlion', name: 'ContextLion', head: 'The web, but AI-ready.' },
      { slug: 'ninefold-court', name: '九重燼', head: 'A visual novel, built in public.' },
      { slug: 'cow-pasture', name: 'Cow Pasture', head: 'Cows graze on my green stocks.' },
    ],
    now: 'Now building',
    nowItems: ['AI learning experiences', 'Small, focused dev tools', 'Narrative games & web 3D', 'The MaliLion ecosystem'],
    loop: ['Build', 'Learn', 'Share', 'Build again'],
    follow: ['Follow the', 'build notes'],
    docs: 'Live docs and demos',
    docsShort: 'Docs',
    trailer: ['Watch Malilion UI', 'in motion'],
    trailerShort: 'Trailer',
    sections: { universe: 'MaliLion Universe', stack: 'Stack', experience: 'Experience', activity: 'Activity' },
    stack: { core: 'Languages & core', frontend: 'Frameworks', cloud: 'Cloud & data', tools: 'Tools & play' },
    role: 'Software Engineer',
    roles: [
      { years: '2023', org: 'Startup company', tech: ['Laravel · MySQL · REST APIs', 'Docker · enterprise systems'] },
      { years: '2024–2026', org: 'Industrial computer company', tech: ['ASP.NET Core · Vue.js', 'MSSQL / Oracle · internal platforms'] },
      { years: '2026–now', org: 'Technology company', tech: ['Vue.js · .NET Core APIs', 'Architecture · team practices'] },
    ],
    quote: ['I turn real operational problems', 'into maintainable systems, then', 'carry what I learn into side', 'projects and open source.'],
    certs: 'Certifications',
    thanks: ['Thanks for', 'stopping by.'],
    bye: ['Explore the projects, follow the experiments,', 'or say hi on Threads.'],
    made: 'Made in Taiwan',
  },
  zh: {
    hero: ['碼力獅', 'MALILION'],
    tag: ['把小點子，', '做成真的作品。'],
    sub: ['白天是軟體工程師。', '晚上做元件庫、開發工具和 3D 世界。'],
    tape: ['公開開發', '創意程式', '開源', 'AI × 程式 × 遊戲', 'LOCAL-FIRST 工具', '3D 世界'],
    explore: '看我的作品',
    tryUi: '試用 Malilion UI',
    uiUnit: '個元件',
    uiSub: ['獅子 × 科技 × 金屬風', 'Vue 3 與 React 通用', 'TypeScript · 雙主題', '零執行期相依'],
    island: { name: '碼力獅專案島', head: '我蓋了一座獅子形狀的島，每個 side project 都是一塊地。', headM: ['我蓋了一座獅子形狀的島，', '每個 side project 都是一塊地。'] },
    row3: [
      { slug: 'contextlion', name: 'ContextLion', head: '讓整個網路變得 AI-ready' },
      { slug: 'ninefold-court', name: '九重燼', head: '一款公開開發的視覺小說' },
      { slug: 'cow-pasture', name: 'Cow Pasture', head: '我的股票綠到可以放牛了' },
    ],
    now: '最近在做',
    nowItems: ['AI 互動學習體驗', '小而專注的開發工具', '敘事遊戲與 Web 3D', '碼力獅品牌生態系'],
    loop: ['Build', 'Learn', 'Share', 'Build again'],
    follow: ['追蹤我的', '開發筆記'],
    docs: '線上文件與展示',
    docsShort: '文件',
    trailer: ['看 Malilion UI', '動起來'],
    trailerShort: '預告片',
    sections: { universe: '碼力獅宇宙', stack: '技術棧', experience: '經歷', activity: '活動' },
    stack: { core: '語言與核心', frontend: '框架與前端', cloud: '雲端與資料', tools: '工具與互動' },
    role: '軟體工程師',
    roles: [
      { years: '2023', org: '新創公司', tech: ['Laravel · MySQL · REST API', 'Docker · 企業內部系統'] },
      { years: '2024–2026', org: '工業電腦公司', tech: ['ASP.NET Core · Vue.js', 'MSSQL / Oracle · 內部平台'] },
      { years: '2026–現在', org: '科技業', tech: ['Vue.js · .NET Core API', '系統架構 · 團隊開發規範'] },
    ],
    quote: ['把真實營運問題', '轉成可維護的系統，', '再把學到的東西帶進', 'Side Project 與開源作品。'],
    certs: '證照',
    thanks: ['謝謝你', '看到這裡。'],
    bye: ['看看作品、追蹤實驗，', '或到 Threads 打聲招呼。'],
    made: '在台灣製作',
  },
}

export const CERTS = [
  { file: 'aws-cloud-practitioner', name: ['AWS Cloud', 'Practitioner'] },
  { file: 'aws-ai-practitioner', name: ['AWS AI', 'Practitioner'] },
  { file: 'mta-database', name: ['MTA', 'Database'] },
  { file: 'mta-networking', name: ['MTA', 'Networking'] },
  { file: 'mta-software-development', name: ['MTA', 'Software Dev'] },
]

export const CONTACTS = ['malilion.com', '@malilion.dev', 'github.com/malilion']
