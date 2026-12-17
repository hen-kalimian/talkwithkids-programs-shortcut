/* תוספות לדפי האתר בלי עורך (חן, 17.12.26):
   1. /kids: עיצוב הכפתור "למשחקים הדיגיטליים" ורווח מתחתיו.
   2. /book, /course, /teach: טיימר עד מוצאי שבת בראש הדף ומעל כל טופס. מתאפס לבד כל שבוע (שעון ישראל), אין צורך בעדכון ידני. */
(function () {
  try {
    if (window.top !== window.self || window.__twkExtras) return;
    window.__twkExtras = 1;
    var B = 'https://hen-kalimian.github.io/talkwithkids-programs-shortcut/';
    var css = document.createElement('style');
    css.textContent =
      '.twk-games-sec{padding-top:22px!important;padding-bottom:44px!important;background:#FFF5F4}' +
      '.twk-games-btn{position:absolute!important;left:50%!important;top:50%!important;transform:translate(-50%,-50%);width:330px!important;max-width:86vw;height:66px!important;box-sizing:border-box!important;' +
      'display:flex!important;direction:rtl!important;align-items:center!important;justify-content:center!important;gap:12px;border-radius:999px!important;border:3px solid #fff!important;' +
      'background:linear-gradient(135deg,#EF406E,#F27A9B)!important;box-shadow:0 0 0 4px #FBC5D6,0 10px 24px rgba(239,64,110,.30)!important;transition:transform .2s,box-shadow .2s!important;text-decoration:none!important;padding:0 16px!important}' +
      '.twk-games-btn:hover{transform:translate(-50%,-53%) scale(1.03);box-shadow:0 0 0 6px #FDE1EA,0 14px 28px rgba(239,64,110,.36)!important}' +
      '.twk-games-btn .wixui-button__label{order:1;font-family:Rubik,"Open Sans",Arial,sans-serif!important;font-weight:800!important;font-size:22px!important;color:#fff!important;text-shadow:none!important;white-space:nowrap!important;line-height:1.2!important}' +
      '.twk-games-btn:before,.twk-games-btn:after{display:none!important}.twk-games-btn .twk-ico{display:block;order:0;flex:none;width:50px;height:50px;border-radius:50%;background:#fff url(' + B + 'kids-games.png) center/44px no-repeat;animation:twkWiggle 2.6s ease-in-out infinite}' +
      '.twk-games-btn .twk-arr{display:block;order:2;color:#fff;font:800 24px Arial,sans-serif;animation:twkNudge 1.4s ease-in-out infinite}' +
      '@keyframes twkWiggle{0%,70%,100%{transform:rotate(0)}76%{transform:rotate(-12deg)}84%{transform:rotate(10deg)}92%{transform:rotate(-5deg)}}' +
      '@keyframes twkNudge{0%,100%{transform:translateX(0)}50%{transform:translateX(-5px)}}' +
      '@media(max-width:600px){.twk-games-btn{width:292px!important;height:60px!important;gap:8px;padding:0 10px!important}.twk-games-btn .wixui-button__label{font-size:19px!important}.twk-games-btn .twk-ico{width:44px;height:44px;background-size:38px}}' +
      '@media(prefers-reduced-motion:reduce){.twk-games-btn .twk-ico,.twk-games-btn .twk-arr{animation:none}}' +
      '.twk-timer{grid-column:1/-1;width:100%;box-sizing:border-box;direction:rtl;text-align:center;padding:10px 8px 12px;background:linear-gradient(180deg,#FFF3F6,#FDE1EA);font-family:Rubik,"Open Sans",Arial,sans-serif;position:absolute;left:50%;transform:translateX(-50%);border-radius:22px;max-width:520px;z-index:5}' +
      '.twk-timer,.twk-timer *{font-family:Rubik,Arial,sans-serif!important}.twk-timer b.t{display:block;color:#B8236B;font-size:19px;font-weight:800;line-height:1.3;margin-bottom:7px}' +
      '.twk-timer .r{display:flex;gap:8px;justify-content:center}' +
      '.twk-timer .u{background:#fff;border:2px solid #FBC5D6;border-radius:16px;min-width:66px;padding:6px 4px 5px;box-shadow:0 4px 12px rgba(184,35,107,.10);box-sizing:border-box}' +
      '.twk-timer .u i{display:block;font-style:normal;font-weight:800;font-size:27px;line-height:1.1;color:#EF406E;font-variant-numeric:tabular-nums}' +
      '.twk-timer .u s{display:block;text-decoration:none;font-size:13px;line-height:1.2;color:#27413C;margin-top:1px}' +
      '@media(max-width:600px){.twk-timer b.t{font-size:17px}.twk-timer .u{min-width:60px}.twk-timer .u i{font-size:24px}}';
    document.head.appendChild(css);
    if (/^\/(kids|book|course|teach)\/?$/.test(location.pathname)) {
      var fl = document.createElement('link'); fl.rel = 'stylesheet';
      fl.href = 'https://fonts.googleapis.com/css2?family=Rubik:wght@400;800&display=swap';
      document.head.appendChild(fl);
    }

    var fmt = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Jerusalem', hourCycle: 'h23', weekday: 'short', hour: 'numeric', minute: 'numeric', second: 'numeric' });
    function left() {
      var p = {}; fmt.formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
      var d = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday);
      var s = 7 * 86400 - 1 - (d * 86400 + (+p.hour % 24) * 3600 + (+p.minute) * 60 + (+p.second));
      s = Math.max(s, 0);
      return [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60];
    }
    function paint() {
      var v = left();
      document.querySelectorAll('.twk-timer i').forEach(function (e, i) { e.textContent = (v[i % 4] < 10 ? '0' : '') + v[i % 4]; });
    }
    function make() {
      var t = document.createElement('div'); t.className = 'twk-timer'; t.setAttribute('role', 'timer');
      var h = '<b class="t">ההטבה מסתיימת במוצאי שבת</b><div class="r">';
      ['ימים', 'שעות', 'דקות', 'שניות'].forEach(function (l) { h += '<div class="u"><i>00</i><s>' + l + '</s></div>'; });
      t.innerHTML = h + '</div>'; return t;
    }
    function ensure() {
      var path = location.pathname.replace(/\/+$/, '');
      if (path === '/kids') {
        var a = document.querySelector('a[aria-label="למשחקים הדיגיטליים"]');
        if (a && !a.querySelector('.twk-ico')) {
          ['twk-ico', 'twk-arr'].forEach(function (c) { var e = document.createElement('span'); e.className = c; e.setAttribute('aria-hidden', 'true'); if (c === 'twk-arr') e.textContent = '\u2190'; a.appendChild(e); });
          a.classList.add('twk-games-btn');
          var sec = a.closest('section'); if (sec) sec.classList.add('twk-games-sec');
        }
      }
      if (/^\/(book|course|teach)$/.test(path)) {
        var main = document.querySelector('main'); if (!main) return;
        var targets = [], first = main.querySelector('section');
        if (first) targets.push(first);
        main.querySelectorAll('form').forEach(function (f) {
          if (!f.offsetHeight) return;
          var s = f.closest('section'); if (!s) return;
          if (s.querySelector('iframe')) s = f.closest('[id^="comp-"]') || s;
          if (targets.indexOf(s) < 0) targets.push(s);
        });
        var added = false, mob = window.innerWidth < 600, H = mob ? 109 : 115;
        targets.forEach(function (s) {
          if (s.querySelector(':scope > .twk-timer')) return;
          var t = make();
          s.style.setProperty('margin-top', (H + 12) + 'px', 'important');
          if (getComputedStyle(s).position === 'static') s.style.position = 'relative';
          s.style.setProperty('overflow', 'visible', 'important');
          t.style.top = -(H + 6) + 'px';
          s.appendChild(t); added = true;
        });
        if (added) paint();
      }
    }
    function start() { setTimeout(function () { ensure(); setInterval(ensure, 1500); setInterval(paint, 1000); }, 700); }
    if (document.readyState === 'complete') start(); else window.addEventListener('load', start);
  } catch (e) { /* לא שוברים את האתר */ }
})();
