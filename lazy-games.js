/* טעינת משחקים לפי הגלילה (חן, 18.12.26: בטאבלט "נתקע, איטי, התוכנית נעלמה").
   בשלב אחד נטענו עד 25 משחקים בבת אחת (686 בקשות). בטאבלט נגמר הזיכרון והדפדפן טוען את הלשונית מחדש.
   כל משחק בתוך האתר מתחיל "ישן" (wg-gate.js), וכאן מחליטים: מתקרבים אליו (מסך וחצי לפני) = מעירים,
   מתרחקים מאוד (שלושה מסכים) = מרדימים כדי לפנות זיכרון. בעמוד עם פחות מ-4 משחקים כולם ערים.
   ויקס שולח את תוכן מסגרת ההטמעה פעם אחת בלבד, לכן לא נוגעים במסגרת עצמה, רק שולחים הודעה למשחק שבתוכה. */
(function () {
  if (window.__twkLazy) return; window.__twkLazy = 1;
  var SEL = 'iframe[data-hook="iframe-component"]';
  var state = typeof WeakMap === 'function' ? new WeakMap() : null; // מסגרת -> 'wake' / 'sleep'
  var obs = [], seen = typeof WeakSet === 'function' ? new WeakSet() : null;
  function frames() { return [].filter.call(document.querySelectorAll(SEL), function (f) { return /filesusr\.com/.test(f.getAttribute('src') || '') }) }
  function rootOf(f) { var e = f.parentElement; while (e && e !== document.body && e !== document.documentElement) { var s = getComputedStyle(e); if (/(auto|scroll)/.test(s.overflowY) && e.scrollHeight > e.clientHeight + 20) return e; e = e.parentElement } return null }
  function send(f, msg) { var w = f.contentWindow; if (!w) return; try { for (var k = 0; k < w.frames.length; k++) w.frames[k].postMessage(msg, '*') } catch (e) {} }
  /* כשיש מסך מלא (חן, 23.12.26: "במסך מלא זה מתכווץ חזרה לבד"): המסגרת במסך מלא יוצאת מגבולות אזור הגלילה, והמשקיף חשב שהיא רחוקה והרדים אותה. לא מרדימים כלום בזמן מסך מלא */
  function fsOn() { return !!(document.fullscreenElement || document.webkitFullscreenElement) }
  function want(f) { if (!state || fsOn()) return 'wake'; return frames().length < 4 ? 'wake' : (state.get(f) || guess(f)) }
  /* לפני שהמשקיף ענה: לפי המרחק בפועל */
  function guess(f) { var r = f.getBoundingClientRect(), root = rootOf(f), rr = root ? root.getBoundingClientRect() : { top: 0, bottom: window.innerHeight, height: window.innerHeight }; var hgt = rr.height || window.innerHeight; return (r.bottom > rr.top - 1.5 * hgt && r.top < rr.bottom + 1.5 * hgt) ? 'wake' : 'sleep' }
  function pair(root) {
    for (var i = 0; i < obs.length; i++) if (obs[i].root === root) return obs[i];
    var o = { root: root,
      near: new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { state.set(e.target, 'wake'); send(e.target, { wgWake: 1 }) } }) }, { root: root, rootMargin: '150% 0px 150% 0px' }),
      far: new IntersectionObserver(function (es) { es.forEach(function (e) { if (!e.isIntersecting && !fsOn() && !window.__twkInplace) { state.set(e.target, 'sleep'); send(e.target, { wgSleep: 1 }) } }) }, { root: root, rootMargin: '300% 0px 300% 0px' }) };
    obs.push(o); return o;
  }
  function tick() {
    if (window.__twkInplace) return; /* משחק מוגדל במקום (30.12.26): לא מעירים ולא מרדימים אף משחק עד הסגירה */
    var fr = frames();
    for (var i = 0; i < fr.length; i++) {
      var f = fr[i];
      if (state && 'IntersectionObserver' in window && (!seen || !seen.has(f))) { if (seen) seen.add(f); var o = pair(rootOf(f)); o.near.observe(f); o.far.observe(f) }
      send(f, want(f) === 'wake' ? { wgWake: 1 } : { wgSleep: 1 });
    }
  }
  /* משחק שהתחיל לישון שואל מה לעשות: עונים מיד */
  addEventListener('message', function (e) {
    if (!e.data || !e.data.wgHello) return;
    var fr = frames();
    for (var i = 0; i < fr.length; i++) { var w = fr[i].contentWindow; if (w && (w === e.source || w === e.source.parent)) { try { e.source.postMessage(want(fr[i]) === 'wake' ? { wgWake: 1 } : { wgSleep: 1 }, '*') } catch (x) {} return } }
    try { e.source.postMessage({ wgWake: 1 }, '*') } catch (x) {} // מסגרת שלא מכירים: מעירים
  });
  tick(); setInterval(tick, 700);
})();
