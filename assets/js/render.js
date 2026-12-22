/* 音乐仓 · 共享渲染函数（UMD：构建脚本与浏览器共用同一套 HTML 片段） */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.MW = root.MW || {};
    root.MW.render = factory();
  }
}(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function fmt(n) { return Number(n || 0).toLocaleString('en-US'); }
  function ini(av) { return ({ 'av-azhe': '哲', 'av-xiaoman': '满', 'av-ashu': '树', 'av-chenbo': '伯', 'av-laok': 'K', 'av-me': '我' })[av] || '音'; }

  function coverHTML(data, id) {
    var a = data.albums[id];
    if (!a) return '';
    return '<div class="cv ' + a.cover + '" aria-hidden="true"><span class="cv-n">' + a.year + '</span><span class="cv-t">' + esc(a.ct) + '</span><span class="cv-a">' + esc(a.artist) + ' · ' + a.year + '</span></div>';
  }

  function statusPill(a) {
    return a.status === '可交流'
      ? '<span class="pill pink">可交流</span>'
      : '<span class="pill">只陈列 · 非卖</span>';
  }

  function storeCardHTML(data, sid, i, store) {
    var s = store || data.stores[sid];
    if (!s) return '';
    var mosaic = s.albums.slice(0, 4).map(function (id) { return coverHTML(data, id); }).join('');
    return '<a class="store-card reveal" style="--sc:' + esc(s.sign) + ';--i:' + (i || 0) + '" href="store.html?store=' + encodeURIComponent(sid) + '" data-store-link="' + esc(sid) + '">'
      + '<div class="sc-mosaic">' + mosaic + '</div>'
      + '<div class="sc-sign">' + esc(s.name) + '</div>'
      + '<div class="sc-motto">' + esc(s.motto) + '</div>'
      + '<div class="sc-foot"><span class="avatar ' + esc(s.av) + '">' + esc(s.initial) + '</span><b>' + esc(s.owner) + '</b><span>· 在仓 ' + s.albums.length + ' 张</span><span class="go">进店看看 →</span></div>'
      + '</a>';
  }

  function storyCardHTML(data, s, i, lead) {
    var href = 'stories.html?story=' + encodeURIComponent(s.id);
    if (lead) {
      return '<a class="story-lead reveal" href="' + href + '" data-story="' + esc(s.id) + '">'
        + '<div class="sl-art">' + coverHTML(data, s.album) + '</div>'
        + '<div class="sl-copy"><span class="pill gold">' + esc(s.topicLabel) + '</span>'
        + '<div class="sl-quote">“' + esc(s.title) + '”</div>'
        + '<p class="sl-ex">' + esc(s.excerpt) + '</p>'
        + '<div class="story-meta"><span class="avatar ' + esc(s.av) + '">' + esc(ini(s.av)) + '</span><b style="color:var(--text)">' + esc(s.author) + '</b><span>· ' + esc(s.store) + '</span><span>· ♡ ' + fmt(s.likes) + '</span><span>· ' + s.mins + ' 分钟读完</span></div></div>'
        + '</a>';
    }
    return '<a class="story-card reveal" style="--i:' + ((i || 0) % 4) + '" href="' + href + '" data-story="' + esc(s.id) + '">'
      + '<div class="sc-top">' + coverHTML(data, s.album) + '<div><span class="pill gold" style="margin-bottom:6px">' + esc(s.topicLabel) + '</span><h4>“' + esc(s.title) + '”</h4></div></div>'
      + '<p class="sc-ex">' + esc(s.excerpt) + '</p>'
      + '<div class="story-meta"><span class="avatar ' + esc(s.av) + '">' + esc(ini(s.av)) + '</span><span>' + esc(s.author) + ' · ' + esc(s.store) + '</span><span style="margin-left:auto;color:var(--gold)">♡ ' + fmt(s.likes) + '</span></div>'
      + '</a>';
  }

  function wallHTML(data, store, filter) {
    var ids = store.albums.filter(function (id) {
      if (!filter || filter === '全部') return true;
      var a = data.albums[id];
      if (!a) return false;
      return filter === '海外' ? a.region === '海外' : a.media === filter;
    });
    var html = ids.map(function (id, i) {
      var a = data.albums[id];
      return '<a class="rec reveal" style="--i:' + (i % 8) + '" href="album.html?id=' + encodeURIComponent(id) + '&store=' + encodeURIComponent(store.id) + '" data-album-link="' + esc(id) + '" data-store="' + esc(store.id) + '">'
        + '<div class="rec-art"><div class="disc rec-disc ' + esc(a.lab || '') + '"><div class="lab"><b>' + esc(a.ct) + '</b><small>' + esc(a.artist) + '</small></div></div><div class="rec-sleeve">' + coverHTML(data, id) + '</div></div>'
        + '<div class="rec-info"><b>《' + esc(a.title) + '》</b><small>' + esc(a.artist) + ' · ' + a.year + ' · ' + esc(a.label) + '</small><div class="tags"><span class="pill">' + esc(a.media) + '</span>' + statusPill(a) + (a.region === '海外' ? '<span class="pill cyan">海外</span>' : '') + '</div></div>'
        + '</a>';
    }).join('');
    return { html: html, count: ids.length };
  }

  function stickerWallHTML(data, storeId, counts) {
    counts = counts || {};
    return data.stickers.map(function (st) {
      var n = counts[st.id] != null ? counts[st.id] : st.count;
      return '<button class="stk' + (st.big ? ' big' : '') + '" type="button" data-store-sticker="' + esc(st.id) + '"><span>' + esc(st.symbol) + ' ' + esc(st.label) + '</span> <b>' + fmt(n) + '</b></button>';
    }).join('');
  }

  function storeCommentHTML(c, liked) {
    var likes = c.likes + (liked ? 1 : 0);
    return '<div class="msg" data-comment-id="' + esc(c.id) + '">'
      + '<span class="avatar ' + esc(c.av) + '">' + esc(ini(c.av)) + '</span>'
      + '<div class="msg-body"><div class="msg-head"><b>' + esc(c.who) + '</b>'
      + (c.store ? '<span>来自「' + esc(c.store) + '」</span>' : '')
      + '<span>· ' + esc(c.time) + '</span>'
      + (c.pill ? '<span class="pill ' + esc(c.pillClass || '') + '">' + esc(c.pill) + '</span>' : '')
      + '</div><p>' + esc(c.text) + '</p>'
      + '<div class="msg-acts"><button type="button" class="' + (liked ? 'on' : '') + '" data-like-store-comment="' + esc(c.id) + '">♡ 共鸣 ' + fmt(likes) + '</button>'
      + '<button type="button" data-store-sticker="treasure">✦ 贴一张贴纸</button></div></div></div>';
  }

  function albumCommentHTML(c, liked) {
    var likes = c.likes + (liked ? 1 : 0);
    return '<div class="cmt" data-comment-id="' + esc(c.id) + '">'
      + '<div class="cmt-top"><span class="avatar ' + esc(c.av) + '">' + esc(ini(c.av)) + '</span><b>' + esc(c.who) + '</b>'
      + (c.store ? '<span>来自「' + esc(c.store) + '」</span>' : '')
      + '<span>· ' + esc(c.time) + '</span>'
      + '<button type="button" class="heart' + (liked ? ' on' : '') + '" data-like-album-comment="' + esc(c.id) + '">♡ ' + fmt(likes) + '</button></div>'
      + '<p>' + esc(c.text) + '</p></div>';
  }

  function platformUrl(data, pid, song, artist) {
    var p = data.platforms[pid];
    if (!p) return '#';
    return p.url.replace('{query}', encodeURIComponent(song + ' ' + artist));
  }

  function tracksHTML(data, albumId) {
    var a = data.albums[albumId];
    if (!a) return '';
    var hooks = data.hooks[albumId] || [];
    return a.tracks.map(function (t, i) {
      var hk = hooks[i] || '这一句，留给听过的人';
      var platforms = data.platformOrder.map(function (pid) {
        var p = data.platforms[pid];
        var url = platformUrl(data, pid, t, a.artist);
        return '<a class="pf ' + esc(pid) + '" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer" data-listen="' + esc(p.label) + '" data-song="' + esc(t) + '" data-artist="' + esc(a.artist) + '" title="在新窗口打开 ' + esc(p.label) + ' 搜索《' + esc(t) + '》— ' + esc(a.artist) + '"><i></i>' + esc(p.label) + '</a>';
      }).join('');
      return '<li class="tcard">'
        + '<span class="tno">' + ('0' + (i + 1)).slice(-2) + '</span>'
        + '<span class="tmain">'
        + '<span class="thead"><b>' + esc(t) + '</b><small>' + esc(a.artist) + '</small><span class="wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span><span class="pill gold">✦ 高潮一句</span></span>'
        + '<span class="hook">' + esc(hk) + '</span>'
        + '<span class="tfoot"><span class="go-listen">去听整首</span>' + platforms + '</span>'
        + '</span></li>';
    }).join('');
  }

  function readerCommentHTML(c) {
    return '<div class="reader-comment"><b>' + esc(c.who) + '</b><small>' + esc(c.time) + '</small><p>' + esc(c.text) + '</p></div>';
  }

  function readerHTML(data, story, opts) {
    opts = opts || {};
    var album = data.albums[story.album];
    var comments = opts.comments || [];
    var cmtTotal = story.cmts + comments.length;
    var liked = !!opts.liked;
    var fav = !!opts.fav;
    var showComments = !!opts.showComments;
    var body = (story.body || []).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('');
    var cmtList = comments.length
      ? comments.map(readerCommentHTML).join('')
      : '<div class="fi-comment-empty">还没有留言，来做第一个回应的人。</div>';
    return '<div class="kicker">' + esc(story.topicLabel) + ' · ' + esc(story.date) + ' · ' + story.mins + ' 分钟读完</div>'
      + '<div class="reader-hero">' + coverHTML(data, story.album) + '<h1>' + esc(story.title) + '</h1></div>'
      + '<div class="reader-author"><span class="avatar ' + esc(story.av) + '">' + esc(ini(story.av)) + '</span><div><b style="font-size:14px">' + esc(story.author) + '</b><div style="color:var(--dim);font-size:12px">店主 · ' + esc(story.store) + '</div></div><a class="go-store" href="store.html?store=' + encodeURIComponent(story.storeId) + '">去 TA 的店逛逛 →</a></div>'
      + '<div class="reader-body" style="margin-top:20px">' + body + '</div>'
      + '<a class="reader-song" href="album.html?id=' + encodeURIComponent(story.album) + '&store=' + encodeURIComponent(album.store) + '">' + coverHTML(data, story.album) + '<span><b>《' + esc(album.title) + '》· ' + esc(album.artist) + '</b><small>故事里的这张唱片 · ' + album.year + ' · ' + esc(album.media) + ' · 点进去听它的故事</small></span><span class="arr">去看看 →</span></a>'
      + '<div class="reader-acts">'
      + '<button type="button" class="btn btn-primary btn-sm' + (liked ? ' on' : '') + '" data-like-story="' + esc(story.id) + '">♡ 共鸣 <b>' + fmt(story.likes + (liked ? 1 : 0)) + '</b></button>'
      + '<button type="button" class="btn btn-ghost btn-sm" data-toggle-story-comments="' + esc(story.id) + '">✎ 留言 ' + fmt(cmtTotal) + '</button>'
      + '<button type="button" class="btn btn-ghost btn-sm' + (fav ? ' on' : '') + '" data-fav-story="' + esc(story.id) + '">' + (fav ? '★ 已收藏' : '☆ 收藏') + '</button>'
      + '</div>'
      + '<div class="reader-comments' + (showComments ? '' : ' hidden') + '" id="readerComments">'
      + '<div class="panel-label" style="margin-top:18px">同好回声</div>'
      + '<div class="reader-comment-list" id="readerCommentList">' + cmtList + '</div>'
      + '<div class="msg-form"><input type="text" id="readerCmtInput" maxlength="200" placeholder="说说这个故事让你想起了什么…" aria-label="故事留言"><button type="button" class="btn btn-primary btn-sm" id="readerCmtSend">留言</button></div>'
      + '</div>';
  }

  function feedRefHTML(data, ref) {
    if (!ref) return '';
    var href = '#';
    if (ref.kind === 'store') href = 'store.html?store=' + encodeURIComponent(ref.storeId);
    else if (ref.kind === 'story') href = 'stories.html?story=' + encodeURIComponent(ref.storyId);
    else if (ref.kind === 'album') href = 'album.html?id=' + encodeURIComponent(ref.albumId) + '&store=' + encodeURIComponent(ref.storeId);
    return '<a class="fi-card" href="' + href + '">' + coverHTML(data, ref.cover)
      + '<span><b>' + esc(ref.title) + '</b><small>' + esc(ref.sub) + '</small></span></a>';
  }

  function feedCommentHTML(c) {
    return '<div class="fi-comment"><span class="avatar ' + esc(c.av || 'av-azhe') + '">' + esc(ini(c.av || 'av-azhe')) + '</span><p><b style="color:var(--text);font-size:12px">' + esc(c.who) + '</b><small>' + esc(c.time || '刚刚') + '</small><br>' + esc(c.text) + '</p></div>';
  }

  function feedItemHTML(data, item, opts) {
    opts = opts || {};
    var liked = !!opts.liked;
    var fav = !!opts.fav;
    var comments = opts.comments || [];
    var storyId = item.ref && item.ref.kind === 'story' ? item.ref.storyId : '';
    var acts = '<button type="button" class="' + (liked ? 'on' : '') + '" data-feed-like="' + esc(item.id) + '">' + esc(item.likeLabel || '♡ 共鸣') + ' ' + fmt((item.likes || 0) + (liked ? 1 : 0)) + '</button>'
      + '<button type="button" data-feed-comment-toggle="' + esc(item.id) + '">💬 留言 ' + fmt((item.cmts || 0) + comments.length) + '</button>';
    if (storyId) {
      acts += '<button type="button" class="' + (fav ? 'on' : '') + '" data-feed-fav-story="' + esc(storyId) + '">' + (fav ? '★ 已收藏' : '☆ 收藏') + '</button>';
    }
    if (item.tag) {
      acts += '<button type="button" data-search-tag="' + esc(item.tag) + '"># 参与话题</button>';
    }
    acts += '<button type="button" data-feed-share="' + esc(item.id) + '">↗ 分享</button>';
    var cmtHtml = comments.length ? comments.map(feedCommentHTML).join('') : '<div class="fi-comment-empty">还没有评论，来说两句吧。</div>';
    return '<article class="feed-item" data-sq-item="' + esc(item.type) + '" data-feed-id="' + esc(item.id) + '">'
      + '<div class="fi-head"><span class="avatar ' + esc(item.av) + '">' + esc(item.initial || ini(item.av)) + '</span><span><b>' + esc(item.who) + '</b> ' + esc(item.action) + (item.accent ? ' <b class="grad-text">' + esc(item.accent) + '</b>' : '') + '</span><span class="time">' + esc(item.time) + '</span></div>'
      + '<div class="fi-body">' + (item.text ? '<p>' + esc(item.text) + '</p>' : '') + (item.ref ? feedRefHTML(data, item.ref) : '') + '</div>'
      + '<div class="fi-acts">' + acts + '</div>'
      + '<div class="fi-comments" id="fiComments-' + esc(item.id) + '" data-feed-comments="' + esc(item.id) + '">'
      + '<div class="fi-comment-list" data-feed-comment-list="' + esc(item.id) + '">' + cmtHtml + '</div>'
      + '<div class="fi-comment-form"><input type="text" maxlength="200" placeholder="说点什么…（只做评论与贴纸）" aria-label="评论动态" data-feed-comment-input="' + esc(item.id) + '"><button type="button" class="btn btn-primary btn-sm" data-feed-comment-send="' + esc(item.id) + '">评论</button></div>'
      + '</div>'
      + '</article>';
  }

  function upcomingEventsHTML(data) {
    return data.events.upcoming.map(function (ev) {
      return '<article class="ev-card" style="--ec:' + esc(ev.color) + '">'
        + '<span class="ev-d">' + esc(ev.date) + '</span>'
        + '<h4>' + esc(ev.title) + '</h4>'
        + '<p>' + esc(ev.desc) + '</p>'
        + '<div class="ev-f"><span class="avatar ' + esc(ev.av) + '">' + esc(ini(ev.av)) + '</span>' + esc(ev.host) + '<span>·</span>' + esc(ev.city) + '<span>·</span><span class="pill ' + esc(ev.pillClass || '') + '">' + esc(ev.pill) + '</span></div>'
        + '</article>';
    }).join('');
  }

  function futureEventsHTML(data) {
    return data.events.future.map(function (f) {
      return '<article class="future-card"><b><i>◈</i>' + esc(f.title) + '</b><p>' + esc(f.desc) + '</p></article>';
    }).join('');
  }

  return {
    esc: esc,
    fmt: fmt,
    ini: ini,
    coverHTML: coverHTML,
    statusPill: statusPill,
    storeCardHTML: storeCardHTML,
    storyCardHTML: storyCardHTML,
    wallHTML: wallHTML,
    stickerWallHTML: stickerWallHTML,
    storeCommentHTML: storeCommentHTML,
    albumCommentHTML: albumCommentHTML,
    platformUrl: platformUrl,
    tracksHTML: tracksHTML,
    readerHTML: readerHTML,
    feedItemHTML: feedItemHTML,
    feedCommentHTML: feedCommentHTML,
    upcomingEventsHTML: upcomingEventsHTML,
    futureEventsHTML: futureEventsHTML
  };
}));
