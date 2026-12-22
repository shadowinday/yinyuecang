/* 音乐仓 · 零依赖静态站点生成器
 * 从 assets/js/data.js + assets/js/render.js 预渲染 8 个 HTML 页面（产物可直接由任意静态服务器提供）
 * 用法：node scripts/build.mjs
 */
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const require = createRequire(import.meta.url);
const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const data = require(join(ROOT, 'assets/js/data.js'));
const R = require(join(ROOT, 'assets/js/render.js'));

const esc = R.esc;
const fmt = R.fmt;

const NAV_ITEMS = [
  { key: 'home', href: 'index.html', label: '首页' },
  { key: 'store', href: 'store.html', label: '逛店' },
  { key: 'stories', href: 'stories.html', label: '故事' },
  { key: 'square', href: 'square.html', label: '同好' },
  { key: 'events', href: 'events.html', label: '活动' },
  { key: 'me', href: 'me.html', label: '我的空间' }
];
const NAV_ACTIVE = { home: 'home', store: 'store', edit: 'me', album: 'store', stories: 'stories', square: 'square', events: 'events', me: 'me' };

const SEARCH_SVG = '<svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true"><circle cx="6" cy="6" r="4.4" stroke="currentColor" stroke-width="1.4"/><path d="M9.4 9.4L12.6 12.6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';

function navLinks(active, cls) {
  return NAV_ITEMS.map(it => `<a href="${it.href}" data-nav="${it.key}"${it.key === active ? ' class="on" aria-current="page"' : ''}>${it.label}</a>`).join('');
}

function layout({ page, title, description, main, extra = '', scripts = [] }) {
  const active = NAV_ACTIVE[page] || '';
  const navDesktop = navLinks(active, 'nav-links');
  const navMobile = navLinks(active, 'mobile-nav-links');
  const scriptTags = ['assets/js/data.js', 'assets/js/render.js', 'assets/js/core.js', ...scripts.map(s => `assets/js/${s}.js`)]
    .map(src => `<script src="${src}"></script>`).join('\n  ');
  return `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="theme-color" content="#07070d">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="zh_CN">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:image" content="assets/img/og-cover.svg">
  <link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="assets/css/tokens.css">
  <link rel="stylesheet" href="assets/css/base.css">
  <link rel="stylesheet" href="assets/css/components.css">
  <link rel="stylesheet" href="assets/css/pages.css">
  <link rel="stylesheet" href="assets/css/responsive.css">
</head>
<body data-page="${page}">
  <a class="skip-link" href="#main">跳到主要内容</a>
  <header class="site-header">
    <div class="nav">
      <a class="logo" href="index.html" aria-label="音乐仓首页"><span class="mark" aria-hidden="true"></span>音乐<em>仓</em></a>
      <nav class="nav-links" aria-label="主导航">${navDesktop}</nav>
      <button class="nav-search" type="button" data-open-search aria-label="搜索专辑、歌手或故事">${SEARCH_SVG}<span>搜专辑、歌手，或一段回忆</span></button>
      <span class="nav-guest" title="前期不做登录注册，游客直接访问">游客逛店中</span>
      <a class="nav-cta" href="edit.html">✦ 开我的店</a>
      <button class="nav-toggle" id="navToggle" type="button" aria-label="打开导航菜单" aria-expanded="false" aria-controls="mobileNav">☰</button>
    </div>
    <div class="mobile-nav" id="mobileNav" hidden>
      <nav class="mobile-nav-links" aria-label="移动导航">${navMobile}</nav>
      <div class="mobile-nav-actions">
        <button class="nav-search" type="button" data-open-search aria-label="搜索专辑、歌手或故事">${SEARCH_SVG}<span>搜专辑、歌手，或一段回忆</span></button>
        <span class="nav-guest">游客逛店中</span>
        <a class="nav-cta" href="edit.html">✦ 开我的店</a>
      </div>
    </div>
  </header>

  <main id="main" class="page">
${main}
  </main>

${extra}

  <footer class="foot">
    <div class="wrap foot-in">
      <div>
        <a class="logo" href="index.html" aria-label="音乐仓首页"><span class="mark" aria-hidden="true"></span>音乐<em>仓</em></a>
        <p>一个以个人唱片店、音乐故事和同好交流为核心的音乐社区。<br>情绪价值优先——音乐背后的故事，才最动人。</p>
      </div>
      <div class="foot-cols">
        <div><h5>逛逛</h5><a href="store.html">唱片店</a><a href="stories.html">音乐故事</a><a href="square.html">同好广场</a><a href="events.html">线下品鉴会</a></div>
        <div><h5>开一间店</h5><a href="edit.html">装修我的唱片店</a><a href="me.html">我的空间</a><span class="foot-note">前期不做登录注册，游客直接访问</span></div>
        <div><h5>关于</h5><button type="button" data-info="about">关于我们</button><button type="button" data-info="rules">社区公约</button><button type="button" data-info="feedback">意见反馈</button></div>
      </div>
    </div>
    <div class="wrap foot-bot">
      <span>© 2026 音乐仓 Music Warehouse · 首期网站</span>
      <span>平台不参与用户自发线下交易：无支付、无订单、无担保、无物流</span>
      <span>华语经典切入 · 允许自由展示海外作品 · 首期仅网站 · 无需登录注册</span>
    </div>
  </footer>
  <div class="toast" id="toast" role="status" aria-live="polite"></div>
  ${scriptTags}
</body>
</html>
`;
}

/* ============================================================
 * P01 首页
 * ============================================================ */
