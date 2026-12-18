/* טאבלט לאורך (חן, 18.12.26): אייפד לאורך מקבל את גרסת המחשב של האתר, שצריכה לפחות 980 פיקסלים, והמסך 820.
   התפריט של השיעור נחתך בצד ימין והיה צריך לגלול הצידה. כאן העמוד מותאם לרוחב המסך (מוקטן מעט) רק במכשיר מגע צר.
   הנייד מקבל את גרסת הנייד של ויקס (width=320) ולא נוגעים בו. */
(function () {
  if (window.__twkFit) return; window.__twkFit = 1;
  try {
    if (window.top !== window.self) return;
    var touch = (navigator.maxTouchPoints || 0) > 0 && window.matchMedia && matchMedia('(pointer: coarse)').matches;
    if (!touch) return;
    var NEED = 1000;
    function fit() {
      var m = document.querySelector('meta[name="viewport"]'); if (!m) return;
      if (!m.hasAttribute('data-twk-orig')) { if (!/device-width/.test(m.content)) return; m.setAttribute('data-twk-orig', m.content) }
      var a = screen.width, b = screen.height, dw = matchMedia('(orientation: portrait)').matches ? Math.min(a, b) : Math.max(a, b);
      var want = dw < NEED ? 'width=' + NEED + ', initial-scale=' + (dw / NEED).toFixed(3) + ', minimum-scale=' + (dw / NEED).toFixed(3) : m.getAttribute('data-twk-orig');
      if (m.content !== want) m.content = want;
    }
    fit();
    addEventListener('orientationchange', function () { setTimeout(fit, 250) });
    addEventListener('resize', fit);
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fit);
  } catch (e) {}
})();
