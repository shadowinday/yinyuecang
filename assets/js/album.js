/* P04 专辑详情：字段切换、共鸣/贴纸/收藏/留言、高潮金句卡片与三平台新窗口跳转 */
(function () {
  'use strict';
  var core = window.MW.core;
  var R = window.MW.render;
  var data = core.data;
  var currentId = 'kiss';
  var currentStoreId = 'azhe';

  function readParams() {
    var q = core.getQuery();
    var id = q.id && data.albums[q.id] ? q.id : 'kiss';
    var a = data.albums[id];
    var sid = q.store && core.getStore(q.store) ? q.store : a.store;
    return { id: id, storeId: sid };
  }

  function renderComments() {
    var box = core.$('#dtComments');
    if (!box) return;
    var a = data.albums[currentId];
    var local = core.getLocalComments('albums', currentId);
    var all = local.concat(a.comments || []);
    var n = core.$('#dtEchoN');
    if (n) n.textContent = '共 ' + all.length + ' 条回声，来自同样听过这张唱片的人';
    if (!all.length) {
      box.innerHTML = '<div class="empty-note">还没有回声，来说说这张唱片和你的故事。</div>';
      return;
    }
    box.innerHTML = all.map(function (c) {
      return R.albumCommentHTML(c, core.isLiked('comments', c.id));
    }).join('');
  }

  function renderOthers() {
    var box = core.$('#dtOthers');
    if (!box) return;
    var a = data.albums[currentId];
    var others = core.getStoresContaining(currentId, currentStoreId);
    if (!others.length) {
      box.innerHTML = '<div class="other-item" style="cursor:default">' + R.coverHTML(data, currentId) + '<span class="oi"><b>暂时只有这一家店藏着这张唱片</b><small>成为下一个把它放上唱片墙的人吧</small></span></div>';
      return;
    }
    box.innerHTML = others.map(function (sid) {
      var o = core.getStore(sid);
      return '<a class="other-item" href="store.html?store=' + encodeURIComponent(sid) + '">' + R.coverHTML(data, currentId)
        + '<span class="oi"><b>《' + R.esc(a.title) + '》在「' + R.esc(o.name) + '」</b><small>店主 ' + R.esc(o.owner) + ' · ' + R.esc(o.city) + ' · ' + R.esc(o.since) + '</small><p>' + R.esc(o.motto) + '</p></span><span class="arr">去店里看看 →</span></a>';
    }).join('');
  }

  function updateLikeUI() {
    var a = data.albums[currentId];
    var btn = core.$('#dtLike'), n = core.$('#dtLikeN');
    var on = core.isLiked('albums', currentId);
    if (btn) btn.classList.toggle('on', on);
    if (n) n.textContent = R.fmt(a.likes + (on ? 1 : 0));
  }
  function updateFavoriteUI() {
    var btn = core.$('#dtFav');
    if (!btn) return;
    var on = core.isFavorite('album', currentId);
    btn.classList.toggle('on', on);
    btn.textContent = on ? '★ 已收藏' : '☆ 收藏';
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
  }

  function renderAlbum(id, storeId, opts) {
    opts = opts || {};
    if (!data.albums[id]) id = 'kiss';
    var a = data.albums[id];
    var sid = (storeId && core.getStore(storeId)) ? storeId : a.store;
    currentId = id;
    currentStoreId = sid;
    var s = core.getStore(sid);

    var crumbStore = core.$('#dtCrumbStore');
    if (crumbStore) { crumbStore.textContent = s.name; crumbStore.setAttribute('href', 'store.html?store=' + encodeURIComponent(sid)); }
    var crumb = core.$('#dtCrumb'); if (crumb) crumb.textContent = '《' + a.title + '》';

    var disc = core.$('#dtDisc');
    if (disc) disc.className = 'disc ' + (a.lab || '');
    var dt = core.$('#dtDiscT'), da = core.$('#dtDiscA');
    if (dt) dt.textContent = a.ct;
    if (da) da.textContent = a.artist + ' · ' + a.year;
    var cover = core.$('#dtCover'); if (cover) cover.innerHTML = R.coverHTML(data, id);

    var spec = core.$('#dtSpec');
    if (spec) {
      spec.innerHTML = [
        ['介质', a.media],
        ['版本', a.edition],
        ['品相', a.condition],
        ['厂牌', a.label],
        ['发行年份', String(a.year)],
        ['交流状态', a.status === '可交流' ? '可交流 · 线下自行联系' : '只陈列 · 非卖品']
      ].map(function (row) {
        return '<div class="spec-row"><span>' + R.esc(row[0]) + '</span><b>' + R.esc(row[1]) + '</b></div>';
      }).join('');
    }

    var av = core.$('#dtOwnerAv');
    if (av) { av.className = 'avatar ' + s.av; av.textContent = s.initial; }
    var ownerStore = core.$('#dtOwnerStore'); if (ownerStore) ownerStore.textContent = s.name;
    var goStore = core.$('#dtGoStore'); if (goStore) goStore.setAttribute('href', 'store.html?store=' + encodeURIComponent(sid));

    var tags = core.$('#dtTags');
    if (tags) {
      tags.innerHTML = (a.status === '可交流' ? '<span class="pill pink">✦ 店主可交流</span>' : '<span class="pill gold">✦ 只陈列 · 非卖</span>')
        + '<span class="pill' + (a.region === '海外' ? ' cyan' : '') + '">' + R.esc(a.region) + '</span>'
        + a.tags.map(function (t) { return '<span class="pill">#' + R.esc(t) + '</span>'; }).join('');
    }
    var title = core.$('#dtTitle'); if (title) title.textContent = a.title;
    var artist = core.$('#dtArtist'); if (artist) artist.innerHTML = R.esc(a.artist) + ' <span>· ' + a.year + ' · ' + R.esc(a.label) + '</span>';

    updateLikeUI();
    updateFavoriteUI();
    var stN = core.$('#dtStickerN'); if (stN) stN.textContent = R.fmt(core.getAlbumStickers(id));
    var quote = core.$('#dtQuote'); if (quote) quote.textContent = '“' + a.quote + '”';
    var story = core.$('#dtStory'); if (story) story.innerHTML = a.story.map(function (p) { return '<p>' + R.esc(p) + '</p>'; }).join('');
    var tracks = core.$('#dtTracks'); if (tracks) tracks.innerHTML = R.tracksHTML(data, id);

    renderComments();
    renderOthers();

    document.title = '《' + a.title + '》· ' + a.artist + ' · 音乐仓';
    if (!opts.silentUrl) core.setQuery({ id: id, store: sid });
  }

  core.ready(function () {
    var p = readParams();
    renderAlbum(p.id, p.storeId, { silentUrl: true });

    var main = core.$('#albumMain');
    if (!main) return;
    main.addEventListener('click', function (e) {
      var t = e.target;
      if (!t || !t.closest) return;
      var el;
      if ((el = t.closest('#dtLike'))) {
        var on = core.toggleLike('albums', currentId);
        updateLikeUI();
        if (on) core.burst(e, ['♡', '✦']);
        return;
      }
      if ((el = t.closest('#dtStickerBtn'))) {
        var n = core.bumpAlbumSticker(currentId);
        var elN = core.$('#dtStickerN'); if (elN) elN.textContent = R.fmt(n);
        core.burst(e, ['✦', '♡', '🔥', '💌']);
        core.toast('贴纸已贴上 —— 这是最轻的共鸣 ✦');
        return;
      }
      if ((el = t.closest('#dtFav'))) {
        var fav = core.toggleFavorite('album', currentId);
        updateFavoriteUI();
        core.toast(fav ? '已收藏到「我的空间」☆' : '已取消收藏');
        return;
      }
      if ((el = t.closest('[data-scroll]'))) {
        var target = core.$('#' + el.getAttribute('data-scroll'));
        if (target) window.scrollTo({ top: target.getBoundingClientRect().top + window.pageYOffset - 84, behavior: 'smooth' });
        return;
      }
      if ((el = t.closest('[data-like-album-comment]'))) {
        core.toggleLike('comments', el.getAttribute('data-like-album-comment'));
        renderComments();
        return;
      }
      if ((el = t.closest('#dtCmtSend'))) {
        sendComment();
        return;
      }
    });

    function sendComment() {
      var inp = core.$('#dtCmtInput');
      if (!inp) return;
      var v = inp.value.trim();
      if (!v) { core.toast('先写点什么吧'); return; }
      var res = core.addComment('albums', currentId, v);
      if (res && res.error === 'blocked') { core.toast('留言包含不适合发布的内容，请修改后再试'); return; }
      if (res && res.error === 'rate') { core.toast('留言太快了，请稍等片刻再试'); return; }
      if (res && res.error === 'empty') { core.toast('先写点什么吧'); return; }
      inp.value = '';
      renderComments();
      core.toast('留言已出现在最前面 ✦');
    }
    var cmtInput = core.$('#dtCmtInput');
    if (cmtInput) cmtInput.addEventListener('keydown', function (e) { if (e.key === 'Enter') sendComment(); });
  });
})();
