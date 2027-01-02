/* מהירות (חן, 29.12.26: "שפר כל מה שאפשר"): מריץ קוד רק כשמגיעים לעמוד שצריך אותו, פעם אחת, גם במעבר בין עמודים בלי טעינה מחדש. */
function twkWhen(rx, fn) {
  if (rx.test(location.pathname)) { fn(); return; }
  var t = setInterval(function () { if (rx.test(location.pathname)) { clearInterval(t); fn(); } }, 400);
}

/* תצוגה מיידית של החלק הראשון (חן, 31.12.26) גם בדפי ועד, מכירה וסילבוס. שאר דפי הנחיתה נטענים מהקטע "מהירות" בהגדרות האתר. */
(function () {
  try {
    if (window.top !== window.self || !/^\/(vaad|sale|sale1|syllabus|coursesyllabus|welcome|welcome1|welcome-mom|how|ask|workbook)\/?$/.test(location.pathname)) return;
    var s = document.createElement('script'); s.src = 'https://hen-kalimian.github.io/talkwithkids-programs-shortcut/early-hero.js?v=3'; s.async = true;
    (document.head || document.documentElement).appendChild(s);
  } catch (e) { /* לא שוברים את האתר */ }
})();

/* טאבלט לאורך: העמוד מותאם לרוחב המסך במקום להיחתך בצד (18.12.26). הקוד ב-tablet-fit.js. ראשון, לפני שהעמוד מצויר. */
(function () {
  try {
    if (window.top !== window.self || !((navigator.maxTouchPoints || 0) > 0)) return;
    var s = document.createElement('script');
    s.src = 'https://hen-kalimian.github.io/talkwithkids-programs-shortcut/tablet-fit.js?v=2';
    (document.head || document.documentElement).appendChild(s);
  } catch (e) { /* לא שוברים את האתר */ }
})();

/* חלונית הסבר "קיצור דרך למסך הבית" שנפתחת מעל דף הקורסים באתר talkwithkids.co.il.
   נטענת כקוד מותאם בוויקס. פועלת רק בדף /account/programs כשיש בכתובת shortcut=1 (הלחצן בשיעורים מוביל אליו).
   בנוסף מחליפה את האייקון והשם של הקיצור ללוגו של חן ול"התוכניות שלי", כדי שהקיצור יהיה של האתר ולא של דף ההסבר. */
(function () {
  try {
    if (window.top !== window.self) return;
    if (!/\/account\/programs/.test(location.pathname)) return;
    if (!/[?&]shortcut=1(&|$)/.test(location.search)) return;
    var BASE = 'https://hen-kalimian.github.io/talkwithkids-programs-shortcut/';
    var head = document.head || document.getElementsByTagName('head')[0];

    // האייקון והשם של הקיצור שיישמר במסך הבית
    var olds = document.querySelectorAll('link[rel="apple-touch-icon"],link[rel="icon"],link[rel="shortcut icon"],link[rel="apple-touch-icon-precomposed"]');
    for (var i = 0; i < olds.length; i++) olds[i].parentNode.removeChild(olds[i]);
    function link(rel, href, sizes) { var l = document.createElement('link'); l.rel = rel; l.href = href; if (sizes) l.setAttribute('sizes', sizes); head.appendChild(l); }
    link('apple-touch-icon', BASE + 'apple-touch-icon.png?v=3', '180x180');
    link('icon', BASE + 'icon-192.png?v=3', '192x192');
    function meta(name, content) { var m = document.querySelector('meta[name="' + name + '"]'); if (!m) { m = document.createElement('meta'); m.name = name; head.appendChild(m); } m.content = content; }
    meta('apple-mobile-web-app-title', 'התוכניות שלי');
    meta('application-name', 'התוכניות שלי');
    meta('apple-mobile-web-app-capable', 'yes');
    document.title = 'התוכניות שלי';

    // כדי שהקיצור יישמר ככתובת הנקייה של הדף (בלי ?shortcut=1)
    try { history.replaceState(null, '', location.pathname + location.hash); } catch (e) {}

    // החלונית
    var wrap = document.createElement('div');
    wrap.setAttribute('dir', 'rtl');
    wrap.style.cssText = 'position:fixed;left:0;top:0;right:0;bottom:0;z-index:2147483000;background:rgba(30,42,49,.55);display:flex;align-items:center;justify-content:center;padding:14px;box-sizing:border-box;font-family:Rubik,Arial,sans-serif;';
    var card = document.createElement('div');
    card.style.cssText = 'background:#fff;border-radius:22px;width:100%;max-width:480px;max-height:92vh;overflow:auto;box-shadow:0 14px 40px rgba(0,0,0,.28);padding:10px 10px 14px;box-sizing:border-box;position:relative;';
    var x = document.createElement('button');
    x.type = 'button'; x.setAttribute('aria-label', 'סגירה'); x.textContent = '×';
    x.style.cssText = 'position:absolute;left:10px;top:6px;width:36px;height:36px;border:none;background:#fff0f4;color:#d62d5b;border-radius:50%;font-size:24px;line-height:34px;cursor:pointer;z-index:2;';
    var fr = document.createElement('iframe');
    fr.src = BASE + '?embed=1';
    fr.title = 'הוספת קיצור דרך למסך הבית';
    fr.style.cssText = 'width:100%;height:370px;border:0;display:block;background:#fff;';
    var ok = document.createElement('button');
    ok.type = 'button'; ok.textContent = 'סגירה';
    ok.style.cssText = 'display:block;margin:6px auto 0;border:none;border-radius:99px;background:#f23e6d;color:#fff;font-weight:700;font-size:17px;padding:12px 44px;cursor:pointer;font-family:inherit;';
    window.addEventListener('message', function (ev) {
      try { if (ev.data && ev.data.twkShortcutH && ev.source === fr.contentWindow) fr.style.height = Math.min(Math.max(ev.data.twkShortcutH, 120), 560) + 'px'; } catch (e) {}
    });
    function close() { if (wrap.parentNode) wrap.parentNode.removeChild(wrap); }
    x.onclick = close; ok.onclick = close;
    wrap.onclick = function (e) { if (e.target === wrap) close(); };
    card.appendChild(x); card.appendChild(fr); card.appendChild(ok); wrap.appendChild(card);
    function mount() { document.body.appendChild(wrap); }
    if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);
  } catch (e) { /* לא שוברים את האתר */ }
})();

/* הודעת "יש לחכות מספר שניות לטעינת הסרטון" בדפי השיעורים החינמיים ובדף ההקלטה (16.12.26).
   מוצגת על מקום הסרטון רק אם אחרי 2 שניות הנגן עוד לא עלה, או אם אחרי לחיצה על נגן הסרטון לא רץ תוך 2 שניות.
   נעלמת ברגע שהנגן מוכן או שהסרטון רץ. לא חוסמת לחיצות. */
