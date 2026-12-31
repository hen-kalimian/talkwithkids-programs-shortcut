/* פס "חזרה לקיצורים" (חן, 30.12.26: נכנסה מקישור בוואטסאפ, לחצה על מועדון האימהות ונתקעה בלי דרך חזרה).
   דפי הקיצורים (hen-shortcuts/skin.js) מוסיפים hub=0|1|mom לכל קישור לדפים שלנו. כאן זה נזכר לחלון הנוכחי בלבד,
   הכתובת מתנקה, ובראש הדף מופיע פס דק שמחזיר לדף הקיצורים שממנו הגיעו. מי שהגיעה מכל מקום אחר לא רואה כלום. */
(function () {
  try {
    if (window.top !== window.self || window.__hubBack) return; window.__hubBack = 1;
    var HUBS = { '0': '/welcome-0', '1': '/welcome-1', mom: '/welcome-mom' }, K = 'twk-hub', RX = /([?&])hub=(0|1|mom)(?=&|$)/;
    var m = RX.exec(location.search), hub = null;
    try { if (m) sessionStorage.setItem(K, m[2]); hub = sessionStorage.getItem(K); } catch (e) { }
    if (m) {
      hub = m[2];
      var q = location.search.replace(/([?&])hub=(0|1|mom)(?=&|$)/, '$1').replace(/([?&])&/, '$1').replace(/[?&]$/, '');
      try { history.replaceState(history.state, '', location.pathname + q + location.hash); } catch (e) { }
    }
    if (!HUBS[hub]) return;
    var bar = document.createElement('div'); bar.id = 'twk-hub-back'; bar.setAttribute('dir', 'rtl');
    bar.style.cssText = 'position:sticky;top:0;z-index:900;background:#FDE1EA;text-align:center;padding:6px 10px;box-sizing:border-box;width:100%;box-shadow:0 1px 6px rgba(209,65,117,.18)';
    var a = document.createElement('a'); a.href = 'https://www.talkwithkids.co.il' + HUBS[hub]; a.target = '_self';
    a.textContent = '\u2192 חזרה לקיצורים';
    a.style.cssText = 'display:inline-block;background:#fff;color:#B8236B;border:1.5px solid #FBC5D6;border-radius:99px;padding:8px 24px;font:700 16px/1.3 Rubik,"Open Sans",Arial,sans-serif;text-decoration:none';
    bar.appendChild(a);
    /* באפליקציית המשחקים: בתוך משחק, בתפריט ובהסבר ההתקנה הפס יורד, כי הוא כיסה את "רשימת המשחקים" (31.12.26) */
    var css = document.createElement('style'); css.textContent = 'body:has(#play:not([hidden])) #twk-hub-back,body:has(#menu) #twk-hub-back,body:has(#inst) #twk-hub-back{display:none!important}'; document.head.appendChild(css);
    function show() {
      if (!document.body) return;
      var hide = /^\/welcome(1|-0|-1|-mom)?\/?$/.test(location.pathname);
      if (hide) { if (bar.parentNode) bar.parentNode.removeChild(bar); }
      else if (document.body.firstChild !== bar) document.body.insertBefore(bar, document.body.firstChild);
      /* מסך ההתחברות מכסה את כל הדף: הכפתור צף מעליו, בלי הפס, כדי לא להסתיר את ה-X */
      var dlg = !!document.querySelector('[data-testid="siteMembersDialogLayout"]'), st = bar.style;
      st.position = dlg ? 'fixed' : 'sticky'; st.zIndex = dlg ? '100003' : '900'; st.background = dlg ? 'none' : '#FDE1EA'; st.boxShadow = dlg ? 'none' : '0 1px 6px rgba(209,65,117,.18)';
      st.pointerEvents = dlg ? 'none' : 'auto'; a.style.pointerEvents = 'auto';
    }
    show(); document.addEventListener('DOMContentLoaded', show); setInterval(show, 800);   /* גם במעבר בין עמודים בלי טעינה מחדש */
  } catch (e) { /* לא שוברים את האתר */ }
})();
