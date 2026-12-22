/* 音乐仓 · 数据与静态产物校验（零依赖）
 * 运行：node scripts/validate.mjs
 */
import { createRequire } from 'node:module';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const require = createRequire(import.meta.url);
const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const data = require(join(ROOT, 'assets/js/data.js'));
const R = require(join(ROOT, 'assets/js/render.js'));

const errors = [];
const checks = [];
function ok(name, cond, detail) {
  if (cond) checks.push(name);
  else errors.push(name + (detail ? ' — ' + detail : ''));
}

/* ---------- 数据模型 / 示例数据 ---------- */
const albumIds = Object.keys(data.albums);
ok('专辑数量 = 12', albumIds.length === 12, '实际 ' + albumIds.length);
ok('店铺数量 = 5', Object.keys(data.stores).length === 5, '实际 ' + Object.keys(data.stores).length);
ok('店铺顺序 = 5', data.storeOrder.length === 5);
ok('故事数量 = 6', data.stories.length === 6, '实际 ' + data.stories.length);
ok('话题 = 7（全部 + 6 话题）', data.topics.length === 7);
ok('主题 = 4 套', Object.keys(data.themes).length === 4);
ok('贴纸类型 = 6 种', data.stickers.length === 6);

const requiredAlbumFields = ['title', 'ct', 'artist', 'year', 'label', 'media', 'region', 'edition', 'condition', 'status', 'cover', 'store', 'tags', 'likes', 'stickers', 'quote', 'story', 'tracks', 'comments'];
albumIds.forEach(id => {
  const a = data.albums[id];
  requiredAlbumFields.forEach(f => ok(`专辑 ${id} 字段 ${f}`, a[f] !== undefined && a[f] !== null, '缺失'));
  ok(`专辑 ${id} 店主手记 2 段`, Array.isArray(a.story) && a.story.length === 2);
  ok(`专辑 ${id} 属于有效店铺`, !!data.stores[a.store]);
  ok(`专辑 ${id} 曲目数量与金句一一对应`, a.tracks.length === (data.hooks[id] || []).length, `tracks ${a.tracks.length} vs hooks ${(data.hooks[id] || []).length}`);
  ok(`专辑 ${id} 状态仅可交流/只陈列`, a.status === '可交流' || a.status === '只陈列');
  ok(`专辑 ${id} 无价格字段`, !('price' in a) && !('purchase' in a));
});

let hookTotal = 0;
Object.keys(data.hooks).forEach(aid => {
  ok(`金句所属专辑 ${aid} 存在`, !!data.albums[aid]);
  data.hooks[aid].forEach((h, i) => {
    hookTotal++;
    const len = Array.from(h).length;
    ok(`金句 ${aid}[${i}] ≤ 20 字`, len <= 20, `实际 ${len} 字：${h}`);
    ok(`金句 ${aid}[${i}] 非空`, h.trim().length > 0);
  });
});
ok('金句总数 = 73', hookTotal === 73, '实际 ' + hookTotal);

Object.keys(data.stores).forEach(sid => {
  const s = data.stores[sid];
  ['name', 'owner', 'av', 'initial', 'city', 'est', 'since', 'code', 'sign', 'tint', 'motto', 'albums', 'storyQ', 'storyP', 'storySign'].forEach(f => {
    ok(`店铺 ${sid} 字段 ${f}`, s[f] !== undefined && s[f] !== null, '缺失');
  });
  ok(`店铺 ${sid} 唱片墙 1–12 张`, s.albums.length >= 1 && s.albums.length <= 12, '实际 ' + s.albums.length);
  s.albums.forEach(id => ok(`店铺 ${sid} 引用合法专辑 ${id}`, !!data.albums[id]));
});

data.stories.forEach(s => {
  ok(`故事 ${s.id} 引用合法专辑`, !!data.albums[s.album]);
  ok(`故事 ${s.id} 引用合法店铺`, !!data.stores[s.storeId]);
  ok(`故事 ${s.id} 话题有效`, s.topic !== 'all' && data.topics.some(t => t.k === s.topic));
  ok(`故事 ${s.id} 正文 3–4 段`, Array.isArray(s.body) && s.body.length >= 3 && s.body.length <= 4, '实际 ' + (s.body || []).length);
  ok(`故事 ${s.id} 摘要非空`, !!s.excerpt);
});

/* ---------- 平台链接 ---------- */
ok('平台配置 3 个', data.platformOrder.join(',') === 'qq,netease,apple');
data.platformOrder.forEach(pid => {
  const p = data.platforms[pid];
  ok(`平台 ${pid} 使用 https`, p && p.url.startsWith('https://'));
  ok(`平台 ${pid} 包含 {query} 占位符`, p && p.url.indexOf('{query}') >= 0);
  const u = R.platformUrl(data, pid, '吻别', '张学友');
  ok(`平台 ${pid} 搜索词正确编码`, u.indexOf(encodeURIComponent('吻别 张学友')) >= 0, u);
});
ok('平台链接不含内嵌播放器', data.platformOrder.every(pid => !/player|iframe|embed/i.test(data.platforms[pid].url)));

