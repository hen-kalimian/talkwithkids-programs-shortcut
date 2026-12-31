/* הבלוג (חן, 31.12.26): עמוד מעוצב עם סרגל חיפוש בכותרת ובתוכן, נושאים, ובתוך כל פוסט חזרה לבלוג, חיפוש ועוד פוסטים באותו נושא.
   הרשימה: blog-index.json (blog-agent/build-index). פוסט חדש שעוד לא ברשימה מגיע לבד מ-blog-feed.xml. אם הרשימה לא נטענת, מוצג הבלוג הרגיל של ויקס. ביטול: להסיר את הקטע של blog.js ב-loader.js. */
(function () {
  if (window.__twkBl) return; window.__twkBl = 1;
  var B = 'https://hen-kalimian.github.io/talkwithkids-programs-shortcut/', HOME = '/bloging';
  var LIST = /^\/(blog|bloging)(\/categories\/([^\/]+))?(\/page\/\d+)?\/?$/, POST = /^\/post\/([^\/]+)\/?$/;
  var CATS = { language: 'lang', firstgradeblog: 'prep', 'autism-blog': 'aut', stuttering: 'stut', bilingual: 'bi', books: 'book' };
  var TOP = [['prep', 'הכנה לכיתה א\'', '#FBC5D6'], ['lang', 'התפתחות שפה', '#BFE6D3'], ['aut', 'אוטיזם', '#BEDDF5'], ['bi', 'דו-לשוניות', '#FBE3B4'], ['stut', 'גמגום', '#DCD3F2'], ['book', 'הקראת סיפורים', '#FBD3C4']];
  var DATA = null, FAIL = 0, bar = null, head = null, more = null, q = '', top = '', restored = 0;
  function path() { try { return decodeURIComponent(location.pathname); } catch (e) { return location.pathname; } }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function topic(x) {
    if (/כיתה א|אותיות|לקרוא/.test(x.t)) return 'prep'; if (/סיפורים|ספרים/.test(x.t)) return 'book'; if (/אוטי|תומכת/.test(x.t + x.c)) return 'aut'; if (/גמגום/.test(x.t + x.c)) return 'stut'; if (/לשוני|שפה שנייה/.test(x.t + x.c)) return 'bi'; if (/כיתה א/.test(x.c)) return 'prep'; if (/להורדה|הורדת/.test(x.t)) return ''; return 'lang';
  }
  function tname(k) { for (var i = 0; i < TOP.length; i++) if (TOP[i][0] === k) return TOP[i]; return null; }
  /* ---- חיפוש (אותה שיטה כמו בהורדות) ---- */
  function norm(s) { return String(s || '').toLowerCase().replace(/[\u0591-\u05C7]/g, '').replace(/ך/g, 'כ').replace(/ם/g, 'מ').replace(/ן/g, 'נ').replace(/ף/g, 'פ').replace(/ץ/g, 'צ').replace(/["'׳״’`]/g, ''); }
  function words(s) { return norm(s).split(/[^a-z0-9א-ת]+/).filter(Boolean); }
  function stem(w) { var x = w; if (x.length > 4) x = x.replace(/(ימ|ות|יות|יה|ית)$/, ''); if (x.length > 3 && x === w) x = x.replace(/[התי]$/, ''); return x.length < 2 ? w : x; }
  function forms(w) { var r = [w], x = w, i = 0; while (i++ < 2 && x.length > 2 && /^[והבלמכש]/.test(x)) { x = x.slice(1); r.push(x); } return r; }
  var SYN = [['גמילה', 'חיתול', 'חיתולים', 'סיר', 'פיפי', 'שירותים'], ['אוטיזם', 'רצף', 'אוטיסט'], ['גמגום', 'מגמגם', 'שטף'], ['ספר', 'ספרים', 'סיפור', 'סיפורים', 'הקראה'], ['תינוק', 'תינוקות', 'פעוט'], ['אותיות', 'אות', 'קריאה', 'לקרוא'],
    ['מסך', 'מסכים', 'טאבלט'], ['דו-לשוניות', 'לשוני', 'אנגלית', 'רילוקיישן', 'שנייה'], ['תתח', 'תומכת', 'חליפית'], ['כיתה', 'ביתספר'], ['דיבור', 'לדבר', 'מדבר', 'מילים']].map(function (g) { return g.map(function (w) { return words(w).join(''); }); });
  var STOP = {}; words('של את על עם או גם זה לא כל יש אני הוא היא איך מה פוסט בלוג רוצה ילד ילדים הילד').forEach(function (w) { STOP[w] = 1; });
  function hit(list, w, st) { var best = 0; for (var i = 0; i < list.length && best < 3; i++) { var fs = forms(list[i]); for (var j = 0; j < fs.length; j++) { var f = fs[j], s = f === w ? 3 : (w.length > 2 && f.indexOf(w) === 0) ? 2 : (st.length > 2 && stem(f) === st) ? 1 : 0; if (j && s) s = Math.max(1, s - .5); if (s > best) best = s; } } return best; }
  function find(s) {
    var raw = words(s), w = raw.filter(function (x) { return !STOP[x]; }); if (!w.length) w = raw; if (!w.length) return { r: DATA, toks: [] };
    var toks = w.map(function (x) { var r = [x], fx = forms(x); if (x.length > 4 && fx[1]) r.push(fx[1]); SYN.forEach(function (g) { if (g.indexOf(x) >= 0 || fx.some(function (y) { return g.indexOf(y) >= 0; })) g.forEach(function (y) { if (r.indexOf(y) < 0) r.push(y); }); }); return r; });
    var all = DATA.map(function (x) { var sum = 0, n = 0; toks.forEach(function (tk) { var b = 0; tk.forEach(function (y, i) { var st = stem(y), v = Math.max(hit(x._t, y, st) * 10, hit(x._d, y, st) * 4, hit(x._b, y, st) * 1.5) * (i ? .45 : 1); if (v > b) b = v; }); if (b) n++; sum += b; }); return { x: x, s: sum, n: n }; }).filter(function (r) { return r.n; });
    var full = all.filter(function (r) { return r.n === toks.length; }), l = full.length ? full : all; l.sort(function (a, b) { return b.n - a.n || b.s - a.s || (a.x.p < b.x.p ? 1 : -1); });
    return { r: l.map(function (r) { return r.x; }), toks: toks, near: !full.length && toks.length > 1 };
  }
  function has(l, toks) { return l.length && toks.some(function (tk) { return tk.some(function (y) { return hit(l, y, stem(y)); }); }); }
  function mark(txt, toks) { return txt.split(' ').map(function (w) { var l = words(w); return has(l.slice(0, 1), toks) ? '<mark>' + esc(w) + '</mark>' : esc(w); }).join(' '); }
  function snip(x, toks) { var best = '', bs = 0; (x.d + ' ' + x.b).split(/(?<=[.!?])\s+/).forEach(function (p) { var l = words(p), s = 0; toks.forEach(function (tk) { tk.forEach(function (y, i) { s += hit(l, y, stem(y)) * (i ? .4 : 1); }); }); if (s > bs) { bs = s; best = p; } });
    if (!best) return esc(x.d); var ws = best.split(' '), at = 0; for (var i = 0; i < ws.length; i++) if (has(words(ws[i]), toks)) { at = i; break; } var a = Math.max(0, Math.min(at - 5, ws.length - 20)); return (a ? '... ' : '') + mark(ws.slice(a, a + 20).join(' '), toks) + (a + 20 < ws.length ? ' ...' : ''); }
  /* ---- נתונים ---- */
  function prep(x) { x.k = topic(x); x._t = words(x.t); x._d = words(x.d + ' ' + x.c + ' ' + (tname(x.k) || ['', ''])[1]); x._b = words(x.b); x.m = Math.max(1, Math.round(String(x.b).split(' ').length / 190)); return x; }
  function key(u) { try { return decodeURIComponent(u).replace(/^https?:\/\/[^\/]+/, '').replace(/\/$/, ''); } catch (e) { return u; } }
  function load() {
    fetch(B + 'blog-index.json?d=' + new Date().toISOString().slice(0, 13)).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (d) {
      DATA = d.map(prep); run(); draw();
      fetch('/blog-feed.xml').then(function (r) { return r.text(); }).then(function (t) { /* פוסט שפורסם היום מופיע מיד */
        var doc = new DOMParser().parseFromString(t, 'text/xml'), n = 0;
        [].forEach.call(doc.querySelectorAll('item'), function (it) { function g(s) { var e = it.querySelector(s); return e ? e.textContent.trim() : ''; } var u = key(g('link')); if (!u || DATA.some(function (x) { return key(x.u) === u; })) return;
          var en = it.querySelector('enclosure'), im = en && /media\/([^\/?]+)/.exec(en.getAttribute('url') || ''); var dt = new Date(g('pubDate')); DATA.push(prep({ u: u, t: g('title'), d: g('description'), i: im ? im[1] : '57b054_2415490303b54c4bbaff2ca4d596266f~mv2.jpg', p: isNaN(dt) ? '' : dt.toISOString().slice(0, 10), c: g('category'), b: g('description') })); n++; });
        if (n) { DATA.sort(function (a, b) { return a.p < b.p ? 1 : a.p > b.p ? -1 : 0; }); draw(); }
      }).catch(function () {});
    }).catch(function (e) { window.__twkBlErr = String(e && e.stack || e); FAIL = 1; document.documentElement.classList.remove('twkbl'); if (bar && bar.parentNode) bar.parentNode.removeChild(bar); });
  }
  function img(x, w, h) { return x.i ? 'https://static.wixstatic.com/media/' + x.i + '/v1/fill/w_' + w + ',h_' + h + ',al_t,q_85,enc_auto/' + x.i : ''; }
  function card(x, cls, toks) {
    var t = tname(x.k), big = cls === 'big', s = img(x, big ? 900 : 640, big ? 600 : 420);
    return '<a class="p ' + (cls || '') + '" href="' + esc(x.u) + '"><span class="i">' + (s ? '<img loading="' + (big ? 'eager' : 'lazy') + '" alt="" src="' + esc(s) + '">' : '') + '</span><span class="x">' +
      '<span class="g">' + (t ? '<i style="background:' + t[2] + '">' + esc(t[1]) + '</i>' : '') + '<em>' + (x.m === 1 ? 'דקה' : x.m === 2 ? 'שתי דקות' : x.m + ' דקות') + ' קריאה</em></span>' +
      '<strong>' + (toks && toks.length ? mark(x.t, toks) : esc(x.t)) + '</strong><span class="d">' + (toks && toks.length ? snip(x, toks) : esc(x.d)) + '</span></span></a>';
  }
  var MAG = '<svg viewBox="0 0 24 24" fill="none" stroke="#D14175" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg>';
  function field(ph) { return '<div class="f">' + MAG + '<input type="search" enterkeyhint="search" autocomplete="off" aria-label="חיפוש בכל הפוסטים בבלוג" placeholder="' + ph + '"><button type="button" class="c" aria-label="ניקוי החיפוש">×</button></div>'; }
  var CSS = ['he', 'U+0590-05FF,U+200C-2010,U+20AA', 'la', 'U+0000-00FF,U+2010-203A'].map(function (n, i, a) { return i % 2 ? '' : '@font-face{font-family:TwkRubik;src:url(' + B + 'dl-lib/rubik-' + n + '.woff2) format("woff2");font-weight:300 900;font-display:swap;unicode-range:' + a[i + 1] + '}'; }).join('') + 'html.twkbl #SITE_PAGES{display:none!important}.twkb{direction:rtl;text-align:right;font-family:"Open Sans",Arial,sans-serif;color:#3A2225;box-sizing:border-box;position:relative;z-index:2;background:#fff}.twkb *{box-sizing:border-box}.twkb a{text-decoration:none;color:inherit}' +
    '.twkb .hero{background:#FDE1EA;padding:34px 20px 30px;text-align:center}.twkb h1{font:700 40px/1.2 TwkRubik,"Open Sans",Arial,sans-serif;color:#B8236B;margin:0}.twkb .sub{font-size:18px;line-height:1.55;margin:8px auto 20px;max-width:560px}' +
    '.twkb .f{display:flex;align-items:center;gap:8px;background:#fff;border:2px solid #EF406E;border-radius:999px;padding:0 16px;height:56px;max-width:620px;margin:0 auto}.twkb .f:focus-within{box-shadow:0 0 0 4px #FBC5D6}.twkb .f svg{flex:none;width:23px;height:23px}' +
    '.twkb input{flex:1 1 0;width:0;min-width:0;border:0;outline:0;background:none;font:400 18px "Open Sans",Arial,sans-serif;color:#3A2225;height:48px;text-align:right;-webkit-appearance:none;appearance:none}.twkb input::placeholder{color:#7a5a60;opacity:1}.twkb input::-webkit-search-cancel-button{display:none}' +
    '.twkb .c{flex:none;border:0;background:#FDE1EA;color:#B8236B;width:36px;height:36px;border-radius:50%;font:700 20px/1 Arial;cursor:pointer;padding:0;visibility:hidden}.twkb .c.on{visibility:visible}' +
    '.twkb .tp{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin:20px auto 0;max-width:900px}.twkb .tp button{border:2px solid transparent;border-radius:999px;min-height:44px;padding:0 18px;font:600 16px "Open Sans",Arial,sans-serif;color:#3A2225;cursor:pointer}.twkb .tp button[aria-pressed=true]{border-color:#B8236B;color:#B8236B;font-weight:700}.twkb button:focus-visible,.twkb a:focus-visible{outline:3px solid #B8236B;outline-offset:2px}' +
    '.twkb .l{max-width:1080px;margin:0 auto;padding:30px 20px 44px}.twkb .st{font:700 18px/1.4 TwkRubik,"Open Sans",Arial,sans-serif;color:#B8236B;text-align:center;margin:0 0 20px}.twkb .st:empty{display:none}.twkb .gr{display:grid;grid-template-columns:repeat(3,1fr);gap:34px 26px}' +
    '.twkb .p{display:block;min-width:0}.twkb .i{display:block;border-radius:18px;overflow:hidden;background:#FDE1EA;aspect-ratio:32/21}.twkb .i img{display:block;width:100%;height:100%;object-fit:cover;transition:transform .35s}.twkb .x{display:block;padding-top:14px}.twkb .g{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.twkb .g i{font-style:normal;font-weight:600;font-size:14px;line-height:1;border-radius:999px;padding:7px 12px}.twkb .g em{font-style:normal;font-size:14px;color:#6b5358}' +
    '.twkb strong{display:block;font:700 21px/1.35 TwkRubik,"Open Sans",Arial,sans-serif;margin:10px 0 6px;color:#3A2225}.twkb .d{font-size:16px;line-height:1.6;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}.twkb mark{background:#FBC5D6;color:inherit;border-radius:4px;padding:0 2px}' +
    '@media(hover:hover){.twkb .p:hover strong{color:#D14175}.twkb .p:hover img{transform:scale(1.04)}}@media(prefers-reduced-motion:reduce){.twkb .i img{transition:none}}' +
    '.twkb .big{grid-column:1/-1;display:grid;grid-template-columns:1.15fr 1fr;gap:34px;align-items:center;padding-bottom:6px}.twkb .big .x{padding:0}.twkb .big strong{font-size:31px;line-height:1.28;margin:14px 0 10px}.twkb .big .d{font-size:18px}' +
    '.twkb .no{text-align:center;font-size:18px;line-height:1.7;margin:10px 0}.twkb .all{display:block;margin:26px auto 0;border:0;background:#D14175;color:#fff;font:700 17px "Open Sans",Arial;border-radius:999px;min-height:48px;padding:0 28px;cursor:pointer}' +
    '.twkb.hd{background:#FDE1EA;padding:10px 20px}.twkb.hd .w{max-width:1080px;margin:0 auto;display:flex;align-items:center;gap:16px}.twkb.hd .bk{flex:none;display:inline-flex;align-items:center;min-height:46px;padding:0 20px;border-radius:999px;background:#D14175;color:#fff;font-weight:700;font-size:16px}.twkb.hd .f{flex:1 1 0;min-width:0;height:48px;margin:0;max-width:none}.twkb.hd input{height:42px;font-size:16px}' +
    '.twkb.mo{background:#FEF6F5;border-radius:22px;padding:24px 22px 26px;margin:34px 0 10px}.twkb.mo h2{font:700 23px/1.3 TwkRubik,"Open Sans",Arial,sans-serif;color:#B8236B;margin:0 0 18px;text-align:center}.twkb.mo .gr{gap:18px}.twkb.mo strong{font-size:17px}.twkb.mo .d,.twkb.mo .g{display:none}.twkb.mo .x{padding-top:4px}' +
    '@media(max-width:900px){.twkb .gr{grid-template-columns:repeat(2,1fr)}.twkb .big{gap:22px}.twkb .big strong{font-size:25px}}' +
    '@media(max-width:640px){.twkb .hero{padding:20px 14px 18px}.twkb h1{font-size:27px}.twkb .sub{font-size:15.5px;margin:4px auto 14px}.twkb input{font-size:16px}.twkb .f{height:48px;padding:0 13px}.twkb .c{width:32px;height:32px}.twkb .tp{gap:7px 6px;margin-top:14px}.twkb .tp button{padding:0 11px;font-size:14px;min-height:38px}.twkb .l{padding:18px 14px 30px}.twkb .st{font-size:16px;margin-bottom:14px}.twkb .gr{display:block}' +
    '.twkb .p{display:grid;grid-template-columns:98px 1fr;gap:12px;align-items:start;padding:14px 0;border-top:1px solid #FBC5D6}.twkb .p .i{aspect-ratio:1/1;border-radius:14px}.twkb .p .x{padding:0}.twkb .g{gap:7px;flex-wrap:nowrap}.twkb .g i{font-size:12px;padding:5px 9px;white-space:nowrap}.twkb .g em{font-size:12px;white-space:nowrap}.twkb strong{font-size:16px;margin:6px 0 3px}.twkb .d{-webkit-line-clamp:2;font-size:14px;line-height:1.5}' +
    '.twkb .big{display:block;border-top:0;padding:0 0 18px}.twkb .big .i{aspect-ratio:32/21;border-radius:18px}.twkb .big .x{padding-top:12px}.twkb .big strong{font-size:20px;margin:8px 0 5px}.twkb .big .d{font-size:15px;-webkit-line-clamp:3}.twkb .p:first-child:not(.big){border-top:0;padding-top:0}.twkb .no{font-size:16px}' +
    '.twkb.hd{padding:8px 12px}.twkb.hd .w{gap:8px}.twkb.hd .bk{padding:0 13px;font-size:14px;min-height:42px}.twkb.hd .f{height:42px;padding:0 11px}.twkb.hd input{height:38px}.twkb.mo{padding:18px 12px 6px;margin:24px 0 6px}.twkb.mo h2{font-size:18px;margin-bottom:8px}.twkb.mo .p{grid-template-columns:84px 1fr;align-items:center}.twkb.mo strong{margin:0;font-size:15.5px}}';
  function css() { if (document.getElementById('twkb-css')) return; var s = document.createElement('style'); s.id = 'twkb-css'; s.textContent = CSS; document.head.appendChild(s); }
  function save() { try { var u = new URL(location.href); if (q.trim()) u.searchParams.set('q', q.trim()); else u.searchParams.delete('q'); if (top) u.searchParams.set('topic', top); else u.searchParams.delete('topic'); history.replaceState(history.state, '', u.href); } catch (e) {} }
  function draw() {
    if (!bar || !DATA) return; var g = bar.querySelector('.gr'), st = bar.querySelector('.st'), s = q.trim(), o = s.length > 1 ? find(s) : { r: DATA, toks: [] };
    var l = top ? o.r.filter(function (x) { return x.k === top; }) : o.r, tn = top && tname(top)[1];
    bar.querySelector('.c').className = 'c' + (q ? ' on' : ''); [].forEach.call(bar.querySelectorAll('.tp button'), function (b) { b.setAttribute('aria-pressed', String(b.dataset.k === top)); });
    var none = !l.length; st.textContent = none ? '' : s.length > 1 ? (o.near ? 'אין פוסט עם כל המילים. אלה הכי קרובים:' : (l.length === 1 ? 'נמצא פוסט אחד' : 'נמצאו ' + l.length + ' פוסטים') + (tn ? ' בנושא ' + tn : '')) : '';
    bar.querySelector('.no').innerHTML = none ? (top && o.r.length ? 'לא נמצא פוסט כזה בנושא ' + esc(tn) + ', אבל יש ' + (o.r.length === 1 ? 'אחד' : o.r.length) + ' בנושאים אחרים.' : 'לא נמצא פוסט עם המילים האלה.<br>נסי מילה אחת קצרה, למשל: אותיות, גמגום, סיפורים.') + '<button type="button" class="all">' + (top && o.r.length ? 'לחפש בכל הנושאים' : 'לכל הפוסטים') + '</button>' : '';
    var a = bar.querySelector('.all'); if (a) a.onclick = function () { if (!(top && o.r.length)) { q = ''; bar.querySelector('input').value = ''; } top = ''; save(); draw(); };
    g.innerHTML = l.map(function (x, i) { return card(x, !i && !s && !top ? 'big' : '', o.toks); }).join('');
    if (!restored) { restored = 1; try { var y = +sessionStorage.getItem('twkbl-y'), nav = performance.getEntriesByType('navigation')[0]; sessionStorage.removeItem('twkbl-y'); if (y && nav && nav.type === 'back_forward') { scrollTo(0, y); setTimeout(function () { if (scrollY < y - 40) scrollTo(0, y); }, 500); } } catch (e) {} }
  }
  function wire(root, go) {
    var i = root.querySelector('input'), c = root.querySelector('.c'), k = 0;
    i.addEventListener('input', function () { c.className = 'c' + (i.value ? ' on' : ''); if (go) return; q = i.value; clearTimeout(k); k = setTimeout(function () { save(); draw(); }, 130); });
    i.addEventListener('keydown', function (e) { e.stopPropagation(); if (e.key === 'Enter') { e.preventDefault(); if (go) { if (i.value.trim()) location.href = HOME + '?q=' + encodeURIComponent(i.value.trim()); } else i.blur(); } });
    c.onclick = function () { i.value = ''; c.className = 'c'; i.focus(); if (!go) { q = ''; save(); draw(); } };
    if (go) root.querySelector('svg').addEventListener('click', function () { if (i.value.trim()) location.href = HOME + '?q=' + encodeURIComponent(i.value.trim()); });
    return i;
  }
  function makeList(cat) {
    var sp = new URLSearchParams(location.search); q = sp.get('q') || ''; top = tname(sp.get('topic')) ? sp.get('topic') : (cat && CATS[cat]) || '';
    bar = document.createElement('div'); bar.className = 'twkb'; bar.id = 'twkblog';
    bar.innerHTML = '<div class="hero"><h1>הבלוג שלי</h1><p class="sub">כאן אני כותבת להורים על דיבור, על קריאה ועל ההכנה לכיתה א\'.</p><div role="search">' + field('חיפוש בבלוג, למשל: אותיות') + '</div><div class="tp" role="group" aria-label="נושאים"><button type="button" data-k="" style="background:#fff">כל הפוסטים</button>' + TOP.map(function (t) { return '<button type="button" data-k="' + t[0] + '" style="background:' + t[2] + '">' + esc(t[1]) + '</button>'; }).join('') + '</div></div><div class="l"><p class="st" role="status"></p><div class="no"></div><div class="gr"></div></div>';
    wire(bar).value = q; bar.querySelector('.tp').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; top = b.dataset.k === top ? '' : b.dataset.k; save(); draw(); });
    bar.addEventListener('click', function (e) { if (e.target.closest('a.p')) try { sessionStorage.setItem('twkbl-y', String(Math.round(scrollY))); } catch (x) {} });
  }
  function drop(e) { if (e && e.parentNode) e.parentNode.removeChild(e); }
  function run() {
    var main = document.getElementById('PAGES_CONTAINER') || document.querySelector('main'), p = path(), l = LIST.exec(p), s = POST.exec(p), root = document.documentElement;
    if (!main || FAIL) return; if (l || s) css();
    if (l) { drop(head); if (!bar) { makeList(l[3]); draw(); } if (bar.parentNode !== main) main.insertBefore(bar, main.firstChild); root.classList.add('twkbl'); }
    else { root.classList.remove('twkbl'); if (bar) { drop(bar); bar = null; } }
    if (s) {
      if (!head) { head = document.createElement('div'); head.className = 'twkb hd'; head.innerHTML = '<div class="w"><a class="bk" href="' + HOME + '">לכל הפוסטים</a>' + field('חיפוש בבלוג') + '</div>'; wire(head, 1); }
      if (head.parentNode !== main) main.insertBefore(head, main.firstChild);
      var art = document.querySelector('[data-hook="post-description"]'), me = key(p);
      if (DATA && art && !(more && more.dataset.u === me && more.isConnected)) { drop(more);
        var x = DATA.filter(function (d) { return key(d.u) === me; })[0], same = DATA.filter(function (d) { return x && d !== x && d.k && d.k === x.k; }), rest = DATA.filter(function (d) { return d !== x && same.indexOf(d) < 0 && d.k; });
        var pick = same.concat(rest).slice(0, 3); more = document.createElement('div'); more.className = 'twkb mo'; more.dataset.u = me; more.innerHTML = '<h2>' + (same.length > 2 ? 'עוד פוסטים בנושא ' + esc(tname(x.k)[1]) : 'עוד פוסטים מהבלוג') + '</h2><div class="gr">' + pick.map(function (d) { return card(d); }).join('') + '</div>';
        art.parentNode.insertBefore(more, art.nextSibling); }
    } else { drop(head); drop(more); }
  }
  run(); load(); setInterval(run, 600);
})();
