/* "העוזרת האישית של חן": רק בהכשרה המקצועית והעסקית (חן, 17-18.12.26). עונה בציטוט מתוך השיעורים ומתוך התשובות של חן בקבוצה, ובהנחיות התמחור שלה. שום מידע אחר עליה.
   הנתונים ב-assistant-index.json (רק שמות שיעורים ונושאים, בלי תמלולים). */
(function () {
  if (window.top !== window.self || window.__twkAssist) return; window.__twkAssist = 1;
  var IDS = /\/participant-page\/(6a5b458b|c34e27f0)/; /* חן, 18.12.26: העוזרת רק בהכשרה המקצועית ובהכשרה העסקית, ומדברת רק עליהן ובלי מחירים */
  var BASE = 'https://hen-kalimian.github.io/talkwithkids-programs-shortcut/', data = window.__twkAssistData || null, root = null;
  var STOP = /^(איך|מה|איפה|יש|את|של|על|עם|אני|לי|זה|כמה|מתי|למה|או|גם|לא|אם|כדי|צריך|צריכה|אפשר|ילד|רוצה|מוצאת|שיעור|הדרכה)$/;
  function norm(x) { return (x || '').replace(/[\u0591-\u05C7]/g, '').replace(/[^\u05d0-\u05eaa-zA-Z0-9 ]/g, ' ').replace(/ך/g, 'כ').replace(/ם/g, 'מ').replace(/ן/g, 'נ').replace(/ף/g, 'פ').replace(/ץ/g, 'צ').toLowerCase(); }
  function terms(q) {
    return q.split(/\s+/).filter(function (w) { return w.length > 1 && !STOP.test(w); }).map(function (w) {
      var a = [norm(w).trim()], s = a[0];
      while (s.length > 3 && /^[הבלומשכ]/.test(s) && a.length < 4) { s = s.slice(1); a.push(s); }
      if (/(ימ|ות)$/.test(a[0]) && a[0].length > 4) a.push(a[a.length - 1].replace(/(ימ|ות)$/, ''));
      return a;
    });
  }
  function hit(text, v) { for (var i = 0; i < v.length; i++) if (v[i] && text.indexOf(v[i]) >= 0) return 1; return 0; }
  function search(q) {
    var T = terms(q), res = [];
    if (!T.length || !data) return res;
    data.forEach(function (d) {
      var head = norm(d.t + ' ' + d.s), score = 0, rows = [];
      T.forEach(function (v) { score += hit(head, v) * 4; });
      d.r.forEach(function (r) {
        var rt = norm(r[1]), k = 0; T.forEach(function (v) { k += hit(rt, v); });
        if (k) rows.push({ k: k, r: r });
      });
      rows.sort(function (a, b) { return b.k - a.k; });
      if (rows.length) score += rows[0].k * 3 + Math.min(rows.length, 3);
      if (score) res.push({ d: d, score: score, rows: rows.slice(0, 3) });
    });
    return res.sort(function (a, b) { return b.score - a.score; }).slice(0, 8);
  }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  /* 18.12.26: תשובה בציטוט. חן: "משפט פתיחה שאומר התשובה שלי לקוחה מתוך השיעורים של חן ואז יראו ציטוט".
     השירות הפרטי (גוגל, הידע בדרייב של חן): תמלולי ההכשרה המקצועית והעסקית, התשובות של חן בקבוצת ההכשרה והנחיות התמחור שלה. */
  var API = 'https://script.google.com/macros/s/AKfycbyvMzHmPuuCC9JVa40mXYSh07Q0oeLOPERYimC0fxgvX8ocdMUW5J7V2nxqgqhE4j340w/exec';
  var INTRO = { lesson: 'התשובה שלי לקוחה מתוך השיעורים של חן:', wa: 'התשובה שלי לקוחה מתוך התשובות של חן בקבוצת ההכשרה:', price: 'התשובה שלי לקוחה מתוך ההנחיות של חן:' };
  var FAQ_INTRO = { wa: 'התשובה שלי מבוססת על התשובות של חן בקבוצת ההכשרה:', lesson: 'התשובה שלי מבוססת על השיעורים של חן:', guide: 'התשובה שלי מבוססת על ההנחיות של חן:' };
  var reqN = 0;
  /* למייל השבועי לחן (19.12.26): שם המשתתפת מכפתור החשבון באתר, ושם הקורס */
  function who() { var e = [].slice.call(document.querySelectorAll('[aria-label]')).map(function (x) { return x.getAttribute('aria-label') || ''; }).filter(function (t) { return /^החשבון של /.test(t); })[0]; return e ? e.replace(/^החשבון של /, '').trim() : 'משתתפת לא מזוהה'; }
  function course() { return /6a5b458b/.test(location.pathname) ? 'הכשרה מקצועית' : /c34e27f0/.test(location.pathname) ? 'הכשרה עסקית' : ''; }
  /* 19.12.26 (חן): תשובות קצרות. קודם קישור לשיעור, ורק בלחיצה נפתח טקסט קצר מהתמלול או מהקבוצה */
  function clip(x, max) {
    x = (x || '').replace(/\s+/g, ' ').trim();
    if (x.length <= max) return x;
    var cut = x.slice(0, max), k = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('? '), cut.lastIndexOf('! '));
    if (k > max * 0.5) return cut.slice(0, k + 1);
    return cut.slice(0, cut.lastIndexOf(' ')) + '…';
  }
  function toggle(c, label, text) {
    var q = el('blockquote', 'twa-q', text); q.hidden = true;
    var b = el('button', 'twa-tg', label); b.type = 'button';
    b.onclick = function () { q.hidden = !q.hidden; b.setAttribute('aria-expanded', q.hidden ? 'false' : 'true'); };
    c.appendChild(b); c.appendChild(q);
  }
  function quote(box, r) {
    var c = el('div', 'twa-ans');
    if (r.k === 'lesson') {
      c.appendChild(el('b', 'twa-ttl', (r.l || '') + (r.tp ? ' - ' + r.tp : '')));
      var a = el('a', 'twa-go', 'לצפייה בשיעור לחצי כאן'); a.href = r.u.replace(/^https:\/\/www\.talkwithkids\.co\.il/, ''); c.appendChild(a);
      if (r.x) toggle(c, 'לתמלול התשובה מתוך הסרטון לחצי כאן', clip(r.x, 330));
    } else if (r.k === 'faq') {   /* 21.12.26: מאגר תשובות נפוצות, תשובה מנוסחת וקצרה שמבוססת רק על דברי חן */
      c.appendChild(el('p', 'twa-intro', FAQ_INTRO[r.src] || FAQ_INTRO.guide));
      c.appendChild(el('blockquote', 'twa-q', r.x));
      if (r.u) { var fa = el('a', 'twa-go', 'לצפייה בשיעור לחצי כאן'); fa.href = r.u.replace(/^https:\/\/www\.talkwithkids\.co\.il/, ''); c.appendChild(fa); }
    } else if (r.k === 'wa') {
      toggle(c, 'לצפייה בתשובה של חן מקבוצת הוואטסאפ - לחצי כאן', clip(r.x, 380));
    } else {
      c.appendChild(el('p', 'twa-intro', INTRO[r.k] || INTRO.price));
      c.appendChild(el('blockquote', 'twa-q', clip(r.x, 380)));
    }
    box.appendChild(c);
  }
  /* 19.12.26: דירוג מחדש בדף. השיעור שהנושא או השם שלו מתאים למילה החשובה בשאלה (למשל "חיריק") עולה ראשון, ותשובות שלא מזכירות אותה לא מוצגות */
  var GENERIC = /^(מלמד|לימד|ללמד|לימוד|עוש|לעשות|תרגול|מתרגל|לתרגל|מסביר|הסבר|להסביר|מתחיל|להתחיל|ילד|ילדה|ילדים|שיעור|אופן|דרך|שיטה|מציג|מראה|עובד|עובדת|לעבוד)/;
  function distinct(q) {
    return terms(q).map(function (v) { return v[v.length - 1]; }).filter(function (t) { return t.length > 2 && !GENERIC.test(t); });
  }
  function cnt(text, t) { var n = 0, i = -1; text = norm(text); while ((i = text.indexOf(t, i + 1)) >= 0) n++; return n; }
  function rerank(q, res, forceD) {
    var D = (forceD || distinct(q)).map(norm), seen = {};
    if (!D.length) return res;
    var scored = res.map(function (r, i) {
      var ttl = norm((r.l || '') + ' ' + (r.tp || '')), tx = r.x || '', tHit = 0, xHit = 0;
      D.forEach(function (t) { if (ttl.indexOf(t) >= 0) tHit++; xHit += Math.min(cnt(tx, t), 5); });
      return { r: r, i: i, tHit: tHit, xHit: xHit };
    }).filter(function (x) { return x.r.k === 'price' || x.r.k === 'faq' || x.tHit || x.xHit; });
    /* 19.12.26: מחמירים. אם יש שיעורים שהנושא שלהם הוא המילה, מוסיפים רק שיעורים שהמילה חוזרת בהם הרבה. הזכרה חד-פעמית בדרך אגב לא מספיקה */
    var anyT = scored.some(function (x) { return x.tHit; });
    var minX = anyT ? (forceD ? 99 : 4) : 2;
    var strict = scored.filter(function (x) { return x.r.k === 'price' || x.r.k === 'faq' || x.tHit || x.xHit >= minX; });
    scored = strict.length ? strict : scored.slice(0, 3);
    scored.sort(function (a, b) { return ((b.r.k === 'faq') - (a.r.k === 'faq')) || (b.tHit - a.tHit) || (b.r.k === 'lesson') - (a.r.k === 'lesson') || (b.xHit - a.xHit) || (a.i - b.i); });
    return scored.map(function (x) { return x.r; }).filter(function (r) { if (r.k !== 'lesson') return true; var k = r.u + '|' + (r.tp || ''); if (seen[k]) return false; seen[k] = 1; return true; });
  }
  /* 19.12.26: שאלה על אות בודדת ("איך מלמדים את האות ד"). המילה ד קצרה מדי לחיפוש ולכן הגיעו תשובות על "כיתה ד".
     מוסיפים קודם את סרטון תומך הזיכרון של קבוצת האותיות, ומחפשים לפי נושא הוראת האותיות */
  var LGROUPS = [['אבגד', 'א, ב, ג, ד'], ['הוזח', 'ה, ו, ז, ח'], ['טיכל', 'ט, י, כ, ל'], ['מנסע', 'מ, נ, ס, ע'], ['פצק', 'פ, צ, ק'], ['רשת', 'ר, ש, ת'], ['ךםןףץ', 'האותיות הסופיות']];
  function letterOf(q) {
    var m = /(?:^|\s)(?:ה)?אות(?:יות)?\s+(?:ה)?([א-ת])(?![א-ת])/.exec(q);
    return m ? m[1] : '';
  }
  function letterEntry(L) {
    var g = LGROUPS.filter(function (x) { return x[0].indexOf(L) >= 0; })[0]; if (!g) return null;
    var fin = 'ךםןףץ'.indexOf(L) >= 0;
    return { k: 'lesson', l: 'שיעור 1 - סיפורי תומכי הזיכרון לאותיות', tp: fin ? 'האותיות הסופיות' : 'האותיות ' + g[1] + ' (האות ' + L + ')', u: 'https://www.talkwithkids.co.il/participant-page/6a5b458b-c8db-4bbf-bd80-6d88798b5d10/step/a1ef9d9d-2b4d-4acf-a137-4cbb18f22969' };
  }
  /* 19.12.26: שאלה על סימן ניקוד ("איך מלמדים חולם"). השם לבדו לא מביא את השיעור שלו מהשירות, אז מוסיפים לחיפוש את שם השיעור ומציגים רק שיעורים שהסימן הוא נושא שלהם */
  var SIGNS = [
    [/חיריק/, ['חיריק'], 'חיריק: ביפ'], [/חולם/, ['חולם'], 'חולם: סיפור האור'],
    [/שווא|שוא/, ['שווא', 'שוא'], 'שווא: הרמזור'], [/שורוק|קובוץ/, ['שורוק', 'קובוץ'], 'שורוק: התות באמצע'],
    [/צירה|סגול/, ['צירה', 'סגול'], 'צירה וסגול: עיניים ועיניים ואף'], [/קמץ|פתח/, ['קמץ', 'פתח'], 'קמץ ופתח: המקל של הרופא']
  ];
  function signOf(q) { var qq = q.replace(/[\u0591-\u05C7]/g, ''); for (var i = 0; i < SIGNS.length; i++) if (SIGNS[i][0].test(qq)) return SIGNS[i]; return null; }
  var PAGE = 4;
  function ask(box, q) {
    var my = ++reqN;
    box.textContent = ''; box.appendChild(el('p', 'twa-hint', 'רגע, אני מחפשת...'));
    var LL = letterOf(q), SG = LL ? null : signOf(q), aq = LL ? q + ' הקניית אותיות בעזרת תומכי זיכרון' : (SG ? q + ' ' + SG[2] : q);
    fetch(API + '?n=8&q=' + encodeURIComponent(aq) + '&who=' + encodeURIComponent(who()) + '&course=' + encodeURIComponent(course())).then(function (r) { return r.json(); }).then(function (j) {
      if (my !== reqN) return;
      var res = rerank(q, (j && j.ok && j.results) || [], LL ? ['אותיות', 'תומכי'] : (SG ? SG[1] : null));
      if (LL) { var le = letterEntry(LL); if (le) res.unshift(le); }
      box.textContent = '';
      if (!res.length) { oldRender(box, q); return; }
      box.appendChild(el('p', 'twa-intro twa-head', (res[0].k !== 'faq' && res.some(function (r) { return r.k === 'lesson'; })) ? 'התשובה נמצאת בשיעורים הבאים:' : 'התשובה נמצאת כאן:'));
      var shown = 0;
      function more() {
        var mb = box.querySelector('.twa-more'); if (mb) mb.remove();
        res.slice(shown, shown + PAGE).forEach(function (r) { quote(box, r); }); shown += PAGE;
        if (shown < res.length) { var b = el('button', 'twa-more', 'עוד תשובות'); b.type = 'button'; b.onclick = more; box.appendChild(b); }
      }
      more();
    }).catch(function () { if (my === reqN) oldRender(box, q); });
  }
  function render(box, q) {
    box.textContent = '';
    if (!q.trim()) { box.appendChild(el('p', 'twa-hint', 'התשובות שלי לא תמיד מדויקות. אני כאן כדי לעזור לך להתמצא בשיעורים ולמצוא בהם את התשובות.')); return; }   /* חן, 20.12.26: בלי דוגמאות לשאלות */
    ask(box, q);
  }
  /* גיבוי: חיפוש בשמות השיעורים ובנושאים, אם השירות לא ענה */
  function oldRender(box, q) {
    box.textContent = '';
    if (!data) { box.appendChild(el('p', 'twa-hint', 'לא מצאתי תשובה לשאלה הזו. אפשר לנסות במילים אחרות.')); return; }
    var res = search(q);
    if (!res.length) { box.appendChild(el('p', 'twa-hint', 'לא מצאתי תשובה לשאלה הזו. אפשר לנסות במילים אחרות.')); return; }
    box.appendChild(el('p', 'twa-hint', 'לא מצאתי ציטוט מדויק, אבל על הנושא הזה מדברים כאן:'));
    res.forEach(function (x) {
      var a = el('a', 'twa-res'); a.href = '/participant-page/' + x.d.p + '/step/' + x.d.id;
      a.appendChild(el('small', '', x.d.n + ' · ' + x.d.s));
      a.appendChild(el('b', '', x.d.t));
      x.rows.forEach(function (m) { var s = el('span', ''); s.appendChild(el('i', '', m.r[0])); s.appendChild(document.createTextNode(m.r[1])); a.appendChild(s); });
      box.appendChild(a);
    });
  }
  function build() {
    var st = el('style'); st.textContent =
      '.twa,.twa *{box-sizing:border-box;font-family:Rubik,"Open Sans",Arial,sans-serif}.twa{direction:rtl;position:fixed;left:16px;bottom:18px;z-index:99990}'
      + '.twa-b{display:flex;align-items:center;gap:8px;border:3px solid #fff;border-radius:999px;background:linear-gradient(135deg,#EF406E,#F27A9B);color:#fff;font-weight:700;font-size:15px;padding:11px 18px;cursor:pointer;box-shadow:0 0 0 4px #FBC5D6,0 8px 20px rgba(239,64,110,.3)}'
      + '.twa-b svg{width:26px;height:26px;flex:none}'
      /* נייד וטאבלט (חן, 18.12.26): הכפתור הצף כיסה את הפינה של המשחקים, ילדים לחצו עליו במקום על המשחק. עיגול קטן בראש העמוד, שנגלל עם העמוד ולא צף מעל המשחקים */
      /* 20.12.26 (חן: החלונית קופצת למעלה ולמטה בזמן קריאה ונמוכה מדי): החלונית מקובעת לראש המסך בגובה קבוע, ורק התשובות נגללות בתוכה */
      /* מחשב (חן, 18.12.26): למעלה בפינה השמאלית הריקה, מול "לרשימת הקורסים", כדי לא לשבת על המשחקים בגלילה */
      + '@media (min-width:1101px) and (pointer:fine){.twa{top:auto;bottom:18px}.twa-b{padding:8px 16px;font-size:14px}.twa .twa-p{top:96px;bottom:auto;height:min(680px,calc(100vh - 170px))}}'
      + '@media (max-width:1100px),(pointer:coarse){.twa{position:fixed;left:10px;top:auto;bottom:16px}.twa-b{width:42px;height:42px;padding:0;justify-content:center;border-width:2px;box-shadow:0 0 0 3px #FBC5D6,0 4px 10px rgba(239,64,110,.25);opacity:.9}.twa-b span{display:none}.twa .twa-p{left:10px;top:64px;bottom:auto;height:calc(100vh - 136px);height:calc(100svh - 136px)}.twa .twa-t{font-size:14px;padding:9px 10px;gap:6px}.twa .twa-tt{gap:6px}.twa .twa-av{width:26px;height:26px}.twa .twa-x{width:28px;height:28px;font-size:19px}}'
      + '.twa-p{display:none;position:fixed;left:16px;top:96px;bottom:auto;width:min(360px,calc(100vw - 32px));height:min(680px,calc(100vh - 170px));max-height:none;background:#fff;border:2px solid #FBC5D6;border-radius:22px;box-shadow:0 12px 34px rgba(184,35,107,.2);flex-direction:column;overflow:hidden}.twa.on .twa-p{display:flex}'
      + '.twa-t{display:flex;align-items:center;justify-content:space-between;gap:8px;white-space:nowrap;padding:12px 16px;background:#FDE1EA;color:#B8236B;font-weight:700;font-size:17px}.twa-x{flex:none;border:0;background:#fff;color:#B8236B;width:32px;height:32px;border-radius:50%;font-size:22px;line-height:1;cursor:pointer}'
      + '.twa-i{display:block;width:calc(100% - 24px);margin:12px 12px 4px;padding:8px 16px;border:1.5px solid #FBC5D6;border-radius:18px;font-size:13.5px;font-weight:400;line-height:1.3;min-height:44px;letter-spacing:.1px;color:#3a4f4a;background:#FFFCFD;outline:none;direction:rtl;resize:none;overflow:hidden}.twa-i::placeholder{color:#9AA8A4;font-weight:300;font-size:13px;line-height:1.3}.twa-i:focus{border-color:#EF406E}@media (pointer:coarse){.twa-i{font-size:16px}.twa-i::placeholder{font-size:13.5px}}.twa-tt{display:flex;align-items:center;gap:8px;min-width:0;overflow:hidden;text-overflow:ellipsis}.twa-av{display:inline-flex;width:30px;height:30px;border-radius:50%;background:#fff;color:#EF406E;align-items:center;justify-content:center;font-style:normal;flex:none}.twa-av svg{width:22px;height:22px}'
      + '.twa-l{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:6px 12px 14px}.twa-hint{margin:6px 6px;font-size:14px;line-height:1.35;color:#5C6F6A}'
      + '.twa-res{display:block;text-decoration:none!important;background:#FFF8FA;border:1px solid #FDE1EA;border-radius:16px;padding:10px 12px;margin-top:8px;color:#27413C!important;text-align:right}.twa-res:hover{border-color:#EF406E}'
      + '.twa-ans{background:#FFF8FA;border:1px solid #FDE1EA;border-radius:16px;padding:10px 12px;margin-top:10px;text-align:right}.twa-intro{margin:0 0 4px;font-size:13.5px;line-height:1.3;font-weight:700;color:#B8236B}'
      + '.twa-q{margin:0;padding:2px 10px 2px 0;border-right:3px solid #FBC5D6;font-size:14.5px;line-height:1.38;color:#27413C;white-space:pre-line;overflow-wrap:anywhere}'
      + '.twa-ttl{display:block;font-size:14px;line-height:1.5;color:#27413C;font-weight:700}.twa-head{margin:10px 4px 0}.twa-tg{display:block;border:0;background:none;padding:0;margin-top:6px;font-family:inherit;font-size:13.5px;font-weight:700;color:#EF406E;text-decoration:underline;cursor:pointer;text-align:right}.twa-q[hidden]{display:none}.twa-ans .twa-q{margin-top:8px}.twa-src{display:block;margin-top:6px;font-size:12px;color:#7b8791}.twa-go{display:inline-block;margin-top:6px;font-size:13.5px;font-weight:700;color:#EF406E!important;text-decoration:underline!important}'
      + '.twa-more{display:block;margin:12px auto 4px;border:2px solid #FBC5D6;background:#fff;color:#B8236B;font-weight:700;font-size:14px;border-radius:999px;padding:8px 22px;cursor:pointer}'
      + '.twa-res small{display:block;font-size:12px;color:#7b8791}.twa-res b{display:block;font-size:15px;color:#B8236B;margin:2px 0}'
      + '.twa-res span{display:flex;gap:8px;align-items:baseline;font-size:13.5px;line-height:1.35;margin-top:4px}.twa-res i{font-style:normal;flex:none;min-width:44px;text-align:center;background:#FDE3EA;color:#B8236B;border-radius:8px;font-size:12px;direction:ltr}';
    document.head.appendChild(st);
    root = el('div', 'twa');
    var p = el('div', 'twa-p'), t = el('div', 'twa-t', ''), tt = el('span', 'twa-tt', ''), x0 = 0, x = el('button', 'twa-x', '×');
    tt.innerHTML = '<i class="twa-av"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 3.5v3"/><circle cx="16" cy="3" r="1.4" fill="currentColor" stroke="none"/><rect x="5" y="7.5" width="22" height="17" rx="6.5"/><path d="M2.5 14.5v4M29.5 14.5v4"/><circle cx="11.5" cy="15" r="1.7" fill="currentColor" stroke="none"/><circle cx="20.5" cy="15" r="1.7" fill="currentColor" stroke="none"/><path d="M11 19.6c1.4 1.7 3 2.5 5 2.5s3.6-.8 5-2.5"/><path d="M12 24.5v2.5M20 24.5v2.5"/></svg></i>חנה, העוזרת האישית של חן'; t.appendChild(tt);
    x.type = 'button'; x.setAttribute('aria-label', 'סגירה'); t.appendChild(x);
    var i = el('textarea', 'twa-i'); i.rows = 1; i.placeholder = 'אני חנה, העוזרת האישית של חן.\nהתשובות שלי מתוך הדברים שחן אמרה בהדרכות.'; i.setAttribute('aria-label', 'שאלה לעוזרת');
    var l = el('div', 'twa-l'); render(l, '');
    p.appendChild(t); p.appendChild(i); p.appendChild(l); root.appendChild(p);
    var b = el('button', 'twa-b', ''); b.type = 'button'; b.setAttribute('aria-label', 'חנה, העוזרת האישית של חן'); b.innerHTML = '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 3.5v3"/><circle cx="16" cy="3" r="1.4" fill="currentColor" stroke="none"/><rect x="5" y="7.5" width="22" height="17" rx="6.5"/><path d="M2.5 14.5v4M29.5 14.5v4"/><circle cx="11.5" cy="15" r="1.7" fill="currentColor" stroke="none"/><circle cx="20.5" cy="15" r="1.7" fill="currentColor" stroke="none"/><path d="M11 19.6c1.4 1.7 3 2.5 5 2.5s3.6-.8 5-2.5"/><path d="M12 24.5v2.5M20 24.5v2.5"/></svg><span>חנה, העוזרת האישית</span>'; root.appendChild(b);
    b.onclick = function () {
      root.classList.toggle('on');
      if (!data) fetch(BASE + 'assistant-index.json?v=2').then(function (r) { return r.json(); }).then(function (j) { data = (j || []).filter(function (x) { return /^(6a5b458b|c34e27f0)/.test(x.p || '') }).map(function (x) { x.r = (x.r || []).filter(function (r) { return !/מחיר|₪|שקל|הנחה|מבצע|עלות/.test(r[1] || '') }); return x }).filter(function (x) { return !/מחיר|₪|שקל|הנחה|מבצע|עלות/.test((x.t || '') + (x.s || '')) }); if (!i.value.trim()) render(l, ''); });
    };
    x.onclick = function () { root.classList.remove('on'); };
    var fit = function () { var v = i.value; if (!v) { i.value = i.placeholder; i.style.fontSize = getComputedStyle(i, '::placeholder').fontSize } i.style.height = 'auto'; i.style.height = (i.scrollHeight + 3) + 'px'; if (!v) { i.value = ''; i.style.fontSize = '' } }; setTimeout(fit, 0); b.addEventListener('click', function () { setTimeout(fit, 30) });   /* 19.12.26: השדה גדל לפי הטקסט, שלא ייחתך */
    var tm; i.oninput = function () { fit(); clearTimeout(tm); if (!i.value.trim()) { render(l, ''); return; } if (i.value.trim().length < 3) return; tm = setTimeout(function () { render(l, i.value); }, 900); };
    i.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); clearTimeout(tm); render(l, i.value); } };
  }
  setInterval(function () {
    var on = IDS.test(location.pathname);
    if (on && !root) build();
    if (root) { if (on && !root.isConnected) document.body.appendChild(root); if (!on && root.isConnected) root.remove(); }
  }, 800);
})();
