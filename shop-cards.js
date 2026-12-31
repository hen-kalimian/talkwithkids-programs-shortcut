/* עמוד החנות /myshop בעיצוב החדש (חן אישרה 29.12.26): תמונות מצילומי התדמית, כרטיסים לבנים על ורוד בהיר, 3 בשורה במחשב ו-2 בנייד.
   מוצר "בקרוב" שחן מפרסמת: לכתוב ב-url את דף הנחיתה שלו ולהעלות את ?v= ב-loader.js. "בקרוב" הופך לבד ל"פרטים נוספים".
   אין כאן מחירים, ולא נוגעים במוצרים של ויקס. ביטול: להסיר את הקטע מ-loader.js, והעמוד המקורי חוזר כמו שהיה.
   למה shadow DOM: העמוד המקורי נשאר מתחת בשלמותו, וויקס לא בונה את הדף מחדש. */
(function () {
  if (window.__twkShop) return; window.__twkShop = 1;
  var BASE = 'https://hen-kalimian.github.io/talkwithkids-programs-shortcut/shop/v3-';
  var PRODUCTS = [
    { id: 'booklets', img: 'booklets-kit3', url: '', title: 'ערכת הקריאה הראשונה שלי', sub: '100 עמודים מודפסים עם ניקוד, מהברות ועד סיפורים, בשיטת קוראים בקלות', alt: 'ערכת הקריאה הראשונה שלי' },
    { id: 'book', url: '/book', title: 'האותיות הסודיות של גיא', sub: 'ספר ילדים לחיזוק הביטחון העצמי של הילד והאמונה שלו בעצמו', alt: 'הספר האותיות הסודיות של גיא וחן קלימיאן' },
    { id: 'mapping', url: '', title: 'המבדק הדיגיטלי', sub: 'כלי מיפוי לנשות חינוך וטיפול למוכנות לכיתה א\'', alt: 'חן וילד מסתכלים יחד בטאבלט' },
    { id: 'course', url: '/course', title: 'הכנה מלאה לכיתה א\'', sub: 'מספרים, אותיות, קריאה ועוד', alt: 'חן מראה לילד קלפי אותיות' },
    { id: 'read', url: '/read', title: 'קוראים בקלות', sub: 'לימוד קריאה לגילי 5-8', alt: 'ילד קורא מילים מלוח הקריאה עם חן' },
    { id: 'numbers', url: '/numbers', title: 'מספרים בקלות', sub: 'התוכנית ללימוד הספרות וחשבון, כולל חיבור וחיסור עד 20, מגיל 3-6', alt: 'חן וילד משחקים ברכבת עץ עם ספרות' },
    { id: 'letters', url: '/letters', title: 'אותיות בקלות', sub: 'תוכנית ללימוד אותיות בעברית בעזרת תומכי זיכרון ומשחקים לטאבלט', alt: 'חן מחזיקה קלפים של תומכי זיכרון' },
    { id: 'kit', url: '/product-page/letter-1', title: 'ערכת האותיות', sub: 'עם קלפים, חוברות ועוד, ללא משחקים דיגיטליים', alt: 'חן עם ערכות האותיות' },
    { id: 'toddler', url: '/toddler', title: 'מדברים בקלות', sub: 'התוכנית לקידום שפה ותקשורת לתינוקות ולפעוטות מגיל 0 עד 3', alt: 'חן משחקת עם ילד על הרצפה' },
    { id: 'autism', url: '/autism', title: 'קידום פעוטות על הרצף', sub: 'תוכנית דיגיטלית עם כלים שכל הורה שהילד שלו אובחן - חייב לקבל', alt: 'חן וילד משחקים ליד השולחן' },
    { id: 'teach', url: '/teach', title: 'הכשרה מקצועית ועסקית', sub: 'התוכנית להכשרת נשות טיפול וחינוך לקבוצות ושיעורי הכנה לכיתה א\'', alt: 'חן קלימיאן' },
    { id: 'sadna', url: '/sadna', title: 'סדנאות לנשות טיפול', sub: 'אוטיזם, הכנה לכיתה א\', יצירת משחקים, טאצ\'אט, שפה ועוד', alt: 'חן קלימיאן מצביעה הצידה' }
  ];
  var TITLE = 'https://static.wixstatic.com/media/6480a3_3773fc12d9974788b3ccb8355a84166d~mv2.png/v1/fill/w_814,h_240,al_c,q_90/title.png';
  var SECTION = 'comp-lvt4c2it';
  var CSS = ':host{display:block!important}*{box-sizing:border-box}' +
    '.s{direction:rtl;text-align:center;background:#FFF5F9;color:#2b3138;font-family:wfont_f5b4e6_24eda0478361481c8cc60a59e8fb0b3c,wf_24eda0478361481c8cc60a59e,orig_open_sans_regular,"Open Sans",sans-serif}' +
    'header{background:linear-gradient(180deg,#fff,#FDE1EA);padding:26px 16px 30px}h1{margin:0 0 14px;line-height:0}h1 img{height:96px;width:auto;max-width:90%;object-fit:contain}' +
    '.club,.b{display:inline-block;background:#D3295F;color:#fff;font-weight:700;text-decoration:none;border-radius:999px;line-height:1.35;transition:background .2s}.club{font-size:20px;padding:13px 38px}' +
    'a.club:hover,a.b:hover{background:#B8236B}a:focus-visible{outline:3px solid #2b3138;outline-offset:2px}' +
    'ul{list-style:none;max-width:1120px;margin:0 auto;padding:34px 20px 44px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:26px}' +
    'li{background:#fff;border-radius:22px;overflow:hidden;box-shadow:0 6px 24px rgba(184,35,107,.09);display:flex;flex-direction:column;align-items:center;padding-bottom:22px}' +
    '.p{display:block;width:100%;aspect-ratio:4/3;overflow:hidden;background:#FDE1EA}.p img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .5s}li:hover .p img{transform:scale(1.04)}' +
    'h2{font-size:20px;line-height:1.35;font-weight:700;margin:18px 14px 4px}h2 a{color:inherit;text-decoration:none}p{font-size:16px;line-height:1.5;margin:0 20px 16px;flex:1;text-wrap:balance}' +
    '.b{font-size:16px;padding:11px 34px}.soon{background:#FDE1EA;color:#B8236B;cursor:default}' +
    /* האתר לנייד של ויקס ברוחב 320 ומוגדל למסך, ולכן המידות כאן קטנות מהרגיל */
    '@media(max-width:700px){header{padding:14px 10px 17px}h1{margin-bottom:10px}h1 img{height:56px}.club{font-size:15px;padding:10px 22px}ul{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;padding:13px 8px 22px}li{border-radius:14px;padding-bottom:12px}h2{font-size:14px;margin:9px 5px 2px}p{font-size:12.5px;line-height:1.4;margin:0 6px 9px}.b{font-size:13.5px;padding:9px 17px}}' +
    '@media(prefers-reduced-motion:reduce){*{transition:none!important}}';
  function item(c, i) {
    var u = BASE + (c.img || c.id), pic = '<img ' + (i > 1 ? 'loading="lazy" ' : 'fetchpriority="high" ') + 'decoding="async" sizes="(max-width:700px) 150px, 360px" srcset="' + u + '-480.webp 480w, ' + u + '-800.webp 800w" src="' + u + '-800.webp" alt="' + c.alt + '" width="800" height="600">';
    return '<li data-twk-shop="' + c.id + '">' + (c.url ?
      '<a class="p" href="' + c.url + '" tabindex="-1">' + pic + '</a><h2><a href="' + c.url + '">' + c.title + '</a></h2><p>' + c.sub + '</p><a class="b" href="' + c.url + '" aria-label="פרטים נוספים: ' + c.title + '">פרטים נוספים</a>' :
      '<span class="p">' + pic + '</span><h2>' + c.title + '</h2><p>' + c.sub + '</p><span class="b soon">בקרוב</span>') + '</li>';
  }
  var HTML = '<style>' + CSS + '</style><div class="s"><header><h1><img src="' + TITLE + '" alt="החנות שלי"></h1><a class="club" href="/mom">לחצו כאן למועדון האימהות</a></header><ul>' + PRODUCTS.map(item).join('') + '</ul></div>';
  function tick() {
    var s0 = document.getElementById(SECTION);
    if (/^\/(myshop|shop)\/?$/.test(location.pathname)) {
      var s = document.getElementById(SECTION);
      if (s && !s.shadowRoot) s.attachShadow({ mode: 'open' }).innerHTML = HTML;
    }
    var h = document.getElementById('twk-shop-hide'); if (h && s0 && s0.shadowRoot) h.remove();
  }
  /* 29.12.26: בטעינת העמוד בודקים מהר, כדי שהחנות תופיע ברגע שהמקום שלה קיים, ואחר כך לאט */
  tick(); var fast = setInterval(tick, 30); setTimeout(function () { clearInterval(fast); setInterval(tick, 250); }, 4000);
})();
