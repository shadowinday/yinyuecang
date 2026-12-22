/* P03 我的唱片店 · 编辑态：实时预览、4 套主题、唱片墙拖拽/增删、本地草稿与发布 */
(function () {
  'use strict';
  var core = window.MW.core;
  var R = window.MW.render;
  var data = core.data;

  var currentTheme = 'amber';
  var editAlbums = [];
  var dragId = null;
  var dirty = false;

  function cleanStoreName(s) { return String(s || '').trim().slice(0, 14); }
  function cleanMotto(s) { return String(s || '').trim().slice(0, 34); }
  function cleanStory(s) { return String(s || '').trim().slice(0, 220); }

  function initialData() {
    var store = core.getStore('azhe');
    var draft = core.state.draftStore;
    var published = core.state.publishedStore;
    if (draft && typeof draft === 'object') return draft;
    if (published && typeof published === 'object') return published;
    return {
      name: store.name,
      mottoRaw: String(store.motto || '').replace(/^[“"]+|[”"]+$/g, ''),
      story: store.storyP.join('\n\n').slice(0, 220),
      theme: store.theme || 'amber',
      albums: store.albums.slice()
    };
  }

  function formState() {
    return {
      name: cleanStoreName(core.$('#edName').value),
      mottoRaw: cleanMotto(core.$('#edMotto').value),
      story: cleanStory(core.$('#edStory').value),
      theme: currentTheme,
      albums: editAlbums.slice()
    };
  }

  function renderThemes() {
    var box = core.$('#edThemes');
    if (!box) return;
    box.innerHTML = Object.keys(data.themes).map(function (k) {
      var t = data.themes[k];
      return '<button type="button" class="theme' + (k === currentTheme ? ' on' : '') + '" style="--th:' + t.sign + '" data-theme="' + k + '" aria-pressed="' + (k === currentTheme ? 'true' : 'false') + '"><i></i><b>' + R.esc(t.label) + '</b><small>' + R.esc(t.sub) + '</small></button>';
    }).join('');
  }

  function renderEditList() {
    var box = core.$('#edList');
    if (!box) return;
    if (!editAlbums.length) {
      box.innerHTML = '<div class="tray-empty">墙上还空着，从下面曲库挑几张唱片吧。</div>';
      return;
    }
    box.innerHTML = editAlbums.map(function (id) {
      var a = data.albums[id];
      if (!a) return '';
      return '<div class="sort-row" draggable="true" data-row="' + id + '"><span class="grip" aria-hidden="true">⋮⋮</span>' + R.coverHTML(data, id)
        + '<div class="nm">《' + R.esc(a.title) + '》<small>' + R.esc(a.artist) + ' · ' + a.year + ' · ' + R.esc(a.media) + '</small></div>'
        + '<div class="mv"><button type="button" data-mv="up" title="上移" aria-label="上移《' + R.esc(a.title) + '》">↑</button><button type="button" data-mv="down" title="下移" aria-label="下移《' + R.esc(a.title) + '》">↓</button><button type="button" class="del" data-mv="del" title="取下" aria-label="取下《' + R.esc(a.title) + '》">✕</button></div></div>';
    }).join('');
    bindDragAndDrop();
  }

  function renderTray() {
    var box = core.$('#edTray');
    if (!box) return;
    box.innerHTML = Object.keys(data.albums).map(function (id) {
      var picked = editAlbums.indexOf(id) >= 0;
      var a = data.albums[id];
      return '<button type="button" class="t' + (picked ? ' picked' : '') + '" data-tray="' + id + '" title="' + (picked ? '点击取下《' : '点击上墙《') + R.esc(a.title) + '》" aria-pressed="' + (picked ? 'true' : 'false') + '">' + R.coverHTML(data, id) + '</button>';
    }).join('');
  }

  function syncEditPreview() {
    var name = cleanStoreName(core.$('#edName').value) || '我的唱片店';
    var motto = cleanMotto(core.$('#edMotto').value);
    var story = cleanStory(core.$('#edStory').value);
    var t = data.themes[currentTheme];
    var card = core.$('#pvCard');
    if (card) {
      card.style.setProperty('--sign', t.sign);
      card.style.setProperty('--tint', t.tint);
    }
    var neon = core.$('#pvNeon'); if (neon) neon.textContent = name;
    var owner = core.$('#pvOwnerName'); if (owner) owner.textContent = name;
    var m = core.$('#pvMotto'); if (m) m.textContent = motto ? '“' + motto + '”' : '还没有签名，写一句吧…';
    var wall = core.$('#pvWall');
    if (wall) {
      wall.innerHTML = editAlbums.length
        ? editAlbums.map(function (id) { return R.coverHTML(data, id); }).join('')
        : '<div class="none">唱片墙还空着，从左边挑几张唱片上墙吧</div>';
    }
    var st = core.$('#pvStory'); if (st) st.textContent = story || '店主还没有写故事…';
    var cnt = core.$('#pvCount'); if (cnt) cnt.textContent = String(editAlbums.length);
    var th = core.$('#pvTheme'); if (th) th.textContent = t.label;
  }

  function updateStoryCounter() {
    var ta = core.$('#edStory'), n = core.$('#edStoryN');
    if (ta && n) n.textContent = String(ta.value.length);
  }

  function bindDragAndDrop() {
    core.$$('#edList .sort-row').forEach(function (row) {
      row.addEventListener('dragstart', function (e) {
        dragId = row.getAttribute('data-row');
        row.classList.add('drag');
        if (e.dataTransfer) {
          e.dataTransfer.effectAllowed = 'move';
          try { e.dataTransfer.setData('text/plain', dragId); } catch (err) {}
        }
      });
      row.addEventListener('dragend', function () {
        row.classList.remove('drag');
        dragId = null;
        core.$$('#edList .sort-row').forEach(function (r) { r.classList.remove('over'); });
      });
      row.addEventListener('dragover', function (e) {
        e.preventDefault();
        if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
        if (row.getAttribute('data-row') !== dragId) row.classList.add('over');
      });
      row.addEventListener('dragleave', function () { row.classList.remove('over'); });
      row.addEventListener('drop', function (e) {
        e.preventDefault();
        var target = row.getAttribute('data-row');
        if (!dragId || dragId === target) return;
        var from = editAlbums.indexOf(dragId);
        var to = editAlbums.indexOf(target);
        if (from < 0 || to < 0) return;
        editAlbums.splice(from, 1);
        editAlbums.splice(to, 0, dragId);
        dragId = null;
        dirty = true;
        renderEditList();
        renderTray();
        syncEditPreview();
      });
    });
  }

  function saveDraft(silent) {
    core.state.draftStore = formState();
    core.save();
    dirty = false;
    var status = core.$('#editStatus');
    if (status) status.textContent = '已保存草稿 · 本机';
    if (!silent) core.toast('草稿已保存（仅保存在本机浏览器）✦');
  }

  function publish() {
    var nameInput = core.$('#edName');
    var st = formState();
    if (!st.name) {
      core.toast('先给你的店起个名字吧');
      if (nameInput) nameInput.focus();
      return;
    }
    st.story = st.story || '店主还没有写故事…';
    core.state.publishedStore = Object.assign({}, st, { publishedAt: Date.now() });
    core.state.draftStore = Object.assign({}, st);
    core.save();
    core.setFlash('已发布，欢迎光临你的唱片店 ✦');
    window.location.href = 'store.html?store=azhe';
  }

  core.ready(function () {
    var init = initialData();
    currentTheme = data.themes[init.theme] ? init.theme : 'amber';
    editAlbums = (init.albums || []).filter(function (id) { return !!data.albums[id]; }).slice(0, 12);

    var nameEl = core.$('#edName'), mottoEl = core.$('#edMotto'), storyEl = core.$('#edStory');
    if (nameEl) nameEl.value = cleanStoreName(init.name);
    if (mottoEl) mottoEl.value = cleanMotto(init.mottoRaw);
    if (storyEl) storyEl.value = cleanStory(init.story);
    if (!core.state.draftStore && !core.state.publishedStore) {
      // 初次进入时把示例店的数据同步进预览（不主动写本地）
      updateStoryCounter();
      syncEditPreview();
    }

    renderThemes();
    renderEditList();
    renderTray();
    updateStoryCounter();
    syncEditPreview();

    if (nameEl) nameEl.addEventListener('input', function () { nameEl.value = cleanStoreName(nameEl.value); syncEditPreview(); });
    if (mottoEl) mottoEl.addEventListener('input', function () { mottoEl.value = cleanMotto(mottoEl.value); syncEditPreview(); });
    if (storyEl) storyEl.addEventListener('input', function () {
      if (storyEl.value.length > 220) storyEl.value = storyEl.value.slice(0, 220);
      updateStoryCounter();
      syncEditPreview();
    });

    var themesBox = core.$('#edThemes');
    if (themesBox) themesBox.addEventListener('click', function (e) {
      var el = e.target.closest('[data-theme]');
      if (!el) return;
      currentTheme = el.getAttribute('data-theme');
      if (!data.themes[currentTheme]) currentTheme = 'amber';
      dirty = true;
      renderThemes();
      syncEditPreview();
    });

    var listBox = core.$('#edList');
    if (listBox) listBox.addEventListener('click', function (e) {
      var el = e.target.closest('[data-mv]');
      if (!el) return;
      var row = el.closest('.sort-row');
      if (!row) return;
      var rid = row.getAttribute('data-row');
      var i = editAlbums.indexOf(rid);
      var mv = el.getAttribute('data-mv');
      if (i < 0) return;
      if (mv === 'up' && i > 0) { editAlbums.splice(i, 1); editAlbums.splice(i - 1, 0, rid); }
      else if (mv === 'down' && i < editAlbums.length - 1) { editAlbums.splice(i, 1); editAlbums.splice(i + 1, 0, rid); }
      else if (mv === 'del') { editAlbums.splice(i, 1); }
      else return;
      dirty = true;
      renderEditList();
      renderTray();
      syncEditPreview();
    });

    var trayBox = core.$('#edTray');
    if (trayBox) trayBox.addEventListener('click', function (e) {
      var el = e.target.closest('[data-tray]');
      if (!el) return;
      var id = el.getAttribute('data-tray');
      var idx = editAlbums.indexOf(id);
      if (idx >= 0) editAlbums.splice(idx, 1);
      else {
        if (editAlbums.length >= 12) { core.toast('唱片墙最多放 12 张，先取下一张吧'); return; }
        editAlbums.push(id);
      }
      dirty = true;
      renderEditList();
      renderTray();
      syncEditPreview();
    });

    var draftBtn = core.$('#edDraft');
    if (draftBtn) draftBtn.addEventListener('click', function () { saveDraft(false); });
    var publishBtn = core.$('#edPublish');
    if (publishBtn) publishBtn.addEventListener('click', publish);

    // 离开页面前自动保存草稿（仅当有改动时）
    ['edName', 'edMotto', 'edStory'].forEach(function (id) {
      var el = core.$('#' + id);
      if (el) el.addEventListener('input', function () { dirty = true; });
    });
    window.addEventListener('beforeunload', function () {
      if (dirty) saveDraft(true);
    });
  });
})();
