/* תוספות לדפי האתר בלי עורך (חן, 17.12.26):
   1. /kids: עיצוב הכפתור "למשחקים הדיגיטליים" ורווח מתחתיו.
   2. /book, /course, /teach, /8, /toddler, /mom: טיימר עד מוצאי שבת בראש הדף ומעל כל טופס. מתאפס לבד כל שבוע (שעון ישראל), אין צורך בעדכון ידני. */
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
      '.twk-timer{grid-column:1/-1;width:100%;box-sizing:border-box;direction:rtl;text-align:center;padding:7px 8px 8px;background:linear-gradient(180deg,#FFF3F6,#FDE1EA);font-family:Rubik,"Open Sans",Arial,sans-serif;position:absolute;left:50%;transform:translateX(-50%);border-radius:22px;max-width:380px;z-index:5}' +
      '.twk-timer,.twk-timer *{font-family:Rubik,Arial,sans-serif!important}.twk-timer b.t{display:block;color:#B8236B;font-size:15px;font-weight:800;line-height:1.3;margin-bottom:5px}' +
      '.twk-timer .r{display:flex;gap:6px;justify-content:center;direction:ltr}' +
      '.twk-timer .u{background:#fff;border:2px solid #FBC5D6;border-radius:12px;min-width:54px;padding:3px 4px 3px;box-shadow:0 3px 8px rgba(184,35,107,.10);box-sizing:border-box}' +
      '.twk-timer .u i{display:block;font-style:normal;font-weight:800;font-size:21px;line-height:1.1;color:#EF406E;font-variant-numeric:tabular-nums}' +
      '.twk-timer .u s{display:block;text-decoration:none;font-size:11px;line-height:1.2;color:#27413C;margin-top:0}' +
      '@media(max-width:600px){.twk-timer{max-width:330px}.twk-timer b.t{font-size:14px}.twk-timer .u{min-width:52px}.twk-timer .u i{font-size:19px}}';
    document.head.appendChild(css);
    if (/^\/(kids|book|course|teach|8|toddler|mom)\/?$/.test(location.pathname)) {
      var fl = document.createElement('link'); fl.rel = 'stylesheet';
      fl.href = 'https://fonts.googleapis.com/css2?family=Rubik:wght@400;800&display=swap';
      document.head.appendChild(fl);
    }

    /* הטיימר סופר עד מוצאי שבת בחצות (שעון ישראל). התאריך והסיום נקבעים בקובץ promo-week.json שהסוכן "תאריך המבצע" מעדכן כל מוצאי שבת בחצות.
       אם הקובץ לא נטען או לא עודכן, הטיימר מחשב לבד את מוצאי השבת הקרובה, כך שהוא תמיד נכון. */
    var fmt = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Jerusalem', hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', weekday: 'short', hour: 'numeric', minute: 'numeric', second: 'numeric' });
    var PROMO = null;
    try { fetch('https://hen-kalimian.github.io/talkwithkids-programs-shortcut/promo-week.json?cb=' + Math.floor(Date.now() / 60000)).then(function (r) { return r.json(); }).then(function (j) { PROMO = j; }).catch(function () {}); } catch (e) {}
    function info() {
      var p = {}; fmt.formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
      var dow = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday);
      var sod = (+p.hour % 24) * 3600 + (+p.minute) * 60 + (+p.second);
      var today = Date.UTC(+p.year, +p.month - 1, +p.day);
      var days = (6 - dow + 7) % 7, secs = days * 86400 + 24 * 3600 - sod;
      if (secs <= 0) { days += 7; secs += 7 * 86400; }
      var end = new Date(today + days * 86400000);
      var lbl = end.getUTCDate() + '.' + (end.getUTCMonth() + 1);
      var m = PROMO && /^(\d{1,2})\.(\d{1,2})\.(\d{2})$/.exec(PROMO.endDate || '');
      if (m && !(PROMO.from && new Date(today).toISOString().slice(0, 10) < PROMO.from)) { /* הסוכן כותב את השבוע הבא בשבת 23:50, והוא נכנס בחצות יחד עם שם המבצע */
        var fd = Date.UTC(2000 + +m[3], +m[2] - 1, +m[1]), fs = Math.round((fd - today) / 86400000) * 86400 + 24 * 3600 - sod;
        if (fs > 0 && fs <= 8 * 86400) { secs = fs; lbl = +m[1] + '.' + +m[2]; }
      }
      return { s: secs, lbl: lbl };
    }
    function paint() {
      var f = info(), s = f.s, v = [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60];
      document.querySelectorAll('.twk-timer i').forEach(function (e, i) { e.textContent = (v[i % 4] < 10 ? '0' : '') + v[i % 4]; });
      var txt = 'ההטבה מסתיימת במוצאי שבת, ' + f.lbl;
      document.querySelectorAll('.twk-timer b.t').forEach(function (e) { if (e.textContent !== txt) e.textContent = txt; });
    }
    function make() {
      var t = document.createElement('div'); t.className = 'twk-timer'; t.setAttribute('role', 'timer');
      var h = '<b class="t">ההטבה מסתיימת במוצאי שבת</b><div class="r">';
      ['ימים', 'שעות', 'דקות', 'שניות'].forEach(function (l) { h += '<div class="u"><i>00</i><s>' + l + '</s></div>'; });
      t.innerHTML = h + '</div>'; return t;
    }
    function place(s, t, h) { t.setAttribute('data-h', String(h)); s.style.setProperty('margin-top', (h + 12 + (+s.getAttribute('data-twk-t') || 0)) + 'px', 'important'); t.style.top = -(h + 6) + 'px'; }
    /* אתגר 8 הימים (חן, 31.12.26): "עד מוצאי שבת" במקום "עד חצות", וחודש ראשון במועדון בשקל אחד */
    var SWAP8 = [['מכירה מוקדמת לנרשמות עד חצות', 'מכירה מוקדמת לנרשמות עד מוצאי שבת'], ['בחצות המחיר יעלה וההזדמנות לא תחזור', 'ההטבה מסתיימת במוצאי שבת'], ['חודש ליווי במועדון האימהות', 'חודש ראשון בשקל אחד במועדון האימהות']];
    function swap8() {
      var m = document.querySelector('main'); if (!m) return;
      var w = document.createTreeWalker(m, NodeFilter.SHOW_TEXT), n;
      while ((n = w.nextNode())) SWAP8.forEach(function (p) { if (n.nodeValue.indexOf(p[0]) >= 0) n.nodeValue = n.nodeValue.replace(p[0], p[1]); });
    }
    function ensure() {
      var path = location.pathname.replace(/\/+$/, '');
      if (path === '/8') swap8();
      if (path === '/kids') {
        var a = document.querySelector('a[aria-label="למשחקים הדיגיטליים"]');
        if (a && !a.querySelector('.twk-ico')) {
          ['twk-ico', 'twk-arr'].forEach(function (c) { var e = document.createElement('span'); e.className = c; e.setAttribute('aria-hidden', 'true'); if (c === 'twk-arr') e.textContent = '\u2190'; a.appendChild(e); });
          a.classList.add('twk-games-btn');
          var sec = a.closest('section'); if (sec) sec.classList.add('twk-games-sec');
        }
      }
      if (/^\/(book|course|teach|8|toddler|mom)$/.test(path)) {
        var main = document.querySelector('main'); if (!main) return;
        var targets = [], first = main.querySelector('section');
        if (first) targets.push(first);
        main.querySelectorAll('form').forEach(function (f) {
          if (!f.offsetHeight) return;
          var s = f.closest('section'); if (!s) return;
          if (s.querySelector('iframe')) s = f.closest('[id^="comp-"]') || s;
          /* דפים שבהם אזור הטופס ארוך (/8): הטיימר נצמד לכרטיס של הטופס ולא לראש האזור הרחוק ממנו */
          if (/^\/(8|toddler|mom)$/.test(path)) {
            var ft = f.getBoundingClientRect().top, held = f.closest('[data-twk-t]');
            if (held) s = held;
            else if (ft - s.getBoundingClientRect().top > 400) for (var e = f.closest('[id^="comp-"]'); e && e.tagName !== 'SECTION'; e = e.parentElement && e.parentElement.closest('[id^="comp-"]')) { if (ft - e.getBoundingClientRect().top > 300) break; s = e; }
          }
          if (targets.indexOf(s) < 0) targets.push(s);
        });
        var added = false;
        targets.forEach(function (s) {
          var ex = s.querySelector(':scope > .twk-timer');
          if (ex) { var he = ex.offsetHeight; if (he && ex.getAttribute('data-h') !== String(he)) place(s, ex, he); return; }
          var t = make();
          if (s.tagName !== 'SECTION' && /^\/(8|toddler|mom)$/.test(path)) s.setAttribute('data-twk-t', String(Math.max(0, parseFloat(getComputedStyle(s).marginTop) || 0)));
          if (getComputedStyle(s).position === 'static') s.style.position = 'relative';
          s.style.setProperty('overflow', 'visible', 'important');
          s.appendChild(t); place(s, t, t.offsetHeight || 86); added = true;
        });
        if (added) paint();
      }
    }
    function start() { setTimeout(function () { ensure(); setInterval(ensure, 1500); setInterval(paint, 1000); }, 700); }
    if (document.readyState === 'complete') start(); else window.addEventListener('load', start);
  } catch (e) { /* לא שוברים את האתר */ }
})();
