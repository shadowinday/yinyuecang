/* P01 首页：店铺卡片合并本机发布状态、数据数字滚动、按年代/歌手/情绪入口 */
(function () {
  'use strict';
  var core = window.MW.core;
  var R = window.MW.render;
  var data = core.data;

  function renderHomeStores() {
    var box = core.$('#homeStores');
    if (!box) return;
    box.innerHTML = data.homeStorePicks.map(function (sid, i) {
      return R.storeCardHTML(data, sid, i, core.getStore(sid));
    }).join('');
  }

  function countUp() {
    var els = core.$$('[data-count]');
    if (!els.length) return;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      els.forEach(function (el) { el.textContent = R.fmt(Number(el.getAttribute('data-count'))); });
      return;
    }
    var t0 = null, dur = 1300;
    els.forEach(function (el) { el.textContent = '0'; });
    function step(now) {
      if (t0 === null) t0 = now;
      var p = Math.min(1, (now - t0) / dur);
      var e = 1 - Math.pow(1 - p, 3);
      els.forEach(function (el) {
        el.textContent = R.fmt(Math.round(Number(el.getAttribute('data-count')) * e));
      });
      if (p < 1) window.requestAnimationFrame(step);
    }
    window.requestAnimationFrame(step);
  }

  core.ready(function () {
    renderHomeStores();
    countUp();
    core.$$('[data-browse]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        core.openSearch(btn.getAttribute('data-browse') || '');
      });
    });
  });
})();
