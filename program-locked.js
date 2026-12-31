/* הסבר בשיעור שעוד לא נפתח (חן, 1.1.27): מתחת ל"החלק הזה נעול... החל מ-<תאריך>" של ויקס, בתוכניות ההכנה לכיתה א' שנפתחות בהדרגה.
   בכל תוכנית שנפתחת לפי תאריך: השורה באנגלית "This step is locked. Complete the required step first" מוחלפת בעברית, כי היא גם לא נכונה (צריך לחכות לתאריך ולא להשלים שלב).
   אותו נוסח מופיע באפליקציה: writing-games/kids-games/app.js (WHY). שינוי נוסח עושים בשני המקומות. */
(function () {
  if (window.__twkLocked) return; window.__twkLocked = 1;
  var NUM = '/participant-page/251a0f21-6100-412d-bf07-0c301022d519';
  function css() {
    if (document.getElementById('twk-lk-css')) return; var s = document.createElement('style'); s.id = 'twk-lk-css';
    var F = 'https://hen-kalimian.github.io/writing-games/', ff = [[500, 'catch/fonts/Rubik-500'], [800, 'catch/fonts/Rubik-800']].map(function (f) { return '@font-face{font-family:twkRubik;font-weight:' + f[0] + ';font-display:swap;src:url(' + F + f[1] + '-hebrew.woff2) format("woff2")}' }).join('');
    s.textContent = ff + '.twk-lk{direction:rtl;text-align:start;box-sizing:border-box;width:100%;max-width:540px;margin:22px auto;padding:18px 20px;background:#FDE1EA;border-radius:20px;color:#4A2C3A;font:500 17px/1.55 twkRubik,"Open Sans",Arial,sans-serif}.twk-lk p{margin:0 0 10px;font:inherit;color:inherit}.twk-lk p:last-child{margin:0}.twk-lk a{color:#B8236B;font-weight:800;text-decoration:underline}';
    document.head.appendChild(s);
  }
  function run() {
    var old = document.querySelector('.twk-lk'), w = document.querySelector('[data-hook$="stepViewWrapper"]'), P = w && [].filter.call(w.querySelectorAll('p'), function (p) { return /^יהיה אפשר לבצע אותו החל/.test(p.textContent.trim()) })[0];
    if (!P) { if (old) old.remove(); return }
    P.dir = 'rtl';
    [].forEach.call(document.querySelectorAll('[data-hook*="participant"] *'), function (e) { var n = e.firstChild; if (n && n.nodeType === 3 && /^This step is locked/.test(n.data.trim())) { n.data = 'השיעור ייפתח בתאריך שמופיע למעלה'; e.dir = 'rtl' } });
    if (!/\/participant-page\/(5f4cea94|c5d38dcb|887432e9)/.test(location.pathname)) { if (old) old.remove(); return }
    if (old && old.parentElement === P.parentElement) return; if (old) old.remove();
    css(); var d = document.createElement('div'); d.className = 'twk-lk';
    d.innerHTML = '<p>התוכנית נפתחת בהדרגה, ובכל שבוע תראו 3 עד 4 אותיות חדשות. לצד כל קבוצת אותיות תוכלו להמשיך ולתרגל חשבון ומודעות פונולוגית.</p>' +
      '<p>כדי לא להתקדם מהר מדי ולא להקשות על הילדים לזכור, מומלץ לעצור גם כשאנחנו או הילדים מבקשים "עוד". עדיף לחזור שוב על אותם שלבים, או לתרגל גם בעזרת הערכה, בכל שבוע את מה שרלוונטי.</p>' +
      '<p>למעבר לתוכנית הפתוחה "מספרים בקלות" <a href="' + NUM + '">לחצו כאן</a></p>';
    P.parentElement.appendChild(d);
  }
  setInterval(run, 700); run();
})();
