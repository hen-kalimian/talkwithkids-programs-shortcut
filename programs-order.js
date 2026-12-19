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
  if (!flag()) {
    var mo = new MutationObserver(function () { if (flag()) mo.disconnect(); });
    mo.observe(document.documentElement, { childList: true, subtree: true });
  }
})();