function buildHome() {
  const tickerIds = ['kiss', 'sky', 'lera', 'fantasy', 'sweet', 'luo', 'u87', 'foryou', 'cherish', '2000', 'tsai', 'yanzi'];
  const tickerSeq = tickerIds.map(id => {
    const a = data.albums[id];
    return `《${esc(a.title)}》${esc(a.artist)}<small>${a.year}</small><em>✦</em>`;
  }).join('');
  const stores = data.homeStorePicks.map((sid, i) => R.storeCardHTML(data, sid, i)).join('');
  const lead = R.storyCardHTML(data, data.stories[0], 0, true);
  const rest = data.stories.slice(1, 4).map((s, i) => R.storyCardHTML(data, s, i, false)).join('');
  const browseCols = [
    { title: '按年代', en: 'ERA', items: data.browse.eras },
    { title: '按歌手', en: 'ARTIST', items: data.browse.artists },
    { title: '按情绪', en: 'MOOD', items: data.browse.moods }
  ].map((col, ci) => `<div class="browse-col reveal" style="--i:${ci}"><h4><i>${col.en}</i>${col.title}</h4><div class="chips">${col.items.map(it => `<button class="chip" type="button" data-browse="${esc(it.query)}">${esc(it.label)}</button>`).join('')}</div></div>`).join('');
  const ev = data.events.featured;

  const main = `    <div class="hero">
      <div class="hero-copy">
        <div class="eyebrow reveal"><i></i>华语经典 · 实体专辑 · 每个人的唱片店</div>
        <h1 class="reveal" style="--i:1">每个人都可以拥有<br>属于自己的<span class="grad-text">唱片店</span></h1>
        <p class="hero-sub reveal" style="--i:2">用几张舍不得扔的实体专辑，装下你的青春、深夜和某个人的名字。逛别人的店，听唱片背后的故事，遇见同频的人。</p>
        <div class="hero-cta reveal" style="--i:3">
          <a class="btn btn-primary" href="edit.html">✦ 开一间我的唱片店</a>
          <a class="btn btn-ghost" href="store.html">逛逛别人的店 →</a>
        </div>
        <div class="hero-stats reveal" style="--i:4">
          ${data.homeStats.map(st => `<div><b data-count="${st.value}">${fmt(st.value)}</b><span>${esc(st.label)}</span></div>`).join('')}
        </div>
      </div>
      <div class="hero-visual reveal" style="--i:2" aria-hidden="true">
        <div class="hv-halo"></div>
        <div class="hv-disc disc"><div class="lab"><b>吻别</b><small>张学友 · 1993</small><small>SIDE A · 33⅓ RPM</small></div></div>
        <div class="hv-sleeve">${R.coverHTML(data, 'kiss')}</div>
        <div class="hv-chip c1">“我爸留下的唯一一张碟”</div>
        <div class="hv-chip c2"><span class="eq"><i></i><i></i><i></i><i></i><i></i></span> 正在转 · 吻别</div>
        <div class="hv-chip c3">♡ 2,481 人共鸣 <small>· 阿哲的店</small></div>
      </div>
    </div>

    <div class="ticker" aria-hidden="true">
      <div class="ticker-track">
        <span>${tickerSeq}</span>
        <span>${tickerSeq}</span>
      </div>
    </div>

    <section class="wrap sec" aria-labelledby="homeStoresTitle">
      <div class="sec-head reveal">
        <div><div class="kicker">TODAY'S RECORD STORES</div><h2 id="homeStoresTitle">今日唱片店 <span class="grad-text">·</span> 今晚去谁的店里坐坐</h2></div>
        <a class="more" href="store.html">逛全部唱片店 →</a>
      </div>
      <div class="store-grid" id="homeStores">${stores}</div>
    </section>

    <section class="wrap sec" aria-labelledby="homeStoriesTitle">
      <div class="sec-head reveal">
        <div><div class="kicker">STORIES BEHIND THE RECORDS</div><h2 id="homeStoriesTitle">正在热传的故事 <span class="grad-text">·</span> 音乐背后的故事才动人</h2></div>
        <a class="more" href="stories.html">读全部故事 →</a>
      </div>
      <div id="homeLead">${lead}</div>
      <div class="story-grid" id="homeStoryGrid">${rest}</div>
    </section>

    <section class="wrap sec">
      <div class="sec-head reveal">
        <div><div class="kicker">BROWSE BY</div><h2>按年代 · 歌手 · 情绪逛</h2></div>
        <span class="hint">总有一种方式，能带你找到那张唱片</span>
      </div>
      <div class="browse-grid">${browseCols}</div>
    </section>

    <div class="wrap">
      <section class="event-banner reveal" aria-label="线下品鉴会预告">
        <div>
          <div class="kicker">OFFLINE LISTENING PARTY · 预告</div>
          <h3>${esc(ev.title)}</h3>
          <p>${esc(ev.summary)}</p>
        </div>
        <div class="eb-side">
          <span class="pill gold">限量 60 席 · 意向登记中</span>
          <a class="btn btn-primary btn-sm" href="events.html">看看品鉴会 →</a>
        </div>
      </section>
    </div>`;

  return layout({
    page: 'home',
    title: '音乐仓 · 每个人都可以拥有属于自己的唱片店',
    description: '音乐仓：以个人唱片店、音乐故事和同好交流为核心的华语经典唱片社区。游客直接访问，无登录、无交易；金句卡片 + 去听整首跳转。',
    main,
    scripts: ['home']
  });
}

/* ============================================================
 * P02 个人唱片店
 * ============================================================ */
