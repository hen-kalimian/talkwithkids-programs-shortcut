/* "חנה, העוזרת האישית של חן": רק בהכשרה המקצועית והעסקית (חן, 17-24.12.26). שאלה אחת, תשובה אחת ברורה מתוך מאגר תשובות שמבוסס רק על דברי חן. */
(function () {
  if (window.top !== window.self || window.__twkAssist) return; window.__twkAssist = 1;
  var IDS = /\/participant-page\/(6a5b458b|c34e27f0)|\/welcome-1\/?$|\/talkwithkids-training-links\//, SITE = /talkwithkids\.co\.il$/.test(location.hostname); /* 29.12.26 (חן): גם בדף קיצורי ההכשרה */ /* חן, 18.12.26: העוזרת רק בהכשרה המקצועית ובהכשרה העסקית, ומדברת רק עליהן ובלי מחירים */
  var root = null;
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  /* 24.12.26 (חן: "זה מבלבל ומסורבל ובעיקר לא עונה לשאלה"): בלי קטעי תמלול ובלי רשימת שיעורים. תשובה אחת מנוסחת, מתחתיה קישור לדקה בשיעור, ושאלות קרובות ללחיצה.
     השירות הפרטי בגוגל (assistant-agent/gas_code.js, reply4) בוחר את התשובה מתוך מאגר שמבוסס רק על דברי חן. */
  var API = 'https://script.google.com/macros/s/AKfycbyvMzHmPuuCC9JVa40mXYSh07Q0oeLOPERYimC0fxgvX8ocdMUW5J7V2nxqgqhE4j340w/exec';
  var reqN = 0, pendQ = '', goB = null, HELLO = 'אפשר לשאול אותי שאלה על כל נושא מההכשרה, או לכתוב מה את מחפשת: שיעור, חוברת, משחק, קובץ או הקישור לזום.';
  /* למייל השבועי לחן (19.12.26): שם המשתתפת מכפתור החשבון באתר, ושם הקורס */
  function who() { var e = [].slice.call(document.querySelectorAll('[aria-label]')).map(function (x) { return x.getAttribute('aria-label') || ''; }).filter(function (t) { return /^החשבון של /.test(t); })[0]; return e ? e.replace(/^החשבון של /, '').trim() : 'משתתפת לא מזוהה'; }
  function course() { return /6a5b458b/.test(location.pathname) ? 'הכשרה מקצועית' : /c34e27f0/.test(location.pathname) ? 'הכשרה עסקית' : 'דף הקיצורים'; }
  function api(o) {
    var u = API + '?v=4'; o.who = who(); o.course = course(); if (window.__twkAssistTest) o.more = 1;
    for (var k in o) u += '&' + k + '=' + encodeURIComponent(o[k]);
    return fetch(u).then(function (r) { return r.json(); });
  }
  /* קישור לשיעור: הנגן בעמוד (timeline.js) קורא את twkSeek וקופץ לדקה */
  function lessonLink(o, label) {
    var a = el('a', 'twa-go', label); a.href = o.u.replace(SITE ? /^https:\/\/www\.talkwithkids\.co\.il/ : /^$/, '');
    a.onclick = function () { try { sessionStorage.setItem('twkSeek', JSON.stringify({ u: o.u.slice(-36), at: o.at, tp: o.tp || '', n: Date.now() })); } catch (e) {} };
    return a;
  }
  function chips(box, title, list) {
    if (!list || !list.length) return;
    box.appendChild(el('p', 'twa-sub', title));
    list.forEach(function (m) { var b = el('button', 'twa-chip', m.q); b.type = 'button'; b.onclick = function () { ask(box, m.q, m.id); }; box.appendChild(b); });
  }
  function lessons(box, list) {
    if (!list || !list.length) return;
    box.appendChild(el('p', 'twa-sub', 'על הנושא הזה חן מדברת כאן:'));
    list.forEach(function (o) { var c = el('div', 'twa-ans'); c.appendChild(el('b', 'twa-ttl', o.tp || o.l)); c.appendChild(lessonLink(o, (o.tp ? o.l.replace(/ - הקלטת השיעור$/, '') + ', ' : '') + 'דקה ' + o.at)); box.appendChild(c); });
  }
  /* 29.12.26 (חן: "אני רוצה שחנה תמצא הכל כמו הסרגל"): חיפוש שיעורים, קבצים ונושאים מאותו מאגר של דף קיצורי ההכשרה (lessons.json, מתעדכן לבד כל יום) */
  var FL = null, FP = null;
  var F_STOP = {}, F_SOFT = {};
  'איפה היכן נמצא נמצאת נמצאים נמצאות יש לי את של על אני אנחנו רוצה רוצים צריכה צריך מחפשת מחפש מחפשות למצוא מוצאת מוצאים אפשר איך מה מהו מהי מתי כמה למה האם זה זאת זו הזה הזאת עם או גם כל לא כן היי שלום תודה בבקשה חן חנה אותי אותו אותה לך שלך שלי הוא היא הם יהיה הבא הבאה הקרוב הקרובה באיזה איזה איזו באיזו לאן כדאי צריכים מלמדים ללמד מלמדת עושים לעשות עושה להסביר מסבירים להוריד מורידים להדפיס מדפיסים לפתוח להיכנס לראות לצפות מופיע מופיעה מופיעים בתוכנית תוכנית בהכשרה ההכשרה הכשרה כאן פה יודעת מישהי אצלך שלכן שוב לקבל קבלת אשמח נוכל אוכל יכולה יישלח כאשר רואים הם הן ילד ילדים לילדים לילד הילדים הילד'.split(' ').forEach(function (w) { F_STOP[fNorm(w)] = 1; });
  'קישור הקישור לינק קובץ הקובץ קבצים הקבצים דף הדף דפי דפים חוברת החוברת חוברות החוברות להדפסה להורדה שיעור השיעור שיעורים בשיעור משחק המשחק משחקים המשחקים הקלטה ההקלטה הקלטת סרטון הסרטון סרטונים הדרכה ההדרכה נושא חומר חומרים'.split(' ').forEach(function (w) { F_SOFT[fNorm(w)] = 1; });
  function fNorm(t) { return String(t || '').replace(/[֑-ׇ]/g, '').replace(/[׳״"'`]/g, '').replace(/ם/g, 'מ').replace(/ן/g, 'נ').replace(/ץ/g, 'צ').replace(/ף/g, 'פ').replace(/ך/g, 'כ').toLowerCase().trim(); }
  function fStem(w) { if (w.length > 4 && /(ימ|ות)$/.test(w)) w = w.slice(0, -2); else if (w.length > 3 && /[הי]$/.test(w)) w = w.slice(0, -1); var r = [w]; for (var k = 0; k < 2 && w.length > 3 && /^[בלהוכמש]/.test(w); k++) { w = w.slice(1); r.push(w); } return r; }
  function fSplit(t) { return fNorm(t).split(/[\s\-–־,.:;!?()\/]+/).filter(Boolean); }
  function fPrep(items) { return items.map(function (i) { var a = i.title + ' ' + (i.section || '') + ' ' + (i.program || '') + ' ' + (i.kw || ''); i._w = []; fSplit(a).forEach(function (x) { i._w = i._w.concat(fStem(x)); }); i._tw = []; fSplit(i.title).forEach(function (x) { i._tw = i._tw.concat(fStem(x)); }); return i; }); }
  /* find: היא מחפשת דבר ("איפה חוברת המספרים") ולא שואלת שאלה מקצועית */
  /* דברים שהמשתתפות מחפשות הרבה בקבוצה ולא נמצאים בסרגל */
  var F_EXTRA = [
    { type: 'step', title: 'הקישור לזום ותאריכי המפגשים', section: '', program: 'דף הקיצורים של ההכשרה', url: 'https://hen-kalimian.github.io/talkwithkids-training-links/', kw: 'זום zoom קישור לינק לייב מפגש ליווי הקרוב תאריכים רשימת תאריכי המפגשים מועדים יומן שעה' },
    { type: 'step', title: 'מסמך השאלות למפגש', section: '', program: 'דף הקיצורים של ההכשרה', url: 'https://hen-kalimian.github.io/talkwithkids-training-links/', kw: 'שאלות למפגש לכתוב שאלה מסמך השאלות ללייב' }
  ];
  function fLoad(items) { return fPrep(items.concat(F_EXTRA).map(function (i) { if (i.section === 'מפגשי שאלות-תשובות' && i.type !== 'moment') i.kw = (i.kw || '') + ' זום הזומים מוקלט הוקלט הקלטה הקלטות פספסתי לייב'; if (i.section === 'קבצים עסקיים') i.kw = (i.kw || '') + ' הסכם חוזה להורים שההורים חותמים קובץ שיחת מכירה'; return i; })); }
  function fIsFind(q) { var w = fSplit(q); return fApp(q) || /איפה|היכנ|זומ|zoom|מחפש|למצוא|קישור|לינק|להורד|להוריד|להדפ|קובצ|קבצימ|חוברת|חוברות/.test(fNorm(q)) || (w.length <= 3 && !/^(איכ|למה|מתי|כמה|האמ|מה)$/.test(w[0] || '')); }
  /* 29.12.26 (חן): האפליקציה נמצאת בכל ניסוח וגם עם שגיאת כתיב */
  function isApp(w){ w=String(w||'').replace(/["'`׳״?!.,]/g,'').replace(/^(וה|שה|מה|לה|בה|ה|ב|ל|ו|מ|ש|כ)(?=אפ)/,''); if(/^(אפליק|אפלק|אפילק|אפלי|אפקליצ|application|app$|אפ$)/i.test(w)) return true; if(w.length<6||w.charAt(0)!=='א') return false; var t='אפליקציה',p=[],i,j; for(j=0;j<=t.length;j++) p[j]=j; for(i=1;i<=w.length;i++){ var c=[i]; for(j=1;j<=t.length;j++) c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(w.charAt(i-1)===t.charAt(j-1)?0:1)); p=c; } return p[t.length]<=2; }
  function fApp(q) { return String(q || '').split(/\s+/).some(isApp); }
  function fSearch(L, q) {
    var r = fSearch0(L, q); if (!fApp(q)) return r;
    return L.filter(function (i) { return i.app; }).concat(r.filter(function (i) { return !i.app; }));
  }
  function fSearch0(L, q) {
    var all = fSplit(q).filter(function (w) { return (w.length > 1 || /\d/.test(w)) && !F_STOP[w]; }), hard = all.filter(function (w) { return !F_SOFT[w]; }), need = hard.length ? hard : all;
    if (!need.length) return [];
    function hit(i, w) { var b = 0; fStem(w).forEach(function (f, k) { if (f.length < 2 && !/\d/.test(f)) return; var m = function (x) { return x === f || (f.length > 2 && x.indexOf(f) === 0); }; if (i._tw.some(m)) b = Math.max(b, k ? 4 : 5); else if (i._w.some(m)) b = Math.max(b, k ? 2 : 3); }); return b; }
    var out = [], min = need.length;
    function pass() { L.forEach(function (i) {
      var s = 0, n = 0, t = 0; need.forEach(function (w) { var b = hit(i, w); if (b) n++; if (b > 3) t++; s += b; }); if (n < min || (min < need.length && !t)) return;
      all.forEach(function (w) { if (need.indexOf(w) < 0) s += hit(i, w) * .6; });
      if (i.program === 'בונוסים') s += 1; if (/shortcut|training-links/.test(i.url)) s += 3; if (i.type === 'section') s += .5; if (i.type === 'moment') s -= 1; out.push([s, i]);
    }); }
    pass(); if (!out.length && need.length > 2 && fIsFind(q)) { min = Math.max(2, Math.ceil(need.length * .6)); pass(); }   /* משפט ארוך: מספיק רוב המילים */
    out.sort(function (a, b) { return b[0] - a[0]; });
    var seen = {}; return out.filter(function (o) { var i = o[1], k = i.type === 'moment' ? 'm' + i.url + i.title : i.url; if (seen[k]) return false; seen[k] = 1; return true; }).map(function (o) { return o[1]; });
  }
  function fGet() {
    if (!FP) FP = fetch('https://hen-kalimian.github.io/talkwithkids-training-links/lessons.json?d=' + new Date().toISOString().slice(0, 13)).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) { return (FL = fLoad(j.items || [])); }).catch(function () { FP = null; return []; });
    return Promise.race([FP, new Promise(function (r) { setTimeout(function () { r(FL || []); }, 6000); })]);
  }
  function finds(box, title, list, n) {
    if (!list.length) return;
    var w = el('div', 'twa-finds'); w.appendChild(el('p', 'twa-sub', title));
    function put(i) {
      var a = el('a', 'twa-res'), out = /github\.io/.test(i.url); a.href = out ? i.url : i.url.replace(SITE ? /^https:\/\/www\.talkwithkids\.co\.il/ : /^$/, ''); if (out) { a.target = '_blank'; a.rel = 'noopener'; }
      a.appendChild(el('b', '', i.title)); a.appendChild(el('small', '', i.where || '')); a.appendChild(el('small', '', i.program + (i.section && i.section !== i.title && i.section !== i.program ? ' › ' + i.section : '')));
      if (!i.where) a.removeChild(a.childNodes[1]);
      if (i.type === 'moment' && i.at) a.onclick = function () { try { sessionStorage.setItem('twkSeek', JSON.stringify({ u: i.url.slice(-36), at: i.at, tp: i.title, n: Date.now() })); } catch (e) {} };
      w.appendChild(a);
    }
    list.slice(0, n).forEach(put);
    if (list.length > n) { var m = el('button', 'twa-more', 'עוד תוצאות'), at = n; m.type = 'button'; m.onclick = function () { list.slice(at, at + 8).forEach(put); at += 8; if (at < list.length) w.appendChild(m); else m.remove(); }; w.appendChild(m); }
    box.appendChild(w);
  }
  function show(box, q, j, L) {
    box.textContent = ''; box.scrollTop = 0;
    box.appendChild(el('p', 'twa-you', q));
    var F = L && L.length ? fSearch(L, q) : [], look = fIsFind(q);
    if (look) finds(box, 'מצאתי לך בתוכנית:', F, 5);
    if (j.ans) {
      var c = el('div', 'twa-ans twa-main'), o = j.ans;
      o.a.split('\n').forEach(function (ln) {
        var m = /^(\d)\. (.*)$/.exec(ln), d = el('div', m ? 'twa-step' : 'twa-line');
        if (m) { d.appendChild(el('i', '', m[1])); d.appendChild(el('span', '', m[2])); } else d.textContent = ln;
        c.appendChild(d);
      });
      if (o.u && o.at) { var g = lessonLink(o, ''); g.className = 'twa-see'; g.appendChild(el('b', '', '▶ לצפייה בהסבר של חן')); g.appendChild(el('span', '', (o.l || '').replace(/ - הקלטת השיעור$/, '') + (/^0?0:00$/.test(o.at) ? '' : ', דקה ' + o.at))); c.appendChild(g); }
      box.appendChild(c);
      var n = el('button', 'twa-no', 'זה לא ענה לי על השאלה'); n.type = 'button';
      n.onclick = function () { api({ q: q, fb: 1 }).catch(function () {}); var t = el('p', 'twa-hint', 'תודה, רשמתי. אפשר לנסח את השאלה אחרת, או לשאול את חן בקבוצת ההכשרה.'); n.replaceWith(t); };
      box.appendChild(n);
      if (!look) finds(box, 'אפשר למצוא על זה גם כאן:', F, 3);
      chips(box, 'אולי יעניין אותך גם:', j.maybe);
    } else if (j.maybe && j.maybe.length) {
      if (!look) finds(box, 'מצאתי לך בתוכנית:', F, 5);
      chips(box, F.length ? 'או שהתכוונת לשאלה כזו?' : 'לאיזו מהשאלות האלה התכוונת?', j.maybe); if (!F.length) lessons(box, j.lessons);
    } else if (F.length) {
      if (!look) finds(box, 'מצאתי לך בתוכנית:', F, 5);
    } else {
      box.appendChild(el('p', 'twa-hint', 'עוד אין לי תשובה טובה לשאלה הזו, ורשמתי אותה אצלי. אפשר לנסח אותה אחרת, או לשאול את חן בקבוצת ההכשרה.')); lessons(box, j.lessons);
    }
  }
  function ask(box, q, id) {
    q = q.replace(/\s+/g, ' ').trim(); if (q.length < 2 || pendQ === q) return; /* 31.12.26: התשובה מגיעה אחרי כ-4 שניות, ונשים לחצו שוב ושוב ואותה שאלה נשלחה עד 5 פעמים */
    pendQ = q; if (goB) { goB.disabled = true; goB.textContent = 'רגע...'; } var free = function () { if (pendQ === q) { pendQ = ''; if (goB) { goB.disabled = false; goB.textContent = 'לשאול'; } } };
    var my = ++reqN; box.textContent = ''; box.appendChild(el('p', 'twa-you', q)); (function () { var w = el('p', 'twa-hint twa-wait', 'רגע, אני בודקת... '); for (var d = 0; d < 3; d++) w.appendChild(el('i')); box.appendChild(w); })();
    Promise.all([api(id ? { q: q, id: id } : { q: q }).catch(function () { return null; }), id ? [] : fGet()]).then(function (r) { free(); if (my !== reqN) return; var j = r[0]; if (!j || !j.ok) { if (!r[1].length || !fSearch(r[1], q).length) throw 0; j = { ok: true }; } show(box, q, j, r[1]); })
      .catch(function () { free(); if (my !== reqN) return; box.textContent = ''; box.appendChild(el('p', 'twa-you', q)); box.appendChild(el('p', 'twa-hint', 'משהו השתבש בחיבור. אפשר לשאול שוב בעוד רגע.')); });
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
      + '@media (max-width:1100px),(pointer:coarse){.twa{position:fixed;left:10px;top:auto;bottom:calc(84px + env(safe-area-inset-bottom,0px))}.twa-b{width:42px;height:42px;padding:0;justify-content:center;border-width:2px;box-shadow:0 0 0 3px #FBC5D6,0 4px 10px rgba(239,64,110,.25);opacity:.9}.twa-b span{display:none}.twa .twa-p{left:10px;top:64px;bottom:auto;height:calc(100vh - 136px);height:calc(100svh - 136px)}.twa .twa-t{font-size:14px;padding:9px 10px;gap:6px}.twa .twa-tt{gap:6px}.twa .twa-av{width:26px;height:26px}.twa .twa-x{width:28px;height:28px;font-size:19px}}'
      + '.twa .twa-see{display:block;margin:12px 0 2px;padding:9px 12px;border-radius:14px;background:#FDE1EA;color:#B8236B;text-align:center;text-decoration:none;line-height:1.4}.twa .twa-see b{display:block;font-size:14.5px;font-weight:700}.twa .twa-see span{display:block;font-size:12.5px;color:#7A3B58}.twa .twa-see:hover{background:#FBC5D6}'
      + '.twa-p{display:none;position:fixed;left:16px;top:96px;bottom:auto;width:min(360px,calc(100vw - 32px));height:min(680px,calc(100vh - 170px));max-height:none;background:#fff;border:2px solid #FBC5D6;border-radius:22px;box-shadow:0 12px 34px rgba(184,35,107,.2);flex-direction:column;overflow:hidden}.twa.on .twa-p{display:flex}'
      + '.twa-t{display:flex;align-items:center;justify-content:space-between;gap:8px;white-space:nowrap;padding:12px 16px;background:#FDE1EA;color:#B8236B;font-weight:700;font-size:17px}.twa-x{flex:none;border:0;background:#fff;color:#B8236B;width:32px;height:32px;border-radius:50%;font-size:22px;line-height:1;cursor:pointer}'
      + '.twa-i{display:block;width:calc(100% - 24px);margin:12px 12px 4px;padding:8px 16px;border:1.5px solid #FBC5D6;border-radius:18px;font-size:13.5px;font-weight:400;line-height:1.3;min-height:44px;letter-spacing:.1px;color:#3a4f4a;background:#FFFCFD;outline:none;direction:rtl;resize:none;overflow:hidden}.twa-i::placeholder{color:#9AA8A4;font-weight:300;font-size:13px;line-height:1.3}.twa-i:focus{border-color:#EF406E}@media (pointer:coarse){.twa-i{font-size:16px}.twa-i::placeholder{font-size:13.5px}}.twa-tt{display:flex;align-items:center;gap:8px;min-width:0;overflow:hidden;text-overflow:ellipsis}.twa-av{display:inline-flex;width:30px;height:30px;border-radius:50%;background:#fff;color:#EF406E;align-items:center;justify-content:center;font-style:normal;flex:none}.twa-av svg{width:22px;height:22px}'
      + '.twa-l{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:6px 12px 14px}.twa-hint{margin:6px 6px;font-size:14px;line-height:1.35;color:#5C6F6A}'
      + '.twa-res{display:block;text-decoration:none!important;background:#FFF8FA;border:1px solid #FDE1EA;border-radius:16px;padding:10px 12px;margin-top:8px;color:#27413C!important;text-align:right}.twa-res:hover{border-color:#EF406E}'
      + '.twa-ans{background:#FFF8FA;border:1px solid #FDE1EA;border-radius:16px;padding:10px 12px;margin-top:10px;text-align:right}.twa-intro{margin:0 0 4px;font-size:13.5px;line-height:1.3;font-weight:700;color:#B8236B}'
      + '.twa-q{margin:0;padding:2px 10px 2px 0;border-right:3px solid #FBC5D6;font-size:14.5px;line-height:1.38;color:#27413C;white-space:pre-line;overflow-wrap:anywhere}'
      + '.twa-ttl{display:block;font-size:14px;line-height:1.5;color:#27413C;font-weight:700}.twa-head{margin:10px 4px 0}.twa-tg{display:block;border:0;background:none;padding:0;margin-top:6px;font-family:inherit;font-size:13.5px;font-weight:700;color:#EF406E;text-decoration:underline;cursor:pointer;text-align:right}.twa-q[hidden]{display:none}.twa-ans .twa-q{margin-top:8px}.twa-src{display:block;margin-top:6px;font-size:12px;color:#7b8791}.twa-go{display:inline-block;margin-top:6px;font-size:13.5px;font-weight:700;color:#EF406E!important;text-decoration:underline!important}'
      + '.twa-send:disabled{opacity:.6;cursor:default}.twa-wait i{display:inline-block;width:9px;height:9px;margin:0 2px;border-radius:50%;background:#EF406E;animation:twaDot 1s infinite ease-in-out}.twa-wait i:nth-of-type(2){animation-delay:.16s}.twa-wait i:nth-of-type(3){animation-delay:.32s}@keyframes twaDot{0%,70%,100%{transform:translateY(0);opacity:.35}35%{transform:translateY(-6px);opacity:1}}'
      + '.twa-you{margin:10px 6px 4px;font-size:14.5px;line-height:1.35;font-weight:700;color:#B8236B}.twa-main{padding:13px 14px;background:#fff;border:2px solid #FBC5D6}.twa-line{font-size:15.5px;line-height:1.5;color:#27413C}.twa-step{display:flex;gap:8px;align-items:flex-start;font-size:15.5px;line-height:1.45;color:#27413C;margin-top:7px}.twa-step i{flex:none;width:23px;height:23px;border-radius:50%;background:#FDE1EA;color:#B8236B;font-style:normal;font-weight:700;font-size:13px;display:flex;align-items:center;justify-content:center}.twa-main .twa-go{margin-top:11px}.twa-no{display:block;border:0;background:none;padding:8px 6px 2px;font-size:12.5px;color:#7b8791;text-decoration:underline;cursor:pointer}.twa-sub{margin:12px 6px 2px;font-size:13.5px;font-weight:700;color:#3a4f4a}.twa-chip{display:block;width:100%;text-align:right;border:1.5px solid #FBC5D6;background:#FFF8FA;color:#27413C;border-radius:14px;padding:9px 12px;margin-top:6px;font-size:14px;line-height:1.3;cursor:pointer}.twa-chip:hover{border-color:#EF406E}.twa-send{display:block;margin:6px auto 2px;border:0;border-radius:999px;background:#EF406E;color:#fff;font-weight:700;font-size:15px;padding:9px 34px;cursor:pointer}'
      + '.twa-more{display:block;margin:12px auto 4px;border:2px solid #FBC5D6;background:#fff;color:#B8236B;font-weight:700;font-size:14px;border-radius:999px;padding:8px 22px;cursor:pointer}'
      /* 24.12.26: הכפתור 'מסך מלא לתוכנית' (program-fs.js) ישב בדיוק על הכפתור של חנה והסתיר אותו */
      + 'body:has(#twk-pfs) .twa{bottom:76px!important}.twa.on .twa-b{display:none}'
      /* 30.12.26 (חן: בגלילה חנה יורדת למטה ונחתכת): סרגל הכפתורים הצף של האייפון מכסה את תחתית המסך, ולכן במגע היא יושבת מעליו. בטלפון מסובב החלונית נשארה בגובה 32 פיקסלים, ולכן היא מקבלת שם את כל הגובה */
      + '@media (max-width:1100px),(pointer:coarse){body:has(#twk-pfs) .twa{bottom:calc(140px + env(safe-area-inset-bottom,0px))!important}#twk-pfs{bottom:calc(80px + env(safe-area-inset-bottom,0px))!important}}'
      + '@media (max-height:420px) and (pointer:coarse){.twa{bottom:calc(40px + env(safe-area-inset-bottom,0px))}body:has(#twk-pfs) .twa{bottom:calc(72px + env(safe-area-inset-bottom,0px))!important}#twk-pfs{bottom:16px!important}.twa .twa-p{top:4px;height:calc(100vh - 8px);height:calc(100svh - 8px)}.twa .twa-t{padding:4px 10px}.twa .twa-i{margin-top:6px}}'
      + '.twa-res small{display:block;font-size:12px;color:#7b8791}.twa-res b{display:block;font-size:15px;color:#B8236B;margin:2px 0}'
      + '.twa-res span{display:flex;gap:8px;align-items:baseline;font-size:13.5px;line-height:1.35;margin-top:4px}.twa-res i{font-style:normal;flex:none;min-width:44px;text-align:center;background:#FDE3EA;color:#B8236B;border-radius:8px;font-size:12px;direction:ltr}';
    document.head.appendChild(st);
    root = el('div', 'twa');
    var p = el('div', 'twa-p'), t = el('div', 'twa-t', ''), tt = el('span', 'twa-tt', ''), x0 = 0, x = el('button', 'twa-x', '×');
    tt.innerHTML = '<i class="twa-av"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 3.5v3"/><circle cx="16" cy="3" r="1.4" fill="currentColor" stroke="none"/><rect x="5" y="7.5" width="22" height="17" rx="6.5"/><path d="M2.5 14.5v4M29.5 14.5v4"/><circle cx="11.5" cy="15" r="1.7" fill="currentColor" stroke="none"/><circle cx="20.5" cy="15" r="1.7" fill="currentColor" stroke="none"/><path d="M11 19.6c1.4 1.7 3 2.5 5 2.5s3.6-.8 5-2.5"/><path d="M12 24.5v2.5M20 24.5v2.5"/></svg></i>חנה, העוזרת האישית של חן'; t.appendChild(tt);
    x.type = 'button'; x.setAttribute('aria-label', 'סגירה'); t.appendChild(x);
    var i = el('textarea', 'twa-i'); i.rows = 1; i.placeholder = 'מה השאלה שלך, או מה לחפש?'; i.setAttribute('aria-label', 'שאלה לעוזרת');
    i.setAttribute('enterkeyhint', 'send');
    var l = el('div', 'twa-l'), go = goB = el('button', 'twa-send', 'לשאול'); go.type = 'button'; l.appendChild(el('p', 'twa-hint', HELLO));
    p.appendChild(t); p.appendChild(i); p.appendChild(go); p.appendChild(l); root.appendChild(p);
    var b = el('button', 'twa-b', ''); b.type = 'button'; b.setAttribute('aria-label', 'חנה, העוזרת האישית של חן'); b.innerHTML = '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 3.5v3"/><circle cx="16" cy="3" r="1.4" fill="currentColor" stroke="none"/><rect x="5" y="7.5" width="22" height="17" rx="6.5"/><path d="M2.5 14.5v4M29.5 14.5v4"/><circle cx="11.5" cy="15" r="1.7" fill="currentColor" stroke="none"/><circle cx="20.5" cy="15" r="1.7" fill="currentColor" stroke="none"/><path d="M11 19.6c1.4 1.7 3 2.5 5 2.5s3.6-.8 5-2.5"/><path d="M12 24.5v2.5M20 24.5v2.5"/></svg><span>חנה, העוזרת האישית</span>'; root.appendChild(b);
    b.onclick = function () {
      root.classList.toggle('on'); fGet();
    };
    x.onclick = function () { root.classList.remove('on'); };
    var fit = function () { var v = i.value; if (!v) { i.value = i.placeholder; i.style.fontSize = getComputedStyle(i, '::placeholder').fontSize } i.style.height = 'auto'; i.style.height = (i.scrollHeight + 3) + 'px'; if (!v) { i.value = ''; i.style.fontSize = '' } }; setTimeout(fit, 0); b.addEventListener('click', function () { setTimeout(fit, 30) });   /* 19.12.26: השדה גדל לפי הטקסט, שלא ייחתך */
    /* 24.12.26: שואלים רק בלחיצה על "לשאול" או על Enter. קודם כל הפסקה בהקלדה נשלחה כשאלה ("הנחה", "הנחה לח"), והתשובות התחלפו מול העיניים */
    var send = function () { if (i.value.trim().length < 2) return; ask(l, i.value); if (window.matchMedia('(pointer:coarse)').matches) i.blur(); };
    i.oninput = fit; go.onclick = send;
    i.onkeydown = function (e) { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); send(); } };
  }
  /* הכפתור של חנה שבתוך דף הקיצורים (מסגרת בתוך האתר) מבקש לפתוח את החלון */
  window.__twkHana = function () { if (!IDS.test(location.pathname)) return; if (!root) build(); if (!root.isConnected) document.body.appendChild(root); if (!root.classList.contains('on')) root.querySelector('.twa-b').click(); if (!window.matchMedia('(pointer:coarse)').matches) root.querySelector('.twa-i').focus(); };
  window.addEventListener('message', function (e) { if (e.origin === 'https://hen-kalimian.github.io' && e.data === 'twk-hana') window.__twkHana(); });
  setInterval(function () {
    var on = IDS.test(location.pathname);
    if (on && !root) build();
    if (root) { if (on && !root.isConnected) document.body.appendChild(root); if (!on && root.isConnected) root.remove(); }
  }, 800);
})();
