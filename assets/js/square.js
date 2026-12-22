/* P06 同好广场：动态筛选、贴纸/共鸣/评论/收藏/分享、发动态（本机保存 + 基础过滤） */
(function () {
  'use strict';
  var core = window.MW.core;
  var R = window.MW.render;
  var data = core.data;
  var currentTab = 'all';
  var openComments = {};

  function commentsFor(item) {
    var base = (data.square.feedComments[item.id] || []).slice();
    var local = core.getLocalComments('feed', item.id);
    return base.concat(local.slice().reverse());
  }

  function tabChips() {
    core.$$('#sqTabs [data-sq]').forEach(function (chip) {
      var on = chip.getAttribute('data-sq') === currentTab;
      chip.classList.toggle('on', on);
      chip.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function renderFeed() {
    var box = core.$('#sqFeed');
    if (!box) return;
    var items = core.getFeed().filter(function (item) { return currentTab === 'all' || item.type === currentTab; });
    if (!items.length) {
      box.innerHTML = '<div class="empty-note">这个分类下还没有动态，发一条试试吧。</div>';
      return;
    }
    box.innerHTML = items.map(function (item) {
      return R.feedItemHTML(data, item, {
        liked: core.isLiked('feed', item.id),
        fav: item.ref && item.ref.kind === 'story' ? core.isFavorite('story', item.ref.storyId) : false,
        comments: commentsFor(item)
      });
    }).join('');
    core.$$('#sqFeed [data-feed-comments]').forEach(function (panel) {
      if (openComments[panel.getAttribute('data-feed-comments')]) panel.classList.add('open');
    });
  }

  function sendFeedComment(id) {
    var article = core.$('#sqFeed [data-feed-id="' + id + '"]');
    if (!article) return;
    var inp = article.querySelector('[data-feed-comment-input]');
    if (!inp) return;
    var v = inp.value.trim();
    if (!v) { core.toast('先写点什么吧'); return; }
    var res = core.addComment('feed', id, v);
    if (res && res.error === 'blocked') { core.toast('评论包含不适合发布的内容，请修改后再试'); return; }
    if (res && res.error === 'rate') { core.toast('评论太快了，请稍等片刻再试'); return; }
    if (res && res.error === 'empty') { core.toast('先写点什么吧'); return; }
    openComments[id] = true;
    renderFeed();
    var newInput = core.$('#sqFeed [data-feed-comment-input="' + id + '"]');
    if (newInput) newInput.focus();
    core.toast('评论已发布 ✦');
  }

  function openPostModal(type) {
    var modal = core.$('#postModal');
    if (!modal) return;
    var typeEl = core.$('#postType'), albumField = core.$('#postAlbumField'), err = core.$('#postError');
    if (err) err.textContent = '';
    if (typeEl) typeEl.value = type || 'talk';
    if (albumField) albumField.hidden = (type !== 'album');
    core.openModal(modal);
    var ta = core.$('#postText');
    if (ta) setTimeout(function () { ta.focus(); }, 60);
  }

  function publishPost() {
    var typeEl = core.$('#postType'), textEl = core.$('#postText'), albumEl = core.$('#postAlbum'), errEl = core.$('#postError'), albumField = core.$('#postAlbumField');
    var type = typeEl ? typeEl.value : 'talk';
    if (type !== 'album') type = 'talk';
    var text = textEl ? textEl.value.trim() : '';
    var albumId = albumEl && data.albums[albumEl.value] ? albumEl.value : 'kiss';
    function fail(msg) { if (errEl) errEl.textContent = msg; core.toast(msg); }
    if (type === 'talk' && text.length < 4) { fail('闲聊至少写 4 个字'); if (textEl) textEl.focus(); return; }
    if (type === 'album' && !albumId) { fail('选一张唱片再晒上墙吧'); return; }
    var bad = core.hasBlockedWord(text);
    if (bad) { fail('内容包含「' + bad + '」，请修改后再发布'); return; }
    if (!core.throttle('publish-post', 1500)) { fail('发布太快了，请稍等片刻再试'); return; }
    var item = {
      id: core.uid('u'), type: type, who: '阿哲', av: 'av-azhe', initial: '哲',
      action: type === 'album' ? '把一张唱片请上了唱片墙' : '发了一条动态',
      time: '刚刚', text: text, likeLabel: type === 'album' ? '✦ 贴贴纸' : '♡ 共鸣',
      likes: 0, cmts: 0, local: true
    };
    if (type === 'album') {
      var a = data.albums[albumId];
      var s = core.getStore(a.store);
      item.ref = { kind: 'album', albumId: albumId, storeId: a.store, title: '《' + a.title + '》· ' + a.artist, sub: (s ? s.name : '') + ' · ' + a.media + ' · ' + a.status, cover: albumId };
    }
    core.state.userFeed.unshift(item);
    core.save();
    var modal = core.$('#postModal');
    if (modal) core.closeModal(modal);
    if (textEl) textEl.value = '';
    currentTab = 'all';
    tabChips();
    renderFeed();
    core.toast(type === 'album' ? '唱片已上墙，动态已发布 ✦' : '动态已发布 ✦');
  }

  core.ready(function () {
    modalAlbumInit();
    tabChips();
    renderFeed();

    var tabs = core.$('#sqTabs');
    if (tabs) tabs.addEventListener('click', function (e) {
      var el = e.target.closest('[data-sq]');
      if (!el) return;
      currentTab = el.getAttribute('data-sq') || 'all';
      tabChips();
      renderFeed();
    });

    var feed = core.$('#sqFeed');
    if (feed) {
      feed.addEventListener('click', function (e) {
        var t = e.target;
        if (!t || !t.closest) return;
        var el;
        if ((el = t.closest('[data-feed-like]'))) {
          var on = core.toggleLike('feed', el.getAttribute('data-feed-like'));
          renderFeed();
          if (on) core.burst(e, ['✦', '♡', '🔥']);
          return;
        }
        if ((el = t.closest('[data-feed-comment-toggle]'))) {
          var id = el.getAttribute('data-feed-comment-toggle');
          openComments[id] = !openComments[id];
          renderFeed();
          if (openComments[id]) {
            var inp = core.$('#sqFeed [data-feed-comment-input="' + id + '"]');
            if (inp) inp.focus();
          }
          return;
        }
        if ((el = t.closest('[data-feed-fav-story]'))) {
          var sid = el.getAttribute('data-feed-fav-story');
          var fav = core.toggleFavorite('story', sid);
          renderFeed();
          core.toast(fav ? '已收藏这篇故事 ☆' : '已取消收藏');
          return;
        }
        if ((el = t.closest('[data-feed-comment-send]'))) {
          sendFeedComment(el.getAttribute('data-feed-comment-send'));
          return;
        }
      });
      feed.addEventListener('keydown', function (e) {
        if (e.key !== 'Enter' || !e.target || !e.target.matches('[data-feed-comment-input]')) return;
        sendFeedComment(e.target.getAttribute('data-feed-comment-input'));
      });
    }

    var fake = core.$('#fakeComposer');
    if (fake) fake.addEventListener('click', function () { openPostModal('talk'); });
    core.$$('[data-open-post]').forEach(function (btn) {
      btn.addEventListener('click', function (e) { e.preventDefault(); openPostModal(btn.getAttribute('data-open-post') || 'talk'); });
    });
    var typeEl = core.$('#postType'), albumField = core.$('#postAlbumField');
    if (typeEl && albumField) typeEl.addEventListener('change', function () { albumField.hidden = typeEl.value !== 'album'; });
    var form = core.$('#postForm');
    if (form) form.addEventListener('submit', function (e) { e.preventDefault(); publishPost(); });
  });

  function modalAlbumInit() {
    var sel = core.$('#postAlbum');
    var topicSel = core.$('#storyTopic');
    var storyAlbum = core.$('#storyAlbum');
    if (sel && !sel.options.length) {
      sel.innerHTML = Object.keys(data.albums).map(function (id) {
        var a = data.albums[id];
        return '<option value="' + id + '">《' + R.esc(a.title) + '》· ' + R.esc(a.artist) + '</option>';
      }).join('');
    }
    if (storyAlbum && !storyAlbum.options.length) {
      storyAlbum.innerHTML = Object.keys(data.albums).map(function (id) {
        var a = data.albums[id];
        return '<option value="' + id + '">《' + R.esc(a.title) + '》· ' + R.esc(a.artist) + '</option>';
      }).join('');
    }
    if (topicSel && !topicSel.options.length) {
      topicSel.innerHTML = data.topics.filter(function (t) { return t.k !== 'all'; }).map(function (t) {
        return '<option value="' + t.k + '">' + R.esc(t.label) + '</option>';
      }).join('');
    }
  }
})();