function buildStore() {
  const sid = 'azhe';
  const s = Object.assign({ id: sid }, data.stores[sid]);
  const wall = R.wallHTML(data, s, '全部');
  const stickers = R.stickerWallHTML(data, sid, null);
  const comments = (data.storeComments[sid] || []).map(c => R.storeCommentHTML(c, false)).join('');
  const switches = data.storeOrder.map(id => {
    const st = data.stores[id];
    return `<a class="chip${id === sid ? ' on' : ''}" href="store.html?store=${id}" data-switch-store="${id}"${id === sid ? ' aria-current="page"' : ''}>${esc(st.name)}</a>`;
  }).join('');
  const chips = ['全部', '黑胶', 'CD', '卡带', '海外'].map(c => `<button type="button" class="chip${c === '全部' ? ' on' : ''}" data-wallchip="${c}">${c}</button>`).join('');
  const bg = s.albums.slice(0, 4).map((id, i) => `<div class="bg-cv ${'abcd'[i]}" id="sbg-${'abcd'[i]}">${R.coverHTML(data, id)}</div>`).join('');

  const main = `    <section class="store-page" id="storePage" style="--sign:${esc(s.sign)};--tint:${esc(s.tint)}">
      <div class="store-hero" id="storeHero" style="--sign:${esc(s.sign)};--tint:${esc(s.tint)}">
        <div class="store-banner">
          ${bg}
          <div class="neon-wrap">
            <div class="neon" id="stNeon">${esc(s.name)}</div>
            <div class="store-est" id="stEst">EST. ${esc(s.est)} · ${esc(s.city)} · 门牌 ${esc(s.code)}</div>
          </div>
        </div>
        <div class="wrap store-head">
          <div class="avatar avatar-lg ${esc(s.av)}" id="stAvatar">${esc(s.initial)}</div>
          <div class="store-id">
            <h2 id="stName">${esc(s.name)}</h2>
            <p class="motto" id="stMotto">${esc(s.motto)}</p>
            <div class="store-meta">
              <span id="stOwner">店主 ${esc(s.owner)} · ${esc(s.age)}</span><span class="dot"></span><span id="stCity">${esc(s.city)}</span><span class="dot"></span><span id="stSince">${esc(s.since)}</span><span class="dot"></span><span>在仓 <b id="stCount">${s.albums.length}</b> 张</span>
            </div>
          </div>
          <div class="store-actions">
            <button class="btn btn-primary btn-sm" id="stSendSticker" type="button">✦ 送店主一张贴纸 <b id="stStickers">${fmt(s.stickers)}</b></button>
            <button class="btn btn-ghost btn-sm" id="followBtn" type="button" data-follow aria-pressed="false">＋ 关注这家店</button>
            <button class="btn btn-ghost btn-sm" id="shareBtn" type="button">↗ 分享</button>
          </div>
        </div>
      </div>
      <div class="wrap">
        <div class="store-switch"><span>换一家逛逛</span><div class="chips" id="storeSwitch">${switches}</div></div>

        <section class="sec-sm">
          <div class="sec-head">
            <div>
              <div class="kicker">THE RECORD WALL</div>
              <h3>唱片墙 <span class="hint" style="font-family:var(--sans);font-weight:400">· 悬停抽出一张唱片，点击听它背后的故事</span></h3>
            </div>
            <div class="chips" id="wallChips" style="margin-left:auto">${chips}</div>
          </div>
          <div class="wall" id="wall">${wall.html}</div>
          <div class="wall-empty" id="wallEmpty">这个分类下暂时没有唱片，换一个标签看看吧。</div>
        </section>

        <div class="grid-2">
          <div class="panel owner-story">
            <div class="panel-label">店主的故事 · 这家店为什么开</div>
            <h3 id="stStoryQ">${esc(s.storyQ)}</h3>
            <div id="stStoryP">${s.storyP.map(p => `<p>${esc(p)}</p>`).join('')}</div>
            <div class="sign" id="stStorySign">${esc(s.storySign)}</div>
          </div>
          <div class="panel">
            <div class="panel-label">贴纸墙 · 访客留下的</div>
            <div class="sticker-cloud" id="stickerWall">${stickers}</div>
            <div class="visitors">
              <span>最近来过：</span>
              <span class="avatar av-xiaoman">满</span><span class="avatar av-ashu">树</span><span class="avatar av-chenbo">伯</span><span class="avatar av-laok">K</span>
              <span>等 46 位同好来过这家店</span>
            </div>
          </div>
        </div>

        <section class="messages">
          <div class="sec-head">
            <h3>留言板</h3>
            <span class="hint">和店主聊聊这张唱片。想交流唱片请线下自行联系，平台不参与交易</span>
          </div>
          <div class="msg-form">
            <input id="msgInput" type="text" maxlength="200" placeholder="说点什么…（首期仅支持评论与贴纸，不做私信）" aria-label="店铺留言">
            <button class="btn btn-primary btn-sm" id="msgSend" type="button">留言</button>
          </div>
          <div class="msg-list" id="msgList">${comments}</div>
        </section>
      </div>
    </section>`;

  return layout({
    page: 'store',
    title: '个人唱片店 · 音乐仓',
    description: '走进一家个人唱片店：唱片墙、店主的故事、贴纸墙与留言板。每家店都有自己的霓虹主题色，可切换 5 家示例店。',
    main,
    scripts: ['store']
  });
}

/* ============================================================
 * P03 装修我的店
 * ============================================================ */
