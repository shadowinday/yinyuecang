/* 音乐仓 · 核心运行时：本地持久化、弹层、搜索、导航、Toast、平台跳转辅助 */
(function () {
  'use strict';
  var data = window.MW.data;
  var render = window.MW.render;
  var KEY = 'mw:v1';
  var FLASH_KEY = 'mw:flash';
  var toastTimer = null;
  var lastFocus = null;
  var rateMap = {};

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function fmt(n) { return render.fmt(n); }
  function uid(prefix) { return (prefix || 'u') + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6); }
  function safeParse(str) { try { return JSON.parse(str); } catch (e) { return null; } }
  function ready(fn) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn); else fn(); }

  function defaultFollows() {
    var out = {};
    data.me.followedStores.forEach(function (id) { out[id] = true; });
    return out;
  }
  function defaultState() {
    return {
      version: 1,
      publishedStore: null,
      draftStore: null,
      stickers: { storeTotals: {}, storeWall: {}, albums: {} },
      follows: defaultFollows(),
      favorites: { albums: data.me.favoriteAlbums.slice(), stories: [] },
      likes: { albums: {}, stories: {}, comments: {}, feed: {} },
      comments: { stores: {}, albums: {}, stories: {}, feed: {} },
      eventIntents: { main: { joined: false, n: data.events.featured.baseIntents } },
      userStories: [],
      userFeed: [],
      stickerLogs: []
    };
  }
  function normalize(raw) {
    var def = defaultState();
    if (!raw || typeof raw !== 'object' || raw.version !== 1) return def;
    var s = Object.assign({}, def, raw);
    s.stickers = Object.assign({ storeTotals: {}, storeWall: {}, albums: {} }, raw.stickers || {});
    s.follows = (raw.follows && typeof raw.follows === 'object') ? raw.follows : def.follows;
    s.favorites = Object.assign({ albums: def.favorites.albums.slice(), stories: [] }, raw.favorites || {});
    if (!raw.favorites || !Array.isArray(raw.favorites.albums)) s.favorites.albums = def.favorites.albums.slice();
    if (!raw.favorites || !Array.isArray(raw.favorites.stories)) s.favorites.stories = [];
    s.likes = Object.assign({ albums: {}, stories: {}, comments: {}, feed: {} }, raw.likes || {});
    s.comments = Object.assign({ stores: {}, albums: {}, stories: {}, feed: {} }, raw.comments || {});
    s.eventIntents = Object.assign({ main: { joined: false, n: data.events.featured.baseIntents } }, raw.eventIntents || {});
    s.userStories = Array.isArray(raw.userStories) ? raw.userStories : [];
    s.userFeed = Array.isArray(raw.userFeed) ? raw.userFeed : [];
    s.stickerLogs = Array.isArray(raw.stickerLogs) ? raw.stickerLogs : [];
    return s;
  }

  var state;
  try { state = normalize(safeParse(window.localStorage.getItem(KEY))); }
  catch (e) { state = defaultState(); }

  function save() {
    try { window.localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* 隐私模式或配额不足时优雅降级 */ }
  }

  /* ================= 合并本机发布后的店铺 ================= */
  function getStore(sid) {
    var base = data.stores[sid];
    if (!base) return null;
    var s = Object.assign({ id: sid }, base, { albums: base.albums.slice(), storyP: base.storyP.slice() });
    if (sid === 'azhe' && state.publishedStore) {
      var p = state.publishedStore;
      if (p.name) s.name = p.name;
      if (p.mottoRaw) s.motto = '“' + p.mottoRaw + '”';
      if (p.story) { s.storyP = [p.story]; s.storySign = '—— 阿哲，刚刚更新'; }
      if (Array.isArray(p.albums)) s.albums = p.albums.slice();
      var t = data.themes[p.theme];
      if (t) { s.sign = t.sign; s.tint = t.tint; s.theme = t.key; }
    }
    return s;
  }
  function getAllStores() {
    var out = {};
    data.storeOrder.forEach(function (id) { out[id] = getStore(id); });
    return out;
  }
  function getStoresContaining(albumId, excludeId) {
    return data.storeOrder.filter(function (sid) {
      if (sid === excludeId) return false;
      var s = getStore(sid);
      return s && s.albums.indexOf(albumId) >= 0;
    });
  }
  function ensureStoresInStore(store) {
    // 用于不能直接引用已删除专辑时兜底
    if (!store) return [];
    return store.albums.filter(function (id) { return !!data.albums[id]; });
  }

  /* ================= 故事 / 动态 ================= */
  function getStories() { return state.userStories.concat(data.stories); }
  function getStory(id) {
    var all = getStories();
    for (var i = 0; i < all.length; i++) if (all[i].id === id) return all[i];
    return null;
  }
  function getFeed() { return state.userFeed.concat(data.square.feed); }

  /* ================= 贴纸 ================= */
  function getStoreTotal(sid) {
    var v = state.stickers.storeTotals[sid];
    if (typeof v === 'number') return v;
    return data.stores[sid] ? data.stores[sid].stickers : 0;
  }
  function getStoreStickerCount(sid, typeId) {
    var k = sid + '|' + typeId;
    var v = state.stickers.storeWall[k];
    if (typeof v === 'number') return v;
    var st = data.stickers.filter(function (x) { return x.id === typeId; })[0];
    return st ? st.count : 0;
  }
  function getStoreStickerCounts(sid) {
    var out = {};
    data.stickers.forEach(function (st) { out[st.id] = getStoreStickerCount(sid, st.id); });
    return out;
  }
  function bumpStoreSticker(sid, typeId) {
    var st = data.stickers.filter(function (x) { return x.id === (typeId || 'treasure'); })[0] || data.stickers[0];
    var total = getStoreTotal(sid) + 1;
    state.stickers.storeTotals[sid] = total;
    state.stickers.storeWall[sid + '|' + st.id] = getStoreStickerCount(sid, st.id) + 1;
    if (sid !== 'azhe') {
      var target = getStore(sid);
      state.stickerLogs.unshift({ id: uid('log'), symbol: st.symbol, label: st.label, target: target ? target.name : sid, targetId: sid, time: '刚刚' });
      if (state.stickerLogs.length > 30) state.stickerLogs.length = 30;
    }
    save();
    return { total: total, typeCount: getStoreStickerCount(sid, st.id), sticker: st };
  }
  function getAlbumStickers(id) {
    var v = state.stickers.albums[id];
    if (typeof v === 'number') return v;
    return data.albums[id] ? data.albums[id].stickers : 0;
  }
  function bumpAlbumSticker(id) {
    var n = getAlbumStickers(id) + 1;
    state.stickers.albums[id] = n;
    save();
    return n;
  }

  /* ================= 共鸣 / 收藏 / 关注 ================= */
  function isLiked(kind, id) { return !!(state.likes[kind] && state.likes[kind][id]); }
  function toggleLike(kind, id) {
    if (!state.likes[kind]) state.likes[kind] = {};
    state.likes[kind][id] = !state.likes[kind][id];
    save();
    return !!state.likes[kind][id];
  }
  function isFavorite(kind, id) {
    var key = kind === 'album' ? 'albums' : 'stories';
    return state.favorites[key].indexOf(id) >= 0;
  }
  function toggleFavorite(kind, id) {
    var key = kind === 'album' ? 'albums' : 'stories';
    var arr = state.favorites[key];
    var i = arr.indexOf(id);
    if (i >= 0) arr.splice(i, 1); else arr.push(id);
    save();
    return i < 0;
  }
  function isFollowing(sid) { return !!state.follows[sid]; }
  function toggleFollow(sid) {
    state.follows[sid] = !state.follows[sid];
    save();
    return !!state.follows[sid];
  }
  function getFollowedStores() {
    return data.storeOrder.filter(function (id) { return state.follows[id]; }).map(getStore).filter(Boolean);
  }

  /* ================= 评论 ================= */
  function getLocalComments(kind, id) {
    return (state.comments[kind] && state.comments[kind][id]) ? state.comments[kind][id].slice() : [];
  }
  function addComment(kind, id, text) {
    var clean = String(text || '').trim();
    if (!clean) return { error: 'empty' };
    var bad = hasBlockedWord(clean);
    if (bad) return { error: 'blocked', word: bad };
    if (!throttle('comment:' + kind + ':' + id, 900)) return { error: 'rate' };
    var c = {
      id: uid('cmt'), who: '阿哲', av: 'av-azhe', initial: '哲', store: '阿哲的旧时光唱片行',
      text: clean, time: '刚刚', likes: 0, local: true
    };
    if (!state.comments[kind]) state.comments[kind] = {};
    if (!state.comments[kind][id]) state.comments[kind][id] = [];
    state.comments[kind][id].unshift(c);
    save();
    return c;
  }
  function hasBlockedWord(text) {
    var t = String(text || '').toLowerCase();
    for (var i = 0; i < data.blockedWords.length; i++) {
      if (t.indexOf(String(data.blockedWords[i]).toLowerCase()) >= 0) return data.blockedWords[i];
    }
    return null;
  }
  function throttle(key, ms) {
    var now = Date.now();
    if (rateMap[key] && now - rateMap[key] < ms) return false;
    rateMap[key] = now;
    return true;
  }

  /* ================= 活动意向 ================= */
  function getEventIntent() {
    var e = state.eventIntents.main || {};
    var base = data.events.featured.baseIntents;
    return { joined: !!e.joined, n: e.joined ? (e.n || base + 1) : base };
  }
  function joinEvent() {
    var cur = getEventIntent();
    if (cur.joined) return cur;
    var next = { joined: true, n: data.events.featured.baseIntents + 1 };
    state.eventIntents.main = next;
    save();
    return next;
  }

  /* ================= 日期 / 查询参数 / Flash ================= */
  function todayStr() {
    var d = new Date();
    function p(n) { return (n < 10 ? '0' : '') + n; }
    return d.getFullYear() + '.' + p(d.getMonth() + 1) + '.' + p(d.getDate());
  }
  function getQuery() {
    var out = {};
    try {
      new URLSearchParams(window.location.search).forEach(function (v, k) { out[k] = v; });
    } catch (e) { /* ignore */ }
    return out;
  }
  function setQuery(params) {
    try {
      var u = new URL(window.location.href);
      Object.keys(params).forEach(function (k) {
        var v = params[k];
        if (v == null || v === '') u.searchParams.delete(k); else u.searchParams.set(k, v);
      });
      window.history.replaceState(null, '', u.pathname + u.search + u.hash);
    } catch (e) { /* file:// 等环境降级为不改地址 */ }
  }
  function setFlash(msg) { try { window.sessionStorage.setItem(FLASH_KEY, msg); } catch (e) {} }
  function consumeFlash() {
    try { var m = window.sessionStorage.getItem(FLASH_KEY); if (m) window.sessionStorage.removeItem(FLASH_KEY); return m; }
    catch (e) { return null; }
  }

  /* ================= Toast / 飘字 / 复制分享 ================= */
  function ensureToast() {
    var el = $('#toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'toast';
      el.className = 'toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    return el;
  }
  function toast(msg) {
    var el = ensureToast();
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2400);
  }
  function burst(e, syms) {
    syms = syms || ['✦', '🌙', '📼', '♡', '💌', '🔥'];
    var x = window.innerWidth / 2, y = window.innerHeight / 2;
    if (e) {
      if (typeof e.clientX === 'number' && e.clientX) { x = e.clientX; y = e.clientY; }
      else if (e.currentTarget && e.currentTarget.getBoundingClientRect) {
        var r = e.currentTarget.getBoundingClientRect();
        x = r.left + r.width / 2; y = r.top + r.height / 2;
      }
    }
    for (var i = 0; i < 5; i++) {
      (function (idx) {
        var el = document.createElement('span');
        el.className = 'fx';
        el.textContent = syms[Math.floor(Math.random() * syms.length)];
        el.style.left = (x + Math.random() * 22 - 11) + 'px';
        el.style.top = (y - Math.random() * 10) + 'px';
        el.style.setProperty('--dx', (Math.random() * 80 - 40) + 'px');
        el.style.animationDelay = (idx * 55) + 'ms';
        document.body.appendChild(el);
        setTimeout(function () { el.remove(); }, 1400 + idx * 55);
      }(i));
    }
  }
  function fallbackCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand('copy');
      ta.remove();
      return ok;
    } catch (e) { return false; }
  }
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }).catch(function () { return fallbackCopy(text); });
    }
    return Promise.resolve(fallbackCopy(text));
  }
  function shareLink(url, title) {
    url = url || window.location.href;
    copyText(url).then(function (ok) {
      toast(ok ? '链接已复制，去分享给同好吧 ✦' : '复制失败，请手动复制地址栏链接');
    });
  }
  function platformListenToast(label, song, artist) {
    toast('正在新窗口打开 ' + label + '：搜索《' + song + '》— ' + artist);
  }

  /* ================= 搜索 ================= */
  var MOODS = {
    '怀旧': ['70s', '80s', '90s', '年代记忆', '华语经典', '旧时光'],
    '深夜': ['深夜', '天空', '蔡琴', '慢歌'],
    '治愈': ['甜蜜蜜', '蔡琴', 'FOR YOU', '天空', '慢歌'],
    '热血': ['摇滚', 'Beyond', '乐与怒', '海阔天空'],
    '想念': ['想念', '宠爱', '吻别', '天空', '甜蜜蜜']
  };
  var SUGGESTIONS = ['吻别', '王菲', 'Beyond', '黑胶', '深夜', '千禧年', '阿哲', '阿树'];

  function normText(s) {
    return String(s == null ? '' : s).toLowerCase().replace(/[\s·#／/、，,。.！!？?：:（）()\[\]「」『』《》"'“”‘’\-—]/g, '');
  }
  function parseSearch(raw) {
    var q = String(raw || '').trim();
    if (!q) return { tokens: [], mood: null, raw: '' };
    q = q.replace(/^#+/, '');
    var firstSeg = q.split('·')[0].trim() || q;
    var mood = MOODS[firstSeg] || MOODS[q] || null;
    var tokens = q.split(/\s+/).filter(Boolean).map(normText).filter(Boolean);
    return { tokens: tokens, mood: mood, raw: q, firstSeg: firstSeg };
  }
  function matchTokens(hayNorm, parsed) {
    if (parsed.mood) {
      return parsed.mood.some(function (kw) { return hayNorm.indexOf(normText(kw)) >= 0; });
    }
    if (!parsed.tokens.length) return false;
    return parsed.tokens.every(function (t) { return hayNorm.indexOf(t) >= 0; });
  }
  function searchAll(raw) {
    var parsed = parseSearch(raw);
    if (!parsed.tokens.length) return null;
    var stores = getAllStores();
    var albums = Object.keys(data.albums).map(function (id) {
      var a = data.albums[id];
      var hay = [a.title, a.ct, a.artist, a.year, a.label, a.media, a.region, a.edition, a.condition, a.status, a.tags.join(' '), a.quote, (data.hooks[id] || []).join(' ')].join(' ');
      return { id: id, a: a, hay: normText(hay) };
    }).filter(function (x) { return matchTokens(x.hay, parsed); });

    var storeList = data.storeOrder.map(function (sid) { return stores[sid]; }).filter(Boolean).filter(function (s) {
      var albumText = s.albums.map(function (id) { var a = data.albums[id]; return a ? [a.title, a.artist, a.tags.join(' ')].join(' ') : ''; }).join(' ');
      var hay = [s.name, s.owner, s.city, s.motto, s.storyQ, s.storyP.join(' '), albumText].join(' ');
      return matchTokens(normText(hay), parsed);
    });

    var storyList = getStories().filter(function (s) {
      var hay = [s.title, s.excerpt, (s.body || []).join(' '), s.author, s.store, s.topicLabel].join(' ');
      return matchTokens(normText(hay), parsed);
    });

    var evs = [];
    var ef = data.events.featured;
    if (matchTokens(normText([ef.title, ef.summary, ef.intro, ef.place, ef.host].join(' ')), parsed)) evs.push({ title: ef.title, sub: ef.date + ' · ' + ef.place, href: 'events.html' });
    data.events.upcoming.forEach(function (ev) {
      if (matchTokens(normText([ev.title, ev.desc, ev.host, ev.city].join(' ')), parsed)) evs.push({ title: ev.title, sub: ev.date + ' · ' + ev.city, href: 'events.html' });
    });

    return { albums: albums, stores: storeList, stories: storyList, events: evs };
  }
  function searchResultHTML(results, raw) {
    if (!results) {
      return '<div class="search-empty">输入关键词，或点上方热门搜索。也可以搜「90s」「黑胶」「深夜」「阿哲」。</div>';
    }
    var total = results.albums.length + results.stores.length + results.stories.length + results.events.length;
    if (!total) return '<div class="search-empty">没有找到「' + render.esc(raw) + '」相关内容，换一个关键词试试。</div>';
    var out = '';
    if (results.albums.length) {
      out += '<div class="search-group"><h3>唱片 · ' + results.albums.length + '</h3>' + results.albums.map(function (x) {
        var a = x.a;
        return '<a class="search-item" href="album.html?id=' + encodeURIComponent(x.id) + '&store=' + encodeURIComponent(a.store) + '">' + render.coverHTML(data, x.id)
          + '<span><b>《' + render.esc(a.title) + '》· ' + render.esc(a.artist) + '</b><small>' + a.year + ' · ' + render.esc(a.media) + ' · ' + render.esc(a.label) + ' · ' + render.esc(a.region) + '</small></span><span class="arr">查看 →</span></a>';
      }).join('') + '</div>';
    }
    if (results.stores.length) {
      out += '<div class="search-group"><h3>唱片店 · ' + results.stores.length + '</h3>' + results.stores.map(function (s, i) {
        return '<a class="search-item" href="store.html?store=' + encodeURIComponent(s.id) + '"><span class="avatar ' + render.esc(s.av) + '" style="width:40px;height:40px;font-size:17px">' + render.esc(s.initial) + '</span>'
          + '<span><b>' + render.esc(s.name) + '</b><small>店主 ' + render.esc(s.owner) + ' · ' + render.esc(s.city) + ' · 在仓 ' + s.albums.length + ' 张 · ' + render.esc(s.motto) + '</small></span><span class="arr">进店 →</span></a>';
      }).join('') + '</div>';
    }
    if (results.stories.length) {
      out += '<div class="search-group"><h3>故事 · ' + results.stories.length + '</h3>' + results.stories.map(function (s) {
        return '<a class="search-item" href="stories.html?story=' + encodeURIComponent(s.id) + '">' + render.coverHTML(data, s.album)
          + '<span><b>' + render.esc(s.title) + '</b><small>' + render.esc(s.topicLabel) + ' · ' + render.esc(s.author) + ' · ' + render.esc(s.store) + '</small></span><span class="arr">阅读 →</span></a>';
      }).join('') + '</div>';
    }
    if (results.events.length) {
      out += '<div class="search-group"><h3>活动 · ' + results.events.length + '</h3>' + results.events.map(function (e) {
        return '<a class="search-item" href="' + e.href + '"><span class="avatar av-laok" style="width:40px;height:40px;font-size:16px">♪</span><span><b>' + render.esc(e.title) + '</b><small>' + render.esc(e.sub) + '</small></span><span class="arr">查看 →</span></a>';
      }).join('') + '</div>';
    }
    return out;
  }
  function renderSearch(raw) {
    var resultsEl = $('#searchResults');
    if (!resultsEl) return;
    resultsEl.innerHTML = searchResultHTML(searchAll(raw), raw);
  }
  function setSearchSuggestions() {
    var el = $('#searchSuggest');
    if (!el || el.getAttribute('data-ready') === '1') return;
    el.innerHTML = '<span style="color:var(--dim);font-size:12px;padding:5px 2px">热门搜索</span>' + SUGGESTIONS.map(function (s) {
      return '<button type="button" class="chip" data-search-suggest="' + render.esc(s) + '">' + render.esc(s) + '</button>';
    }).join('');
    el.setAttribute('data-ready', '1');
  }
  function openSearch(query) {
    var modal = $('#searchModal');
    if (!modal) return;
    setSearchSuggestions();
    var input = $('#searchInput');
    if (input) input.value = query || '';
    renderSearch(input ? input.value : '');
    openModal(modal);
    if (input) setTimeout(function () { input.focus(); if (input.value) input.select(); }, 40);
  }

  /* ================= 弹层 / 滚动锁 / 信息弹窗 ================= */
  function syncScrollLock() {
    var hasOpen = !!document.querySelector('.modal.open, .reader.open');
    document.body.classList.toggle('no-scroll', hasOpen);
  }
  function openModal(el) {
    if (!el) return;
    lastFocus = document.activeElement;
    el.classList.add('open');
    syncScrollLock();
  }
  function closeModal(el) {
    if (!el) return;
    el.classList.remove('open');
    syncScrollLock();
    if (lastFocus && typeof lastFocus.focus === 'function') { try { lastFocus.focus(); } catch (e) {} }
  }
  function closeAllModals() {
    $$('.modal.open').forEach(function (m) { m.classList.remove('open'); });
    syncScrollLock();
  }
  function openInfo(key) {
    var p = data.infoPages[key];
    var modal = $('#infoModal');
    if (!p || !modal) return;
    var t = $('#infoTitle'), b = $('#infoBody');
    if (t) t.textContent = p.title;
    if (b) b.innerHTML = p.body.map(function (x) { return '<p>' + render.esc(x) + '</p>'; }).join('');
    openModal(modal);
  }

  function injectOverlays() {
    if (!$('#searchModal')) {
      var wrap = document.createElement('div');
      wrap.innerHTML = '<div class="modal" id="searchModal" role="dialog" aria-modal="true" aria-labelledby="searchTitle">'
        + '<div class="modal-card wide"><div class="modal-head"><div><div class="kicker">SEARCH</div><h2 id="searchTitle">搜专辑、歌手、店铺或故事</h2><p>输入关键词，快速找到一张唱片、一家店或一个故事。</p></div><button class="modal-close" type="button" data-close-modal aria-label="关闭搜索">✕</button></div>'
        + '<div class="search-box"><svg width="15" height="15" viewBox="0 0 14 14" fill="none" aria-hidden="true"><circle cx="6" cy="6" r="4.4" stroke="currentColor" stroke-width="1.4"/><path d="M9.4 9.4L12.6 12.6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg><input id="searchInput" type="search" autocomplete="off" placeholder="搜专辑、歌手、店主，或一段回忆…" aria-label="搜索关键词"></div>'
        + '<div class="search-suggest" id="searchSuggest"></div><div class="search-results" id="searchResults"></div></div></div>';
      document.body.appendChild(wrap.firstChild);
      setSearchSuggestions();
    }
    if (!$('#infoModal')) {
      var wrap2 = document.createElement('div');
      wrap2.innerHTML = '<div class="modal" id="infoModal" role="dialog" aria-modal="true" aria-labelledby="infoTitle">'
        + '<div class="modal-card"><div class="modal-head"><div><div class="kicker">MUSIC WAREHOUSE</div><h2 id="infoTitle"></h2></div><button class="modal-close" type="button" data-close-modal aria-label="关闭说明">✕</button></div><div class="modal-body" id="infoBody"></div></div></div>';
      document.body.appendChild(wrap2.firstChild);
    }
    ensureToast();
  }

  /* ================= 导航 / 移动菜单 ================= */
  var NAV_MAP = { home: 'home', store: 'store', edit: 'me', album: 'store', stories: 'stories', square: 'square', events: 'events', me: 'me' };
  function initNav() {
    var page = document.body.getAttribute('data-page') || '';
    var active = NAV_MAP[page] || '';
    $$('.nav-links a[data-nav], .mobile-nav-links a[data-nav]').forEach(function (a) {
      a.classList.toggle('on', a.getAttribute('data-nav') === active);
      if (a.getAttribute('data-nav') === active) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    var toggle = $('#navToggle'), panel = $('#mobileNav');
    if (toggle && panel) {
      toggle.addEventListener('click', function () {
        var open = panel.hidden;
        panel.hidden = !open;
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        toggle.setAttribute('aria-label', open ? '关闭导航菜单' : '打开导航菜单');
        toggle.textContent = open ? '✕' : '☰';
      });
      panel.addEventListener('click', function (e) {
        if (e.target.closest('a, button')) closeMobileNav();
      });
      window.addEventListener('resize', function () { if (window.innerWidth > 760) closeMobileNav(); });
    }
  }
  function closeMobileNav() {
    var toggle = $('#navToggle'), panel = $('#mobileNav');
    if (panel) panel.hidden = true;
    if (toggle) {
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', '打开导航菜单');
      toggle.textContent = '☰';
    }
  }

  /* ================= 事件委托（全站） ================= */
  function bindGlobal() {
    document.addEventListener('click', function (e) {
      var t = e.target;
      if (!t || !t.closest) return;

      var el;
      if ((el = t.closest('[data-open-search]'))) { e.preventDefault(); openSearch(''); return; }
      if ((el = t.closest('[data-search-suggest]'))) {
        var input = $('#searchInput');
        if (input) { input.value = el.getAttribute('data-search-suggest') || ''; renderSearch(input.value); input.focus(); }
        return;
      }
      if ((el = t.closest('[data-search-tag]'))) { e.preventDefault(); openSearch(el.getAttribute('data-search-tag') || ''); return; }
      if ((el = t.closest('[data-close-modal]'))) {
        var m = el.closest('.modal');
        if (m) closeModal(m);
        return;
      }
      if (t.classList && t.classList.contains('modal')) { closeModal(t); return; }
      if ((el = t.closest('[data-info]'))) { e.preventDefault(); openInfo(el.getAttribute('data-info')); return; }
      if ((el = t.closest('[data-listen]'))) {
        platformListenToast(el.getAttribute('data-listen'), el.getAttribute('data-song') || '', el.getAttribute('data-artist') || '');
        return;
      }
      if ((el = t.closest('[data-feed-share]'))) { shareLink(); return; }
      if ((el = t.closest('[data-share]'))) { e.preventDefault(); shareLink(); return; }
      if ((el = t.closest('#searchResults a'))) { closeAllModals(); return; }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        var openModals = $$('.modal.open');
        if (openModals.length) { closeAllModals(); return; }
        closeMobileNav();
      }
      if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test((document.activeElement && document.activeElement.tagName) || '') && !document.querySelector('.modal.open, .reader.open')) {
        e.preventDefault();
        openSearch('');
      }
    });

    var searchInput = $('#searchInput');
    if (searchInput) {
      searchInput.addEventListener('input', function () { renderSearch(searchInput.value); });
      searchInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          var first = $('#searchResults a');
          if (first) first.click();
        }
      });
    }

    // 点击移动菜单外部关闭
    document.addEventListener('click', function (e) {
      var panel = $('#mobileNav'), toggle = $('#navToggle');
      if (!panel || panel.hidden) return;
      if (panel.contains(e.target) || (toggle && toggle.contains(e.target))) return;
      closeMobileNav();
    });
  }

  function init() {
    injectOverlays();
    initNav();
    bindGlobal();
    syncScrollLock();
    var flash = consumeFlash();
    if (flash) setTimeout(function () { toast(flash); }, 220);
  }

  window.MW.core = {
    data: data,
    render: render,
    $: $,
    $$: $$,
    state: state,
    save: save,
    uid: uid,
    ready: ready,
    getStore: getStore,
    getAllStores: getAllStores,
    getStoresContaining: getStoresContaining,
    ensureStoresInStore: ensureStoresInStore,
    getStories: getStories,
    getStory: getStory,
    getFeed: getFeed,
    getStoreTotal: getStoreTotal,
    getStoreStickerCount: getStoreStickerCount,
    getStoreStickerCounts: getStoreStickerCounts,
    bumpStoreSticker: bumpStoreSticker,
    getAlbumStickers: getAlbumStickers,
    bumpAlbumSticker: bumpAlbumSticker,
    isLiked: isLiked,
    toggleLike: toggleLike,
    isFavorite: isFavorite,
    toggleFavorite: toggleFavorite,
    isFollowing: isFollowing,
    toggleFollow: toggleFollow,
    getFollowedStores: getFollowedStores,
    getLocalComments: getLocalComments,
    addComment: addComment,
    hasBlockedWord: hasBlockedWord,
    throttle: throttle,
    getEventIntent: getEventIntent,
    joinEvent: joinEvent,
    todayStr: todayStr,
    getQuery: getQuery,
    setQuery: setQuery,
    setFlash: setFlash,
    consumeFlash: consumeFlash,
    toast: toast,
    burst: burst,
    copyText: copyText,
    shareLink: shareLink,
    openSearch: openSearch,
    renderSearch: renderSearch,
    openModal: openModal,
    closeModal: closeModal,
    closeAllModals: closeAllModals,
    openInfo: openInfo,
    syncScrollLock: syncScrollLock,
    closeMobileNav: closeMobileNav
  };

  ready(init);
})();
