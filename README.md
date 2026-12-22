# 音乐仓 · 首期网站

> 每个人都可以拥有属于自己的唱片店。

- 需求文档：[docs/PRD-v1.3.md](docs/PRD-v1.3.md)
- 视觉与交互参考：[prototype/yinyuecang-prototype-v1.3.html](prototype/yinyuecang-prototype-v1.3.html)
- 验收报告：[docs/ACCEPTANCE.md](docs/ACCEPTANCE.md)
- 页面截图：[docs/screenshots/](docs/screenshots/)

首期定位：纯静态、零外部依赖的华语经典唱片社区。**游客直接访问，无登录注册、无价格/购买/下单/支付、无音频文件、无真实专辑封面**；曲目区只做「高潮金句卡片 + 去听整首」平台搜索跳转。目标元旦（2027-01-01）前可上线，正式发布待 owner 确认部署方式。

## 本地运行

产物已提交在仓库根目录，**无需安装依赖、无需构建**，用任意静态服务器打开即可：

```bash
# 方式一：Python 自带静态服务器（推荐）
python3 -m http.server 4173
# 浏览器打开 http://localhost:4173/

# 方式二：npm 脚本（等价于上面的命令）
npm run serve
```

也可以直接双击 `index.html` 在浏览器打开（所有脚本均为本地 classic script，不依赖 fetch/ES Module，离线也能浏览；但仍推荐用静态服务器预览）。

页面地址：

| 页面 | 地址 | 说明 |
| --- | --- | --- |
| P01 首页 | `index.html` | Hero、滚动字幕、今日唱片店、热传故事、按年代/歌手/情绪逛、活动预告 |
| P02 个人唱片店 | `store.html?store=azhe` | 5 家店切换，主题色/背景/唱片墙/贴纸墙/留言板同步 |
| P03 装修我的店 | `edit.html` | 实时预览、4 套主题、拖拽/按钮排序、草稿与发布（本机） |
| P04 专辑详情 | `album.html?id=kiss&store=azhe` | 12 张专辑任意切换，高潮金句卡片 + 三平台新窗口搜索 |
| P05 音乐故事 | `stories.html` | 话题筛选、沉浸式阅读浮层、写故事（本机保存 + 敏感词过滤） |
| P06 同好广场 | `square.html` | 动态流筛选、贴纸/共鸣/评论/收藏/分享、发动态 |
| P07 线下活动 | `events.html` | 主推品鉴会、意向登记（本机持久化）、3 场预告、后续探索 |
| P08 我的空间 | `me.html` | 我的店、收藏、故事、贴纸与关注（本机游客：阿哲） |

## 工程结构

```text
.
├── index.html / store.html / edit.html / album.html
├── stories.html / square.html / events.html / me.html   # 构建产物：8 个预渲染页面（已提交，可直接部署）
├── assets/
│   ├── css/
│   │   ├── tokens.css       # 设计令牌：颜色/字体/圆角/动效/最大宽度 1320–1400
│   │   ├── base.css         # reset、全页深色底、可访问性、prefers-reduced-motion
│   │   ├── components.css   # 导航、页脚、按钮、封面、黑胶、卡片、Toast、弹层、表单
│   │   ├── pages.css        # P01–P08 页面级样式
│   │   └── responsive.css   # 860 / 760 / 720 / 640 / 520 断点
│   ├── js/
│   │   ├── data.js          # 唯一数据源（UMD，浏览器 window.MW.data / Node require）
│   │   ├── render.js        # 共享 HTML 渲染函数（构建脚本与浏览器共用）
│   │   ├── core.js          # localStorage 状态、搜索、弹层、导航、Toast、限流、敏感词
│   │   ├── home.js / store.js / edit.js / album.js
│   │   └── stories.js / square.js / events.js / me.js
│   └── img/                 # 仅品牌 favicon.svg 与 og-cover.svg（程序化 SVG，无真实封面）
├── data/seed.json           # 由 scripts/seed.mjs 生成的数据种子快照（供后续轻量后端/导入）
├── scripts/
│   ├── build.mjs            # 零依赖生成器：从 data.js + render.js 预渲染 8 个 HTML
│   ├── seed.mjs             # 导出 data/seed.json
│   └── validate.mjs         # 数据 / 边界 / 静态产物校验（718 项）
├── docs/
│   ├── PRD-v1.3.md
│   └── ACCEPTANCE.md
└── prototype/yinyuecang-prototype-v1.3.html
```

## 数据驱动与最小构建