function buildEdit() {
  const base = data.stores.azhe;
  const store = Object.assign({ id: 'azhe' }, base, {
    mottoRaw: String(base.motto).replace(/^[“"]+|[”"]+$/g, ''),
    story: base.storyP.join('\n\n').slice(0, 220)
  });
  const theme = data.themes[store.theme || 'amber'];
  const themesHtml = Object.keys(data.themes).map(k => {
    const t = data.themes[k];
    return `<button type="button" class="theme${k === (store.theme || 'amber') ? ' on' : ''}" style="--th:${t.sign}" data-theme="${k}" aria-pressed="${k === (store.theme || 'amber')}"><i></i><b>${esc(t.label)}</b><small>${esc(t.sub)}</small></button>`;
  }).join('');
  const listHtml = store.albums.slice(0, 12).map(id => {
    const a = data.albums[id];
    return `<div class="sort-row" draggable="true" data-row="${id}"><span class="grip" aria-hidden="true">⋮⋮</span>${R.coverHTML(data, id)}<div class="nm">《${esc(a.title)}》<small>${esc(a.artist)} · ${a.year} · ${esc(a.media)}</small></div><div class="mv"><button type="button" data-mv="up" title="上移" aria-label="上移《${esc(a.title)}》">↑</button><button type="button" data-mv="down" title="下移" aria-label="下移《${esc(a.title)}》">↓</button><button type="button" class="del" data-mv="del" title="取下" aria-label="取下《${esc(a.title)}》">✕</button></div></div>`;
  }).join('');
  const trayHtml = Object.keys(data.albums).map(id => {
    const a = data.albums[id];
    return `<button type="button" class="t picked" data-tray="${id}" title="点击取下《${esc(a.title)}》" aria-pressed="true">${R.coverHTML(data, id)}</button>`;
  }).join('');
  const pvWall = store.albums.slice(0, 12).map(id => R.coverHTML(data, id)).join('');

  const main = `    <div class="wrap">
      <div class="edit-head">
        <div>
          <div class="kicker">MY RECORD STORE · EDIT MODE</div>
          <h2>装修我的唱片店</h2>
        </div>
        <span class="pill gold" id="editStatus">编辑中 · 实时预览</span>
        <div class="sp">
          <button class="btn btn-ghost btn-sm" id="edDraft" type="button">保存草稿</button>
          <button class="btn btn-primary btn-sm" id="edPublish" type="button">保存并看看我的店 →</button>
        </div>
      </div>
      <div class="edit-grid">
        <div class="ed-left">
          <div class="ed-sec">
            <div class="panel-label">01 · 店名与招牌</div>
            <label for="edName">店名（≤ 14 字）</label>
            <input type="text" id="edName" maxlength="14" value="${esc(store.name)}" placeholder="给你的店起个名字">
            <div style="height:10px"></div>
            <label for="edMotto">一句话签名（≤ 34 字）</label>
            <input type="text" id="edMotto" maxlength="34" value="${esc(store.mottoRaw)}" placeholder="用一句话说出你的店">
          </div>
          <div class="ed-sec">
            <div class="panel-label">02 · 招牌主题 <small>· 每家店都可以有自己的颜色</small></div>
            <div class="themes" id="edThemes">${themesHtml}</div>
          </div>
          <div class="ed-sec">
            <div class="panel-label">03 · 布置唱片墙 <small>· 拖拽排序，墙上最多 12 张</small></div>
            <div class="sort-list" id="edList">${listHtml}</div>
            <div class="ed-hint">从曲库添加镇店唱片（点一下上墙，再点一下取下）</div>
            <div class="tray" id="edTray">${trayHtml}</div>
          </div>
          <div class="ed-sec">
            <div class="panel-label">04 · 店主的故事 <small>· 这家店为什么开</small></div>
            <textarea id="edStory" maxlength="220" placeholder="讲讲这家店为什么开…">${esc(store.story)}</textarea>
            <div class="ed-hint"><span id="edStoryN">${store.story.length}</span> / 220 字。故事写得越真，来逛店的人越愿意留下。</div>
          </div>
        </div>
        <aside class="pv-card" id="pvCard" style="--sign:${esc(theme.sign)};--tint:${esc(theme.tint)}" aria-label="实时预览">
          <div class="pv-bar"><i></i><i></i><i></i> store.html?store=azhe <span style="margin-left:auto;color:var(--gold)">实时预览</span></div>
          <div class="pv-banner" id="pvBanner">
            <div class="neon" id="pvNeon">${esc(store.name)}</div>
            <div class="pv-est">EST. ${esc(base.est)} · ${esc(base.city)} · ${esc(base.code)}</div>
          </div>
          <div class="pv-body">
            <div class="pv-owner"><div class="avatar ${esc(base.av)}">${esc(base.initial)}</div><div><b id="pvOwnerName">${esc(store.name)}</b><small>店主 ${esc(base.owner)} · ${esc(base.city)}</small></div></div>
            <p class="pv-motto" id="pvMotto">${esc(store.mottoRaw ? '“' + store.mottoRaw + '”' : '还没有签名，写一句吧…')}</p>
            <div class="pv-wall" id="pvWall">${pvWall}</div>
            <div class="pv-story" id="pvStory" style="white-space:pre-line">${esc(store.story || '店主还没有写故事…')}</div>
            <div class="pv-foot"><span>在仓 <b id="pvCount">${store.albums.length}</b> 张</span><span>主题 · <b id="pvTheme">${esc(theme.label)}</b></span><span>访客视角</span></div>
          </div>
        </aside>
      </div>
    </div>`;

  return layout({
    page: 'edit',
    title: '装修我的唱片店 · 音乐仓',
    description: '装修属于你的个人唱片店：店名、签名、4 套霓虹主题、最多 12 张唱片墙、店主故事与实时预览，发布后回写店铺页并保存在本机。',
    main,
    scripts: ['edit']
  });
}

/* ============================================================
 * P04 专辑详情
 * ============================================================ */
