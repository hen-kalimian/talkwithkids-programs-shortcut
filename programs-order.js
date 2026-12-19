/* סדר הקורסים של ההכשרה בדף "התוכניות שלי" (חן, 17.12.26): 1 מקצועית, 2 עסקית, 3 בונוסים, 4 המשחקים.
   19.12.26 (חן: "מי שיש לה גם וגם תראה מן הבהוב"): הרשימה מוסתרת עד שהסדר מוכן ומסודרת מיד בכל שינוי בעמוד (MutationObserver), לא רק כל 0.8 שנייה. */
(function () {
  if (window.__twkOrder) return; window.__twkOrder = 1;
  var R = { '6a5b458b': 1, 'c34e27f0': 2, '7b1cb202': 3, 'b0f07b62': 4 };
  var seen0 = 0, onPage = false, lastMut = Date.now();
  function release() { var h = document.getElementById('twk-hold'); if (h) h.parentNode.removeChild(h); }
  function run() {
    var on = /\/account\/programs/.test(location.pathname);
    if (!on) { onPage = false; return; }
    if (!onPage) { onPage = true; seen0 = 0; }
    var links = [].slice.call(document.querySelectorAll('a[href*="/participant-page/"]'));
    if (!links.length) return;
    if (!seen0) { seen0 = Date.now(); lastMut = seen0; }
    var training = links.some(function (a) { return /participant-page\/(6a5b458b|c34e27f0|7b1cb202)/.test(a.href); });
    links.forEach(function (a) {
      var card = a, p = a.parentElement;
      while (p && p !== document.body && p.querySelectorAll('a[href*="/participant-page/"]').length < Math.min(2, links.length)) { card = p; p = p.parentElement; }
      if (!p || p === document.body || !training) return; /* רק למי שבהכשרה */
      var m = /participant-page\/([0-9a-f]{8})/.exec(a.href), n = m && R[m[1]];
      var cs = getComputedStyle(p);
      if (!/flex|grid/.test(cs.display)) { p.style.display = 'flex'; p.style.flexDirection = 'column'; }
      var want = String(n ? n - 10 : 0);
      if (card.style.getPropertyValue('order') !== want || card.style.getPropertyPriority('order') !== 'important') card.style.setProperty('order', want, 'important');
      if (n && !a.querySelector('.twk-num')) {
        var b = document.createElement('span'); b.className = 'twk-num'; b.textContent = n;
        b.style.cssText = 'display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:50%;background:#fff;color:#EF406E;font:800 16px Rubik,Arial,sans-serif;margin-inline-end:8px;box-shadow:0 0 0 2px #FBC5D6;vertical-align:middle';
        a.insertBefore(b, a.firstChild);
      }
    });
    /* הרשימה מוסתרת (ה-style מה-loader) עד שהקורסים סודרו; למי שאין לה הכשרה מגלים אחרי רגע קצר */
    if (Date.now() - lastMut > 900) release();
  }
  function safe() { try { run(); } catch (e) {} }
  /* ויקס מחילה בעצמה סדר (style order) אחרי הטעינה ודורסת את שלנו, לכן מתקנים מיד בכל שינוי סגנון ברשימה, לפני שהעין רואה */
  var mo = new MutationObserver(function (ms) { for (var i = 0; i < ms.length; i++) { var t = ms[i].target; if (t && t.closest && t.closest('ul[data-hook="challenge-list"]') && !(t.classList && t.classList.contains('twk-num'))) { lastMut = Date.now(); break; } } safe(); });
  mo.observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['style'] });
  safe();
  setInterval(safe, 200);
  setTimeout(release, 2800);
})();
