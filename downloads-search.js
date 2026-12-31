/* סרגל חיפוש לכל הקבצים בהורדות החינמיות (חן, 31.12.26): מחפש בכותרת ובתוכן, בכל התיקיות יחד.
   הרשימה: downloads-index.json (נבנית ב-downloads-search/build/build-index.mjs). חוברות התקופה נטענות לבד מדף החוברות. ביטול: להסיר את הקטע ב-loader.js. */
(function () {
  if (window.__twkDl) return; window.__twkDl = 1;
  var BASE = 'https://hen-kalimian.github.io/talkwithkids-programs-shortcut/', BK = 'https://hen-kalimian.github.io/writing-games/booklets/index.html';
  var PAGES = /^\/(download|recipes|סמלים|booklets|steeringtabs|symbolical|סיפורים-חברתיים|socialskills|communicationboards|parents|profile\/[^\/]+\/print)\/?$/;
  var DATA = null, loading = 0, FAIL = 0, WAIT = [];
  function here() { try { return PAGES.test(decodeURIComponent(location.pathname)); } catch (e) { return false; } }
  function norm(s) { return String(s || '').toLowerCase().replace(/[\u0591-\u05C7]/g, '').replace(/ך/g, 'כ').replace(/ם/g, 'מ').replace(/ן/g, 'נ').replace(/ף/g, 'פ').replace(/ץ/g, 'צ').replace(/["'׳״’`]/g, ''); }
  function words(s) { return norm(s).split(/[^a-z0-9א-ת]+/).filter(Boolean); }
  /* צורות שונות של אותה מילה: "כועס" ו"כועסת", "הרופאה" ו"רופא", "משחקים" ו"משחק" */
  function stem(w) { var x = w; if (x.length > 4) x = x.replace(/(ימ|ות|יות|יה|ית)$/, ''); if (x.length > 3 && x === w) x = x.replace(/[התי]$/, ''); return x.length < 2 ? w : x; }
  function forms(w) { var r = [w], x = w, i = 0; while (i++ < 2 && x.length > 2 && /^[והבלמכש]/.test(x)) { x = x.slice(1); r.push(x); } return r; }
  var SYN = [['שינה', 'לישון', 'ישן', 'ישנה', 'לילה', 'פיגמה'], ['כעס', 'כועס', 'עצבני', 'עצבים', 'רותח', 'תסכול', 'מתוסכל'], ['פחד', 'מפחד', 'מפחיד', 'חרדה', 'נבהל', 'מבוהל'], ['עצב', 'עצוב', 'בוכה'], ['ויסות', 'להירגע', 'הרגעה', 'לנשוף', 'לנשום'],
    ['מסך', 'מסכים', 'טלוויזיה', 'טאבלט', 'טלפון', 'נייד'], ['תתח', 'לוחות', 'תקשורת תומכת'], ['קשב', 'adhd', 'ריכוז'], ['פיפי', 'גמילה', 'שירותים', 'חיתול', 'סיר', 'אסלה'], ['מוות', 'פטירה', 'נפטר', 'מת', 'פרידה'],
    ['גירושין', 'גירושים', 'פרודים', 'נפרדים'], ['אח', 'אחות', 'תינוק', 'היריון', 'הריון', 'לידה'], ['שיניים', 'שן', 'דנטלי'], ['אזעקה', 'ממד', 'מלחמה', 'מרחב מוגן', 'מקלט'], ['חרם', 'בריונות', 'מציק', 'הצקה'],
    ['שיחה', 'שיח'], ['אנגלית', 'english'], ['חשבון', 'מתמטיקה', 'כפל'], ['אוכל', 'מתכון', 'ארוחה', 'ארוחות'], ['בוקר', 'התארגנות', 'שגרה'], ['טיסה', 'מטוס', 'טסים'], ['חבר', 'חברים', 'חברות'], ['מוצץ', 'מוצצ'], ['ים', 'בריכה', 'שחייה', 'שחיה']];
  SYN = SYN.map(function (g) { return g.map(function (w) { return norm(w); }); });
  var STOP = {}; words('של את על עם או גם זה לא כל יש אני הוא היא קובץ קבצים להורדה להדפסה רוצה איך מה').forEach(function (w) { STOP[w] = 1; });
  function prep(x) { x._t = words(x.t); x._k = words(x.k + ' ' + x.f); x._b = words(x.b); return x; }
  function hit(list, q, st) { /* 3 = אותה מילה, 2 = תחילת המילה, 1 = צורה אחרת שלה */
    var best = 0; for (var i = 0; i < list.length && best < 3; i++) { var fs = forms(list[i]);
      for (var j = 0; j < fs.length; j++) { var f = fs[j], s = f === q ? 3 : (q.length > 2 && f.indexOf(q) === 0) ? 2 : (st.length > 2 && stem(f) === st) ? 1 : 0; if (j && s) s = Math.max(1, s - .5); if (s > best) best = s; } }
    return best; }
  function score(x, toks) { var sum = 0, n = 0;
    toks.forEach(function (tk) { var b = 0; tk.forEach(function (q, i) { var f = i ? .45 : 1, st = q._s || stem(q); var v = Math.max(hit(x._t, q, st) * 10, hit(x._k, q, st) * 4, hit(x._b, q, st) * 1.5) * f; if (v > b) b = v; }); if (b) n++; sum += b; });
    return { s: sum, n: n }; }
  function find(q) {
    var raw = words(q), w = raw.filter(function (x) { return !STOP[x]; }); if (!w.length) w = raw; if (!w.length) return { r: [], w: [] };
    var toks = w.map(function (x) { var r = [x], fx = forms(x); if (x.length > 4 && fx[1]) r.push(fx[1]); SYN.forEach(function (g) { if (g.some(function (y) { return y === x || fx.indexOf(y) > 0 || (x.length > 3 && stem(y) === stem(x)); })) g.forEach(function (y) { if (r.indexOf(y) < 0) r.push(y); }); }); return r; });
    var all = DATA.map(function (x) { var s = score(x, toks); return { x: x, s: s.s, n: s.n }; }).filter(function (r) { return r.n; });
    var full = all.filter(function (r) { return r.n === toks.length; }), near = !full.length; var r = full.length ? full : all;
    r.sort(function (a, b) { return b.n - a.n || b.s - a.s || (a.x.t < b.x.t ? -1 : 1); });
    return { r: r, toks: toks, near: near && toks.length > 1 };
  }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function mark(txt, toks) { return esc(txt).replace(/[A-Za-z0-9\u0591-\u05EA'׳״]+/g, function (w) { if (/^(quot|amp|lt|gt)$/.test(w)) return w; var n = words(w); return n.length && toks.some(function (tk) { return tk.some(function (q) { return hit([n[0]], q, stem(q)); }); }) ? '<b>' + w + '</b>' : w; }); }
  function snip(x, toks) { var src = x.b || x.k, parts = src.split(/(?<=[.!?])\s+/), best = '', bs = 0;
    parts.forEach(function (p) { var l = words(p), s = 0; toks.forEach(function (tk) { tk.forEach(function (q, i) { s += hit(l, q, stem(q)) * (i ? .4 : 1); }); }); if (s > bs) { bs = s; best = p; } });
    if (!best) { best = x.b ? parts[0] : x.k; } var ws = best.split(' '); if (ws.length > 16) { var at = 0; for (var i = 0; i < ws.length; i++) { var l = words(ws[i]); if (l.length && toks.some(function (tk) { return tk.some(function (q) { return hit(l, q, stem(q)); }); })) { at = i; break; } } var a = Math.max(0, Math.min(at - 5, ws.length - 16)); best = (a ? '... ' : '') + ws.slice(a, a + 16).join(' ') + (a + 16 < ws.length ? ' ...' : ''); }
    return mark(best, toks); }
  function load(cb) {
    if (DATA) return cb(); WAIT.push(cb); if (loading) return; loading = 1; function done() { loading = 0; var w = WAIT; WAIT = []; w.forEach(function (f) { try { f(); } catch (e) {} }); }
    fetch(BASE + 'downloads-index.json?d=' + new Date().toISOString().slice(0, 13)).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (d) {
      return fetch(BK).then(function (r) { return r.text(); }).then(function (h) {
        var doc = new DOMParser().parseFromString(h, 'text/html');
        [].forEach.call(doc.querySelectorAll('.card'), function (c) { var a = c.querySelector('a[href]'), t = c.querySelector('h2'); if (a && t) d.push({ t: t.textContent.trim(), f: 'חוברות להורדה', u: a.href, k: 'חוברת עבודה, דפי עבודה, פעילויות, חג, צביעה, מספרים, צלילים, אותיות, חיבור נקודות, גן', b: '' }); });
      }).catch(function () {}).then(function () { window.__twkDlItems = d.map(pub); DATA = d.map(prep); FAIL = 0; done(); });
    }).catch(function () { FAIL = 1; done(); });
  }
  var CSS = '#twkdl{direction:rtl;font-family:"Open Sans",Rubik,Arial,sans-serif;padding:12px 16px 4px;box-sizing:border-box;position:relative;z-index:5}#twkdl *{box-sizing:border-box}#twkdl .w{max-width:640px;margin:0 auto}' +
    '#twkdl .f{display:flex;align-items:center;gap:8px;background:#fff;border:2px solid #EF406E;border-radius:999px;padding:0 16px;height:52px;box-shadow:0 2px 10px rgba(209,65,117,.14)}#twkdl .f:focus-within{box-shadow:0 0 0 4px #FBC5D6}' +
    '#twkdl svg{flex:none;width:22px;height:22px}#twkdl input{flex:1;min-width:0;border:0;outline:0;background:none;font:400 17px "Open Sans",Arial,sans-serif;color:#3A2225;height:46px;text-align:right;-webkit-appearance:none;appearance:none}#twkdl input::placeholder{color:#7a5a60;opacity:1}#twkdl input::-webkit-search-cancel-button{display:none}' +
    '#twkdl .x{flex:none;border:0;background:#FDE1EA;color:#B8236B;width:34px;height:34px;border-radius:50%;font:700 20px/1 Arial;cursor:pointer;padding:0;display:none}#twkdl.on .x{display:block}' +
    '#twkdl .r{display:none;margin-top:10px;background:#FDE1EA;border-radius:18px;padding:12px}#twkdl.on .r{display:block}#twkdl .c{font-size:15px;font-weight:600;color:#B8236B;margin:0 4px 8px;text-align:right}' +
    '#twkdl a{display:block;background:#fff;border-radius:12px;padding:11px 14px;margin-bottom:8px;text-decoration:none;color:#3A2225;text-align:right;border:1.5px solid transparent}#twkdl a:hover,#twkdl a:focus-visible{border-color:#EF406E;outline:0}#twkdl a:last-of-type{margin-bottom:0}' +
    '#twkdl .t{display:block;font-weight:700;font-size:17px;line-height:1.35;color:#B8236B}#twkdl .d{display:block;font-size:14px;color:#5b444a;margin-top:1px}#twkdl .s{display:block;font-size:15px;line-height:1.5;margin-top:4px}#twkdl .s b{background:#FDE1EA;font-weight:700;border-radius:4px;padding:0 2px}' +
    '#twkdl .m{display:block;margin:10px auto 0;border:0;background:#D14175;color:#fff;font:700 16px "Open Sans",Arial;border-radius:999px;padding:11px 24px;cursor:pointer}#twkdl .n{font-size:16px;line-height:1.6;margin:4px;text-align:center}@media(max-width:600px){#twkdl{padding:10px 14px 4px}#twkdl input{font-size:16px}}';
  var bar = null, q = '', max = 8;
  function draw() {
    var box = bar.querySelector('.r'), v = q.trim(); if (v.length < 2) { bar.className = ''; box.innerHTML = ''; return; } bar.className = 'on';
    if (!DATA) { box.innerHTML = FAIL ? '<p class="n">החיפוש לא נטען. כדאי לרענן את הדף ולנסות שוב.</p>' : '<p class="n">רגע, מחפשים...</p>'; if (!FAIL) load(draw); return; }
    var o = find(v), n = o.r.length; if (!n) { box.innerHTML = '<p class="n">לא נמצא קובץ עם המילים האלה.<br>נסו מילה אחת קצרה, למשל: רגשות, גמילה, רופא.</p>'; return; }
    box.innerHTML = '<p class="c" role="status">' + (o.near ? 'אין קובץ עם כל המילים. אלה הכי קרובים:' : n === 1 ? 'נמצא קובץ אחד' : 'נמצאו ' + n + ' קבצים') + '</p>' + o.r.slice(0, max).map(function (r) { var x = r.x; return '<a href="' + esc(x.u) + '" target="_blank" rel="noopener"><span class="t">' + esc(x.t) + '</span><span class="d">בתיקייה: ' + esc(x.f) + '</span><span class="s">' + snip(x, o.toks) + '</span></a>'; }).join('') + (n > max ? '<button type="button" class="m">להציג את כל ' + n + ' הקבצים</button>' : '');
    var m = box.querySelector('.m'); if (m) m.onclick = function () { max = 999; draw(); };
  }
  function make() {
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    bar = document.createElement('div'); bar.id = 'twkdl'; bar.setAttribute('role', 'search');
    bar.innerHTML = '<div class="w"><div class="f"><svg viewBox="0 0 24 24" fill="none" stroke="#D14175" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg><input type="search" enterkeyhint="search" autocomplete="off" aria-label="חיפוש בכל הקבצים להורדה" placeholder="חיפוש בכל הקבצים, למשל: כעס"><button type="button" class="x" aria-label="ניקוי החיפוש">×</button></div><div class="r"></div></div>';
    var i = bar.querySelector('input'), k = 0; i.addEventListener('focus', function () { load(function () { if (q) draw(); }); });
    i.addEventListener('input', function () { q = i.value; max = 8; clearTimeout(k); k = setTimeout(draw, 120); });
    i.addEventListener('keydown', function (e) { e.stopPropagation(); if (e.key === 'Enter') { e.preventDefault(); i.blur(); } if (e.key === 'Escape') { i.value = q = ''; draw(); } });
    bar.querySelector('.x').onclick = function () { i.value = q = ''; draw(); i.focus(); };
  }
  function run() {
    var main = document.querySelector('main#PAGES_CONTAINER') || document.querySelector('main');
    if (!here() || !main) { if (bar && bar.parentNode && !here()) { bar.parentNode.removeChild(bar); bar.querySelector('input').value = q = ''; draw(); } return; }
    if (!bar) make(); if (bar.parentNode !== main || main.firstChild !== bar) main.insertBefore(bar, main.firstChild);
  }
  /* לשימוש עיצוב התיקיות (downloads.js): חיפוש, וכל הפריטים אחרי הטעינה */
  function pub(x) { return { t: x.t, f: x.f, u: x.u, k: x.k, b: x.b }; }
  window.__twkDlFind = function (s, cb) { load(function () { cb(DATA ? find(s).r.map(function (r) { var o = pub(r.x); o.s = Math.round(r.s); return o; }) : []); }); };
  window.__twkDlLoad = function (cb) { load(function () { cb(window.__twkDlItems || []); }); };
  run(); setInterval(run, 700);
})();
