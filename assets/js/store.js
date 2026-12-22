/* P02 个人唱片店：5 家示例店切换、主题同步、筛选、贴纸、关注、分享、留言持久化 */
(function () {
  'use strict';
  var core = window.MW.core;
  var R = window.MW.render;
  var data = core.data;
  var currentSid = 'azhe';
  var wallFilter = '全部';
  var CATS = ['全部', '黑胶', 'CD', '卡带', '海外'];

  function readSid() {
    var q = core.getQuery();
    var sid = q.store || 'azhe';
    return core.getStore(sid) ? sid : 'azhe';
  }

  function updateFollowBtn() {
    var btn = core.$('#followBtn');
    if (!btn) return;
    var on = core.isFollowing(currentSid);
    btn.textContent = on ? '✓ 已关注' : '＋ 关注这家店';
    btn.classList.toggle('on', on);
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
  }

  function renderStoreSwitch() {
    var box = core.$('#storeSwitch');
    if (!box) return;
    box.innerHTML = data.storeOrder.map(function (sid) {
      var s = core.getStore(sid);
      return '<a class="chip' + (sid === currentSid ? ' on' : '') + '" href="store.html?store=' + encodeURIComponent(sid) + '" data-switch-store="' + sid + '"' + (sid === currentSid ? ' aria-current="page"' : '') + '>' + R.esc(s.name) + '</a>';
    }).join('');
  }

  function renderWallChips() {
    var box = core.$('#wallChips');
    if (!box) return;
    box.innerHTML = CATS.map(function (c) {
      return '<button type="button" class="chip' + (c === wallFilter ? ' on' : '') + '" data-wallchip="' + c + '">' + c + '</button>';
    }).join('');
  }

  function renderWall() {
    var s = core.getStore(currentSid);
    var wall = core.$('#wall'), empty = core.$('#wallEmpty');
    var res = R.wallHTML(data, s, wallFilter);
    if (wall) {
      wall.innerHTML = res.html;
      wall.style.display = res.count ? '' : 'none';
    }
    if (empty) empty.style.display = res.count ? 'none' : 'block';
  }

  function renderStickerWall() {
    var box = core.$('#stickerWall');
    if (!box) return;
    box.innerHTML = R.stickerWallHTML(data, currentSid, core.getStoreStickerCounts(currentSid));
  }

  function renderComments() {
    var box = core.$('#msgList');
    if (!box) return;
    var local = core.getLocalComments('stores', currentSid);
    var base = (data.storeComments[currentSid] || []).slice();
    // 本地新留言已按最新在前保存，直接置于示例留言之前
    var all = local.concat(base);
    if (!all.length) {
      box.innerHTML = '<div class="empty-note">还没有留言，来做第一个和店主聊唱片的人。</div>';
      return;
    }
    box.innerHTML = all.map(function (c) {
      return R.storeCommentHTML(c, core.isLiked('comments', c.id));
    }).join('');
  }

  function renderStore(sid, opts) {
    opts = opts || {};
    if (!core.getStore(sid)) sid = 'azhe';
    currentSid = sid;
    var s = core.getStore(sid);
    var page = core.$('#storePage');
    if (page) {
      page.style.setProperty('--sign', s.sign);
      page.style.setProperty('--tint', s.tint);
    }
    var hero = core.$('#storeHero');
    if (hero) { hero.style.setProperty('--sign', s.sign); hero.style.setProperty('--tint', s.tint); }

    // 背景封面拼贴
    ['a', 'b', 'c', 'd'].forEach(function (k, i) {
      var el = core.$('#sbg-' + k);
      if (el) el.innerHTML = s.albums[i] ? R.coverHTML(data, s.albums[i]) : '';
    });

    var setText = function (sel, v) { var el = core.$(sel); if (el) el.textContent = v; };
    setText('#stNeon', s.name);
    setText('#stEst', 'EST. ' + s.est + ' · ' + s.city + ' · 门牌 ' + s.code);
    var av = core.$('#stAvatar');
    if (av) { av.className = 'avatar avatar-lg ' + s.av; av.textContent = s.initial; }
    setText('#stName', s.name);
    setText('#stMotto', s.motto);
    setText('#stOwner', '店主 ' + s.owner + ' · ' + s.age);
    setText('#stCity', s.city);
    setText('#stSince', s.since);
    setText('#stCount', String(s.albums.length));
    setText('#stStickers', R.fmt(core.getStoreTotal(sid)));
    setText('#stStoryQ', s.storyQ);
    var storyP = core.$('#stStoryP');
    if (storyP) storyP.innerHTML = s.storyP.map(function (p) { return '<p>' + R.esc(p) + '</p>'; }).join('');
    setText('#stStorySign', s.storySign);

    updateFollowBtn();
    renderStoreSwitch();
    renderWallChips();
    renderWall();
    renderStickerWall();
    renderComments();

    document.title = s.name + ' · 音乐仓';
    if (!opts.silentUrl) core.setQuery({ store: sid, published: null });
  }

  core.ready(function () {
    currentSid = readSid();
    // 初次渲染时保留 URL（含 published 参数，随后清理）
    renderStore(currentSid, { silentUrl: true });
    if (core.getQuery().published) core.setQuery({ published: null });

    var page = core.$('#storePage');
    if (!page) return;

    page.addEventListener('click', function (e) {
      var t = e.target;
      if (!t || !t.closest) return;
      var el;

      if ((el = t.closest('[data-switch-store]'))) {
        e.preventDefault();
        var next = el.getAttribute('data-switch-store');
        if (!core.getStore(next) || next === currentSid) return;
        wallFilter = '全部';
        try { window.history.pushState(null, '', 'store.html?store=' + encodeURIComponent(next)); } catch (err) {}
        renderStore(next, { silentUrl: true });
        return;
      }
      if ((el = t.closest('[data-wallchip]'))) {
        wallFilter = el.getAttribute('data-wallchip') || '全部';
        renderWallChips();
        renderWall();
        return;
      }
      if ((el = t.closest('#stSendSticker'))) {
        var r1 = core.bumpStoreSticker(currentSid, 'treasure');
        var totalEl = core.$('#stStickers');
        if (totalEl) totalEl.textContent = R.fmt(r1.total);
        renderStickerWall();
        core.burst(e, ['✦', '🌙', '📼', '♡', '💌', '🔥']);
        core.toast('贴纸已贴上 —— 这是最轻的共鸣 ✦');
        return;
      }
      if ((el = t.closest('[data-store-sticker]'))) {
        var r2 = core.bumpStoreSticker(currentSid, el.getAttribute('data-store-sticker'));
        var totalEl2 = core.$('#stStickers');
        if (totalEl2) totalEl2.textContent = R.fmt(r2.total);
        renderStickerWall();
        core.burst(e, ['✦', '🌙', '📼', '♡', '💌', '🔥']);
        core.toast('已贴上「' + r2.sticker.symbol + ' ' + r2.sticker.label + '」');
        return;
      }
      if ((el = t.closest('#followBtn'))) {
        var on = core.toggleFollow(currentSid);
        updateFollowBtn();
        var s = core.getStore(currentSid);
        core.toast(on ? '已关注「' + s.name + '」，上新时会提醒你（本机演示）' : '已取消关注');
        return;
      }
      if ((el = t.closest('#shareBtn'))) {
        e.preventDefault();
        core.shareLink();
        return;
      }
      if ((el = t.closest('[data-like-store-comment]'))) {
        var cid = el.getAttribute('data-like-store-comment');
        core.toggleLike('comments', cid);
        renderComments();
        return;
      }
      if ((el = t.closest('#msgSend'))) {
        sendComment();
        return;
      }
    });

    function sendComment() {
      var inp = core.$('#msgInput');
      if (!inp) return;
      var v = inp.value.trim();
      if (!v) { core.toast('先写点什么吧'); return; }
      var res = core.addComment('stores', currentSid, v);
      if (res && res.error === 'blocked') { core.toast('留言包含不适合发布的内容，请修改后再试'); return; }
      if (res && res.error === 'rate') { core.toast('留言太快了，请稍等片刻再试'); return; }
      if (res && res.error === 'empty') { core.toast('先写点什么吧'); return; }
      inp.value = '';
      renderComments();
      core.toast('留言已送到留言板 ✦');
    }

    var input = core.$('#msgInput');
    if (input) input.addEventListener('keydown', function (e) { if (e.key === 'Enter') sendComment(); });

    window.addEventListener('popstate', function () {
      var sid = readSid();
      if (sid !== currentSid) { wallFilter = '全部'; renderStore(sid, { silentUrl: true }); }
    });
  });
})();
