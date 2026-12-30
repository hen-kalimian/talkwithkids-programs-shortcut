/* כפתור מסך מלא לכל התוכנית (חן, 21.12.26: "כפתור מסך מלא לכל התוכנית, וכשיוצאים ממשחק במסך מלא שהתוכנית תישאר במסך מלא").
   כפתור ברור בפינה, בדפי השיעורים של התוכניות. כשהתוכנית במסך מלא, משחקים נפתחים בשכבה בתוך אותו עמוד (fs-overlay.js), ולכן
   סגירת משחק מחזירה לתוכנית שנשארת במסך מלא. יציאה מהתוכנית: אותו כפתור או Esc. */
(function () {
  try {
    if (window.top !== window.self || window.__twkProgFs) return; window.__twkProgFs = 1;
    if (!/\/(participant-page|challenge-page)\//.test(location.pathname)) return;
    var de = document.documentElement;
    var rq = de.requestFullscreen || de.webkitRequestFullscreen;
    if (!rq || !(document.fullscreenEnabled || document.webkitFullscreenEnabled)) return; // אייפון: אין מסך מלא לעמוד
    var ICO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';
    var ICX = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
    var st = document.createElement('style');
    st.textContent = '#twk-pfs{position:fixed;left:14px;bottom:14px;z-index:2147483000;display:inline-flex;align-items:center;gap:8px;height:46px;padding:0 20px;border:0;border-radius:23px;background:#FDE1EA;color:#B8236B;font:700 16px Rubik,"Open Sans",Arial,sans-serif;box-shadow:0 0 0 2px #FBC5D6,0 6px 16px rgba(184,35,107,.18);cursor:pointer;-webkit-tap-highlight-color:transparent}#twk-pfs svg{width:20px;height:20px}#twk-pfs:active{transform:scale(.96)}@media (max-width:600px),(max-height:480px){#twk-pfs{left:6px;bottom:6px;width:40px;height:40px;padding:0;justify-content:center;font-size:0;gap:0;opacity:.92}}'; /* 30.12.26: בטלפון עיגול קטן, כדי שלא יכסה את המשחק */
    document.head.appendChild(st);
    var b = document.createElement('button'); b.id = 'twk-pfs'; b.type = 'button'; b.setAttribute('dir', 'rtl'); document.body.appendChild(b);
    var el = function () { return document.fullscreenElement || document.webkitFullscreenElement };
    function paint() { var on = !!el(); b.innerHTML = on ? ICX + 'יציאה ממסך מלא' : ICO + 'מסך מלא לתוכנית'; b.setAttribute('aria-label', on ? 'יציאה ממסך מלא' : 'מסך מלא לתוכנית'); if (window.__twkFsHello) window.__twkFsHello() }
    b.onclick = function () {
      if (el()) { (document.exitFullscreen || document.webkitExitFullscreen).call(document); return }
      try { var p = rq.call(de); if (p && p.catch) p.catch(function () {}) } catch (e) {}
    };
    document.addEventListener('fullscreenchange', paint); document.addEventListener('webkitfullscreenchange', paint);
    paint();
  } catch (e) { /* לא שוברים את האתר */ }
})();
