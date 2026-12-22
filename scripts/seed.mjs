/* 音乐仓 · 种子快照脚本（零依赖）
 * 将 assets/js/data.js 导出为 data/seed.json，供后续轻量后端 / 托管数据库导入或验收比对。
 * 运行：node scripts/seed.mjs
 */
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const require = createRequire(import.meta.url);
const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const data = require(join(ROOT, 'assets/js/data.js'));

const seed = {
  source: 'assets/js/data.js',
  version: data.version,
  albums: data.albums,
  stores: data.stores,
  storeOrder: data.storeOrder,
  stories: data.stories,
  topics: data.topics,
  hooks: data.hooks,
  themes: data.themes,
  platforms: data.platforms,
  stickers: data.stickers,
  storeComments: data.storeComments,
  events: data.events,
  square: data.square,
  me: data.me
};

mkdirSync(join(ROOT, 'data'), { recursive: true });
const out = join(ROOT, 'data/seed.json');
writeFileSync(out, JSON.stringify(seed, null, 2) + '\n', 'utf8');
console.log('✓ 已生成 data/seed.json：' + Object.keys(seed.albums).length + ' 专辑 / ' + Object.keys(seed.stores).length + ' 店 / ' + seed.stories.length + ' 故事 / ' + Object.values(seed.hooks).reduce((n, a) => n + a.length, 0) + ' 金句');