(function () {
  try {
    if (window.top !== window.self) return;
    var PAGES = {
      '/free-tutorial1': 'comp-mciyylcj',
      '/free-tutorial2': 'comp-mciyrqd2',
      '/free-tutorial3': 'comp-mciykk12',
      '/free-tutorial4': 'comp-mciyfkom',
      '/recording': 'comp-lrt3oxvr'
    };
    var id = PAGES[location.pathname.replace(/\/+$/, '')];
    if (!id) return;
    var V = 'https://i.vimeocdn.com/video/', COVERS = {
      'comp-mciyylcj': '2031852338-f995015dcc64155385ffeefe7d56c232f635dfc03f6fe0df3505caa97ec045d4',
      'comp-mciyrqd2': '2031850676-db941fbdcf33a40501b16a7d40a40da5601e89d7288806eb335409097a24ab0f',
      'comp-mciykk12': '2031851932-ad02c1f4c9b99004e4da66e23d437b40c31167e6514d793455211cf4db56280e',
      'comp-mciyfkom': '2031851598-2d2e268cd5b60a254f685567f40cf51c1b55fdca43e77570d6edd5e38a4237f0',
      'comp-lrt3oxvr': '2126883966-7b3306181885b3d2e39367af99fa62bea3569b0bf36b3582806adf60c118d0ce'
    }, cover = null;
    var path = location.pathname, DELAY = 2000, t0 = Date.now();
    var loading = true, waitSince = 0, frame = null, box = null, timer = 0;

    function make() {
      box = document.createElement('div');
      box.id = 'twk-video-wait';
      box.setAttribute('dir', 'rtl');
      box.setAttribute('role', 'status');
      box.style.cssText = 'position:absolute;z-index:6;pointer-events:none;display:none;align-items:flex-start;justify-content:center;box-sizing:border-box;';
      var p = document.createElement('div');
      p.textContent = 'יש לחכות מספר שניות לטעינת הסרטון';
      p.style.cssText = 'background:rgba(255,240,245,.94);border:2px solid #FBC5D6;border-radius:18px;color:#B8236B;font:700 17px/1.35 Rubik,"Open Sans",Arial,sans-serif;text-align:center;padding:12px 18px;max-width:86%;box-shadow:0 6px 18px rgba(184,35,107,.12);';
      box.appendChild(p);
      document.body.appendChild(box);
      if (cover && cover.parentNode) cover.parentNode.removeChild(cover);
      cover = document.createElement('div');
      cover.id = 'twk-video-cover';
      cover.setAttribute('aria-hidden', 'true');
      cover.style.cssText = 'position:absolute;z-index:5;pointer-events:none;display:none;align-items:center;justify-content:center;background:#FDE1EA center/contain no-repeat url(' + V + COVERS[id] + '-d_640);';
      cover.innerHTML = '<div style="width:64px;height:64px;border-radius:50%;background:rgba(239,64,110,.88);display:flex;align-items:center;justify-content:center"><div style="border-style:solid;border-width:13px 0 13px 21px;border-color:transparent transparent transparent #fff;margin-left:6px"></div></div>';
      document.body.appendChild(cover);
    }
    function place() {
      var e = document.getElementById(id), r = e && e.getBoundingClientRect(), s = box.style;
      var c = cover.style, sized = r && r.width > 100 && r.height > 100;
      if (loading && sized) {
        c.left = (r.left + window.pageXOffset) + 'px'; c.top = (r.top + window.pageYOffset) + 'px';
        c.width = r.width + 'px'; c.height = r.height + 'px'; c.display = 'flex';
      } else c.display = 'none';
      if (sized) {
        s.position = 'absolute';
        s.left = (r.left + window.pageXOffset) + 'px';
        s.top = (r.top + window.pageYOffset + r.height * (loading ? (r.height > r.width ? .7 : .72) : .06)) + 'px';
        s.width = r.width + 'px';
      } else {
        s.position = 'fixed'; s.left = '0px'; s.width = '100%'; s.top = '48%';
      }
    }
    function tick() {
      if (location.pathname !== path) { stopAll(); return; }
      if (!document.body) return;
      if (!box || !box.isConnected) make();
      var now = Date.now();
      if (loading && now - t0 > 60000) loading = false;
      if (waitSince && now - waitSince > 60000) waitSince = 0;
      var show = loading ? now - t0 >= DELAY : (waitSince && now - waitSince >= DELAY);
      place();
      box.style.display = show ? 'flex' : 'none';
    }
    function stopAll() { clearInterval(timer); [box, cover].forEach(function (x) { if (x && x.parentNode) x.parentNode.removeChild(x); }); }
    function mine(f) {
      var e = document.getElementById(id);
      return f && f.tagName === 'IFRAME' && /player\.vimeo\.com/.test(f.src || '') && e && e.contains(f);
    }
    function listen(f) {
      ['play', 'playing', 'timeupdate', 'pause', 'ended', 'bufferstart', 'bufferend'].forEach(function (ev) {
        f.contentWindow.postMessage(JSON.stringify({ method: 'addEventListener', value: ev }), 'https://player.vimeo.com');
      });
    }
    function ready(f) { frame = f; loading = false; listen(f); }
    document.addEventListener('load', function (ev) { if (mine(ev.target)) ready(ev.target); }, true);
    window.addEventListener('message', function (ev) {
      if (ev.origin !== 'https://player.vimeo.com') return;
      var d = ev.data;
      try { if (typeof d === 'string') d = JSON.parse(d); } catch (e) { return; }
      if (!d || !d.event) return;
      var e = document.getElementById(id), f = e && e.querySelector('iframe');
      if (!f || ev.source !== f.contentWindow) return;
      if (d.event === 'ready') { ready(f); return; }
      loading = false;
      if (d.event === 'play' || d.event === 'bufferstart') { if (!waitSince) waitSince = Date.now(); }
      else if (/^(playing|timeupdate|pause|ended|bufferend)$/.test(d.event)) waitSince = 0;
    });
    timer = setInterval(tick, 200);
  } catch (e) { /* לא שוברים את האתר */ }
})();

