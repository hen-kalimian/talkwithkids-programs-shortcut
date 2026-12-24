/* "חנה, העוזרת האישית של חן": רק בהכשרה המקצועית והעסקית (חן, 17-24.12.26). שאלה אחת, תשובה אחת ברורה מתוך מאגר תשובות שמבוסס רק על דברי חן. */
(function () {
  if (window.top !== window.self || window.__twkAssist) return; window.__twkAssist = 1;
  var IDS = /\/participant-page\/(6a5b458b|c34e27f0)/; /* חן, 18.12.26: העוזרת רק בהכשרה המקצועית ובהכשרה העסקית, ומדברת רק עליהן ובלי מחירים */
  var root = null;
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  /* 24.12.26 (חן: "זה מבלבל ומסורבל ובעיקר לא עונה לשאלה"): בלי קטעי תמלול ובלי רשימת שיעורים. תשובה אחת מנוסחת, מתחתיה קישור לדקה בשיעור, ושאלות קרובות ללחיצה.
     השירות הפרטי בגוגל (assistant-agent/gas_code.js, reply4) בוחר את התשובה מתוך מאגר שמבוסס רק על דברי חן. */
  var API = 'https://script.google.com/macros/s/AKfycbyvMzHmPuuCC9JVa40mXYSh07Q0oeLOPERYimC0fxgvX8ocdMUW5J7V2nxqgqhE4j340w/exec';
  var reqN = 0, HELLO = 'אפשר לכתוב לי שאלה על כל נושא מההכשרה, ואני אענה לפי מה שחן לימדה.';
  /* למייל השבועי לחן (19.12.26): שם המשתתפת מכפתור החשבון באתר, ושם הקורס */
  function who() { var e = [].slice.call(document.querySelectorAll('[aria-label]')).map(function (x) { return x.getAttribute('aria-label') || ''; }).filter(function (t) { return /^החשבון של /.test(t); })[0]; return e ? e.replace(/^החשבון של /, '').trim() : 'משתתפת לא מזוהה'; }
  function course() { return /6a5b458b/.test(location.pathname) ? 'הכשרה מקצועית' : /c34e27f0/.test(location.pathname) ? 'הכשרה עסקית' : ''; }
  function api(o) {
    var u = API + '?v=4'; o.who = who(); o.course = course(); if (window.__twkAssistTest) o.more = 1;
    for (var k in o) u += '&' + k + '=' + encodeURIComponent(o[k]);
    return fetch(u).then(function (r) { return r.json(); });
  }
  /* קישור לשיעור: הנגן בעמוד (timeline.js) קורא את twkSeek וקופץ לדקה */
  function lessonLink(o, label) {
    var a = el('a', 'twa-go', label); a.href = o.u.replace(/^https:\/\/www\.talkwithkids\.co\.il/, '');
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
  function show(box, q, j) {
    box.textContent = ''; box.scrollTop = 0;
    box.appendChild(el('p', 'twa-you', q));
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
      chips(box, 'אולי יעניין אותך גם:', j.maybe);
    } else if (j.maybe && j.maybe.length) {
      chips(box, 'לאיזו מהשאלות האלה התכוונת?', j.maybe); lessons(box, j.lessons);
    } else {
      box.appendChild(el('p', 'twa-hint', 'עוד אין לי תשובה טובה לשאלה הזו, ורשמתי אותה אצלי. אפשר לנסח אותה אחרת, או לשאול את חן בקבוצת ההכשרה.')); lessons(box, j.lessons);
    }
  }
  function ask(box, q, id) {
    q = q.replace(/\s+/g, ' ').trim(); if (q.length < 2) return;
    var my = ++reqN; box.textContent = ''; box.appendChild(el('p', 'twa-you', q)); box.appendChild(el('p', 'twa-hint', 'רגע, אני בודקת...'));
    api(id ? { q: q, id: id } : { q: q }).then(function (j) { if (my !== reqN) return; if (!j || !j.ok) throw 0; show(box, q, j); })
      .catch(function () { if (my !== reqN) return; box.textContent = ''; box.appendChild(el('p', 'twa-you', q)); box.appendChild(el('p', 'twa-hint', 'משהו השתבש בחיבור. אפשר לשאול שוב בעוד רגע.')); });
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
      + '.twa .twa-see{display:block;margin:12px 0 2px;padding:9px 12px;border-radius:14px;background:#FDE1EA;color:#B8236B;text-align:center;text-decoration:none;line-height:1.4}.twa .twa-see b{display:block;font-size:14.5px;font-weight:700}.twa .twa-see span{display:block;font-size:12.5px;color:#7A3B58}.twa .twa-see:hover{background:#FBC5D6}'
      + '.twa-p{display:none;position:fixed;left:16px;top:96px;bottom:auto;width:min(360px,calc(100vw - 32px));height:min(680px,calc(100vh - 170px));max-height:none;background:#fff;border:2px solid #FBC5D6;border-radius:22px;box-shadow:0 12px 34px rgba(184,35,107,.2);flex-direction:column;overflow:hidden}.twa.on .twa-p{display:flex}'
      + '.twa-t{display:flex;align-items:center;justify-content:space-between;gap:8px;white-space:nowrap;padding:12px 16px;background:#FDE1EA;color:#B8236B;font-weight:700;font-size:17px}.twa-x{flex:none;border:0;background:#fff;color:#B8236B;width:32px;height:32px;border-radius:50%;font-size:22px;line-height:1;cursor:pointer}'
      + '.twa-i{display:block;width:calc(100% - 24px);margin:12px 12px 4px;padding:8px 16px;border:1.5px solid #FBC5D6;border-radius:18px;font-size:13.5px;font-weight:400;line-height:1.3;min-height:44px;letter-spacing:.1px;color:#3a4f4a;background:#FFFCFD;outline:none;direction:rtl;resize:none;overflow:hidden}.twa-i::placeholder{color:#9AA8A4;font-weight:300;font-size:13px;line-height:1.3}.twa-i:focus{border-color:#EF406E}@media (pointer:coarse){.twa-i{font-size:16px}.twa-i::placeholder{font-size:13.5px}}.twa-tt{display:flex;align-items:center;gap:8px;min-width:0;overflow:hidden;text-overflow:ellipsis}.twa-av{display:inline-flex;width:30px;height:30px;border-radius:50%;background:#fff;color:#EF406E;align-items:center;justify-content:center;font-style:normal;flex:none}.twa-av svg{width:22px;height:22px}'
      + '.twa-l{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:6px 12px 14px}.twa-hint{margin:6px 6px;font-size:14px;line-height:1.35;color:#5C6F6A}'
      + '.twa-res{display:block;text-decoration:none!important;background:#FFF8FA;border:1px solid #FDE1EA;border-radius:16px;padding:10px 12px;margin-top:8px;color:#27413C!important;text-align:right}.twa-res:hover{border-color:#EF406E}'
      + '.twa-ans{background:#FFF8FA;border:1px solid #FDE1EA;border-radius:16px;padding:10px 12px;margin-top:10px;text-align:right}.twa-intro{margin:0 0 4px;font-size:13.5px;line-height:1.3;font-weight:700;color:#B8236B}'
      + '.twa-q{margin:0;padding:2px 10px 2px 0;border-right:3px solid #FBC5D6;font-size:14.5px;line-height:1.38;color:#27413C;white-space:pre-line;overflow-wrap:anywhere}'
      + '.twa-ttl{display:block;font-size:14px;line-height:1.5;color:#27413C;font-weight:700}.twa-head{margin:10px 4px 0}.twa-tg{display:block;border:0;background:none;padding:0;margin-top:6px;font-family:inherit;font-size:13.5px;font-weight:700;color:#EF406E;text-decoration:underline;cursor:pointer;text-align:right}.twa-q[hidden]{display:none}.twa-ans .twa-q{margin-top:8px}.twa-src{display:block;margin-top:6px;font-size:12px;color:#7b8791}.twa-go{display:inline-block;margin-top:6px;font-size:13.5px;font-weight:700;color:#EF406E!important;text-decoration:underline!important}'
      + '.twa-you{margin:10px 6px 4px;font-size:14.5px;line-height:1.35;font-weight:700;color:#B8236B}.twa-main{padding:13px 14px;background:#fff;border:2px solid #FBC5D6}.twa-line{font-size:15.5px;line-height:1.5;color:#27413C}.twa-step{display:flex;gap:8px;align-items:flex-start;font-size:15.5px;line-height:1.45;color:#27413C;margin-top:7px}.twa-step i{flex:none;width:23px;height:23px;border-radius:50%;background:#FDE1EA;color:#B8236B;font-style:normal;font-weight:700;font-size:13px;display:flex;align-items:center;justify-content:center}.twa-main .twa-go{margin-top:11px}.twa-no{display:block;border:0;background:none;padding:8px 6px 2px;font-size:12.5px;color:#7b8791;text-decoration:underline;cursor:pointer}.twa-sub{margin:12px 6px 2px;font-size:13.5px;font-weight:700;color:#3a4f4a}.twa-chip{display:block;width:100%;text-align:right;border:1.5px solid #FBC5D6;background:#FFF8FA;color:#27413C;border-radius:14px;padding:9px 12px;margin-top:6px;font-size:14px;line-height:1.3;cursor:pointer}.twa-chip:hover{border-color:#EF406E}.twa-send{display:block;margin:6px auto 2px;border:0;border-radius:999px;background:#EF406E;color:#fff;font-weight:700;font-size:15px;padding:9px 34px;cursor:pointer}'
      + '.twa-more{display:block;margin:12px auto 4px;border:2px solid #FBC5D6;background:#fff;color:#B8236B;font-weight:700;font-size:14px;border-radius:999px;padding:8px 22px;cursor:pointer}'
      /* 24.12.26: הכפתור 'מסך מלא לתוכנית' (program-fs.js) ישב בדיוק על הכפתור של חנה והסתיר אותו */
      + 'body:has(#twk-pfs) .twa{bottom:76px!important}.twa.on .twa-b{display:none}'
      + '.twa-res small{display:block;font-size:12px;color:#7b8791}.twa-res b{display:block;font-size:15px;color:#B8236B;margin:2px 0}'
      + '.twa-res span{display:flex;gap:8px;align-items:baseline;font-size:13.5px;line-height:1.35;margin-top:4px}.twa-res i{font-style:normal;flex:none;min-width:44px;text-align:center;background:#FDE3EA;color:#B8236B;border-radius:8px;font-size:12px;direction:ltr}';
    document.head.appendChild(st);
    root = el('div', 'twa');
    var p = el('div', 'twa-p'), t = el('div', 'twa-t', ''), tt = el('span', 'twa-tt', ''), x0 = 0, x = el('button', 'twa-x', '×');
    tt.innerHTML = '<i class="twa-av"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 3.5v3"/><circle cx="16" cy="3" r="1.4" fill="currentColor" stroke="none"/><rect x="5" y="7.5" width="22" height="17" rx="6.5"/><path d="M2.5 14.5v4M29.5 14.5v4"/><circle cx="11.5" cy="15" r="1.7" fill="currentColor" stroke="none"/><circle cx="20.5" cy="15" r="1.7" fill="currentColor" stroke="none"/><path d="M11 19.6c1.4 1.7 3 2.5 5 2.5s3.6-.8 5-2.5"/><path d="M12 24.5v2.5M20 24.5v2.5"/></svg></i>חנה, העוזרת האישית של חן'; t.appendChild(tt);
    x.type = 'button'; x.setAttribute('aria-label', 'סגירה'); t.appendChild(x);
    var i = el('textarea', 'twa-i'); i.rows = 1; i.placeholder = 'מה השאלה שלך?'; i.setAttribute('aria-label', 'שאלה לעוזרת');
    i.setAttribute('enterkeyhint', 'send');
    var l = el('div', 'twa-l'), go = el('button', 'twa-send', 'לשאול'); go.type = 'button'; l.appendChild(el('p', 'twa-hint', HELLO));
    p.appendChild(t); p.appendChild(i); p.appendChild(go); p.appendChild(l); root.appendChild(p);
    var b = el('button', 'twa-b', ''); b.type = 'button'; b.setAttribute('aria-label', 'חנה, העוזרת האישית של חן'); b.innerHTML = '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 3.5v3"/><circle cx="16" cy="3" r="1.4" fill="currentColor" stroke="none"/><rect x="5" y="7.5" width="22" height="17" rx="6.5"/><path d="M2.5 14.5v4M29.5 14.5v4"/><circle cx="11.5" cy="15" r="1.7" fill="currentColor" stroke="none"/><circle cx="20.5" cy="15" r="1.7" fill="currentColor" stroke="none"/><path d="M11 19.6c1.4 1.7 3 2.5 5 2.5s3.6-.8 5-2.5"/><path d="M12 24.5v2.5M20 24.5v2.5"/></svg><span>חנה, העוזרת האישית</span>'; root.appendChild(b);
    b.onclick = function () {
      root.classList.toggle('on');
    };
    x.onclick = function () { root.classList.remove('on'); };
    var fit = function () { var v = i.value; if (!v) { i.value = i.placeholder; i.style.fontSize = getComputedStyle(i, '::placeholder').fontSize } i.style.height = 'auto'; i.style.height = (i.scrollHeight + 3) + 'px'; if (!v) { i.value = ''; i.style.fontSize = '' } }; setTimeout(fit, 0); b.addEventListener('click', function () { setTimeout(fit, 30) });   /* 19.12.26: השדה גדל לפי הטקסט, שלא ייחתך */
    /* 24.12.26: שואלים רק בלחיצה על "לשאול" או על Enter. קודם כל הפסקה בהקלדה נשלחה כשאלה ("הנחה", "הנחה לח"), והתשובות התחלפו מול העיניים */
    var send = function () { if (i.value.trim().length < 2) return; ask(l, i.value); if (window.matchMedia('(pointer:coarse)').matches) i.blur(); };
    i.oninput = fit; go.onclick = send;
    i.onkeydown = function (e) { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); send(); } };
  }
  setInterval(function () {
    var on = IDS.test(location.pathname);
    if (on && !root) build();
    if (root) { if (on && !root.isConnected) document.body.appendChild(root); if (!on && root.isConnected) root.remove(); }
  }, 800);
})();