function renderAlbumStatic(id, sid) {
  const a = data.albums[id];
  const s = Object.assign({ id: sid }, data.stores[sid]);
  const others = data.storeOrder.filter(k => k !== sid && data.stores[k].albums.indexOf(id) >= 0);
  const othersHtml = others.length ? others.map(k => {
    const o = data.stores[k];
    return `<a class="other-item" href="store.html?store=${k}">${R.coverHTML(data, id)}<span class="oi"><b>《${esc(a.title)}》在「${esc(o.name)}」</b><small>店主 ${esc(o.owner)} · ${esc(o.city)} · ${esc(o.since)}</small><p>${esc(o.motto)}</p></span><span class="arr">去店里看看 →</span></a>`;
  }).join('') : `<div class="other-item" style="cursor:default">${R.coverHTML(data, id)}<span class="oi"><b>暂时只有这一家店藏着这张唱片</b><small>成为下一个把它放上唱片墙的人吧</small></span></div>`;
  return {
    html: `<div class="wrap" id="albumMain">
      <div class="crumb">
        <a href="index.html">首页</a><span>/</span>
        <a href="store.html?store=${sid}" id="dtCrumbStore">${esc(s.name)}</a><span>/</span>
        <span id="dtCrumb">《${esc(a.title)}》</span>
      </div>
      <div class="detail-grid">
        <div class="detail-left">
          <div class="detail-stage">
            <div class="disc ${esc(a.lab || '')}" id="dtDisc"><div class="lab"><b id="dtDiscT">${esc(a.ct)}</b><small id="dtDiscA">${esc(a.artist)} · ${a.year}</small><small>SIDE A · 33⅓ RPM</small></div></div>
            <div class="sleeve" id="dtCover">${R.coverHTML(data, id)}</div>
          </div>
          <div class="panel spec" id="dtSpec">
            ${[['介质', a.media], ['版本', a.edition], ['品相', a.condition], ['厂牌', a.label], ['发行年份', String(a.year)], ['交流状态', a.status === '可交流' ? '可交流 · 线下自行联系' : '只陈列 · 非卖品']].map(r => `<div class="spec-row"><span>${esc(r[0])}</span><b>${esc(r[1])}</b></div>`).join('')}
          </div>
          <div class="panel in-store">
            <div class="avatar ${esc(s.av)}" id="dtOwnerAv">${esc(s.initial)}</div>
            <div><small>这张唱片在</small><b id="dtOwnerStore">${esc(s.name)}</b></div>
            <a class="btn btn-ghost btn-sm" id="dtGoStore" href="store.html?store=${sid}">去店里看看 →</a>
          </div>
        </div>
        <div class="detail-main">
          <div class="chips" id="dtTags"><span class="pill ${a.status === '可交流' ? 'pink' : 'gold'}">${a.status === '可交流' ? '✦ 店主可交流' : '✦ 只陈列 · 非卖'}</span><span class="pill${a.region === '海外' ? ' cyan' : ''}">${esc(a.region)}</span>${a.tags.map(t => `<span class="pill">#${esc(t)}</span>`).join('')}</div>
          <h1 id="dtTitle">${esc(a.title)}</h1>
          <div class="dt-artist" id="dtArtist">${esc(a.artist)} <span>· ${a.year} · ${esc(a.label)}</span></div>
          <div class="dt-actions">
            <button class="btn btn-primary btn-sm" id="dtLike" type="button">♡ 共鸣 <b id="dtLikeN">${fmt(a.likes)}</b></button>
            <button class="btn btn-ghost btn-sm" id="dtStickerBtn" type="button">✦ 贴贴纸 <b id="dtStickerN">${fmt(a.stickers)}</b></button>
            <button class="btn btn-ghost btn-sm" type="button" data-scroll="dtEcho">✎ 留言</button>
            <button class="btn btn-ghost btn-sm" id="dtFav" type="button" aria-pressed="false">☆ 收藏</button>
          </div>
          <div class="story-body">
            <div class="panel-label">专辑背后的故事 · 店主手记</div>
            <blockquote id="dtQuote">“${esc(a.quote)}”</blockquote>
            <div id="dtStory">${a.story.map(p => `<p>${esc(p)}</p>`).join('')}</div>
          </div>
          <section class="panel tracks" aria-label="曲目与高潮金句">
            <div class="panel-label">曲目 · 高潮金句 <small>不放整首，只记住最心动的那一句；想听整首，去音乐平台</small></div>
            <ol id="dtTracks">${R.tracksHTML(data, id)}</ol>
            <div class="tracks-note">✦ 站内不存放、不播放任何音频，只保留歌名、歌手与金句文字。金句为店主手记或短引用，版权归原权利人所有；想听整首，点上方平台按钮前往 QQ 音乐 / 网易云音乐 / Apple Music（新窗口打开）。</div>
          </section>
          <section class="echo" id="dtEcho" aria-label="同好回声">
            <div class="sec-head"><h3>同好回声</h3><span class="hint" id="dtEchoN">共 ${a.comments.length} 条回声，来自同样听过这张唱片的人</span></div>
            <div id="dtComments">${a.comments.map(c => R.albumCommentHTML(c, false)).join('')}</div>
            <div class="msg-form" style="margin-top:12px"><input id="dtCmtInput" type="text" maxlength="200" placeholder="说说这张唱片和你的故事…" aria-label="专辑留言"><button class="btn btn-primary btn-sm" id="dtCmtSend" type="button">留言</button></div>
          </section>
          <section class="same-album" style="padding:30px 0 4px" aria-label="同一张专辑在别的店">
            <div class="sec-head"><h3>同一张专辑，在别的店里</h3><span class="hint">同一张唱片，不同的人，不同的故事</span></div>
            <div class="other-stories" id="dtOthers">${othersHtml}</div>
          </section>
        </div>
      </div>
    </div>`
  };
}

function buildAlbum() {
  const { html } = renderAlbumStatic('kiss', 'azhe');
  return layout({
    page: 'album',
    title: '专辑详情 · 音乐仓',
    description: '专辑背后的店主手记与曲目高潮金句卡片：不放音频，只留文字与 CSS 波形，想听整首可新窗口跳转 QQ 音乐 / 网易云音乐 / Apple Music 搜索。',
    main: html,
    scripts: ['album']
  });
}

/* ============================================================
 * P05 音乐故事
 * ============================================================ */
function buildStories() {
  const lead = R.storyCardHTML(data, data.stories[0], 0, true);
  const rest = data.stories.slice(1).map((s, i) => R.storyCardHTML(data, s, i, false)).join('');
  const chips = data.topics.map(t => `<button type="button" class="chip${t.k === 'all' ? ' on' : ''}" data-topic="${t.k}" aria-pressed="${t.k === 'all'}">${esc(t.label)}</button>`).join('');
  const topicOptions = data.topics.filter(t => t.k !== 'all').map(t => `<option value="${t.k}">${esc(t.label)}</option>`).join('');
  const albumOptions = Object.keys(data.albums).map(id => {
    const a = data.albums[id];
    return `<option value="${id}">《${esc(a.title)}》· ${esc(a.artist)}</option>`;
  }).join('');

  const main = `    <div class="masthead">
      <div class="kicker" style="justify-content:center">STORIES · 音乐故事</div>
      <h2>每张唱片背后，都住着一段人生</h2>
      <p>读别人的故事，也写下你的那一段。</p>
      <div class="chips" id="storyChips">${chips}</div>
      <div class="masthead-cta"><button class="btn btn-primary btn-sm" type="button" data-open-story-compose>✎ 写故事</button></div>
    </div>
    <div class="wrap" style="padding-bottom:10px">
      <div id="storyList">
        <div id="storyLead">${lead}</div>
        <div class="story-grid" id="storyGrid">${rest}</div>
      </div>
    </div>`;

  const extra = `  <div class="reader" id="reader" role="dialog" aria-modal="true" aria-label="沉浸式故事阅读">
    <div class="reader-inner">
      <button class="reader-close" id="readerClose" type="button">✕ 收起故事</button>
      <div id="readerContent"></div>
    </div>
  </div>

  <div class="modal" id="storyModal" role="dialog" aria-modal="true" aria-labelledby="storyModalTitle">
    <div class="modal-card wide">
      <div class="modal-head">
        <div><div class="kicker">WRITE A STORY</div><h2 id="storyModalTitle">写下你的唱片故事</h2><p>游客可直接写，首期只保存在当前浏览器；发布前会做基础敏感词过滤。</p></div>
        <button class="modal-close" type="button" data-close-modal aria-label="关闭写故事">✕</button>
      </div>
      <form id="storyForm" novalidate>
        <div class="field"><label for="storyTitle">标题（2–40 字）</label><input id="storyTitle" type="text" maxlength="40" placeholder="例如：那盘卡带陪我坐过的绿皮火车" required></div>
        <div class="field-row">
          <div class="field"><label for="storyTopic">话题</label><select id="storyTopic">${topicOptions}</select></div>
          <div class="field"><label for="storyAlbum">故事里的唱片</label><select id="storyAlbum">${albumOptions}</select></div>
        </div>
        <div class="field"><label for="storyBody">正文（至少 10 字，空行分段）</label><textarea id="storyBody" maxlength="1200" placeholder="写下这张唱片和你的故事…" required></textarea><span class="hint">发布前请确认内容原创或已获授权；站内不存放音频。</span></div>
        <div class="form-error" id="storyFormError" role="alert"></div>
        <div class="form-actions"><button class="btn btn-primary btn-sm" id="storySubmit" type="submit">发布故事</button><button class="btn btn-ghost btn-sm" type="button" data-close-modal>先不写</button></div>
      </form>
    </div>
  </div>`;

  return layout({
    page: 'stories',
    title: '音乐故事 · 音乐仓',
    description: '杂志感音乐故事列表与沉浸式阅读浮层：按话题筛选，读唱片背后的故事，也可直接写下自己的那一段。',
    main,
    extra,
    scripts: ['stories']
  });
}

/* ============================================================
 * P06 同好广场
 * ============================================================ */
function buildSquare() {
  const feedHtml = data.square.feed.map(item => R.feedItemHTML(data, item, {
    liked: false,
    fav: false,
    comments: (data.square.feedComments[item.id] || []).slice()
  })).join('');
  const topics = data.square.topics.map(t => `<button class="topic" type="button" data-search-tag="${esc(t.tag)}"><span><em>#</em>${esc(t.tag.replace(/^#/, ''))}</span><b>${esc(t.count)}</b></button>`).join('');
  const owners = data.square.owners.map(o => `<a class="rank" href="store.html?store=${o.storeId}"><span class="avatar ${esc(o.av)}">${esc(o.initial)}</span><span><b>${esc(o.name)}</b><small>${esc(o.store)}</small></span><span class="no">${esc(o.no)}</span></a>`).join('');
  const albumOptions = Object.keys(data.albums).map(id => {
    const a = data.albums[id];
    return `<option value="${id}">《${esc(a.title)}》· ${esc(a.artist)}</option>`;
  }).join('');
  const ev = data.events.featured;

  const main = `    <div class="wrap">
      <div class="ev-hero">
        <div>
          <div class="kicker">COMMUNITY SQUARE</div>
          <h2>同好广场 <span class="grad-text">·</span> 这里正在发生</h2>
          <p>新开的店、新写的故事、刚被贴上墙的唱片——都在这儿。首期以动态、话题和评论为主，不做私信和群组。</p>
        </div>
      </div>
      <div class="sq-grid">
        <div>
          <div class="composer">
            <span class="avatar av-azhe">哲</span>
            <button class="fake-input" id="fakeComposer" type="button">今天，你的唱片在听什么？</button>
            <a class="pill gold" href="stories.html?compose=1">✎ 写故事</a>
            <button class="pill pink" type="button" data-open-post="album">📷 晒唱片</button>
          </div>
          <div class="sq-tabs chips" id="sqTabs">
            <button class="chip on" type="button" data-sq="all" aria-pressed="true">全部</button>
            <button class="chip" type="button" data-sq="store" aria-pressed="false">新开的店</button>
            <button class="chip" type="button" data-sq="story" aria-pressed="false">新故事</button>
            <button class="chip" type="button" data-sq="album" aria-pressed="false">新专辑上墙</button>
            <button class="chip" type="button" data-sq="talk" aria-pressed="false">同好闲聊</button>
          </div>
          <div id="sqFeed">${feedHtml}</div>
        </div>
        <aside>
          <div class="side-card">
            <h4><i>#</i>话题广场</h4>
            ${topics}
          </div>
          <div class="side-card">
            <h4>本周活跃店主</h4>
            ${owners}
          </div>
          <div class="side-event">
            <span class="pill gold">活动预告</span>
            <b>${esc(ev.title)}</b>
            <small>${esc(ev.date)} · 上海 · 限量 60 席</small>
            <a class="btn btn-ghost btn-sm" style="height:32px;font-size:12px" href="events.html">查看详情 →</a>
          </div>
        </aside>
      </div>
    </div>`;

  const extra = `  <div class="modal" id="postModal" role="dialog" aria-modal="true" aria-labelledby="postModalTitle">
    <div class="modal-card">
      <div class="modal-head">
        <div><div class="kicker">SHARE</div><h2 id="postModalTitle">发一条动态</h2><p>首期只支持评论与贴纸；动态保存在当前浏览器，发布前做基础敏感词过滤。</p></div>
        <button class="modal-close" type="button" data-close-modal aria-label="关闭发动态">✕</button>
      </div>
      <form id="postForm" novalidate>
        <div class="field"><label for="postType">动态类型</label><select id="postType"><option value="talk">同好闲聊</option><option value="album">新专辑上墙</option></select></div>
        <div class="field" id="postAlbumField" hidden><label for="postAlbum">选择一张唱片</label><select id="postAlbum">${albumOptions}</select></div>
        <div class="field"><label for="postText">想说的话（闲聊至少 4 字；晒唱片可留一句手记）</label><textarea id="postText" maxlength="400" placeholder="今天，你的唱片在听什么？"></textarea></div>
        <div class="form-error" id="postError" role="alert"></div>
        <div class="form-actions"><button class="btn btn-primary btn-sm" id="postSubmit" type="submit">发布动态</button><button class="btn btn-ghost btn-sm" type="button" data-close-modal>取消</button></div>
      </form>
    </div>
  </div>`;

  return layout({
    page: 'square',
    title: '同好广场 · 音乐仓',
    description: '音乐仓同好广场：新开的店、新故事、新专辑上墙与同好闲聊。只做评论与贴纸，无私信、无群组、无直播。',
    main,
    extra,
    scripts: ['square']
  });
}

/* ============================================================
 * P07 线下活动
 * ============================================================ */
function buildEvents() {
  const ef = data.events.featured;
  const flow = ef.flow.map(x => `<li><time>${esc(x.time)}</time><span><b>${esc(x.title)}</b> · ${esc(x.text)}</span></li>`).join('');
  const main = `    <div class="wrap">
      <div class="ev-hero">
        <div>
          <div class="kicker">OFFLINE LISTENING PARTY</div>
          <h2>唱片之外，现场相见 <span class="grad-text">·</span> 线下音乐品鉴会</h2>
          <p>带上你的第一张实体专辑，来听一整张唱片从头转到尾。首期作为入口与预告：只收集报名意向，不收费、不售票；正式售票留待后续探索。</p>
        </div>
        <span class="pill gold">线下评鉴会 · 预告与意向登记</span>
      </div>

      <section class="ev-feature" aria-labelledby="featuredEventTitle">
        <div class="ev-poster">
          <div class="disc"><div class="lab"><b>吻别</b><small>张学友 · 1993</small><small>SIDE A · 33⅓ RPM</small></div></div>
          <div>
            <span class="pill pink">${esc(ef.pill)}</span>
            <h3 id="featuredEventTitle">${ef.titleLines.map(esc).join('<br>')}</h3>
          </div>
          <div>
            <div class="ev-when"><span class="ev-date">${esc(ef.date)}</span><span class="pill">${esc(ef.time)}</span></div>
            <div class="ev-sub" style="margin-top:8px">${esc(ef.place)}<br>发起人：${esc(ef.host)}</div>
          </div>
        </div>
        <div class="ev-info">
          <div class="panel-label">那一晚，我们这样度过</div>
          <p>${esc(ef.intro)}</p>
          <ul class="ev-flow">${flow}</ul>
          <div class="ev-cta">
            <button class="btn btn-primary btn-sm" id="evJoin" type="button" aria-pressed="false">✦ 我想参加 · 登记意向</button>
            <small id="evJoinNote">已有 <b id="evJoinN">${ef.baseIntents}</b> 位同好登记意向。首期仅收集意向，不收取任何费用。</small>
          </div>
        </div>
      </section>

      <section class="sec-sm">
        <div class="sec-head"><h3>更多同城品鉴会</h3><span class="hint">由各地店主自发发起 · 预告阶段</span></div>
        <div class="ev-list">${R.upcomingEventsHTML(data)}</div>
      </section>

      <section class="sec-sm" style="padding-bottom:10px">
        <div class="sec-head"><h3>唱片之外，更多可能</h3><span class="hint">以下为后续探索方向，首期不做上线</span></div>
        <div class="ev-future">${R.futureEventsHTML(data)}</div>
      </section>
    </div>`;

  return layout({
    page: 'events',
    title: '线下活动 · 音乐仓',
    description: '音乐仓线下音乐品鉴会预告：只收集意向、不收费不售票。查看主推活动流程、更多同城品鉴会与后续探索方向。',
    main,
    scripts: ['events']
  });
}

/* ============================================================
 * P08 我的空间
 * ============================================================ */
function buildMe() {
  const store = Object.assign({ id: 'azhe' }, data.stores.azhe);
  const favIds = data.me.favoriteAlbums;
  const follows = data.me.followedStores.map((sid, i) => R.storeCardHTML(data, sid, i)).join('');
  const myStories = data.stories.filter(s => s.author === '阿哲' && s.storeId === 'azhe');
  const myStoriesHtml = myStories.map(s => `<a class="fi-card" href="stories.html?story=${s.id}" style="margin-top:0">${R.coverHTML(data, s.album)}<span><b>${esc(s.title)}</b><small>${esc(s.topicLabel)} · ${esc(s.date)} · ♡ ${fmt(s.likes)} · 留言 ${fmt(s.cmts)}</small></span></a>`).join('');
  const given = data.me.givenStickers.map(g => `<span class="stk"><span>${esc(g.sticker)} 贴给了 ${esc(g.target)}</span> <b>× ${g.count}</b></span>`).join('');
  const received = data.stickers.map(st => `<span class="stk${st.big ? ' big' : ''}"><span>${esc(st.symbol)} ${esc(st.label)}</span> <b>${fmt(st.count)}</b></span>`).join('');
  const wall = store.albums.slice(0, 12).map(id => {
    const a = data.albums[id];
    return `<a href="album.html?id=${id}&store=azhe" title="《${esc(a.title)}》· ${esc(a.artist)}">${R.coverHTML(data, id)}</a>`;
  }).join('');
  const favHtml = favIds.map(id => {
    const a = data.albums[id];
    return `<a href="album.html?id=${id}&store=${a.store}" title="《${esc(a.title)}》· ${esc(a.artist)}">${R.coverHTML(data, id)}</a>`;
  }).join('');

  const main = `    <div class="wrap">
      <div class="me-head">
        <div class="avatar av-azhe">哲</div>
        <div>
          <h2 id="meTitleName">${esc(data.me.profile.name)}</h2>
          <p>${esc(data.me.profile.bio)}</p>
        </div>
        <div class="me-nums">
          <div><b id="meStatStore">1</b><span>我的店</span></div>
          <div><b id="meStatFav">${favIds.length}</b><span>收藏</span></div>
          <div><b id="meStatStories">${myStories.length}</b><span>故事</span></div>
          <div><b id="meStatStickers">${fmt(store.stickers)}</b><span>收到贴纸</span></div>
        </div>
      </div>
      <div class="me-tabs chips" id="meTabs" role="tablist" aria-label="我的空间分类">
        <button class="chip on" type="button" role="tab" aria-selected="true" data-metab="store">我的店</button>
        <button class="chip" type="button" role="tab" aria-selected="false" data-metab="fav">我的收藏</button>
        <button class="chip" type="button" role="tab" aria-selected="false" data-metab="stories">我的故事</button>
        <button class="chip" type="button" role="tab" aria-selected="false" data-metab="stickers">贴纸与关注</button>
      </div>

      <div class="me-panel on" id="me-store" role="tabpanel">
        <div class="me-store-card" id="meStoreCard">
          <div style="flex:1;min-width:200px">
            <div class="neon" id="meStoreName">${esc(store.name)}</div>
            <p id="meStoreMotto">${esc(store.motto)} · 在仓 ${store.albums.length} 张</p>
          </div>
          <a class="btn btn-ghost btn-sm" href="store.html?store=azhe">进店看看</a>
          <a class="btn btn-primary btn-sm" href="edit.html">✦ 装修我的店</a>
        </div>
        <div class="sec-head" style="margin-top:22px"><h3>我的唱片墙</h3><span class="hint">点击任意一张，查看它的故事</span></div>
        <div class="me-mini-wall" id="meWall">${wall}</div>
      </div>

      <div class="me-panel" id="me-fav" role="tabpanel">
        <div class="sec-head"><h3>我收藏的唱片</h3><span class="hint">☆ 收藏 · 想拥有 · 共鸣过的唱片都在这里</span></div>
        <div class="me-mini-wall" id="meFav" style="grid-template-columns:repeat(auto-fill,minmax(120px,1fr))">${favHtml}</div>
        <div class="sec-head" style="margin-top:26px"><h3>我关注的店</h3></div>
        <div class="store-grid" id="meFollows">${follows}</div>
      </div>

      <div class="me-panel" id="me-stories" role="tabpanel">
        <div class="sec-head"><h3>我写的故事</h3><a class="more" href="stories.html?compose=1">✎ 写新故事</a></div>
        <div class="me-stories" id="meStories">${myStoriesHtml}</div>
      </div>

      <div class="me-panel" id="me-stickers" role="tabpanel">
        <div class="sec-head"><h3>贴纸记录</h3><span class="hint" id="meReceivedTotal">访客贴给我的 · 一共 ${fmt(store.stickers)} 张</span></div>
        <div class="sticker-log" id="meReceivedStickers">${received}</div>
        <div class="sec-head" style="margin-top:26px"><h3>我贴给别人的</h3><span class="hint">贴纸是最轻的共鸣</span></div>
        <div class="sticker-log" id="meGivenStickers">${given}</div>
        <div class="sec-head" style="margin-top:26px"><h3>我关注的店</h3><span class="hint">关注后会出现在「我的收藏」中</span></div>
        <div class="follow-list" id="meFollowList">${data.me.followedStores.map(sid => `<a class="chip" href="store.html?store=${sid}">${esc(data.stores[sid].name)}</a>`).join('')}</div>
      </div>
    </div>`;

  return layout({
    page: 'me',
    title: '我的空间 · 音乐仓',
    description: '本机游客（示例角色阿哲）的个人空间：我的店、收藏的唱片、关注店铺、我写的故事与贴纸记录。无登录注册、无交易模块。',
    main,
    scripts: ['me']
  });
}

/* ============================================================
 * 写入 8 个页面
 * ============================================================ */
const pages = {
  'index.html': buildHome(),
  'store.html': buildStore(),
  'edit.html': buildEdit(),
  'album.html': buildAlbum(),
  'stories.html': buildStories(),
  'square.html': buildSquare(),
  'events.html': buildEvents(),
  'me.html': buildMe()
};

for (const [file, html] of Object.entries(pages)) {
  writeFileSync(join(ROOT, file), html, 'utf8');
  console.log('built', file, html.length + ' bytes');
}
console.log('✓ 8 pages built from data modules');