/* ציר זמן לפי נושאים מתחת לסרטוני השיעורים באזור המשתתפות (16.12.26). הקוד ב-timeline.js, הנתונים ב-timelines.json. */
(function () {
  try {
    if (window.top !== window.self) return;
    var loaded = false, t = setInterval(function () {
      if (loaded || !/\/participant-page\//.test(location.pathname)) return;
      loaded = true; clearInterval(t);
      var s = document.createElement('script');
      s.src = 'https://hen-kalimian.github.io/talkwithkids-programs-shortcut/timeline.js?v=6';
      s.async = true; document.head.appendChild(s);
      var c = document.createElement('script'); c.src = 'https://hen-kalimian.github.io/talkwithkids-programs-shortcut/course-style.js?v=2'; c.async = true; document.head.appendChild(c);
    }, 1000);
  } catch (e) { /* לא שוברים את האתר */ }
})();

/* כפתור המשחקים בדף /kids וטיימר עד מוצאי שבת בדפי הנחיתה (17.12.26). הקוד ב-landing-extras.js. */
(function () {
  try {
    if (window.top !== window.self) return;
    var t = setInterval(function () {
      if (!/^\/(kids|book|course|teach|8|toddler|mom)\/?$/.test(location.pathname)) return;
      clearInterval(t);
      var s = document.createElement('script');
      s.src = 'https://hen-kalimian.github.io/talkwithkids-programs-shortcut/landing-extras.js?v=6';
      s.async = true; document.head.appendChild(s);
    }, 500);
  } catch (e) { /* לא שוברים את האתר */ }
})();

/* סדר הקורסים 1-4 בדף התוכניות שלי: כלל עיצוב קבוע (19.12.26). המקור: programs-order.js. */
(function () {
  try {
    if (window.top !== window.self) return;
/* סדר הקורסים של ההכשרה בדף "התוכניות שלי" (חן, 17.12.26): 1 מקצועית, 2 עסקית, 3 בונוסים, 4 המשחקים.
   19.12.26 (חן: "זה מתחלף בלי סוף"): קוד שרץ נאבק מול ויקס (וקוד נוסף בהגדרות האתר שמסדר לפי שם) ויצר לולאה. עכשיו כלל עיצוב קבוע (stylesheet עם !important), ורק דגל אחד על html (twk-train) שנדלק פעם אחת כשמזוהה קורס הכשרה ולא נכבה, כך שהסדר לא תלוי ברגע שבו ויקס בונה מחדש את הרשימה. מי שאין לה הכשרה לא מושפעת. */
(function () {
  if (document.getElementById('twk-order-css')) return;
  var st = document.createElement('style'); st.id = 'twk-order-css';
  st.textContent = 'html.twk-train ul[data-hook="challenge-list"] > li{order:0!important}\nhtml.twk-train ul[data-hook="challenge-list"] > li:has(a[href*="/participant-page/6a5b458b"]){order:-9!important}\nhtml.twk-train ul[data-hook="challenge-list"] > li a[href*="/participant-page/6a5b458b"]::before{content:"1";display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:50%;background:#fff;color:#EF406E;font:800 16px Rubik,Arial,sans-serif;margin-inline-end:8px;box-shadow:0 0 0 2px #FBC5D6;vertical-align:middle}\nhtml.twk-train ul[data-hook="challenge-list"] > li:has(a[href*="/participant-page/c34e27f0"]){order:-8!important}\nhtml.twk-train ul[data-hook="challenge-list"] > li a[href*="/participant-page/c34e27f0"]::before{content:"2";display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:50%;background:#fff;color:#EF406E;font:800 16px Rubik,Arial,sans-serif;margin-inline-end:8px;box-shadow:0 0 0 2px #FBC5D6;vertical-align:middle}\nhtml.twk-train ul[data-hook="challenge-list"] > li:has(a[href*="/participant-page/7b1cb202"]){order:-7!important}\nhtml.twk-train ul[data-hook="challenge-list"] > li a[href*="/participant-page/7b1cb202"]::before{content:"3";display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:50%;background:#fff;color:#EF406E;font:800 16px Rubik,Arial,sans-serif;margin-inline-end:8px;box-shadow:0 0 0 2px #FBC5D6;vertical-align:middle}\nhtml.twk-train ul[data-hook="challenge-list"] > li:has(a[href*="/participant-page/b0f07b62"]){order:-6!important}\nhtml.twk-train ul[data-hook="challenge-list"] > li a[href*="/participant-page/b0f07b62"]::before{content:"4";display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:50%;background:#fff;color:#EF406E;font:800 16px Rubik,Arial,sans-serif;margin-inline-end:8px;box-shadow:0 0 0 2px #FBC5D6;vertical-align:middle}';
  (document.head || document.documentElement).appendChild(st);
  var Q = 'a[href*="/participant-page/6a5b458b"],a[href*="/participant-page/c34e27f0"],a[href*="/participant-page/7b1cb202"]';
  function flag() {
    if (!/\/account\/programs/.test(location.pathname)) return false;
    if (document.querySelector(Q)) { document.documentElement.classList.add('twk-train'); return true; }
    return false;
  }
  twkWhen(/\/account\/programs/, function () { /* 29.12.26: רק בעמוד התוכניות, לא בכל האתר */
    if (flag()) return;
    var mo = new MutationObserver(function () { if (flag()) mo.disconnect(); });
    mo.observe(document.documentElement, { childList: true, subtree: true });
  });
})();
  } catch (e) { /* לא שוברים את האתר */ }
})();

/* סדר תוכניות הילדים בדף התוכניות שלי (חן, 21.12.26; 29.12.26: קודם אפליקציית המשחקים לילדים): 1 מספרים בקלות, 2 הכנה לכיתה א' (כל השיעורים פתוחים, ואם אין אותה: הכנה - אותיות, מודעות פונולוגית והעשרת שפה), 3 קוראים בקלות (תכנית מואצת לילדי בי"ס, ואם אין אותה: קוראים בקלות 5-8). כלל עיצוב קבוע, באותה שיטה כמו סדר ההכשרה, והוא אחרי ההכשרה אם יש. */
(function () {
  try {
    if (window.top !== window.self) return;
    if (document.getElementById('twk-kids-order-css')) return;
    var st = document.createElement('style'); st.id = 'twk-kids-order-css';
    st.textContent = 'html.twk-kids ul[data-hook="challenge-list"] > li{order:0!important}\nhtml.twk-kids ul[data-hook="challenge-list"] > li:has(a[href*="/participant-page/2f3c9b67"]){order:-6!important}\nhtml.twk-kids ul[data-hook="challenge-list"] > li:has(a[href*="/participant-page/251a0f21"]){order:-5!important}\nhtml.twk-kids ul[data-hook="challenge-list"] > li:has(a[href*="/participant-page/09f9f6fb"]){order:-4!important}\nhtml.twk-kids ul[data-hook="challenge-list"] > li:has(a[href*="/participant-page/5f4cea94"]){order:-3!important}\nhtml.twk-kids ul[data-hook="challenge-list"] > li:has(a[href*="/participant-page/81f47bac"]){order:-2!important}\nhtml.twk-kids ul[data-hook="challenge-list"] > li:has(a[href*="/participant-page/24c1bd44"]){order:-1!important}';
    (document.head || document.documentElement).appendChild(st);
    var Q = 'a[href*="/participant-page/2f3c9b67"],a[href*="/participant-page/251a0f21"],a[href*="/participant-page/09f9f6fb"],a[href*="/participant-page/5f4cea94"],a[href*="/participant-page/81f47bac"],a[href*="/participant-page/24c1bd44"]';
    function flag() {
      if (!/\/account\/programs/.test(location.pathname)) return false;
      if (document.querySelector(Q)) { document.documentElement.classList.add('twk-kids'); return true; }
      return false;
    }
    twkWhen(/\/account\/programs/, function () { /* 29.12.26: רק בעמוד התוכניות, לא בכל האתר */
      if (flag()) return;
      var mo = new MutationObserver(function () { if (flag()) mo.disconnect(); });
      mo.observe(document.documentElement, { childList: true, subtree: true });
    });
  } catch (e) { /* לא שוברים את האתר */ }
})();

/* מסך מלא של המשחקים בתוך אותו עמוד, בלי לשונית חדשה (18.12.26). הקוד ב-fs-overlay.js. בכל דפי האתר. */
(function () {
  try {
    if (window.top !== window.self) return;
    var s = document.createElement('script');
    s.src = 'https://hen-kalimian.github.io/talkwithkids-programs-shortcut/fs-overlay.js?v=9';
    s.async = true; (document.head || document.documentElement).appendChild(s);
    /* משחקים רחוקים ישנים ומתעוררים כשמתקרבים אליהם (18.12.26). הקוד ב-lazy-games.js. */
    var z = document.createElement('script');
    z.src = 'https://hen-kalimian.github.io/talkwithkids-programs-shortcut/lazy-games.js?v=3';
    z.async = true; (document.head || document.documentElement).appendChild(z);
  } catch (e) { /* לא שוברים את האתר */ }
})();

/* רשימת סימני הניקוד בתוך "קוראים בקלות" בקורס המשחקים (17.12.26). הקוד ב-niqqud-groups.js. */
(function () {
  try {
    if (window.top !== window.self) return;
    var t = setInterval(function () {
      if (!/\/(participant-page|challenge-page)\/b0f07b62/.test(location.pathname)) return;
      clearInterval(t);
      var s = document.createElement('script');
      s.src = 'https://hen-kalimian.github.io/talkwithkids-programs-shortcut/niqqud-groups.js?v=3';
      s.async = true; document.head.appendChild(s);
    }, 800);
  } catch (e) { /* לא שוברים את האתר */ }
})();

/* העוזרת האישית של חן: כפתור צף בקורסי ההכשרה (17.12.26). הקוד ב-assistant.js. */
(function () {
  try {
    if (window.top !== window.self) return;
    var t = setInterval(function () {
      if (!/\/participant-page\/|\/welcome-1\/?$/.test(location.pathname)) return;
      clearInterval(t);
      var s = document.createElement('script');
      s.src = 'https://hen-kalimian.github.io/talkwithkids-programs-shortcut/assistant.js?v=32';
      s.async = true; document.head.appendChild(s);
    }, 900);
  } catch (e) { /* לא שוברים את האתר */ }
})();

/* כפתור מסך מלא לכל התוכנית (21.12.26). הקוד ב-program-fs.js. */
(function () {
  try {
    if (window.top !== window.self) return;
    twkWhen(/\/(participant-page|challenge-page)\//, function () { /* 29.12.26: נטען רק בעמודים שצריכים אותו */
      var s = document.createElement('script');
      s.src = 'https://hen-kalimian.github.io/talkwithkids-programs-shortcut/program-fs.js?v=2';
      s.async = true; (document.head || document.documentElement).appendChild(s);
    });
  } catch (e) { /* לא שוברים את האתר */ }
})();

/* גובה אוטומטי להטמעת דף ההתנסות ב-/letters1 (חן, 24.12.26). הקוד ב-hub-height.js. */
(function () {
  try {
    if (window.top !== window.self) return;
    var s = document.createElement('script');
    s.src = 'https://hen-kalimian.github.io/talkwithkids-programs-shortcut/hub-height.js?v=6';
    s.async = true; (document.head || document.documentElement).appendChild(s);
  } catch (e) { /* לא שוברים את האתר */ }
})();

/* נגישות: ניגודיות צבעים, תיאורי תמונות ושמות שדות (חן אישרה, 24.12.26). הקוד ב-a11y.js. ביטול: להסיר את הקטע הזה. */
(function () {
  try {
    if (window.top !== window.self) return;
    var s = document.createElement('script');
    s.src = 'https://hen-kalimian.github.io/talkwithkids-programs-shortcut/a11y.js?v=1';
    s.async = true; (document.head || document.documentElement).appendChild(s);
  } catch (e) { /* לא שוברים את האתר */ }
})();

/* מד הרגשות בדף "מיומנויות חברתיות" (חן, 28.12.26). הקוד ב-socialskills.js. */
(function () {
  try {
    if (window.top !== window.self) return;
    var t = setInterval(function () {
      if (!/^\/socialskills\/?$/.test(location.pathname)) return;
      clearInterval(t);
      var s = document.createElement('script');
      s.src = 'https://hen-kalimian.github.io/talkwithkids-programs-shortcut/socialskills.js?v=2';
      s.async = true; document.head.appendChild(s);
    }, 600);
  } catch (e) { /* לא שוברים את האתר */ }
})();

/* כפתור להורדת אפליקציית המשחקים בשיעורים שיש בהם משחקים (חן, 29.12.26). הקוד ב-app-button.js. ביטול: להסיר את הקטע הזה. */
(function () {
  try {
    if (window.top !== window.self) return;
    twkWhen(/\/participant-page\/|\/account\/programs/, function () { /* 29.12.26: נטען רק בעמודים שצריכים אותו */
      var s = document.createElement('script');
      s.src = 'https://hen-kalimian.github.io/talkwithkids-programs-shortcut/app-button.js?v=8';
      s.async = true; (document.head || document.documentElement).appendChild(s);
    });
  } catch (e) { /* לא שוברים את האתר */ }
})();

/* עיצוב עמוד החנות וכרטיסי "בקרוב" (חן, 29.12.26). הקוד וההסבר ב-shop-cards.js. ביטול: להסיר את הקטע הזה. */
(function () {
  try {
    if (window.top !== window.self) return;
    var t = setInterval(function () {
      if (!/^\/(myshop|shop)\/?$/.test(location.pathname)) return;
      clearInterval(t);
      if (window.__twkShopBoot) return; /* נכנסו ישר לחנות: הקטע "מהירות" בהגדרות האתר כבר טען הכול */
      /* מסתירים את העיצוב הישן לרגע הטעינה; אם הקובץ לא הגיע תוך 3 שניות הוא חוזר */
      var h = document.createElement('style'); h.id = 'twk-shop-hide'; h.textContent = '#comp-lvt4c2it{opacity:0}'; document.head.appendChild(h); setTimeout(function () { h.remove(); }, 3000);
      /* שתי התמונות הראשונות מתחילות לרדת יחד עם הקוד, כדי שהעמוד לא יואט */
      ['booklets', 'book'].forEach(function (n) { var p = document.createElement('link'), u = 'https://hen-kalimian.github.io/talkwithkids-programs-shortcut/shop/v3-' + n; p.rel = 'preload'; p.as = 'image'; p.setAttribute('imagesizes', '(max-width:700px) 150px, 360px'); p.setAttribute('imagesrcset', u + '-480.webp 480w, ' + u + '-800.webp 800w'); p.setAttribute('fetchpriority', 'high'); document.head.appendChild(p); });
      var s = document.createElement('script');
      s.src = 'https://hen-kalimian.github.io/talkwithkids-programs-shortcut/shop-cards.js?v=6';
      s.async = true; document.head.appendChild(s);
    }, 50);
  } catch (e) { /* לא שוברים את האתר */ }
})();

