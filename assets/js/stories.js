/* P05 音乐故事：话题筛选、沉浸式阅读浮层、共鸣/留言/收藏、写故事（本地保存 + 基础过滤） */
(function () {
  'use strict';
  var core = window.MW.core;
  var R = window.MW.render;
  var data = core.data;
  var currentTopic = 'all';
  var openStoryId = null;
  var showComments = false;
  var lastTrigger = null;

  function renderTopics() {
    var box = core.$('#storyChips');
    if (!box) return;
    box.innerHTML = data.topics.map(function (t) {
      return '<button type="button" class="chip' + (t.k === currentTopic ? ' on' : '') + '" data-topic="' + t.k + '" aria-pressed="' + (t.k === currentTopic ? 'true' : 'false') + '">' + R.esc(t.label) + '</button>';
    }).join('');
  }

  function renderList() {
    var all = core.getStories();
    var list = currentTopic === 'all' ? all : all.filter(function (s) { return s.topic === currentTopic; });
    var leadBox = core.$('#storyLead');
    var gridBox = core.$('#storyGrid');
    if (!leadBox || !gridBox) return;
    if (!list.length) {
      leadBox.innerHTML = '<div class="empty-note">这个话题下还没有故事，来写第一个吧。</div>';
      gridBox.innerHTML = '';
      return;
    }
    leadBox.innerHTML = R.storyCardHTML(data, list[0], 0, true);
    gridBox.innerHTML = list.slice(1).map(function (s, i) { return R.storyCardHTML(data, s, i, false); }).join('');
  }

  function renderReader(keepScroll) {
    if (!openStoryId) return;
    var story = core.getStory(openStoryId);
    if (!story) return;
    var reader = core.$('#reader');
    var content = core.$('#readerContent');
    if (!reader || !content) return;
    var top = keepScroll ? reader.scrollTop : 0;
    content.innerHTML = R.readerHTML(data, story, {
      liked: core.isLiked('stories', story.id),
      fav: core.isFavorite('story', story.id),
      comments: core.getLocalComments('stories', story.id),
      showComments: showComments
    });
    reader.scrollTop = top;
  }

  function openStory(id, opts) {
    opts = opts || {};
    var story = core.getStory(id);
    if (!story) return;
    openStoryId = id;
    showComments = false;
    renderReader(false);
    var reader = core.$('#reader');
    if (reader) reader.classList.add('open');
    core.syncScrollLock();
    document.body.classList.add('no-scroll');
    if (!opts.silentUrl) core.setQuery({ story: id });
    var closeBtn = core.$('#readerClose');
    if (closeBtn && !opts.noFocus) closeBtn.focus();
  }

  function closeReader() {
    var reader = core.$('#reader');
    if (reader) reader.classList.remove('open');
    openStoryId = null;
    showComments = false;
    core.syncScrollLock();
    core.setQuery({ story: null });
    if (lastTrigger && typeof lastTrigger.focus === 'function') { try { lastTrigger.focus(); } catch (e) {} }
  }

  function sendReaderComment() {
    var inp = core.$('#readerCmtInput');
    if (!inp || !openStoryId) return;
    var v = inp.value.trim();
    if (!v) { core.toast('先写点什么吧'); return; }
    var res = core.addComment('stories', openStoryId, v);
    if (res && res.error === 'blocked') { core.toast('留言包含不适合发布的内容，请修改后再试'); return; }
    if (res && res.error === 'rate') { core.toast('留言太快了，请稍等片刻再试'); return; }
    if (res && res.error === 'empty') { core.toast('先写点什么吧'); return; }
    showComments = true;
    renderReader(true);
    var input2 = core.$('#readerCmtInput');
    if (input2) input2.focus();
    core.toast('留言已出现在故事下方 ✦');
  }

  function storyModalOpen() {
    var modal = core.$('#storyModal');
    if (!modal) return;
    var err = core.$('#storyFormError'); if (err) err.textContent = '';
    core.openModal(modal);
    var title = core.$('#storyTitle');
    if (title) setTimeout(function () { title.focus(); }, 60);
    core.setQuery({ compose: null });
  }

  function publishStory() {
    var titleEl = core.$('#storyTitle'), topicEl = core.$('#storyTopic'), albumEl = core.$('#storyAlbum'), bodyEl = core.$('#storyBody'), errEl = core.$('#storyFormError');
    var title = titleEl ? titleEl.value.trim() : '';
    var topic = topicEl ? topicEl.value : 'dad';
    var albumId = albumEl && data.albums[albumEl.value] ? albumEl.value : 'kiss';
    var body = bodyEl ? bodyEl.value.trim() : '';
    function fail(msg) { if (errEl) errEl.textContent = msg; core.toast(msg); }
    if (title.length < 2) { fail('标题至少写 2 个字'); if (titleEl) titleEl.focus(); return; }
    if (title.length > 40) { fail('标题最多 40 个字'); return; }
    if (body.length < 10) { fail('正文至少写 10 个字'); if (bodyEl) bodyEl.focus(); return; }
    var bad = core.hasBlockedWord(title + ' ' + body);
    if (bad) { fail('内容包含「' + bad + '」，请修改后再发布'); return; }
    if (!core.throttle('publish-story', 1500)) { fail('发布太快了，请稍等片刻再试'); return; }
    var topicObj = data.topics.filter(function (t) { return t.k === topic && t.k !== 'all'; })[0] || data.topics[1];
    var paragraphs = body.split(/\n+/).map(function (p) { return p.trim(); }).filter(Boolean);
    var story = {
      id: core.uid('u'),
      title: title,
      topic: topicObj.k,
      topicLabel: topicObj.label.replace(/^#\s*/, '#'),
      author: '阿哲', av: 'av-azhe',
      storeId: 'azhe', store: '阿哲的旧时光唱片行',
      album: albumId,
      likes: 0, cmts: 0,
      mins: Math.max(1, Math.ceil(body.length / 220)),
      date: core.todayStr(),
      excerpt: body.replace(/\s+/g, ' ').slice(0, 92) + (body.length > 92 ? '…' : ''),
      body: paragraphs,
      local: true
    };
    core.state.userStories.unshift(story);
    core.save();
    var modal = core.$('#storyModal');
    if (modal) core.closeModal(modal);
    if (titleEl) titleEl.value = '';
    if (bodyEl) bodyEl.value = '';
    currentTopic = story.topic;
    renderTopics();
    renderList();
    core.toast('故事已发布（保存在本机）✦');
    openStory(story.id);
  }

  core.ready(function () {
    renderTopics();
    renderList();

    var listArea = core.$('#storyList');
    if (listArea) {
      listArea.addEventListener('click', function (e) {
        var link = e.target.closest('[data-story]');
        if (!link) return;
        e.preventDefault();
        lastTrigger = link;
        openStory(link.getAttribute('data-story'));
      });
    }

    var chips = core.$('#storyChips');
    if (chips) chips.addEventListener('click', function (e) {
      var el = e.target.closest('[data-topic]');
      if (!el) return;
      currentTopic = el.getAttribute('data-topic') || 'all';
      renderTopics();
      renderList();
    });

    core.$$('[data-open-story-compose]').forEach(function (btn) {
      btn.addEventListener('click', function (e) { e.preventDefault(); storyModalOpen(); });
    });

    var reader = core.$('#reader');
    var closeBtn = core.$('#readerClose');
    if (closeBtn) closeBtn.addEventListener('click', closeReader);
    if (reader) {
      reader.addEventListener('click', function (e) {
        if (e.target === reader) { closeReader(); return; }
        var t = e.target;
        if (!t || !t.closest) return;
        var el;
        if ((el = t.closest('[data-like-story]'))) {
          var on = core.toggleLike('stories', openStoryId);
          renderReader(true);
          if (on) core.burst(e, ['♡', '✦']);
          return;
        }
        if ((el = t.closest('[data-toggle-story-comments]'))) {
          showComments = !showComments;
          renderReader(true);
          var input = core.$('#readerCmtInput');
          if (showComments && input) input.focus();
          return;
        }
        if ((el = t.closest('[data-fav-story]'))) {
          var fav = core.toggleFavorite('story', openStoryId);
          renderReader(true);
          core.toast(fav ? '已收藏这篇故事 ☆' : '已取消收藏');
          return;
        }
        if ((el = t.closest('#readerCmtSend'))) {
          sendReaderComment();
          return;
        }
      });
      reader.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' && e.target && e.target.id === 'readerCmtInput') sendReaderComment();
      });
    }

    var storyForm = core.$('#storyForm');
    if (storyForm) storyForm.addEventListener('submit', function (e) { e.preventDefault(); publishStory(); });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && openStoryId) closeReader();
    });

    var q = core.getQuery();
    if (q.story) {
      var story = core.getStory(q.story);
      if (story) openStory(story.id, { silentUrl: true, noFocus: true });
    } else if (q.compose === '1') {
      storyModalOpen();
    }
  });
})();
