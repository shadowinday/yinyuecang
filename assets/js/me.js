/* P08 我的空间：本机游客（示例角色阿哲）的店、收藏、故事、贴纸与关注 */
(function () {
  'use strict';
  var core = window.MW.core;
  var R = window.MW.render;
  var data = core.data;

  function renderMyStore() {
    var store = core.getStore('azhe');
    var card = core.$('#meStoreCard');
    if (card) card.style.setProperty('--store-sign', store.sign);
    var name = core.$('#meStoreName'); if (name) name.textContent = store.name;
    var motto = core.$('#meStoreMotto'); if (motto) motto.textContent = store.motto + ' · 在仓 ' + store.albums.length + ' 张';
    var wall = core.$('#meWall');
    if (wall) {
      if (!store.albums.length) {
        wall.innerHTML = '<div class="empty-note" style="grid-column:1/-1">唱片墙还空着，去「装修我的店」挑几张唱片吧。</div>';
      } else {
        wall.innerHTML = store.albums.slice(0, 12).map(function (id) {
          var a = data.albums[id];
          return '<a href="album.html?id=' + encodeURIComponent(id) + '&store=azhe" title="《' + R.esc(a.title) + '》· ' + R.esc(a.artist) + '">' + R.coverHTML(data, id) + '</a>';
        }).join('');
      }
    }
  }

  function renderFavorites() {
    var favs = core.state.favorites.albums.filter(function (id) { return !!data.albums[id]; });
    var box = core.$('#meFav');
    if (box) {
      if (!favs.length) {
        box.innerHTML = '<div class="empty-note" style="grid-column:1/-1">还没有收藏唱片。去专辑详情点「☆ 收藏」，它会出现在这里。</div>';
      } else {
        box.innerHTML = favs.map(function (id) {
          var a = data.albums[id];
          return '<a href="album.html?id=' + encodeURIComponent(id) + '&store=' + encodeURIComponent(a.store) + '" title="《' + R.esc(a.title) + '》· ' + R.esc(a.artist) + '">' + R.coverHTML(data, id) + '</a>';
        }).join('');
      }
    }
    var follows = core.getFollowedStores();
    var fBox = core.$('#meFollows');
    if (fBox) {
      if (!follows.length) {
        fBox.innerHTML = '<div class="empty-note" style="grid-column:1/-1">还没有关注的店。去唱片店点「＋ 关注这家店」试试。</div>';
      } else {
        fBox.innerHTML = follows.map(function (s, i) { return R.storeCardHTML(data, s.id, i, s); }).join('');
      }
    }
  }

  function renderMyStories() {
    var my = core.getStories().filter(function (s) { return s.author === '阿哲' && s.storeId === 'azhe'; });
    var box = core.$('#meStories');
    if (!box) return;
    if (!my.length) {
      box.innerHTML = '<div class="empty-note">还没有写过故事。写下你的第一段唱片记忆吧。</div>';
      return;
    }
    box.innerHTML = my.map(function (s) {
      return '<a class="fi-card" href="stories.html?story=' + encodeURIComponent(s.id) + '" style="margin-top:0">' + R.coverHTML(data, s.album)
        + '<span><b>' + R.esc(s.title) + '</b><small>' + R.esc(s.topicLabel) + ' · ' + R.esc(s.date) + ' · ♡ ' + R.fmt(s.likes + (core.isLiked('stories', s.id) ? 1 : 0)) + ' · 留言 ' + R.fmt(s.cmts + core.getLocalComments('stories', s.id).length) + '</small></span></a>';
    }).join('');
  }

  function renderStickers() {
    var counts = core.getStoreStickerCounts('azhe');
    var total = core.getStoreTotal('azhe');
    var rec = core.$('#meReceivedStickers');
    if (rec) {
      rec.innerHTML = data.stickers.map(function (st) {
        return '<span class="stk' + (st.big ? ' big' : '') + '"><span>' + R.esc(st.symbol) + ' ' + R.esc(st.label) + '</span> <b>' + R.fmt(counts[st.id]) + '</b></span>';
      }).join('');
    }
    var totalEl = core.$('#meReceivedTotal');
    if (totalEl) totalEl.textContent = '访客贴给我的 · 一共 ' + R.fmt(total) + ' 张';

    var given = core.state.stickerLogs.map(function (l) {
      return { sticker: l.symbol + ' ' + l.label, target: l.target, count: 1, time: l.time || '刚刚' };
    }).concat(data.me.givenStickers);
    var gBox = core.$('#meGivenStickers');
    if (gBox) {
      gBox.innerHTML = given.map(function (g) {
        return '<span class="stk"><span>' + R.esc(g.sticker) + ' 贴给了 ' + R.esc(g.target) + '</span> <b>× ' + R.fmt(g.count) + '</b></span>';
      }).join('');
    }

    var follows = core.getFollowedStores();
    var fList = core.$('#meFollowList');
    if (fList) {
      fList.innerHTML = follows.length ? follows.map(function (s) {
        return '<a class="chip" href="store.html?store=' + encodeURIComponent(s.id) + '">' + R.esc(s.name) + '</a>';
      }).join('') : '<span style="color:var(--dim);font-size:12.5px">还没有关注任何店铺。</span>';
    }
  }

  function renderStats() {
    var myStories = core.getStories().filter(function (s) { return s.author === '阿哲' && s.storeId === 'azhe'; });
    var store = core.getStore('azhe');
    var set = function (id, val) { var el = core.$(id); if (el) el.textContent = val; };
    set('#meStatStore', '1');
    set('#meStatFav', String(core.state.favorites.albums.filter(function (id) { return !!data.albums[id]; }).length));
    set('#meStatStories', String(myStories.length));
    set('#meStatStickers', R.fmt(core.getStoreTotal('azhe')));
    var title = core.$('#meTitleName'); if (title) title.textContent = '阿哲';
    var storeName = core.$('#meStoreName'); if (storeName) storeName.textContent = store.name;
  }

  function renderAll() {
    renderStats();
    renderMyStore();
    renderFavorites();
    renderMyStories();
    renderStickers();
  }

  core.ready(function () {
    renderAll();

    var tabs = core.$('#meTabs');
    if (tabs) {
      tabs.addEventListener('click', function (e) {
        var el = e.target.closest('[data-metab]');
        if (!el) return;
        var key = el.getAttribute('data-metab');
        core.$$('#meTabs .chip').forEach(function (c) {
          var on = c === el;
          c.classList.toggle('on', on);
          c.setAttribute('aria-selected', on ? 'true' : 'false');
        });
        core.$$('.me-panel').forEach(function (p) { p.classList.toggle('on', p.id === 'me-' + key); });
      });
    }
  });
})();