/* דף חוות הדעת עם דפדוף בביקורות מגוגל (חן, 29.12.26). הקוד וההסבר ב-reviews.js. ביטול: להסיר את הקטע הזה. */
(function () {
  try {
    if (window.top !== window.self) return;
    twkWhen(/^\/%D7%97%D7%95%D7%95%D7%AA-%D7%93%D7%A2%D7%AA\/?$/i, function () {
      /* מסתירים את העיצוב הישן לרגע הטעינה; אם הקובץ לא הגיע תוך 3 שניות הוא חוזר */
      var h = document.createElement('style'); h.id = 'twk-rev-hide'; h.textContent = '#comp-lvt4c2ix{opacity:0}'; document.head.appendChild(h); setTimeout(function () { h.remove(); }, 3000);
      var s = document.createElement('script');
      s.src = 'https://hen-kalimian.github.io/talkwithkids-programs-shortcut/reviews.js?v=2';
      s.async = true; document.head.appendChild(s);
    });
  } catch (e) { /* לא שוברים את האתר */ }
})();

/* חן, 29.12.26: "אפשר להקטין את הרווח?" בדף "התוכניות שלי", בין ההודעה לבין "פעילים / הושלם". ההודעה מעל הרשימה כדי שלא תוסתר. */
(function () {
  try {
    if (window.top !== window.self || document.getElementById('twk-gap-css')) return;
    var st = document.createElement('style'); st.id = 'twk-gap-css';
    st.textContent = '.comp-lctdicc8{position:relative!important;z-index:2!important}\n@media (max-width:750px){#TPAMultiSection_lc4gg19f{margin-top:12px!important}}\n@media (min-width:751px){#TPAMultiSection_lc4gg19f{margin-top:-20px!important}}';
    (document.head || document.documentElement).appendChild(st);
  } catch (e) { /* לא שוברים את האתר */ }
})();

/* דף הקשר ועדכון הפרטים (חן, 29.12.26): הקישורים המלאים נמצאים רק בתוך השלב בבונוסים, שפתוח למשתתפות.
   מדף הקיצורים מגיעים לשלב עם ?open=list או ?open=update, והדף המבוקש נפתח לבד. אין כאן מפתח ואין פרטים. */
