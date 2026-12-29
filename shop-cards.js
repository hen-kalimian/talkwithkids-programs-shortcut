/* כרטיסי "בקרוב" בעמוד החנות /myshop (חן, 29.12.26): ספרוני הקריאה והמבדק בתשלום, למעלה ליד הספר, בלי מחיר ובלי קישור.
   ברגע שחן מפרסמת מוצר: לכתוב ב-url את כתובת דף הנחיתה שלו, ולהעלות את ?v= ב-loader.js. "בקרוב" הופך לבד ל"פרטים נוספים" עם קישור.
   col: 0 = עמודה ימנית, 1 = שמאלית (העמודה של הספר). ביטול: להסיר את הקטע מ-loader.js.
   למה shadow DOM: כרטיס רגיל שנוסף לפני שוויקס סיים להיטען גורם לו לבנות את כל העמוד מחדש, והמתנה לסיום לוקחת עד 20 שניות. */
(function () {
  if (window.__twkShop) return; window.__twkShop = 1;
  var BASE = 'https://hen-kalimian.github.io/talkwithkids-programs-shortcut/shop/';
  var CARDS = [
    { id: 'booklets', col: 0, url: '', title: 'קוראים בקלות ספרונים', sub: 'ספרוני קריאה מודפסים עם ניקוד, מהברות ועד סיפורים', img: BASE + 'booklets.jpg', alt: 'ערכת קוראים בקלות ספרונים' },
    { id: 'mapping', col: 1, url: '', title: 'המבדק הדיגיטלי', sub: 'כלי מיפוי לנשות חינוך וטיפול למוכנות לכיתה א\'', img: BASE + 'mapping.jpg', alt: 'תיבת אוצר ביער הקסום מתוך המבדק הדיגיטלי' }
  ];
  var BOOK = 'comp-lcd2law6__item1';
  var FONT = 'wfont_f5b4e6_24eda0478361481c8cc60a59e8fb0b3c,wf_24eda0478361481c8cc60a59e,orig_open_sans_regular,"Open Sans",sans-serif';
  var CSS = '.c{order:-2;position:relative;flex:none;box-sizing:border-box;margin:9.5px;width:226px;height:357px;direction:rtl;text-align:center;color:#000;font-family:' + FONT + '}' +
    '.c a{color:inherit;text-decoration:none}img{position:absolute;top:0;left:0;display:block;width:220px;height:176px;object-fit:cover}' +
    '.t{position:absolute;top:202px;left:0;width:220px;font-size:18px;font-weight:700;line-height:1.4;margin:0}.t small{display:block;font-size:15px;font-weight:400;line-height:25px}' +
    '.b{position:absolute;top:314px;left:1px;width:225px;height:42px;display:flex;align-items:center;justify-content:center;font-size:16px}' +
    '.soon{background:#FDE1EA;color:#B8236B;font-weight:700;cursor:default}.c a.b{background:#D3295F;color:#fff}.c a.b:focus-visible{outline:3px solid #000;outline-offset:2px}' +
    '.m{width:149px;height:255px}.m img{width:149px;height:97px}.m .t{top:112px;width:149px;font-size:14px}.m .t small{font-size:12px;line-height:19px}.m .b{top:201px;left:0;width:149px;height:46px}';
  function onShop() { return /^\/(myshop|shop)\/?$/.test(location.pathname); }
  function outer() {
    if (document.getElementById('twk-shop-css')) return;
    var s = document.createElement('style'); s.id = 'twk-shop-css';
    /* הספר ראשון בעמודה שלו, ואותו גובה טקסט בכל הכרטיסים כדי ששתי העמודות יישארו ישרות */
    s.textContent = '[role="listitem"]:has(> #' + BOOK + '){order:-3}[id^="comp-lcd2lawh4__item"]{min-height:75px}';
    document.head.appendChild(s);
  }
  function card(c, mobile) {
    var pic = '<img src="' + c.img + '" alt="' + c.alt + '">', txt = c.title + '<small>' + c.sub + '</small>';
    return '<style>' + CSS + '</style><div class="c' + (mobile ? ' m' : '') + '" role="listitem" data-twk-shop="' + c.id + '">' + (c.url ?
      '<a href="' + c.url + '" tabindex="-1">' + pic + '</a><h2 class="t"><a href="' + c.url + '">' + txt + '</a></h2><a class="b" href="' + c.url + '" aria-label="פרטים נוספים: ' + c.title + '">פרטים נוספים</a>' :
      pic + '<h2 class="t">' + txt + '</h2><span class="b soon">בקרוב</span>') + '</div><slot></slot>';
  }
  function tick() {
    if (!onShop()) return;
    var book = document.getElementById(BOOK), li = book && book.closest('[role="listitem"]'); if (!li || !li.offsetWidth) return;
    outer();
    var cols = li.parentNode.parentNode.children, mobile = li.offsetWidth < 190;
    CARDS.forEach(function (c) {
      var col = cols[c.col]; if (!col || col.shadowRoot) return;
      col.attachShadow({ mode: 'open' }).innerHTML = card(c, mobile);
    });
  }
  setInterval(tick, 300); tick();
})();
