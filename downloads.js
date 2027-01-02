/* עמודי ההורדות כתיקיות של קבצים (חן, 31.12.26): בעמוד ההורדות תיקיות, ובכל תיקייה רשימת הקבצים המלאה.
   הרשימה מגיעה מסרגל החיפוש (downloads-search.js, window.__twkDlLoad). התמונות הקטנות ב-dl-thumbs. העמודים המקוריים רק מוסתרים. ביטול: להסיר את הקטע של downloads.js ב-loader.js. */
(function () {
  if (window.__twkFld) return; window.__twkFld = 1;
  var B = 'https://hen-kalimian.github.io/talkwithkids-programs-shortcut/', BK = 'https://hen-kalimian.github.io/writing-games/booklets/';
  var F = [
    ['סיפורים חברתיים', '/סמלים', 'stories', 'p'], ['להורים', '/parents', 'parents', 'm'], ['מיומנויות חברתיות', '/socialskills', 'social', 'b'], ['לוחות תקשורת', '/communicationboards', 'boards', 'p'],
    ['כרטיסיות היגוי', '/steeringtabs', 'speech', 'm'], ['סמלים להדפסה', '/סיפורים-חברתיים', 'symbols', 'y'], ['חוברות להורדה', '/booklets', 'booklets', 'b'], ['רצפים למשחק סימבולי', '/symbolical', 'play', 'p'], ['מתכונים אורייניים', '/recipes', 'recipes', 'y'], ['הורדות', '', 'hunt', 'b']
  ];
  var NOTE = { 'להורים': 'מומלץ להדפיס ולניילן', 'כרטיסיות היגוי': 'מילים עם תמונות לתרגול צליל אחד בכל דף', 'סמלים להדפסה': 'מומלץ להדפיס, לגזור ולניילן', 'סיפורים חברתיים': 'סיפורים לקריאה משותפת, עם מקום לצייר ולכתוב את שם הילד', 'חוברות להורדה': 'חוברות פעילויות להדפסה לכל תקופה בשנה' };
  var HOME = /^\/(download|profile\/[^\/]+\/print)$/, PROF = /^\/profile\/[^\/]+\/print$/; /* 2.1.27: גם "להורדה" באזור האישי, עם פס שם דק במקום כרטיס הפרופיל */
  function path() { try { return decodeURIComponent(location.pathname).replace(/\/$/, ''); } catch (e) { return ''; } }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function key(u) { var m = /([0-9a-z]{6}_[0-9a-f]{32})/.exec(u); return m && m[1]; }
  function kind(u) { u = u.split('?')[0]; return /drive\.google/.test(u) ? 'קובץ ל-TouchChat' : /docs\.google/.test(u) ? 'מסמך לעריכה' : /\.pptx?$/.test(u) ? 'מצגת לעריכה' : /\.(png|jpe?g|webp)$/i.test(u) ? 'תמונה' : 'PDF'; }
  function count(n) { return n === 1 ? 'קובץ אחד' : n + ' קבצים'; }
  var CSS = 'html[data-twkfld] main #SITE_PAGES{display:none!important}html[data-twkfld] main#PAGES_CONTAINER{display:flex!important;flex-direction:column;height:auto!important;min-height:0!important}html[data-twkfld] main>#twkfldh{order:-1}html[data-twkfld] main>#twkfldb{order:-2}' +
    'html[data-twkfld="p"] #SOSP_CONTAINER_CUSTOM_ID{display:none!important}html[data-twkfld="p"] #masterPage{grid-template-rows:auto auto auto auto auto!important}' +
    '#twkfldb{direction:rtl;box-sizing:border-box;width:100%;padding:8px 16px;background:#FDE1EA;border-bottom:1px solid #FBC5D6;font-family:"Open Sans",Arial,sans-serif}#twkfldb div{display:flex;align-items:center;gap:8px;max-width:940px;margin:0 auto}#twkfldb span{flex:1;min-width:0;display:flex;align-items:center;gap:8px 16px}#twkfldb b{min-width:0;font-size:15px;color:#B8236B;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
    '#twkfldb a{flex:none;display:inline-flex;align-items:center;min-height:44px;padding:0 8px;font-size:14px;font-weight:700;color:#B8236B;text-decoration:none;white-space:nowrap}#twkfldb a.c{background:#D14175;color:#fff;border-radius:999px;padding:0 16px}#twkfldb a:focus-visible{outline:3px solid #EF406E;outline-offset:2px}' +
    '#twkfld,#twkfldh{direction:rtl;font-family:"Open Sans",Arial,sans-serif;color:#3A2225;box-sizing:border-box;width:100%;padding:0 16px}#twkfld *,#twkfldh *{box-sizing:border-box}#twkfld{padding-bottom:84px}' +
    '#twkfldh{text-align:center;padding-top:18px}#twkfldh h1{font:700 30px/1.25 Rubik,"Open Sans",Arial,sans-serif;color:#D14175;margin:0}#twkfldh p{font-size:16px;line-height:1.5;margin:4px 0 0;color:#5b444a}' +
    '#twkfldf{position:fixed;right:50%;bottom:22px;transform:translateX(50%);z-index:900;direction:rtl;display:none;align-items:center;gap:8px;min-height:48px;padding:0 22px;border-radius:999px;background:#D14175;color:#fff!important;font:700 16px "Open Sans",Arial,sans-serif;text-decoration:none;white-space:nowrap;box-shadow:0 4px 14px rgba(184,35,107,.35)}#twkfldf.on{display:inline-flex}' +
    '#twkfldh .bk{display:inline-flex;gap:8px;align-items:center;min-height:44px;padding:0 20px;margin-bottom:10px;border-radius:999px;background:#FDE1EA;color:#B8236B;font-weight:700;font-size:16px;text-decoration:none}' +
    '#twkfld .g{max-width:940px;margin:24px auto 0;display:grid;grid-template-columns:repeat(5,1fr);gap:26px 14px}' +
    '#twkfld .fo{position:relative;display:flex;flex-direction:column;align-items:center;text-align:center;text-decoration:none;color:#3A2225;border-radius:18px 4px 18px 18px;padding:10px 8px 10px;box-shadow:0 3px 10px rgba(184,35,107,.1);transition:transform .15s}' +
    '#twkfld .fo:before{content:"";position:absolute;top:-13px;right:0;width:44%;height:14px;border-radius:12px 12px 0 0;background:inherit}#twkfld .fo:hover{transform:translateY(-3px)}#twkfld a:focus-visible,#twkfldh a:focus-visible{outline:3px solid #EF406E;outline-offset:2px}' +
    '#twkfld .p{background:#FBD3E0}#twkfld .m{background:#D5EFE3}#twkfld .b{background:#D6EAF7}#twkfld .y{background:#FBF0C4}' +
    '#twkfld .ar{width:100%;height:88px;background:#fff;border-radius:12px;display:flex;align-items:center;justify-content:center;margin-bottom:8px}#twkfld .ar img{max-width:88%;height:74px;object-fit:contain;display:block}' +
    '#twkfld .fo b{font:700 16px/1.25 Rubik,"Open Sans",Arial,sans-serif}#twkfld .fo span.n{font-size:14px;margin-top:2px;color:#5b444a}' +
    '#twkfld .l{max-width:940px;margin:18px auto 0;padding:14px;background:#FEF0F4;border-radius:22px;display:grid;grid-template-columns:1fr 1fr;gap:10px}#twkfld .l.one{grid-template-columns:minmax(0,560px);justify-content:center}' +
    '#twkfld .fi{display:flex;align-items:center;gap:14px;background:#fff;border-radius:14px;padding:10px 12px;text-decoration:none;color:#3A2225;text-align:right;min-height:92px;border:1.5px solid transparent}#twkfld .fi:hover{border-color:#EF406E}' +
    '#twkfld .fi i{flex:none;width:62px;height:72px;display:flex;align-items:center;justify-content:center;background:#FFFAF9;border:1px solid #F3D9E1;border-radius:8px;overflow:hidden}#twkfld .fi i img{width:100%;height:100%;object-fit:contain;display:block}' +
    '#twkfld .fi b{display:block;font-weight:700;font-size:17px;line-height:1.35}#twkfld .fi small{display:block;font-size:14px;color:#6b5158;margin-top:3px}' +
    '#twkfld .v{display:flex;align-items:center;justify-content:center;width:max-content;max-width:100%;min-height:46px;margin:16px auto 0;padding:8px 24px;border:0;border-radius:999px;background:#D14175;color:#fff!important;text-decoration:none;text-align:center;font:700 16px/1.3 "Open Sans",Arial,sans-serif;cursor:pointer}' +
    '#twkfld .w{text-align:center;font-size:16px;padding:40px 0}' +
    '@media(max-width:820px){#twkfld .g{gap:26px 10px}#twkfld .l{grid-template-columns:1fr}}@media(max-width:600px){#twkfldb span{display:block}#twkfldb b{display:block;line-height:1.3}#twkfldb span a{padding:0;min-height:30px}#twkfld,#twkfldh{padding-left:14px;padding-right:14px}#twkfldh h1{font-size:27px}#twkfld .g{grid-template-columns:repeat(3,1fr);gap:22px 8px;margin-top:22px}#twkfld .fo{padding:6px 5px 7px;border-radius:14px 4px 14px 14px}#twkfld .fo:before{top:-11px;height:12px}#twkfld .fo b{font-size:15px;line-height:1.2}#twkfld .ar{height:62px;margin-bottom:5px;border-radius:10px}#twkfld .ar img{height:54px}#twkfld .l{padding:10px;border-radius:18px;gap:8px}}';
  function art(n) { return B + 'dl-art/' + n + '.webp'; }
  var bar, head, box, cur = null, items = null, asked = 0, covers = {};
  function ask() {
    if (asked || !window.__twkDlLoad) return; asked = 1;
    window.__twkDlLoad(function (l) { if (!l || !l.length) { asked = 0; return; } items = l; cur = null; run(); });
  }
  function homeView() {
    head.innerHTML = '<h1>קבצים להורדה בחינם</h1><p>בחרו תיקייה, או חפשו קובץ לפי נושא</p>';
    box.innerHTML = '<div class="g">' + F.map(function (f) {
      var l = items.filter(function (x) { return x.f === f[0]; }); if (!l.length) return '';
      var hunt = !f[1]; return '<a class="fo ' + f[3] + '" href="' + esc(hunt ? l[0].u : encodeURI(f[1])) + '"' + (hunt ? ' target="_blank" rel="noopener"' : '') + '><span class="ar"><img src="' + art(f[2]) + '" alt=""></span><b>' + (hunt ? 'חפש את המטמון' : f[0]) + '</b><span class="n">' + (hunt ? 'הכנה לכיתה א\', PDF' : count(l.length)) + '</span></a>';
    }).join('') + '</div>';
  }
  function row(x, f) {
    var k = key(x.u), kd = kind(x.u), src = covers[x.u] || (k && !/\.pptx/.test(x.u) ? B + 'dl-thumbs/' + k + '.webp' : art(f[2]));
    if (f[2] === 'boards' && kd === 'PDF') kd += ' | עדי כהן';
    return '<a class="fi" href="' + esc(x.u) + '" target="_blank" rel="noopener"><i><img loading="lazy" src="' + esc(src) + '" alt="" data-a="' + art(f[2]) + '"></i><span><b>' + esc(x.t) + '</b><small>' + kd + '</small></span></a>';
  }
  function folderView(f) {
    var l = items.filter(function (x) { return x.f === f[0]; });
    if (f[2] === 'stories') l.sort(function (a, b) { return a.t.localeCompare(b.t, 'he'); });
    head.innerHTML = '<a class="bk" href="' + back() + '">' + ARW + 'חזרה לקטגוריות</a><h1>' + f[0] + '</h1><p>' + (NOTE[f[0]] ? NOTE[f[0]] + '<br>' : '') + count(l.length) + ', לחצו על קובץ כדי לפתוח ולהוריד</p>';
    box.innerHTML = (f[2] === 'boards' ? '<a class="v" href="https://video.wixstatic.com/video/6480a3_ca64f84f930e44a5beaa3ea55019db82/1080p/mp4/file.mp4" target="_blank" rel="noopener">לסרטון הדרכה להורדת לוחות TouchChat</a>' : '') + '<div class="l' + (l.length < 4 ? ' one' : '') + '">' + l.map(function (x) { return row(x, f); }).join('') + '</div>';
    [].forEach.call(box.querySelectorAll('.fi img'), function (im) { im.onerror = function () { im.onerror = null; im.src = im.getAttribute('data-a'); }; });
    if (f[2] === 'booklets' && !covers.done) { covers.done = 1; fetch(BK + 'index.html').then(function (r) { return r.text(); }).then(function (h) {
      [].forEach.call(new DOMParser().parseFromString(h, 'text/html').querySelectorAll('.card'), function (c) { var a = c.querySelector('a[href]'), i = c.querySelector('img'); if (a && i) covers[a.href] = BK + i.getAttribute('src'); }); cur = null; run();
    }).catch(function () { }); }
  }
  function who() { var n = ''; try { var d = JSON.parse(localStorage.getItem('__wix.memberDetails') || 'null'); n = d && d.nickname || ''; } catch (e) { } if (!n) { var h = document.querySelector('[data-hook="ProfileCard-memberName"] h1'); n = h ? h.textContent.trim() : ''; } return n.indexOf('?') > -1 ? '' : n; }
  /* כפתור חזרה לקטגוריות (חן, 2.1.27): בראש כל קטגוריה, וצף למטה ברגע שהעליון יוצא מהמסך. חוזר לעמוד הקטגוריות שממנו נכנסו */
  var ARW = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>', flo;
  function back() { var v = ''; try { v = sessionStorage.getItem('twkfldhome') || ''; } catch (e) { } return HOME.test(v) ? esc(encodeURI(v)) : '/download'; }
  function floating() {
    var b = head && head.parentNode && head.querySelector('.bk'); if (!b) { if (flo && flo.parentNode) flo.parentNode.removeChild(flo); return; }
    if (!flo) { flo = document.createElement('a'); flo.id = 'twkfldf'; flo.innerHTML = ARW + 'חזרה לקטגוריות'; }
    flo.href = b.href; if (!flo.parentNode) document.body.appendChild(flo); flo.className = b.getBoundingClientRect().bottom < 70 ? 'on' : '';
  }
  addEventListener('scroll', floating, { passive: true });
  function off() { if (cur === null && !document.documentElement.hasAttribute('data-twkfld')) return; document.documentElement.removeAttribute('data-twkfld'); [bar, head, box].forEach(function (e) { if (e && e.parentNode) e.parentNode.removeChild(e); }); cur = null; }
  function run() {
    var p = path(), f = F.filter(function (x) { return x[1] && x[1] === p; })[0], main = document.querySelector('main#PAGES_CONTAINER');
    if (!(f || HOME.test(p)) || !main || !main.querySelector('#SITE_PAGES')) { off(); floating(); return; }
    ask(); if (!items) return; /* עד שהרשימה מוכנה נשאר העמוד המקורי */
    if (!head) { var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st); head = document.createElement('div'); head.id = 'twkfldh'; box = document.createElement('div'); box.id = 'twkfld'; bar = document.createElement('div'); bar.id = 'twkfldb'; bar.innerHTML = '<div><span><b></b><a href="/account/my-wallet">אמצעי תשלום</a></span><a class="c" href="/mom-club">למועדון האימהות</a></div>'; }
    if (cur !== p) { cur = p; if (f) folderView(f); else { homeView(); try { sessionStorage.setItem('twkfldhome', p); } catch (e) { } } }
    if (head.parentNode !== main) main.appendChild(head); if (box.parentNode !== main) main.appendChild(box);
    if (PROF.test(p)) { var n = who(), e = bar.querySelector('b'); if (e.textContent !== n) e.textContent = n; if (bar.parentNode !== main) main.appendChild(bar); } else if (bar.parentNode) bar.parentNode.removeChild(bar);
    document.documentElement.setAttribute('data-twkfld', PROF.test(p) ? 'p' : '1'); floating();
  }
  run(); setInterval(run, 500);
})();