/* ---------- 静态产物 ---------- */
const pages = ['index.html', 'store.html', 'edit.html', 'album.html', 'stories.html', 'square.html', 'events.html', 'me.html'];
pages.forEach(p => {
  const full = join(ROOT, p);
  ok(`页面 ${p} 存在`, existsSync(full));
  if (!existsSync(full)) return;
  const html = readFileSync(full, 'utf8');
  ok(`${p} 有标题与描述`, /<title>[^<]+<\/title>/.test(html) && /<meta name="description"/.test(html));
  ok(`${p} 有吸顶导航与移动菜单`, html.includes('site-header') && html.includes('mobileNav'));
  ok(`${p} 有页脚`, html.includes('<footer class="foot">'));
  ok(`${p} 无 audio 元素/音频文件`, !/<audio\b/i.test(html) && !/\.(mp3|wav|ogg|m4a|flac|aac)\b/i.test(html));
  ok(`${p} 无播放器/下载入口`, !/<audio\b|<video\b|下载整首|播放按钮|播放控件|模拟播放进度|playButton|audioPlayer/i.test(html));
  ok(`${p} 无外部脚本/样式依赖`, !/<script[^>]+src="https?:/.test(html) && !/<link[^>]+href="https?:/.test(html));
  ok(`${p} 无价格/购买/下单/支付入口`, !/(¥|￥|立即购买|加入购物车|立即下单|去支付|立即支付|结算)/.test(html));
  ok(`${p} 无登录/注册入口`, !/登录|注册|短信验证码/.test(html.replace(/无登录注册|无登录|不做登录注册|无需登录注册/g, '')));
  ok(`${p} 引用本地样式与脚本`, html.includes('assets/css/tokens.css') && html.includes('assets/js/core.js'));
});

const albumHtml = readFileSync(join(ROOT, 'album.html'), 'utf8');
ok('专辑页有 3 平台新窗口链接', albumHtml.includes('y.qq.com') && albumHtml.includes('music.163.com') && albumHtml.includes('music.apple.com') && (albumHtml.match(/target="_blank"/g) || []).length >= 18);
ok('专辑页曲目卡片有高潮金句标签', albumHtml.includes('高潮一句'));
ok('专辑页有站内无音频说明', albumHtml.includes('站内不存放、不播放任何音频'));

const cssText = ['tokens.css', 'base.css', 'components.css', 'pages.css', 'responsive.css']
  .map(f => readFileSync(join(ROOT, 'assets/css', f), 'utf8')).join('\n');
ok('CSS 含 prefers-reduced-motion', cssText.includes('prefers-reduced-motion'));
ok('CSS 含 1320/1400 最大宽度令牌', cssText.includes('--maxw: 1320px') && cssText.includes('--maxw: 1400px'));
ok('CSS 含 860/760/720/640/520 断点', ['860', '760', '720', '640', '520'].every(bp => cssText.includes('@media (max-width: ' + bp + 'px)')));
ok('CSS 导航/浮层 fixed 定位', cssText.includes('position: sticky') && cssText.includes('position: fixed'));
ok('CSS 无外链资源', !/url\(\s*["']?https?:/i.test(cssText));

const jsFiles = ['data.js', 'render.js', 'core.js', 'home.js', 'store.js', 'edit.js', 'album.js', 'stories.js', 'square.js', 'events.js', 'me.js'];
jsFiles.forEach(f => {
  const src = readFileSync(join(ROOT, 'assets/js', f), 'utf8');
  ok(`${f} 无音频 API`, !/new\s+Audio\b|AudioContext|HTMLAudioElement/.test(src));
  ok(`${f} 无外部依赖`, !/https?:\/\/(?!y\.qq\.com|music\.163\.com|music\.apple\.com)/.test(src));
});
const coreSrc = readFileSync(join(ROOT, 'assets/js/core.js'), 'utf8');
ok('核心包含 localStorage 持久化', coreSrc.includes('localStorage.setItem') && coreSrc.includes('localStorage.getItem'));
ok('核心包含基础敏感词过滤', coreSrc.includes('hasBlockedWord') && data.blockedWords.length > 0);

/* ---------- 种子快照（如已生成） ---------- */
const seedPath = join(ROOT, 'data/seed.json');
if (existsSync(seedPath)) {
  try {
    const seed = JSON.parse(readFileSync(seedPath, 'utf8'));
    ok('data/seed.json 专辑数一致', Object.keys(seed.albums || {}).length === 12);
    ok('data/seed.json 店铺数一致', Object.keys(seed.stores || {}).length === 5);
    ok('data/seed.json 故事数一致', (seed.stories || []).length === 6);
  } catch (e) {
    errors.push('data/seed.json 无法解析：' + e.message);
  }
}

console.log('通过检查：' + checks.length + ' 项');
if (errors.length) {
  console.error('未通过：' + errors.length + ' 项');
  errors.forEach(e => console.error('  ✗ ' + e));
  process.exit(1);
}
console.log('✓ 数据与静态产物校验全部通过');