- **数据源**：`assets/js/data.js` 是唯一数据源，包含 12 张专辑、5 家唱片店、6 个故事、73 首曲目金句（每句 ≤ 20 字）、4 套主题、3 个平台链接模板、6 类贴纸、活动、广场动态与“我的空间”示例数据。
- **页面生成**：`node scripts/build.mjs` 读取数据模块并预渲染 8 个 HTML 页面，产物为纯静态 HTML/CSS/JS，**已提交到仓库，部署时无需构建**。修改数据后重新运行构建即可。
- **校验**：`node scripts/validate.mjs`（或 `npm test`）校验数量、字段、金句长度、平台链接、无音频/无外链/无价格入口、响应式断点等。
- **种子快照**：`node scripts/seed.mjs` 导出 `data/seed.json`，后续如接入轻量 API 或托管数据库可直接导入。
- **零外部依赖**：无 npm 运行时依赖、无 CDN、无字体/图片外链、无 three.js；所有封面为 CSS 程序化设计，黑胶为 CSS 渐变与动画。页面加载期间不会发起任何跨域请求；仅当用户主动点击「去听整首」平台按钮时，才以新窗口打开对应平台搜索页。

### 常用命令

```bash
node scripts/build.mjs      # 重新生成 8 个 HTML（改数据/模板后执行）
node scripts/seed.mjs       # 重新生成 data/seed.json
node scripts/validate.mjs   # 数据与产物校验
python3 -m http.server 4173 # 本地预览
```

## 轻量持久化与 T7 静态取舍

首期不引入后端与账号体系，所有互动通过浏览器 `localStorage`（键名 `mw:v1`）持久化，清理站点数据即可重置演示状态：

- 装修草稿 / 发布结果（发布后回写“阿哲的旧时光唱片行”，同步店铺页、首页卡片与我的空间）
- 贴纸（店铺总数、贴纸墙分类计数、专辑贴纸、贴出记录）
- 共鸣 / 收藏 / 关注
- 店铺留言、专辑回声、故事留言、广场评论
- 活动意向登记（初始 46 位，本机登记后 +1 并持久化）
- 游客写的故事、广场动态（发布前基础敏感词过滤）
- 基础防刷：评论 0.9 秒、发布故事/动态 1.5 秒的客户端节流（仅演示级；真实多用户防刷需后端）

**取舍结论**：首期用「静态站 + localStorage」优先保证元旦上线、零运维成本与零账号门槛；代价是数据仅保存在当前浏览器、无法跨设备同步/全局统计。后续如确认轻量后端，可直接复用 `assets/js/data.js` 的数据结构与 `data/seed.json` 种子数据迁移。

## 部署方法（待 owner 确认后执行，本次未对外发布）

### 1. 个人服务器 / Nginx（推荐）

把仓库根目录（至少 `*.html`、`assets/`、`data/`）上传到服务器静态目录，例如 `/var/www/yinyuecang`：

```nginx
server {
    listen 80;
    server_name musicwarehouse.example.com;   # 上线前替换为已备案域名
    root /var/www/yinyuecang;
    index index.html;

    # 扁平静态页面，无需重写；不存在的路径返回 404
    location / {
        try_files $uri $uri/ =404;
    }

    # 静态资源缓存（HTML 不缓存，便于更新）
    location ~* \.(css|js|svg|png|jpg|webp|woff2)$ {
        expires 7d;
        add_header Cache-Control "public";
    }
    location ~* \.html$ {
        add_header Cache-Control "no-cache";
    }

    gzip on;
    gzip_types text/css application/javascript image/svg+xml;

    # 上线前按需配置 HTTPS（certbot 等）
}
```

```bash
sudo nginx -t && sudo systemctl reload nginx
```

> 所有链接均为相对路径，放在域名根目录或子目录（如 `/yinyuecang/`）都能正常工作。

### 2. GitHub Pages

仓库已包含 `.nojekyll`，合并到 `main` 后：

1. 打开 GitHub 仓库 → **Settings → Pages**
2. Source 选择 **Deploy from a branch** → Branch 选择 `main` / `/(root)` → Save
3. 等待 Pages 构建完成，访问 `https://<username>.github.io/yinyuecang/`

### 3. 任意静态托管

上传根目录 HTML、`assets/`（`data/` 可选）到对象存储 / CDN / 静态托管即可，无需 Node 运行时。

### 上线前检查清单

- [ ] owner 确认部署方式与域名；配置 HTTPS
- [ ] ICP 备案与在线音乐相关资质确认（PRD §5 合规提醒，建议法务过一遍）
- [ ] 逐条替换/确认 73 条高潮金句的授权或原创版权，保留投诉下架通道
- [ ] 实测 QQ 音乐 / 网易云音乐 / Apple Music 搜索页在目标网络环境下的可访问性
- [ ] Safari / Edge / iOS Safari / Android Chrome / 微信内置浏览器真机复测
- [ ] 如需要跨设备互动与全局统计，确认轻量后端方案（当前为本地演示）

## T1–T8 完成情况