(function () {
  try {
    if (window.top !== window.self) return;
    var ST = '/step/bc2eba96', K = 'twk-open', m = /[?&]open=(list|update)\b/.exec(location.search);
    if (m && location.pathname.indexOf(ST) > 0) sessionStorage.setItem(K, m[1] + '|' + Date.now());
    var v = (sessionStorage.getItem(K) || '').split('|'); if (!v[0] || Date.now() - v[1] > 6e5) return;
    var t = setInterval(function () {
      if (Date.now() - v[1] > 6e5) return clearInterval(t);
      if (location.pathname.indexOf(ST) < 0) return;
      var a = [].filter.call(document.querySelectorAll('a[href*="/training-directory/"]'), function (x) { return /\/update\//.test(x.href) === (v[0] === 'update'); })[0];
      if (a) { clearInterval(t); sessionStorage.removeItem(K); location.replace(a.href); }
    }, 400);
  } catch (e) { /* לא שוברים את האתר */ }
})();

/* תיאור לגוגל לדף מועדון האימהות, שלא היה לו תיאור (חן, 29.12.26: "שפר כל מה שאפשר שיעזור ל-seo"). אם יוגדר תיאור בוויקס, הוא קודם וזה לא נוסף. */
(function () {
  try {
    if (window.top !== window.self || !/^\/mom\/?$/.test(location.pathname) || document.querySelector('meta[name="description"]')) return;
    var m = document.createElement('meta'); m.name = 'description';
    m.content = 'מועדון האימהות של חן קלימיאן, קלינאית תקשורת ואמא לארבעה: הדרכה שבועית בוואטסאפ, הרצאות וקורסים דיגיטליים ופעילויות להדפסה, לאימהות שרוצות בית רגוע.';
    document.head.appendChild(m);
  } catch (e) { /* לא שוברים את האתר */ }
})();

/* פס "חזרה לקיצורים" למי שהגיעה מדפי הקיצורים (חן, 30.12.26). הקוד ב-hub-back.js, נטען רק כשצריך. */
(function () {
  try {
    if (window.top !== window.self) return;
    var on = /[?&]hub=(0|1|mom)(&|$)/.test(location.search); try { on = on || sessionStorage.getItem('twk-hub'); } catch (e) { }
    if (!on) return;
    var s = document.createElement('script'); s.src = 'https://hen-kalimian.github.io/talkwithkids-programs-shortcut/hub-back.js?v=3'; document.head.appendChild(s);
  } catch (e) { /* לא שוברים את האתר */ }
})();

/* הסיפורים החברתיים של חן בדף הסיפורים להורדה, במקום הקבצים הישנים (חן, 31.12.26). ההתאמה בין הקבצים ב-stories-swap.js. ביטול: להסיר את הקטע הזה. */
(function () {
  try {
    if (window.top !== window.self) return;
    twkWhen(/^\/(%D7%A1%D7%9E%D7%9C%D7%99%D7%9D|סמלים)\/?$/i, function () {
      var s = document.createElement('script'); s.src = 'https://hen-kalimian.github.io/talkwithkids-programs-shortcut/stories-swap.js?v=16'; s.async = true; document.head.appendChild(s);
    });
  } catch (e) { /* לא שוברים את האתר */ }
})();

/* סרגל חיפוש בכל הקבצים להורדה, לפי כותרת ותוכן, בכל התיקיות יחד (חן, 31.12.26). הקוד ב-downloads-search.js, הרשימה ב-downloads-index.json. ביטול: להסיר את הקטע הזה. */
(function () {
  try {
    if (window.top !== window.self) return;
    twkWhen(/^\/(download|recipes|booklets|steeringtabs|symbolical|socialskills|communicationboards|parents|profile\/[^\/]+\/print|%D7%A1%D7%9E%D7%9C%D7%99%D7%9D|סמלים|%D7%A1%D7%99%D7%A4%D7%95%D7%A8%D7%99%D7%9D-%D7%97%D7%91%D7%A8%D7%AA%D7%99%D7%99%D7%9D|סיפורים-חברתיים)\/?$/i, function () {
      var s = document.createElement('script'); s.src = 'https://hen-kalimian.github.io/talkwithkids-programs-shortcut/downloads-search.js?v=1'; s.async = true; document.head.appendChild(s);
    });
  } catch (e) { /* לא שוברים את האתר */ }
})();

/* עמודי ההורדות כתיקיות של קבצים (חן, 31.12.26): הקוד ב-downloads.js, סביב סרגל החיפוש. העמודים המקוריים רק מוסתרים, ואם הרשימה לא נטענת הם חוזרים אחרי 5 שניות. ביטול: להסיר את הקטע הזה. */
(function () {
  try {
    if (window.top !== window.self) return;
    twkWhen(/^\/(download|recipes|booklets|steeringtabs|symbolical|socialskills|communicationboards|parents|profile\/[^\/]+\/print|%D7%A1%D7%9E%D7%9C%D7%99%D7%9D|סמלים|%D7%A1%D7%99%D7%A4%D7%95%D7%A8%D7%99%D7%9D-%D7%97%D7%91%D7%A8%D7%AA%D7%99%D7%99%D7%9D|סיפורים-חברתיים)\/?$/i, function () {
      var h = document.documentElement, c = document.createElement('style'); c.textContent = 'html[data-twkfw] main #SITE_PAGES,html[data-twkfw="p"] #SOSP_CONTAINER_CUSTOM_ID{visibility:hidden}'; document.head.appendChild(c);
      h.setAttribute('data-twkfw', /\/print\/?$/.test(location.pathname) ? 'p' : '1'); setTimeout(function () { h.removeAttribute('data-twkfw'); }, 5000);
      var s = document.createElement('script'); s.src = 'https://hen-kalimian.github.io/talkwithkids-programs-shortcut/downloads.js?v=5'; s.async = true; document.head.appendChild(s);
    });
  } catch (e) { /* לא שוברים את האתר */ }
})();

/* דף הבית המחודש (חן אישרה 31.12.26). הקוד ב-home.js. בכניסה ישירה הוא נטען מהקוד המותאם "Home Redesign" בראש הדף; כאן רק למעבר לדף הבית מדף אחר. ביטול: לכבות שם ולהסיר את הקטע הזה. */
(function () {
  try {
    if (window.top !== window.self) return;
    twkWhen(/^\/$/, function () {
      if (window.__twkHome || document.querySelector('script[src*="/home.js"]')) return;
      var s = document.createElement('script');
      s.src = 'https://hen-kalimian.github.io/talkwithkids-programs-shortcut/home.js?v=1';
      s.async = true; document.head.appendChild(s);
    });
  } catch (e) { /* לא שוברים את האתר */ }
})();

/* קישורים ישנים שלא נפתחו (בדיקת כל הלחצנים, 31.12.26): דפי הקטגוריות הישנים הובילו לאתר ישן שנסגר, ובתקנון הכתובת של מדיניות הפרטיות נכתבה עם סוגריים. */
(function () {
  try {
    if (window.top !== window.self) return;
    twkWhen(/^\/(categories\/|termsofuse|sadna)/, function () {
      var M = { 'התפתחות-שפה': 'language', "הכנה-לכיתה-א'": 'firstgradeblog', 'אוטיזם': 'autism-blog', 'תקשורת-תומכת': '/post/alternativecommunication', 'גמגום': 'stuttering', 'דו-לשוניות': 'bilingual', 'הקראת-סיפורים': 'books' };
      function fix() {
        document.querySelectorAll('a[href*="tamikatash.wixsite.com"],a[href*="privacy-policy)"],a[href*="/courses-1/payment/"]').forEach(function (a) {
          var h = decodeURIComponent(a.getAttribute('href'));
          if (h.indexOf('/courses-1/payment/') >= 0) { a.href = '/product-page/tthtouchchat'; return; } /* "הדיל הנמכר ביותר" בדף הסדנאות: עמוד התשלום הישן מוביל לחנות הכללית */
          if (h.indexOf('privacy-policy)') > 0) { a.href = '/privacy-policy'; return; }
          var k = M[h.split('/categories/')[1]];
          a.href = k ? (k[0] === '/' ? k : '/bloging/categories/' + k) : '/bloging'; a.target = '_self';
        });
      }
      fix(); setInterval(fix, 700);
    });
  } catch (e) { /* לא שוברים את האתר */ }
  /* 31.12.26: לחצני "להרשמה" / "לתיאום שיחת ייעוץ" בתוך הדף מביאים תמיד לטופס (העוגן של ויקס לא זז בנייד או קפץ לראש הדף) */
  try {
    twkWhen(/^\/(call|read|emotional|numbers)\/?$/, function () {
      if (window.__twkToForm) return; window.__twkToForm = 1;
      function form() {
        return [].filter.call(document.querySelectorAll('form'), function (f) { return f.getBoundingClientRect().height > 60 && f.querySelector('input'); })[0];
      }
      document.addEventListener('click', function (e) {
        if (!/^\/(call|read|emotional|numbers)\/?$/.test(location.pathname)) return;
        var a = e.target.closest && e.target.closest('a[data-anchor]');
        if (!a || a.closest('header,footer,nav,#SITE_HEADER,#SITE_FOOTER')) return;
        var f = form(); if (!f) return;
        e.preventDefault(); e.stopImmediatePropagation();
        var calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
        function go(b) { window.scrollTo({ top: Math.max(0, f.getBoundingClientRect().top + scrollY - Math.max(90, (innerHeight - f.offsetHeight) / 3)), behavior: b }); }
        go(calm ? 'auto' : 'smooth');
        var mine = true; ['touchstart', 'wheel', 'keydown'].forEach(function (n) { addEventListener(n, function () { mine = false; }, { once: true, passive: true }); });
        [1300, 2100, 3000].forEach(function (ms) { setTimeout(function () { var t = f.getBoundingClientRect().top; if (mine && (t < 40 || t > innerHeight * 0.5)) go('auto'); }, ms); }); /* תמונות שנטענות בדרך מזיזות את הטופס; לא מזיזים אם היא כבר גוללת בעצמה */
        if (!e.detail) { var i = f.querySelector('input'); if (i) i.focus({ preventScroll: true }); } /* הפעלה ממקלדת */
      }, true);
    });
  } catch (e) { /* לא שוברים את האתר */ }
  /* 31.12.26: /numbers בנייד: מרווח שלילי של 110px גרם לתמונת ההמלצה לכסות את לחצן ההרשמה */
  try {
    twkWhen(/^\/numbers\/?$/, function () {
      if (document.getElementById('twk-numbers-form')) return;
      var st = document.createElement('style'); st.id = 'twk-numbers-form';
      st.textContent = '@media(max-width:750px){#comp-lrwez5uv1>[data-testid=inline-content]>[data-testid=mesh-container-content]{margin-bottom:0!important}}';
      document.head.appendChild(st);
    });
  } catch (e) { /* לא שוברים את האתר */ }
  /* 31.12.26: /read במחשב ובטאבלט: תיבה שקופה וריקה ישבה מעל טופס ההרשמה וחסמה הקלדה ולחיצה */
  try {
    twkWhen(/^\/read\/?$/, function () {
      if (document.getElementById('twk-read-form')) return;
      var st = document.createElement('style'); st.id = 'twk-read-form';
      st.textContent = '#comp-mbxdg7mh,#comp-mbxdg7mh *{pointer-events:none!important}#comp-mbxdg7qh{position:relative;z-index:1}';
      document.head.appendChild(st);
    });
  } catch (e) { /* לא שוברים את האתר */ }
})();

/* בלוג: "All Posts" מוצג בעברית (31.12.26). משנה רק את הטקסט שעל המסך. */
twkWhen(/^\/blog/, function () {
  try {
    if (window.top !== window.self) return;
    var n = 0, t = setInterval(function () {
      if (++n > 60) clearInterval(t);
      if (!document.body || !/^\/blog/.test(location.pathname)) return;
      var w = document.createTreeWalker(document.querySelector('main') || document.body, NodeFilter.SHOW_TEXT), x;
      while ((x = w.nextNode())) if (x.data.trim() === 'All Posts') x.data = 'כל הפוסטים';
    }, 700);
  } catch (e) { /* לא שוברים את האתר */ }
});

/* צפייה בקובץ בתוך העמוד, עם "סגירה" ו"הורדה", בלי לשונית חדשה (חן, 31.12.26). הקוד ב-file-view.js. ביטול: להסיר את הקטע הזה. */
(function () {
  try {
    if (window.top !== window.self || /\/(participant-page|checkout|payment|cart-page)/.test(location.pathname)) return;
    var s = document.createElement('script'); s.src = 'https://hen-kalimian.github.io/talkwithkids-programs-shortcut/file-view.js?v=1'; s.async = true; document.head.appendChild(s);
  } catch (e) { /* לא שוברים את האתר */ }
})();

/* פחות לשוניות (חן, 31.12.26): קישור לעמוד אחר באתר נפתח באותו חלון. נשארים בלשונית חדשה: אתרים אחרים (וואטסאפ, אינסטגרם), עמודי תקנון ופרטיות (כדי שטופס שהתחילו למלא לא יימחק), תשלום, ולחיצה מתוך תוכנית או טופס. ביטול: להסיר את הקטע הזה. */
(function () {
  try {
    if (window.top !== window.self) return;
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[target=_blank][href]'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
      var u; try { u = new URL(a.href, location.href); } catch (x) { return; }
      if (!/^(www\.)?talkwithkids\.co\.il$/.test(u.hostname) || /\.[a-z0-9]{2,4}$/i.test(u.pathname) || /\/(termsofuse|privacy-policy|cancellation|accessibility|payment|checkout|cart-page|courses-1)/.test(u.pathname)) return;
      if (/\/(participant-page|checkout|payment|cart-page)/.test(location.pathname) || a.closest('form')) return;
      a.target = '_self';
    }, true);
  } catch (e) { /* לא שוברים את האתר */ }
})();

/* הבלוג: עמוד מעוצב עם חיפוש ונושאים, ובכל פוסט חזרה לבלוג, חיפוש ועוד פוסטים (חן, 31.12.26). הקוד ב-blog.js. ביטול: להסיר את הקטע הזה. */
twkWhen(/^\/(blog|bloging|post)(\/|$)/, function () {
  try {
    if (window.top !== window.self || window.__twkBl) return;
    var s = document.createElement('script'); s.src = 'https://hen-kalimian.github.io/talkwithkids-programs-shortcut/blog.js?v=1'; s.async = true; document.head.appendChild(s);
  } catch (e) { /* לא שוברים את האתר */ }
});

/* הסבר בשיעור שעוד לא נפתח בתוכניות שנפתחות בהדרגה (חן, 1.1.27). הקוד ב-program-locked.js. ביטול: להסיר את הקטע הזה. */
(function () {
  try {
    if (window.top !== window.self) return;
    twkWhen(/\/participant-page\//, function () {
      var s = document.createElement('script');
      s.src = 'https://hen-kalimian.github.io/talkwithkids-programs-shortcut/program-locked.js?v=1';
      s.async = true; (document.head || document.documentElement).appendChild(s);
    });
  } catch (e) { /* לא שוברים את האתר */ }
})();

