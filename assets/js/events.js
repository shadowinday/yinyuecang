/* P07 线下活动：活动预告与意向登记（本机持久化，不收费不售票） */
(function () {
  'use strict';
  var core = window.MW.core;

  function renderIntent() {
    var btn = core.$('#evJoin');
    var nEl = core.$('#evJoinN');
    var cur = core.getEventIntent();
    if (nEl) nEl.textContent = String(cur.n);
    if (!btn) return;
    if (cur.joined) {
      btn.textContent = '✓ 已登记 · 你是第 ' + cur.n + ' 位';
      btn.classList.add('on');
      btn.setAttribute('aria-pressed', 'true');
    } else {
      btn.textContent = '✦ 我想参加 · 登记意向';
      btn.classList.remove('on');
      btn.setAttribute('aria-pressed', 'false');
    }
  }

  core.ready(function () {
    renderIntent();
    var btn = core.$('#evJoin');
    if (!btn) return;
    btn.addEventListener('click', function (e) {
      var cur = core.getEventIntent();
      if (cur.joined) {
        core.toast('你已登记过意向啦，到时见 ✦');
        return;
      }
      core.joinEvent();
      renderIntent();
      core.burst(e, ['✦', '♡', '🪩', '🎵']);
      core.toast('意向登记成功，开票前会第一时间通知你 ✦');
    });
  });
})();
