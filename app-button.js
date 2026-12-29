/* כפתור לאפליקציה "המשחקים של חן" (חן, 29.12.26), עם הסבר לפי המכשיר.
   עודכן באותו יום ("בחלק הראשון ובתוך כל שלב, שלא יפספסו"): בכל שלב, גם בלי משחק, וגם בדף הפתיחה של התוכנית.
   הכשרה: b0f07b62 המשחקים הדיגיטליים לילדים (בראש כל שלב) ו-7b1cb202 בונוסים (חן, 29.12.26). הכנה לכיתה א': 5f4cea94, c5d38dcb, 09f9f6fb, ו-38adc4ff (2024) רק למי שיש לה גם אחת מהן.
   2f3c9b67 = התוכנית "אפליקציית המשחקים לילדים": בשלב עצמו מופיע ההסבר המלא לפי המכשיר, מתחת לכפתור הפתיחה שכתוב בשלב.
   לא במספרים בקלות, קוראים בקלות ואותיות בקלות: אלה תוכניות נפרדות (חן). מי נכנסת לאפליקציה: gate-return.html. */
(function () {
  if (window.__twkAppBtn) return; window.__twkAppBtn = 1;
  var WG = 'https://hen-kalimian.github.io/writing-games/kids-games/', KEY = 'twk-app-prep', APP = '2f3c9b67';
  var get = function () { try { return localStorage.getItem(KEY) === '1' } catch (e) { return false } }, set = function () { try { localStorage.setItem(KEY, '1') } catch (e) {} };
  function which() {
    var m = location.pathname.match(/\/participant-page\/([0-9a-f]{8})/); if (!m) return '';
    if (/^(b0f07b62|7b1cb202)$/.test(m[1])) return 'training';
    if (/^(5f4cea94|c5d38dcb|09f9f6fb|2f3c9b67)$/.test(m[1])) { set(); return 'prep' }
    return m[1] === '38adc4ff' && get() ? 'prep' : '';
  }
  function css() {
    if (document.getElementById('twk-app-css')) return; var s = document.createElement('style'); s.id = 'twk-app-css';
    var F = 'https://hen-kalimian.github.io/writing-games/', ff = [[500, 'catch/fonts/Rubik-500'], [700, 'guy-story/fonts/Rubik-700'], [800, 'catch/fonts/Rubik-800']].map(function (f) { return '@font-face{font-family:twkRubik;font-weight:' + f[0] + ';font-display:swap;src:url(' + F + f[1] + '-hebrew.woff2) format("woff2")}' }).join('');
    s.textContent = ff + '.twk-app{direction:rtl;text-align:center;margin:0 0 18px;font-family:twkRubik,"Open Sans",Arial,sans-serif}' +
      '.twk-app>button{display:inline-flex;align-items:center;justify-content:center;gap:12px;max-width:100%;box-sizing:border-box;min-height:56px;padding:8px 20px 8px 24px;border:1px solid #FBC5D6;border-radius:18px;background:#FDE1EA;color:#B8236B;font:700 17px/1.3 twkRubik,"Open Sans",Arial,sans-serif;cursor:pointer}' +
      '.twk-app>button:hover{background:#FBD3E0}.twk-app>button img{width:40px;height:40px;border-radius:10px;flex:none}' +
      '#twk-appd{position:fixed;inset:0;z-index:2147483500;background:rgba(74,34,48,.45);display:flex;padding:14px;overflow:auto;direction:rtl;font-family:twkRubik,"Open Sans",Arial,sans-serif}' +
      '#twk-appd .bx{margin:auto;width:100%;max-width:440px;box-sizing:border-box;background:#fff;border-radius:26px;padding:22px 20px;text-align:center;color:#4A2C3A}' +
      '#twk-appd .bx>img{width:76px;height:76px;border-radius:18px}#twk-appd h2{font:800 24px/1.25 twkRubik,Arial,sans-serif;color:#D14175;margin:8px 0}#twk-appd p{font-weight:500;font-size:16px;line-height:1.5;margin:0 0 12px}' +
      '#twk-appd .st{background:#FDE1EA;border-radius:18px;padding:12px 16px;margin:0 0 14px;text-align:start;font-size:16px;line-height:1.55}#twk-appd .st b{display:block;text-align:center;color:#B8236B;font-size:18px;margin-bottom:4px}' +
      '.twk-appg{direction:rtl;font-family:twkRubik,"Open Sans",Arial,sans-serif;max-width:560px;margin:18px auto 0;color:#4A2C3A;background:#FDE1EA;border-radius:20px;padding:16px 18px;font-size:17px;line-height:1.6;text-align:start}.twk-appg b{display:block;text-align:center;color:#B8236B;font-size:20px;margin-bottom:6px}.twk-appg ol{margin:0;padding:0 24px 0 0;list-style:decimal}.twk-appg li{margin:6px 0}.twk-appg p{margin:10px 0 0;text-align:center;font-size:16px}' +
      '#twk-appd ol{margin:0;padding:0 22px 0 0;list-style:decimal}#twk-appd li{margin:4px 0}' +
      '#twk-appd a{display:block;padding:13px 18px;border-radius:99px;background:#D14175;color:#fff;font-weight:800;font-size:18px;text-decoration:none}#twk-appd .x{margin-top:10px;border:0;background:none;color:#B8236B;font:700 16px twkRubik,Arial,sans-serif;padding:10px 20px;cursor:pointer}' +
      /* אתר הנייד של ויקס ברוחב 320: חלונית צפופה יותר, כך שכפתור הפתיחה תמיד על המסך */
      '@media(max-width:430px){#twk-appd{padding:8px}#twk-appd .bx{padding:14px 14px 6px}#twk-appd .bx>img{width:48px;height:48px;border-radius:12px}#twk-appd h2{font-size:19px;margin:4px 0}#twk-appd p{font-size:14px;line-height:1.4;margin:0 0 8px}#twk-appd .st{font-size:14px;line-height:1.4;padding:8px 12px;margin:0 0 8px}#twk-appd .st b{font-size:16px}#twk-appd a{font-size:16px;padding:11px 14px}#twk-appd .x{margin-top:2px}}';
    document.head.appendChild(s);
  }
  function guide(cb) {
    if (window.twkGuide) return cb(); var s = document.createElement('script'); s.src = WG + 'install-guide.js?v=3'; s.onload = cb; document.head.appendChild(s);
  }
  function open(k, from) {
    var G = window.twkGuide(), old = document.getElementById('twk-appd'); if (old) old.remove();
    var o = document.createElement('div'); o.id = 'twk-appd';
    o.innerHTML = '<div class="bx" role="dialog" aria-modal="true" aria-label="הורדת האפליקציה"><img src="' + WG + 'art/icon-192.png" alt=""><h2>המשחקים של חן, באפליקציה</h2><p>כל המשחקים במקום אחד, בלחיצה על אייקון. הכניסה עם שם המשתמש והסיסמה ' + (k === 'training' ? 'שלכן' : 'שלכם') + ' באתר.</p>' +
      '<div class="st"><b>איך מורידים ' + G.dev + '</b><ol><li>לחצו כאן למטה על "פתיחת האפליקציה" והיכנסו.</li>' + G.steps.map(function (x) { return '<li>' + x + '</li>' }).join('') + '</ol></div>' + (G.note ? '<p>' + G.note + '</p>' : '') +
      '<a href="' + WG + k + '/?add=1" target="_blank" rel="noopener">פתיחת האפליקציה</a><button class="x" type="button">סגירה</button></div>';
    var shut = function () { o.remove(); document.removeEventListener('keydown', esc); if (from) from.focus() }, esc = function (e) { if (e.key === 'Escape') shut() };
    o.onclick = function (e) { if (e.target === o || e.target.closest('.x')) shut() }; document.addEventListener('keydown', esc);
    document.body.appendChild(o); o.querySelector('a').focus({ preventScroll: true });
  }
  function inline(root) { // התוכנית "אפליקציית המשחקים לילדים": ההסבר פתוח בתוך השלב
    if (root.querySelector('.twk-appg')) return; css(); var d = document.createElement('div'); d.className = 'twk-appg'; root.appendChild(d);
    guide(function () { var G = window.twkGuide(); d.innerHTML = '<b>איך מורידים ' + G.dev + '</b><ol><li>לחצו על "לפתיחת האפליקציה" והיכנסו.</li>' + G.steps.map(function (x) { return '<li>' + x + '</li>' }).join('') + '</ol>' + (G.note ? '<p>' + G.note + '</p>' : '') });
  }
  function run() {
    if (/\/account\/programs/.test(location.pathname)) { if (['5f4cea94', 'c5d38dcb', '09f9f6fb'].some(function (x) { return document.querySelector('a[href*="/participant-page/' + x + '"]') })) set(); return }
    var k = which(), now = document.querySelector('.twk-app'), root = null, st, v;
    if (k) { // שלב: ראש התוכן (או ראש השלב, כשאין בו טקסט). דף פתיחה: ראש הסקירה
      st = document.querySelector('[data-hook="program-step"]'); v = st && st.querySelector('[id^="viewer-"]');
      root = v ? v.parentElement : st || document.querySelector('[data-hook="challenge-overview__main"]');
    }
    if (root && st && location.pathname.indexOf('/' + APP) > 0) { if (now) now.remove(); if (v) inline(root); return }
    if (!root) { if (now) now.remove(); return }
    if (now && now.parentElement === root) return; if (now) now.remove();
    css(); var d = document.createElement('div'); d.className = 'twk-app';
    d.innerHTML = '<button type="button"><img src="' + WG + 'art/icon-192.png" alt=""><span>להורדת אפליקציית המשחקים</span></button>';
    d.firstChild.onclick = function () { var b = this; guide(function () { open(k, b) }) };
    root.insertBefore(d, root.firstChild);
  }
  setInterval(run, 1000); run();
})();