/* חלון ההתחברות בסגנון של חן בכל המצבים (חן, 2.1.27: "גם זה לא מעוצב כמו שלי"). מאינסטגרם ומפייסבוק ויקס מציג חלון בלי כפתורי גוגל, והעיצוב הקיים
   ("עיצוב חלון התחברות - חן", קוד מותאם בוויקס) לא חל עליו, וגם לא על איפוס סיסמה. כאן הבסיס לכולם: התחברות, הרשמה, איפוס. ביטול: להסיר את הקטע הזה. */
(function () {
  try {
    if (window.top !== window.self || window.__twkLogin) return; window.__twkLogin = 1;
    var R = '[id^="SM_ROOT"]', F = 'Rubik,"Open Sans",Arial,sans-serif', c = document.createElement('style');
    c.textContent = R + '[role=dialog]{background:#FEF0F4!important}' + R + ' [id^="content_SM_ROOT"]{background:#fff!important;border-radius:26px;padding:26px 20px!important;box-sizing:border-box;box-shadow:0 6px 24px rgba(184,35,107,.1);direction:rtl}' +
      R + ' h2{font:700 30px/1.25 ' + F + '!important;color:#D14175!important;text-align:center;margin:0 0 6px!important}' +
      R + ' .twkL-su h2,' + R + ' .twkL-su h2.henL-hide{display:block!important;font-size:27px!important}' + R + ' .henL-head .t1,' + R + ' .henL-head .c{display:none!important}' + R + ' .twkL-sec{text-align:center;font:400 12px/1.4 "Open Sans",Arial,sans-serif;color:#7a5f66;margin:18px 0 0}' + R + ' div:has(>[data-testid="googlenew-small"]){display:flex!important;justify-content:center!important;gap:0!important;padding:0!important}' + R + ' div:has(>[data-testid="googlenew-small"])>button{margin:0 10px!important}' + R + ' .twkL-q{font:600 15px/1.4 "Open Sans",Arial,sans-serif;color:#3A2225;text-align:center;margin:14px 0 8px}' + R + ' .twkL-q svg{display:inline-block;width:18px;height:18px;vertical-align:-4px;margin-inline-start:2px}' + R + ' .henL-hint{margin-top:10px}' +
      R + ' div:has(>[data-testid="socialAuthMessage"]){display:flex!important;flex-direction:column}' + R + ' div:has(>[data-testid="socialAuthMessage"])>*{order:3}' + R + ' div:has(>[data-testid="socialAuthMessage"])>:first-child{order:0;margin-bottom:0!important;padding-bottom:0!important}' + R + ' div>.twkL-q{order:1!important}' + R + ' div>[data-testid="socialAuthMessage"]{order:2!important;margin:0 0 20px!important}' +
      R + ' .twkL{display:block;height:84px;width:auto;margin:0 auto 10px}' +
      R + ' [data-testid*="switchToSignUp"]:not(span),' + R + ' [data-testid="switchToLogin"],' + R + ' [data-testid="switchToEmailLogin"]{color:#B8236B!important;font-weight:700!important;text-decoration:underline!important}' +
      R + ' .wixui-text-input__label{color:#3A2225!important;font-weight:600!important;font-size:16px!important}' +
      R + ' .wixui-text-input__input{background:#FFFAFB!important;border:1.5px solid #F2A9C0!important;border-radius:14px!important;min-height:52px!important;padding:0 14px!important;box-sizing:border-box!important;font-size:17px!important;color:#3A2225!important;box-shadow:none!important}' +
      R + ' [data-testid="siteMembers.container"],' + R + ' [data-testid="siteMembers.container"] .wixui-text-input,' + R + ' .wixui-text-input>div{height:auto!important;min-height:0!important}' + R + ' .wixui-text-input__label{display:block!important;position:static!important;margin:0 0 7px!important;padding:0!important;line-height:1.35!important}' + R + ' [data-testid="siteMembers.container"]{margin-bottom:12px!important}' +
      R + ' [id^="content_SM_ROOT"] .wixui-text-input .nuFEsg .wixui-text-input__input,' + R + ' [id^="content_SM_ROOT"] .wixui-text-input div .wixui-text-input__input{border-width:1.5px!important;border-style:solid!important}' + R + ' .wixui-text-input__input[aria-invalid="true"]{border-color:#C62828!important}' + R + ' .henL-g span{font:700 17px/1.2 "Open Sans",Arial,sans-serif!important}' + R + ' .henL-hint,' + R + ' .henL-or{font-family:"Open Sans",Arial,sans-serif;font-size:15px!important}' + R + ' [role=separator]:before,' + R + ' [role=separator]:after{border-color:#FBC5D6!important}' + R + ' [data-testid="xButton"]{padding:8px!important;box-sizing:content-box!important}' +
      R + ' .wixui-text-input__input:focus{border-color:#D14175!important;box-shadow:0 0 0 4px #FDE1EA!important;outline:0!important}' +
      R + ' [data-testid^="forgotPassword"]{color:#B8236B!important;font-weight:600!important;min-height:40px}' +
      R + ' [data-testid="submit"] button,' + R + ' form button[data-testid="buttonElement"]{background:#D14175!important;border:0!important;border-radius:999px!important;min-height:52px!important;box-shadow:0 5px 14px rgba(209,65,117,.28)!important}' +
      R + ' [data-testid="submit"] button *,' + R + ' form button[data-testid="buttonElement"] *{color:#fff!important;font-weight:700!important;font-size:18px!important}' +
      R + ' [data-testid="socialAuthMessage"]{background:#EEF8F3!important;border-radius:18px!important;padding:14px!important;box-sizing:border-box;color:#3A2225!important;font-size:15px!important;line-height:1.5!important;text-align:center}' +
      R + ' [data-testid="copyLinkButton"]{display:flex!important;align-items:center;justify-content:center;width:max-content;min-height:44px;margin:10px auto 0!important;padding:0 22px!important;border-radius:999px!important;background:#fff!important;border:1.5px solid #D14175!important;color:#B8236B!important;font-weight:700!important;font-size:16px!important;text-decoration:none!important}' +
      R + ' button:focus-visible{outline:3px solid #EF406E!important;outline-offset:2px}' +
      /* טלפון: לוגו, טקסט ורווחים קטנים, כדי שכל הטופס ייראה במסך הראשון גם מתוך אינסטגרם (חן, 2.1.27) */
      '@media(max-width:600px){' + R + '[role=dialog]{padding-top:0!important}' + R + ' [id^="content_SM_ROOT"]{margin:8px auto!important;padding:12px 18px 14px!important;width:304px!important;max-width:calc(100% - 16px)!important;border-radius:20px}' + R + ' [data-testid="xButton"]{z-index:5!important;background:transparent!important}' + R + ' .twkL{height:50px;margin:0 auto 2px}' + R + ' h2,' + R + ' .twkL-su h2,' + R + ' .twkL-su h2.henL-hide{font-size:22px!important;line-height:1.25!important;margin:0 0 2px!important}' + R + ' div:has(>[data-testid="switchToSignUp"]),' + R + ' div:has(>[data-testid="switchToLogin"]){display:flex!important;flex-flow:row wrap;justify-content:center;align-items:center;gap:0 6px;margin:0!important;padding:0!important;font-size:14px!important;line-height:1.4!important}' + R + ' [data-testid="switchToSignUp"],' + R + ' [data-testid="switchToSignUpDescription"],' + R + ' [data-testid="switchToLogin"]{font-size:14px!important;line-height:1.4!important}' + R + ' .twkL-q{font-size:14px;margin:6px 0 5px}' + R + ' div>[data-testid="socialAuthMessage"]{margin:0 0 8px!important;padding:8px 10px!important;font-size:13px!important;line-height:1.35!important;border-radius:14px!important}' + R + ' [data-testid="socialAuthMessage"]>div:has(>svg){display:none!important}' + R + ' [data-testid="socialAuthMessage"] *{font-size:13px!important;line-height:1.35!important}' + R + ' [data-testid="copyLinkButton"]{min-height:36px;margin:6px auto 0!important;padding:0 18px!important;font-size:14px!important}' + R + ' .wixui-text-input__label{font-size:14px!important;margin:0 0 3px!important}' + R + ' .wixui-text-input__input{min-height:44px!important;height:44px!important;font-size:16px!important;border-radius:12px!important}' + R + ' [data-testid="siteMembers.container"]{margin-bottom:10px!important}' + R + ' [data-testid^="forgotPassword"]{min-height:32px;font-size:14px!important}' + R + ' [data-testid="submit"]{margin-top:4px!important}' + R + ' [data-testid="submit"] button,' + R + ' form button[data-testid="buttonElement"]{min-height:46px!important;height:46px!important}' + R + ' .twkL-sec{margin:8px 0 0}' + R + ' [id^="content_SM_ROOT"]>div:has([data-testid="signUp.termsOfUseLink"]){margin-top:14px!important}' + R + ' div:has(>[id^="content_SM_ROOT"]){height:100%!important;max-height:none!important;top:0!important}' + R + ' div:has(>[data-testid="siteMembers.container"]){margin-bottom:0!important}' + R + ' div:has(>[data-testid^="forgotPassword"]){padding:0!important;margin:0!important}' + R + ' [data-testid^="forgotPassword"]{padding:0!important}' + '}';
    document.head.appendChild(c);
    var LOGO = 'https://static.wixstatic.com/media/57b054_fa3c67111d3d461b8bfd1ec83d278a37~mv2.png/v1/crop/x_0,y_0,w_593,h_512/fill/w_240,h_208,al_c,q_90,enc_avif,quality_auto/logo.png';
    var GL = '<svg role="img" aria-label="גוגל" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>';
    function run() {
      [].forEach.call(document.querySelectorAll('[id^="content_SM_ROOT"]'), function (r) {
        var h = r.querySelector('h2'), mine = r.querySelector('.twkL'), other = r.querySelector('.henL-head');
        /* "הרשמה לאתר בחינם" (חן, 2.1.27): בקישור שבחלון ההתחברות ובכותרת של חלון ההרשמה */
        var FREE = 'הרשמה לאתר בחינם', l = r.querySelector('button[data-testid="switchToSignUp"]');
        [h, l].forEach(function (e) { if (e && e.textContent.trim() === 'הרשמה') e.textContent = FREE; });
        /* כותרת "להתחברות בחינם", ושורת האבטחה בקטן בתחתית (חן, 2.1.27) */
        if (h && h.textContent.trim() === 'התחברות') h.textContent = 'להתחברות בחינם';
        r.classList.toggle('twkL-su', !!h && /בחינם/.test(h.textContent));
        var sec = r.querySelector('.twkL-sec');
        if (!h) { if (sec) sec.remove(); } else { if (!sec) { sec = document.createElement('div'); sec.className = 'twkL-sec'; sec.textContent = 'החיבור מאובטח עם Wix'; } if (r.lastElementChild !== sec) r.appendChild(sec); }
        /* "להתחברות מהירה לחצו על G" מעל המייל והסיסמה (חן, 2.1.27). באינסטגרם ובפייסבוק גוגל חוסם התחברות מתוך האפליקציה, ולכן שם ההסבר של ויקס עולה למעלה */
        var box = r.querySelector('.henL-box'), so = r.querySelector('[data-testid="socialAuth"]'), ms = r.querySelector('[data-testid="socialAuthMessage"]'), q = r.querySelector('.twkL-q');
        var at = box || (so && so.getClientRects().length ? so : null) || ms, su = !!h && /הרשמה/.test(h.textContent);
        if (!h || !at) { if (q) q.remove(); } else {
          if (!q) { q = document.createElement('div'); q.className = 'twkL-q'; }
          var w = (su ? 'להרשמה' : 'להתחברות') + ' מהירה ' + (at === ms ? 'עם ' : 'לחצו על ') + 'G';
          if (q.getAttribute('data-w') !== w) { q.setAttribute('data-w', w); q.innerHTML = w.slice(0, -1) + GL; }
          if (q.nextSibling !== at) at.parentNode.insertBefore(q, at);
        }
        if (!h || other) { if (mine) mine.remove(); return; }
        if (!mine) { mine = document.createElement('img'); mine.className = 'twkL'; mine.alt = 'לדבר עם ילדים'; mine.src = LOGO; h.parentNode.insertBefore(mine, h); }
      });
    }
    var t = 0; function kick() { if (!t) t = setTimeout(function () { t = 0; run(); }, 90); }
    (function start() { if (!document.body) { setTimeout(start, 50); return; } new MutationObserver(kick).observe(document.body, { childList: true, subtree: true }); run(); })();
  } catch (e) { /* לא שוברים את האתר */ }
})();