| 编号 | 任务 | 状态 | 交付与验收摘要 |
| --- | --- | --- | --- |
| T1 | 前端工程初始化 + 设计令牌/组件库 | ✅ | 5 份 CSS 分层（tokens/base/components/pages/responsive）；8 页面路由；暗色主题与原型一致；860/760/720/640/520 断点生效 |
| T2 | 静态页面还原（P01/P02/P05/P06/P07/P08） | ✅ | 6 个非动效页面按原型还原并数据驱动；卡片/筛选/阅读浮层/发动态/意向登记可交互；全站无价格/购买入口 |
| T3 | 浏览器适配与响应式 | ✅ | 独立打开无模拟外框/无留白/整页自然滚动；导航吸顶；内容最大宽度 1320/1400；浮层 fixed；1920/1440/390/360 无横向滚动；零外链、离线可开 |
| T4 | 我的唱片店编辑态 | ✅ | 店名/签名/4 主题/唱片墙（拖拽 + 上下移 + 移除 + 曲库增删，最多 12 张）/故事字数统计；实时预览；草稿本地保存；发布回写店铺页、首页与我的空间 |
| T5 | 内容与数据模型 + 示例数据 | ✅ | 12 专辑 / 5 店 / 6 故事 / 73 金句；`data.js` + `render.js` 数据驱动；`seed.mjs` 导出种子快照；`validate.mjs` 校验金句 ≤ 20 字 |
| T6 | 曲目「高潮金句卡片 + 去听整首」 | ✅ | 每首歌一张文字卡片（序号/歌名/歌手/高潮一句/引号/渐变光条/CSS 波形）+ QQ 音乐/网易云/Apple Music 新窗口搜索链接；无 audio、无播放控件、无音频文件 |
| T7 | 互动能力 | ✅（静态方案） | 贴纸/共鸣/收藏/关注/留言/评论/活动意向/写故事/发动态/站内搜索；localStorage 持久化；基础敏感词过滤 + 客户端节流；无账号体系 |
| T8 | 占位素材、测试与上线准备 | ✅（待发布） | 仅 CSS/SVG 程序化封面与品牌图；数据/产物校验 718 项通过；Chrome 桌面/移动端验收与截图；README 部署说明；未对外发布，等 owner 确认 |

## 实现说明与决策记录

- **原型单文件 → 多页静态站**：按页面拆分为 8 个真实 HTML + 分层 CSS/JS + 数据模块，保留原型 v1.3 视觉与微动效（悬停起浮、封套抽黑胶、霓虹闪烁、滚动字幕、波形、贴纸飘字），移除模拟浏览器外框、原型说明抽屉与所有入页特效。
- **金句校验修正**：原型的 `FOR YOU` 第 4 首金句「HEY REPORTER!：把城市唱成情书」为 21 字，超过 PRD ≤ 20 字要求，已调整为「HEY REPORTER!：城市情书」（18 字）。
- **去交易化措辞**：为严格避免价格/交易联想，将专辑故事中的「价格不谈」改为「只聊歌，不谈别的」，将广场文案「不买东西也欢迎」改为「空手来也欢迎」；全站无价格、购买、下单、支付入口。
- **我的空间收藏数**：由真实收藏列表计算（初始 8 张，与原型「我收藏的唱片」网格一致；原型头部静态数字 12 未采用，避免数字与列表不一致）。
- **按年代 / 歌手 / 情绪入口**：点击 chip 打开站内搜索并带入关键词（含 80s/90s/00s、歌手、情绪映射）；示例数据中没有 2010s 专辑，因此 `10s` 会显示友好空状态。
- **移动端导航**：≤760px 收起为菜单按钮 + 固定下拉面板，保证 360px 宽度无横向滚动；桌面端保留完整导航、搜索与游客标签。
- **故事阅读**：`stories.html?story=s1` 可直达并自动打开沉浸式浮层；关闭按钮、Esc、点击遮罩均可收起。
- **隐私与内容安全**：首期无上传图片/音频入口；游客写故事/动态/评论仅保存在本机，发布前做基础敏感词过滤（保守示例词库，正式上线需更完整词库与人工审核）。

## 遗留问题

1. **真实跨浏览器/真机测试**：本次在 macOS Chrome（Playwright 1.66.1 / 系统 Chrome）完成 1920/1440/390/360 验收；Safari、Edge、iOS Safari、Android Chrome、微信内置浏览器需上线前真机复测。
2. **合规与版权**：ICP 备案、在线音乐相关资质、金句短引用授权/替换、投诉下架通道需 owner/法务确认。
3. **平台跳转实测**：三平台搜索 URL 按常见规则配置在 `data.js#platforms`，上线前需在目标网络环境实测大陆可访问性，规则变化时可在一处批量替换。
4. **无真实后端**：互动数据仅存本机 localStorage，无法跨设备同步或做全局统计；`data/seed.json` 已为后续轻量 API 预留数据结构。
5. **部署未执行**：按要求暂不真正对外发布，等待 owner 确认部署方式（Nginx / GitHub Pages / 其他静态托管）。
