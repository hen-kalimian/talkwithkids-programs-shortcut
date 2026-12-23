/* מסך מלא בתוך אותו עמוד לכל המשחקים באתר (חן, 18.12.26: בטאבלט "יוצאים מהתוכנית, סוגרים מסך מלא ולא חוזרים לתוכנית").
   המשחק (fs-top.js) מבקש מסך מלא, וכאן נפתחת שכבה מעל השיעור עם המשחק בגודל המסך ופס עליון עם "סגירה".
   בלי לשונית חדשה ובלי לעזוב את העמוד. "אחורה" בטאבלט סוגר רק את השכבה. */
(function () {
  if (window.__twkFsOv) return; window.__twkFsOv = 1;
  var ov = null, src = null, pushed = false;
  /* מודיעים לכל המשחקים בעמוד שיש כאן מסך מלא בתוך העמוד (גם למשחקים שנטענים אחר כך) */
  function hello() {
    var fr = document.querySelectorAll('iframe');
    for (var i = 0; i < fr.length; i++) {
      var w = fr[i].contentWindow; if (!w) continue;
      var fm = { wgTopFs: 1, force: (function () { var fe = document.fullscreenElement || document.webkitFullscreenElement; return !!fe && fe === document.documentElement })() }; /* רק כשהעמוד כולו במסך מלא; משחק שנכנס בעצמו למסך מלא לא נחשב (23.12.26: אחרת כפתור היציאה פתח שכבה נסתרת ולא יצא) */ /* כשהתוכנית כולה במסך מלא, גם במחשב המשחק נפתח בשכבה ולא יוצא ממנה (21.12.26) */
      try { w.postMessage(fm, '*') } catch (e) {}
      try { for (var k = 0; k < w.frames.length; k++) w.frames[k].postMessage(fm, '*') } catch (e) {}
    }
  }
  setInterval(hello, 1500); hello(); window.__twkFsHello = hello;
  document.addEventListener('fullscreenchange', hello); document.addEventListener('webkitfullscreenchange', hello); /* מיד כשהתוכנית נכנסת או יוצאת ממסך מלא, בלי להמתין לסבב הבא */
  function css() {
    if (document.getElementById('twk-fsov-css')) return;
    var s = document.createElement('style'); s.id = 'twk-fsov-css';
    s.textContent =
      '#twk-fsov{position:fixed;left:0;top:0;width:100vw;height:100vh;height:100dvh;z-index:2147483600;background:#fff;display:flex;flex-direction:column}' +
      '#twk-fsov .bar{flex:none;height:46px;display:flex;align-items:center;justify-content:center;background:#FDE1EA;border-bottom:1px solid #FBC5D6}' +
      '#twk-fsov .x{display:inline-flex;align-items:center;gap:8px;height:36px;padding:0 20px;border:0;border-radius:20px;background:#fff;color:#B8236B;font:700 17px Rubik,"Open Sans",Arial,sans-serif;box-shadow:0 0 0 2px #FBC5D6;cursor:pointer}' +
      '#twk-fsov .x svg{width:18px;height:18px}' +
      '#twk-fsov iframe{flex:1 1 auto;width:100%;min-height:0;border:0;display:block}';
    document.head.appendChild(s);
  }
  function open(url, from) {
    if (ov) return; css(); src = from;
    try { from.postMessage({ wgMute: 1 }, '*') } catch (e) {}
    ov = document.createElement('div'); ov.id = 'twk-fsov'; ov.setAttribute('dir', 'rtl');
    ov.innerHTML = '<div class="bar"><button class="x" type="button" aria-label="סגירה וחזרה לשיעור"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>סגירה וחזרה לשיעור</button></div>';
    var f = document.createElement('iframe');
    f.setAttribute('allow', 'fullscreen; autoplay'); f.setAttribute('allowfullscreen', ''); f.src = url;
    ov.appendChild(f); document.body.appendChild(ov);
    ov.querySelector('.x').onclick = function () { close(true) };
    document.documentElement.style.overflow = 'hidden';
    try { history.pushState({ twkFsOv: 1 }, '', location.href); pushed = true } catch (e) { pushed = false }
  }
  function close(fromButton) {
    if (!ov) return;
    ov.remove(); ov = null; document.documentElement.style.overflow = '';
    if (fromButton && pushed && history.state && history.state.twkFsOv) { pushed = false; history.back() } else pushed = false;
  }
  /* סגירת הטיימר החזותי (22.12.26): חוזרים לעמוד שממנו הגיעו (אינסטגרם, קורס ההכשרה ועוד), ואם אין לאן, לדף הבית. */
  function timerClose() {
    try { if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen() } catch (x) {}
    var hadOv = !!ov, steps = 1;
    if (ov) { ov.remove(); ov = null; document.documentElement.style.overflow = ''; if (pushed) { steps = 2; pushed = false } }
    var back = function () {
      if (history.length > steps) { history.go(-steps); return }
      if (document.referrer) { location.href = document.referrer; return }
      try { window.close() } catch (x) {}
      setTimeout(function () { location.href = '/' }, 250);
    };
    back();
  }
  addEventListener('popstate', function () { if (ov) { pushed = false; close(false) } });
  addEventListener('message', function (e) {
    var d = e.data; if (!d || typeof d !== 'object') return;
    if (d.wgFsReq && typeof d.url === 'string' && /^https:\/\/hen-kalimian\.github\.io\//.test(d.url)) open(d.url, e.source);
    else if (d.wgFsExit && ov) close(true);
    else if (d.twkTimerClose && /^https:\/\/hen-kalimian\.github\.io$/.test(e.origin)) timerClose();
  });
})();