/* דף שיחת הייעוץ בטלפון (2.1.27): באייפון הטקסט למעלה תופס שורה נוספת, והחלק הבא עלה על הכפתור "לתיאום שיחת ייעוץ".
   שומרים תמיד רווח בין הכפתור לחלק שאחריו, לפי המידה בפועל. בלי שינוי בעורך. */
(function () {
  try {
    if (window.top !== window.self) return;
    var GAP = 24, seen = null;
    function fit() {
      if (!/^\/call1?\/?$/.test(location.pathname)) return;
      var a = [].filter.call(document.querySelectorAll('a'), function (x) { return /לתיאום שיחת ייעוץ/.test(x.textContent) && x.getBoundingClientRect().height > 0; })[0];
      var s = a && a.closest('section'), n = s && s.nextElementSibling;
      while (n && n.tagName !== 'SECTION') n = n.nextElementSibling;
      if (!n || window.innerWidth > 760) return;
      var k = s.getBoundingClientRect().width / (s.offsetWidth || 1) || 1;   // הנייד של ויקס מוגדל
      var miss = GAP - (n.getBoundingClientRect().top - a.getBoundingClientRect().bottom) / k;
      if (miss > 1) s.style.setProperty('margin-bottom', (parseFloat(getComputedStyle(s).marginBottom) + Math.ceil(miss)) + 'px', 'important');
      if (seen !== s && window.ResizeObserver) { seen = s; var o = new ResizeObserver(fit); [].forEach.call(s.querySelectorAll('[id^="comp-"]'), function (e) { o.observe(e); }); }
    }
    setInterval(fit, 1200);
    window.addEventListener('load', fit);
  } catch (e) { /* לא שוברים את האתר */ }
})();

