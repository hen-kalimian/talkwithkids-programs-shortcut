/* מסך מלא בתוך אותו עמוד לכל המשחקים באתר (חן, 18.12.26: בטאבלט "יוצאים מהתוכנית, סוגרים מסך מלא ולא חוזרים לתוכנית").
   המשחק (fs-top.js) מבקש מסך מלא, וכאן נפתחת שכבה מעל השיעור עם המשחק בגודל המסך ופס עליון עם "סגירה".
   בלי לשונית חדשה ובלי לעזוב את העמוד. "אחורה" בטאבלט סוגר רק את השכבה. */
(function () {
  if (window.__twkFsOv) return; window.__twkFsOv = 1;
  var openBack = null, ov = null, src = null, pushed = false, inp = null;
  /* מודיעים לכל המשחקים בעמוד שיש כאן מסך מלא בתוך העמוד (גם למשחקים שנטענים אחר כך) */
  function hello() {
    var fr = document.querySelectorAll('iframe');
    for (var i = 0; i < fr.length; i++) {
      var w = fr[i].contentWindow; if (!w) continue;
      var fm = { wgTopFs: 1, inplace: 1, force: (function () { var fe = document.fullscreenElement || document.webkitFullscreenElement; return !!fe && fe === document.documentElement })() }; /* רק כשהעמוד כולו במסך מלא; משחק שנכנס בעצמו למסך מלא לא נחשב (23.12.26: אחרת כפתור היציאה פתח שכבה נסתרת ולא יצא) */ /* כשהתוכנית כולה במסך מלא, גם במחשב המשחק נפתח בשכבה ולא יוצא ממנה (21.12.26) */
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
      '#twk-fsov-bar.side{right:0;left:auto;height:100%!important;flex-direction:column;border-bottom:0;gap:8%}#twk-fsov-bar.side .x{width:var(--b);height:var(--b);padding:0;justify-content:center;font-size:0;gap:0}#twk-fsov-bar.side .x svg{width:55%;height:55%}#twk-fsov.inp{z-index:2147483600;background:#FFF5F7;touch-action:none}#twk-fsov-bar{position:fixed;left:0;right:0;top:0;z-index:2147483602;touch-action:none}' +
      '#twk-fsov .bar,#twk-fsov-bar{flex:none;box-sizing:border-box;height:46px;display:flex;align-items:center;justify-content:center;background:#FDE1EA;border-bottom:1px solid #FBC5D6}' +
      '#twk-fsov-bar{gap:12px}#twk-fsov-bar .nx{background:#EF406E!important;color:#fff!important;box-shadow:none!important}#twk-fsov-wait{position:fixed;inset:0;z-index:2147483603;background:#FDE1EA;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;text-align:center;padding:20px;touch-action:none;font:800 24px Rubik,"Open Sans",Arial,sans-serif;color:#B8236B}' +
      '#twk-fsov-wait .x,#twk-fsov .x,#twk-fsov-bar .x{display:inline-flex;align-items:center;gap:8px;height:36px;padding:0 20px;border:0;border-radius:20px;background:#fff;color:#B8236B;font:700 17px Rubik,"Open Sans",Arial,sans-serif;box-shadow:0 0 0 2px #FBC5D6;cursor:pointer}' +
      '#twk-fsov .x svg,#twk-fsov-bar .x svg{width:18px;height:18px}' +
      '#twk-fsov iframe{flex:1 1 auto;width:100%;min-height:0;border:0;display:block}';
    document.head.appendChild(s);
  }
  /* משחק אחד נשמע בכל רגע (לקוחה, 30.12.26: "שומעים גם אותם ברקע וגם את המשחק שהגדלת"): משתיקים את כל המשחקים בעמוד חוץ מזה שמשחקים בו */
  function kids(w) { var L = [w]; try { for (var k = 0; k < w.frames.length; k++) L.push(w.frames[k]) } catch (e) {} return L }
  function hush(except) {
    [].forEach.call(document.querySelectorAll('iframe'), function (f) { var w = f.contentWindow; if (!w) return; kids(w).forEach(function (x) { if (x !== except) try { x.postMessage({ wgMute: 1 }, '*') } catch (e) {} }) });
  }
  /* גם סרטון ומשחק לא נשמעים יחד (חן, 30.12.26: "האם יש סיטואציה שבה יישמעו שני משחקים במקביל?"): נגיעה במשחק עוצרת את סרטוני השיעור, וסרטון שמתחיל משתיק את המשחקים ואת שאר הסרטונים */
  var VM = 'https://player.vimeo.com';
  function vimeos() { return [].filter.call(document.querySelectorAll('iframe[src*="player.vimeo.com"]'), function (f) { return !!f.contentWindow }) }
  function still(except) {
    [].forEach.call(document.querySelectorAll('video'), function (v) { if (v !== except && !v.paused && !v.muted) try { v.pause() } catch (e) {} });
    vimeos().forEach(function (f) { if (f.contentWindow !== except) try { f.contentWindow.postMessage('{"method":"pause"}', VM) } catch (e) {} });
  }
  document.addEventListener('play', function (e) { var v = e.target; if (v && v.tagName === 'VIDEO' && !v.muted) { hush(null); still(v) } }, true);
  document.addEventListener('volumechange', function (e) { var v = e.target; if (v && v.tagName === 'VIDEO' && !v.muted && !v.paused) { hush(null); still(v) } }, true);
  setInterval(function () { vimeos().forEach(function (f) { if (f.__twkHeard) return; ['play', 'pause', 'ended'].forEach(function (n) { try { f.contentWindow.postMessage(JSON.stringify({ method: 'addEventListener', value: n }), VM) } catch (e) {} }) }) }, 3000);
  addEventListener('message', function (e) {
    if (e.origin !== VM) return; var d = e.data; try { if (typeof d === 'string') d = JSON.parse(d) } catch (x) { return } if (!d || !/^(play|pause|ended)$/.test(d.event)) return;
    var f = vimeos().filter(function (x) { return x.contentWindow === e.source })[0]; if (!f) return; f.__twkHeard = 1;
    if (d.event === 'play') { if (!f.__twkOn && !/[?&](background|muted)=1/.test(f.src)) { f.__twkOn = 1; hush(null); still(e.source) } } else f.__twkOn = 0;
  });
  /* שומרים את המקום בעמוד ומחזירים אליו אחרי הסגירה (30.12.26: "זה עולה לי עד למעלה ואני צריכה לגלול ולזכור איפה הייתי") */
  function keep(el) {
    var L = [], x = scrollX, y = scrollY; for (var e = el; e; e = e.parentElement) if (e.scrollTop || e.scrollLeft) L.push([e, e.scrollTop, e.scrollLeft]);
    return function () {
      var stop = false, go = function () { if (stop) return; if (Math.abs(scrollY - y) > 1) scrollTo({ left: x, top: y, behavior: 'instant' }); L.forEach(function (a) { if (a[0].isConnected && Math.abs(a[0].scrollTop - a[1]) > 1) a[0].scrollTo({ left: a[2], top: a[1], behavior: 'instant' }) }) };
      var end = function () { stop = true; removeEventListener('touchstart', end, true); removeEventListener('wheel', end, true) };
      addEventListener('touchstart', end, true); addEventListener('wheel', end, true);
      go(); [30, 120, 300, 600, 1000].forEach(function (t) { setTimeout(go, t) }); setTimeout(end, 1100);
    };
  }
  /* הגדלה במקום (30.12.26: "זה לא סתם מגדיל, זה מתחיל מההתחלה"): לא פותחים עותק שני של המשחק. המסגרת שלו עצמה עולה מעל העמוד וגדלה, ולכן המשחק ממשיך מאותה נקודה */
  var BAR = 46, Z = 2147483600;
  function frameOf(w) { var fr = document.querySelectorAll('iframe'); for (var i = 0; i < fr.length; i++) if (fr[i].contentWindow && kids(fr[i].contentWindow).indexOf(w) >= 0) return fr[i]; return null }
  /* רצף משחקים (חן, 30.12.26: "היא הייתה רוצה פשוט רצף של משחקים, או שהמסך ייסגר ויגלול מיד למשחק שבו היא צריכה לשחק עכשיו") */
  var games = typeof WeakSet === 'function' ? new WeakSet() : null, going = 0;
  function isGame(f) { var w = f.contentWindow; return !!w && !!games && kids(w).some(function (x) { return games.has(x) }) }
  function frames() { return [].filter.call(document.querySelectorAll('iframe'), function (f) { return /filesusr\.com/.test(f.getAttribute('src') || '') && f.offsetHeight > 60 }) }
  function tell(f, m) { var w = f.contentWindow; if (w) kids(w).forEach(function (x) { try { x.postMessage(m, '*') } catch (e) {} }) }
  function center(f) { f.scrollIntoView({ block: 'center', behavior: 'instant' }) }
  /* הבא אחרי f. בטלפון האתר מוסיף משחקים לעמוד רק כשגוללים, ולכן אם עוד אין הבא, גוללים קצת ומחכים לו */
  function follow(f, skip, cb) {
    var t0 = Date.now(), c0 = null, c = null, sc = f; while (sc && sc !== document.body) { if (/(auto|scroll)/.test(getComputedStyle(sc).overflowY) && sc.scrollHeight > sc.clientHeight + 20) break; sc = sc.parentElement } if (!sc || sc === document.body) sc = document.scrollingElement;
    (function look() {
      if (going !== follow.id) return;
      var L = frames(), i = L.indexOf(f); c = L.slice(i + 1).filter(function (x) { return skip.indexOf(x) < 0 })[0] || null;
      if (c && isGame(c)) { center(c); return cb(c) }
      if (c) { if (c !== c0) { c0 = c; t0 = Date.now(); center(c) } tell(c, { wgWake: 1 }); if (Date.now() - t0 > 6000) { skip.push(c); f = c; t0 = Date.now() } }
      else { var y = sc.scrollTop; sc.scrollTop = y + innerHeight * .6; if (Math.abs(sc.scrollTop - y) < 2 ? Date.now() - t0 > 1500 : Date.now() - t0 > 6000) return cb(null) }
      setTimeout(look, 250);
    })();
  }
  /* full = פותחים את הבא במסך מלא. אחרת סוגרים וגוללים אליו */
  function next(full, from) {
    var f = inp ? inp.f : (from && frameOf(from)); if (!f || going) return; follow.id = going = Date.now();
    var cover = null, end = function () { going = 0; window.__twkInplace = inp ? 1 : 0; if (cover) cover.remove() };
    if (inp) undo(true); css();
    if (!full) { closeHist(); follow(f, [], function (c) { end(); if (c) glow(c); else center(f) }); return }
    window.__twkInplace = 1;
    cover = document.createElement('div'); cover.id = 'twk-fsov-wait'; cover.setAttribute('dir', 'rtl'); cover.innerHTML = '<b role="status">המשחק הבא נטען...</b><button class="x" type="button">סגירה</button>'; document.body.appendChild(cover);
    var stopped = false; cover.querySelector('.x').onclick = function () { stopped = true; end(); closeHist() }; cancel = function () { stopped = true; end() };
    follow(f, [], function (c) {
      if (stopped) return;
      if (!c) { cover.querySelector('b').textContent = 'כל הכבוד! סיימתם את המשחקים בשלב הזה'; going = 0; cover.querySelector('.x').onclick = function () { end(); closeHist() }; return }
      var n = 0; (function ask() { if (stopped) return; if (inp) { cancel = null; end(); return } if (++n > 48) { end(); closeHist(); glow(c); return } tell(c, { wgWake: 1 }); if (n > 1) tell(c, { wgOpen: 1 }); setTimeout(ask, 250) })();
    });
  }
  var cancel = null;
  function closeHist() { leaveFs(); if (pushed && history.state && history.state.twkFsOv) { pushed = false; (mine = 1, history.back()) } else pushed = false }
  /* מסגרת עדינה סביב המשחק שהגיע תורו */
  function glow(f) { center(f); var o = f.style.outline, r = f.style.outlineOffset; f.style.outline = '5px solid #EF406E'; f.style.outlineOffset = '3px'; [200, 500, 900].forEach(function (t) { setTimeout(function () { if (!inp && !touched) center(f) }, t) }); var touched = false, end = function () { touched = true }; addEventListener('touchstart', end, { once: true, capture: true }); addEventListener('wheel', end, { once: true, capture: true }); setTimeout(function () { f.style.outline = o; f.style.outlineOffset = r }, 5000) }
  /* טאבלט אנדרואיד: מסתירים גם את שורת הכתובת של הדפדפן */
  var myFs = 0;
  function realFs() { var ua = navigator.userAgent, de = document.documentElement; if (!/Android/i.test(ua) || !document.fullscreenEnabled || document.fullscreenElement) return; try { de.requestFullscreen().then(function () { myFs = 1 }, function () {}) } catch (e) {} }
  function leaveFs() { if (myFs && document.fullscreenElement) { myFs = 0; try { document.exitFullscreen().catch(function () {}) } catch (e) {} } myFs = 0 }
  document.addEventListener('fullscreenchange', function () { if (myFs && !document.fullscreenElement) { myFs = 0; if (inp) close(true) } });
  function put(el, o) { for (var k in o) el.style.setProperty(k, o[k], 'important') }
  function openIn(from, size) {
    var f = frameOf(from); if (!f || !size || !(size.w > 60) || !(size.h > 60)) return false;
    var r = f.getBoundingClientRect(), saved = [], back = keep(f.parentElement), save = function (e) { saved.push([e, e.getAttribute('style')]) };
    save(f); save(f.parentElement); put(f.parentElement, { 'min-height': r.height + 'px' });
    for (var e = f.parentElement; e && e !== document.documentElement; e = e.parentElement) {
      var c = getComputedStyle(e), o = {}, any = 0, set = function (k, v) { o[k] = v; any = 1 };
      if (c.transform !== 'none') set('transform', 'none'); if (c.filter !== 'none') set('filter', 'none'); if (c.perspective !== 'none') set('perspective', 'none'); if (c.clipPath && c.clipPath !== 'none') set('clip-path', 'none');
      if (c.contain && c.contain !== 'none') set('contain', 'none'); if (c.willChange && c.willChange !== 'auto') set('will-change', 'auto'); if (c.containerType && c.containerType !== 'normal') set('container-type', 'normal');
      if (c.isolation === 'isolate' || (c.position !== 'static' && c.zIndex !== 'auto') || /fixed|sticky/.test(c.position)) set('z-index', String(Z + 1));
      if (any) { if (e !== f.parentElement) save(e); put(e, o) }
    }
    var bg = document.createElement('div'); bg.id = 'twk-fsov'; bg.className = 'inp'; bg.setAttribute('dir', 'rtl');
    var bar = document.createElement('div'); bar.id = 'twk-fsov-bar'; bar.setAttribute('dir', 'rtl');
    bar.innerHTML = '<button class="x" type="button" aria-label="סגירה וחזרה לשיעור"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>סגירה</button><button class="x nx" type="button" aria-label="המשחק הבא">המשחק הבא<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>';
    bar.querySelector('.nx').onclick = function () { next(true) };
    document.body.appendChild(bg); document.body.appendChild(bar); bar.querySelector('.x').onclick = function () { close(true) };
    [bg, bar].forEach(function (x) { x.addEventListener('touchmove', function (v) { if (v.cancelable) v.preventDefault() }, { passive: false }) });
    inp = { f: f, from: from, saved: saved, back: back, bg: bg, bar: bar, fix: !!size.fix, w: size.w, h: size.h, d: Math.max(0, Math.min(8, Math.round(f.offsetWidth - size.w))), snug: 0 }; ov = bg; window.__twkInplace = 1;
    put(f, { position: 'fixed', left: '0', top: BAR + 'px', margin: '0', 'z-index': String(Z + 1), 'max-width': 'none', 'max-height': 'none', 'min-width': '0', 'min-height': '0', 'transform-origin': '0 0', transition: 'none', visibility: 'visible', opacity: '1' });
    fit();
    var cv = document.getElementById('twk-fsov-wait'); if (cv) cv.style.display = 'none'; /* מסך ההמתנה לא נחשב הסתרה */
    var q = f.getBoundingClientRect(), pt = function (a, b) { return document.elementFromPoint(q.left + q.width * a, q.top + q.height * b) === f };
    var seen = Math.abs(q.top - BAR) < innerHeight && pt(.5, .5) && pt(.1, .1) && pt(.9, .9); if (cv) cv.style.display = '';
    if (!seen) { undo(); return false } /* משהו בעמוד חוסם: חוזרים לדרך הקודמת */
    if (cv) cv.remove();
    try { from.postMessage({ wgOv: 1 }, '*') } catch (x) {}
    return true;
  }
  /* המשחק מצויר ביחס של המסך ואז גדל עד הקצוות. חלק מהמשחקים ברוחב קבוע, ולכן אחרי שהמשחק מדווח את הגודל האמיתי שלו מיישרים שוב */
  /* טלפון לרוחב: אין גובה לבזבז, ולכן הכפתורים עוברים לצד ימין והמשחק מקבל את כל הגובה */
  function box() { var W = document.documentElement.clientWidth || innerWidth, H = innerHeight, side = W > H * 1.6 && H < 480, r = side ? Math.round(W * .11) : 0; if (inp) { inp.bar.className = side ? 'side' : ''; inp.bar.style.width = side ? r + 'px' : ''; inp.bar.style.setProperty('--b', Math.round(r * .76) + 'px') } return { W: W - r, H: side ? H : H - BAR, top: side ? 0 : BAR } }
  function fit() { if (!inp) return; var b = box(); inp.w0 = inp.w; inp.t0 = Date.now(); inp.snug = 0; inp.h0 = inp.h; if (inp.fix) { inp.snug = 1; inp.fw = inp.w + inp.d; scale(); return } inp.fw = Math.max(280, Math.min(1500, Math.round(b.W * inp.h / b.H))); inp.w = inp.fw - inp.d; scale(); clearTimeout(inp.t); inp.last = null; inp.t = setTimeout(settle, 950) }
  var nt;
  function scale() {
    var b = box(), s = Math.min(b.W / inp.fw, b.H / inp.h);
    put(inp.f, { width: inp.fw + 'px', height: inp.h + 6 + 'px', transform: 'scale(' + s + ')', left: (b.W - inp.fw * s) / 2 + 'px', top: b.top + (b.H - inp.h * s) / 2 + 'px' }); clearTimeout(nt); nt = setTimeout(function () { if (!inp) return; nudge(inp.f, 1); nt = setTimeout(function () { if (inp) nudge(inp.f, 1) }, 700) }, 250);
  }
  function sized(m) {
    if (!inp || !(m.w > 60) || !(m.h > 60)) return; inp.last = m;
    if (inp.fix || inp.snug) { inp.w = m.w; inp.h = m.h; return scale() }
    if (Math.abs(m.w - (inp.fw - inp.d)) > 3) { if (Date.now() - inp.t0 > 900) settle(); return } /* עוד לא הגיע לגודל הסופי */
    var b = box();
    /* משחק שהגובה שלו נגזר מהרוחב (לוח 1024 על 840): מציירים אותו מיד בגודל המלא ולא מותחים */
    if (Math.abs(m.h - inp.h0) > 8) { inp.snug = 1; var k = m.h / m.w; inp.fw = Math.floor(Math.min(b.W, b.H / k)); inp.h = Math.round((inp.fw - inp.d) * k); inp.w = inp.fw - inp.d; return scale() }
    inp.w = m.w; inp.h = m.h; scale();
  }
  /* אחרי שהכול נרגע: משחק ברוחב קבוע מקבל מסגרת בדיוק ברוחב שלו */
  function settle() { var m = inp && inp.last; if (!m || inp.fix || inp.snug || m.w >= inp.fw - inp.d - 6) return; inp.snug = 1; inp.fw = m.w + inp.d; inp.w = m.w; inp.h = m.h; scale() }
  function undo(stay) {
    var p = inp; inp = null; ov = null; window.__twkInplace = 0; clearTimeout(p.t); p.bg.remove(); p.bar.remove();
    p.saved.forEach(function (a) { if (a[1] === null) a[0].removeAttribute('style'); else a[0].setAttribute('style', a[1]) });
    try { p.from.postMessage({ wgOv: 0 }, '*') } catch (e) {} if (!stay) p.back(); [350, 1000].forEach(function (t) { setTimeout(function () { nudge(p.f) }, t) });
  }
  /* 30.12.26: אחרי סיבוב מסך וסגירה הדפדפן זוכר את הגודל הישן של המשחק ונגיעות לא מגיעות אליו עד שגוללים. גלילה של פיקסל הלוך ושוב מרעננת */
  function nudge(f, on) {
    if ((inp && !on) || going) return; var e = f.parentElement; while (e && e !== document.body && !(e.scrollHeight > e.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(e).overflowY))) e = e.parentElement;
    if (!e || e === document.body) e = document.scrollingElement; var y = e.scrollTop, d = y > 0 ? -1 : 1; e.scrollTop = y + d; requestAnimationFrame(function () { requestAnimationFrame(function () { if (Math.abs(e.scrollTop - y - d) < 1) e.scrollTop = y }) });
  }
  var rt; addEventListener('resize', function () { if (!inp) return; clearTimeout(rt); rt = setTimeout(fit, 120) });
  function push() { if (pushed && history.state && history.state.twkFsOv) return; try { history.scrollRestoration = 'manual'; /* שהדפדפן לא יקפיץ את העמוד למקום ישן כשסוגרים */ history.pushState({ twkFsOv: 1 }, '', location.href); pushed = true } catch (e) { pushed = false } }
  function open(url, from, size) {
    if (ov) return; css(); src = from;
    still(null);
    if (size && openIn(from, size)) { hush(from); push(); realFs(); return }
    hush(null);
    openBack = keep(document.activeElement && document.activeElement.tagName === 'IFRAME' ? document.activeElement : (frameOf(from) || document.body));
    ov = document.createElement('div'); ov.id = 'twk-fsov'; ov.setAttribute('dir', 'rtl');
    ov.innerHTML = '<div class="bar"><button class="x" type="button" aria-label="סגירה וחזרה לשיעור"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>סגירה וחזרה לשיעור</button></div>';
    var f = document.createElement('iframe');
    f.setAttribute('allow', 'fullscreen; autoplay'); f.setAttribute('allowfullscreen', ''); f.src = url;
    ov.appendChild(f); document.body.appendChild(ov);
    ov.querySelector('.x').onclick = function () { close(true) };
    push(); /* בלי overflow:hidden על העמוד: באייפון זה הקפיץ אותו לראש (30.12.26) */
  }
  function close(fromButton) {
    if (cancel) { cancel(); cancel = null }
    if (!ov) { if (fromButton) closeHist(); return }
    leaveFs();
    if (inp) undo(); else { ov.remove(); ov = null; if (openBack) openBack() } openBack = null;
    if (fromButton && pushed && history.state && history.state.twkFsOv) { pushed = false; (mine = 1, history.back()) } else pushed = false;
  }
  /* סגירת הטיימר החזותי (22.12.26): חוזרים לעמוד שממנו הגיעו (אינסטגרם, קורס ההכשרה ועוד), ואם אין לאן, לדף הבית. */
  function timerClose() {
    try { if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen() } catch (x) {}
    var hadOv = !!ov, steps = 1;
    if (ov) { if (inp) undo(); else { ov.remove(); ov = null } if (pushed) { steps = 2; pushed = false } }
    var back = function () {
      if (history.length > steps) { history.go(-steps); return }
      if (document.referrer) { location.href = document.referrer; return }
      try { window.close() } catch (x) {}
      setTimeout(function () { location.href = '/' }, 250);
    };
    back();
  }
  var mine = 0; /* חזרה שלנו באותה כתובת: האתר לא צריך לדעת עליה, אחרת בטלפון הוא בונה את השיעור מחדש וקופץ לראש (30.12.26) */
  addEventListener('popstate', function (e) { var own = mine; if (own || ov || cancel) e.stopImmediatePropagation(); mine = 0; setTimeout(function () { try { if (!(history.state && history.state.twkFsOv)) history.scrollRestoration = 'auto' } catch (e) {} }, 1200); if (own) { if (ov) { pushed = false; push() } return } /* חזרה של סגירה קודמת שהגיעה באיחור: לא סוגרת משחק שנפתח בינתיים */ if (ov || cancel) { pushed = false; close(false) } }, true);
  addEventListener('message', function (e) {
    var d = e.data; if (!d || typeof d !== 'object') return;
    if (d.wgFsReq && typeof d.url === 'string' && /^https:\/\/hen-kalimian\.github\.io\//.test(d.url)) open(d.url, e.source, d.size);
    else if (d.wgSize) { if (inp && e.source === inp.from) sized(d.wgSize) }
    else if (d.wgTouch) { hush(e.source); still(null) }
    else if (d.wgFsExit && ov) { if (d.done && inp) next(false); else close(true) }
    else if (d.wgNext) next(true, e.source);
    else if ((d.wgHere || d.wgHello) && games) { try { games.add(e.source) } catch (x) {} }
    else if (d.twkTimerClose && /^https:\/\/hen-kalimian\.github\.io$/.test(e.origin)) timerClose();
  });
})();