/* /call ו-/call1 (2.1.27): כפתור בתוך הדף מביא לטופס, ומשאיר את הכותרת שלו גלויה מעליו */
try { (function () { var st = document.createElement('style'); st.textContent = '#comp-majcpmbd,#comp-majcpmid,#comp-msvvczck{scroll-margin-top:64px}'; document.head.appendChild(st); })(); } catch (e) { /* לא שוברים את האתר */ }
/* /call ו-/call1 (2.1.27): לחיצה על "חן תתקשרי אליי" לפני שוויקס סיימה לטעון רעננה את הדף והפנייה אבדה. כאן הרענון נעצר, מה שנכתב נשמר, והשליחה חוזרת לבד כשהטופס מוכן. */
try {
  (function () {
    if (window.__twkEarly) return; window.__twkEarly = 1; var keep = {};
    /* ויקס סיימה לטעון בדיוק בשנייה של השליחה ורוקנה את השדות: ממלאים ושולחים שוב, עד 3 פעמים. אם כבר מופיע אימות או תודה, לא נוגעים. */
    var more = {};
    function again(id) {
      var g = document.getElementById(id); if (!g || !keep[id] || (more[id] = (more[id] || 0) + 1) > 3) return;
      var I = [].slice.call(g.querySelectorAll('input')); if (I.some(function (x) { return x.value; }) || /אימות|תודה|נשלח|התקבל/.test(g.innerText + [].map.call(document.querySelectorAll('[role=dialog]'), function (x) { return x.innerText; }).join(' '))) return;
      var S = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
      I.forEach(function (x, k) { var v = keep[id][k]; if (!v) return; S.call(x, v); ['input', 'change'].forEach(function (t) { x.dispatchEvent(new Event(t, { bubbles: true })); }); });
      setTimeout(function () { var b = g.querySelector('button'); if (b) b.click(); setTimeout(function () { again(id); }, 3500); }, 300);
    }
    window.addEventListener('submit', function (e) {
      if (!/^\/call1?\/?$/.test(location.pathname) || e.defaultPrevented) return;
      var f = e.target; if (!f || !/^comp-/.test(f.id || '')) return;
      e.preventDefault();
      var n = +f.getAttribute('data-twk-try') || 0; if (n > 14) return; f.setAttribute('data-twk-try', n + 1);
      if (!keep[f.id] || [].some.call(f.querySelectorAll('input'), function (x) { return x.value; })) keep[f.id] = [].map.call(f.querySelectorAll('input'), function (x) { return x.value; });
      setTimeout(function () {
        var g = document.getElementById(f.id); if (!g) return;
        [].forEach.call(g.querySelectorAll('input'), function (x, k) { var v = keep[f.id][k]; if (!v) return; var d = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value'); d.set.call(x, ''); d.set.call(x, v); ['input', 'change'].forEach(function (t) { x.dispatchEvent(new Event(t, { bubbles: true })); }); });
        var b = g.querySelector('button'); if (b) b.click(); setTimeout(function () { again(f.id); }, 3500);
      }, 1000);
    });
  })();
} catch (e) { /* לא שוברים את האתר */ }
/* דף השיחה של ההכשרה /call1 (2.1.27): הכפתור "לתיאום שיחת ייעוץ" שוכפל מ-/call והעביר נשות חינוך לטופס של ההכנה לכיתה א'. עכשיו הוא גולל לטופס של הדף עצמו. */
(function () {
  try {
    if (window.top !== window.self) return;
    document.addEventListener('click', function (e) {
      if (!/^\/call1\/?$/.test(location.pathname)) return;
      var a = e.target && e.target.closest && e.target.closest('a');
      if (!a || !/לתיאום שיחת ייעוץ/.test(a.textContent)) return;
      var f = document.querySelector('form'); if (!f) return;
      e.preventDefault(); e.stopImmediatePropagation();
      f.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, true);
  } catch (e) { /* לא שוברים את האתר */ }
})();

/* רשימת הקורסים (חן, 2.1.27): בנייד שם הקורס וכפתור ורוד בשורה אחת צמודה לתמונה, ורווח בין קורס לקורס. במחשב ובטאבלט תמונה גדולה והכול ממורכז אליה.
   לחיצה גם על התמונה או על השם פותחת את הקורס. "את/ה משתתפ/ת" מוסתר. המקור: programs-list.js */
(function () {
  try {
    if (window.top !== window.self || document.getElementById('twk-plink-css')) return;
    var st = document.createElement('style'); st.id = 'twk-plink-css';
    st.textContent = "ul[data-hook=\"challenge-list\"] > li:has(a[data-hook=\"go-to-program-link\"]) [data-hook=\"challenge-badge\"]{display:none!important}\nul[data-hook=\"challenge-list\"] > li:has(a[data-hook=\"go-to-program-link\"]):has(h3 ~ div > a[data-hook=\"go-to-program-link\"]){margin:0!important;padding-top:28px!important;padding-bottom:0!important}\nul[data-hook=\"challenge-list\"] > li:has(a[data-hook=\"go-to-program-link\"]):has(h3 ~ div > a[data-hook=\"go-to-program-link\"]) > section{padding:0 0 14px!important;margin:0!important}\nul[data-hook=\"challenge-list\"] > li:has(a[data-hook=\"go-to-program-link\"]):has(h3 ~ div > a[data-hook=\"go-to-program-link\"]) figure{margin:0!important}\nul[data-hook=\"challenge-list\"] > li:has(a[data-hook=\"go-to-program-link\"]):has(h3 ~ div > a[data-hook=\"go-to-program-link\"]) section button:has(> svg){display:none!important}\nul[data-hook=\"challenge-list\"] > li:has(a[data-hook=\"go-to-program-link\"]):has(h3 ~ div > a[data-hook=\"go-to-program-link\"]) div:has(> div > h3){padding:0!important;gap:0!important}\nul[data-hook=\"challenge-list\"] > li:has(a[data-hook=\"go-to-program-link\"]):has(h3 ~ div > a[data-hook=\"go-to-program-link\"]) div:has(> div > h3)::after{display:none!important}\nul[data-hook=\"challenge-list\"] > li:has(a[data-hook=\"go-to-program-link\"]):has(h3 ~ div > a[data-hook=\"go-to-program-link\"]) div:has(> h3){display:flex!important;flex-direction:row;align-items:center;gap:12px;flex:1 1 auto;width:100%;max-width:none!important;margin:0!important;padding:0!important}\nul[data-hook=\"challenge-list\"] > li:has(a[data-hook=\"go-to-program-link\"]):has(h3 ~ div > a[data-hook=\"go-to-program-link\"]) div:has(> h3) > h3{flex:1 1 0;min-width:0;margin:0!important}\nul[data-hook=\"challenge-list\"] > li:has(a[data-hook=\"go-to-program-link\"]):has(h3 ~ div > a[data-hook=\"go-to-program-link\"]) div:has(> h3) > div:has(> a[data-hook=\"go-to-program-link\"]){flex:0 0 auto;width:auto!important;margin:0!important;padding:0!important}\nul[data-hook=\"challenge-list\"] > li:has(a[data-hook=\"go-to-program-link\"]):has(h3 ~ div > a[data-hook=\"go-to-program-link\"]) div:has(> h3) > div > a[data-hook=\"go-to-program-link\"]{display:flex!important;align-items:center;min-height:44px;margin:0!important;white-space:nowrap}\nul[data-hook=\"challenge-list\"] > li:has(a[data-hook=\"go-to-program-link\"]) figure,ul[data-hook=\"challenge-list\"] > li:has(a[data-hook=\"go-to-program-link\"]) h3{cursor:pointer}\nul[data-hook=\"challenge-list\"] > li:has(a[data-hook=\"go-to-program-link\"]) a[data-hook=\"go-to-program-link\"]{background:#EF406E!important;color:#fff!important;text-decoration:none!important;border-radius:999px;padding:0 16px!important;box-shadow:0 3px 0 #D14175;font-weight:700!important;min-height:44px;display:inline-flex!important;align-items:center;justify-content:center;white-space:nowrap}\nul[data-hook=\"challenge-list\"] > li:has(a[data-hook=\"go-to-program-link\"]) a[data-hook=\"go-to-program-link\"]:focus-visible{outline:3px solid #B8236B;outline-offset:3px}\nul[data-hook=\"challenge-list\"] > li:has(a[data-hook=\"go-to-program-link\"]):not(:has(h3 ~ div > a[data-hook=\"go-to-program-link\"])) > section{align-items:center!important;padding-top:18px!important;padding-bottom:18px!important}\nul[data-hook=\"challenge-list\"] > li:has(a[data-hook=\"go-to-program-link\"]):not(:has(h3 ~ div > a[data-hook=\"go-to-program-link\"])) > section > figure,ul[data-hook=\"challenge-list\"] > li:has(a[data-hook=\"go-to-program-link\"]):not(:has(h3 ~ div > a[data-hook=\"go-to-program-link\"])) > section > figure > div{width:210px!important;height:140px!important;min-width:210px}\nul[data-hook=\"challenge-list\"] > li:has(a[data-hook=\"go-to-program-link\"]):not(:has(h3 ~ div > a[data-hook=\"go-to-program-link\"])) > section > figure{margin-top:0!important;margin-bottom:0!important}\nul[data-hook=\"challenge-list\"] > li:has(a[data-hook=\"go-to-program-link\"]):not(:has(h3 ~ div > a[data-hook=\"go-to-program-link\"])) > section > figure wow-image,ul[data-hook=\"challenge-list\"] > li:has(a[data-hook=\"go-to-program-link\"]):not(:has(h3 ~ div > a[data-hook=\"go-to-program-link\"])) > section > figure img{width:100%!important;height:100%!important;object-fit:cover}\nul[data-hook=\"challenge-list\"] > li:has(a[data-hook=\"go-to-program-link\"]):not(:has(h3 ~ div > a[data-hook=\"go-to-program-link\"])) div:has(> div > h3){align-items:center!important;column-gap:16px!important}\nul[data-hook=\"challenge-list\"] > li:has(a[data-hook=\"go-to-program-link\"]):not(:has(h3 ~ div > a[data-hook=\"go-to-program-link\"])) h3{font-size:19px!important;line-height:1.35!important}\nul[data-hook=\"challenge-list\"] > li:has(a[data-hook=\"go-to-program-link\"]):not(:has(h3 ~ div > a[data-hook=\"go-to-program-link\"])) section button:has(> svg){min-width:44px;min-height:44px}\nul[data-hook=\"challenge-list\"] > li:has(a[data-hook=\"go-to-program-link\"]):has(h3 ~ div > a[data-hook=\"go-to-program-link\"]) a[data-hook=\"go-to-program-link\"]{padding:0 13px!important;min-height:42px}\nul[data-hook=\"challenge-list\"] > li:has(a[data-hook=\"go-to-program-link\"]):has(h3 ~ div > a[data-hook=\"go-to-program-link\"]) figure{margin:0 0 10px!important}\nhtml.twk-train ul[data-hook=\"challenge-list\"] > li:has(a[data-hook=\"go-to-program-link\"]):has(h3 ~ div > a[data-hook=\"go-to-program-link\"]) a[data-hook=\"go-to-program-link\"]::before{display:none!important}\nul[data-hook=\"challenge-list\"] > li a[data-hook=\"go-to-program-link\"][href*=\"/participant-page/2f3c9b67\"]{font-size:0!important}\nul[data-hook=\"challenge-list\"] > li a[data-hook=\"go-to-program-link\"][href*=\"/participant-page/2f3c9b67\"]::after{content:\"לאפליקציה\";font-size:16px}";
    (document.head || document.documentElement).appendChild(st);
    document.addEventListener('click', function (e) {
      /* האפליקציה: ישר לעמוד ההתקנה והפתיחה, בלי מסך ביניים */
      var p = e.target.closest && e.target.closest('ul[data-hook="challenge-list"] a[href*="/participant-page/2f3c9b67"]');
      if (p && !e.ctrlKey && !e.metaKey && !e.shiftKey) { e.preventDefault(); e.stopPropagation(); location.href = '/participant-page/2f3c9b67-c377-4b29-a0e0-a248fc0f2c3c/step/660ae24d-c273-440c-8bb8-89554ba58558'; return; }
      var x = e.target.closest && e.target.closest('ul[data-hook="challenge-list"] > li figure, ul[data-hook="challenge-list"] > li h3'); if (!x || e.target.closest('a,button')) return;
      var a = x.closest('li').querySelector('a[data-hook="go-to-program-link"]'); if (a) a.click();
    }, true);
  } catch (e) { /* לא שוברים את האתר */ }
})();
