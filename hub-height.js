/* גובה אוטומטי להטמעה של דף ההתנסות (letters1-hub) בדף /letters1 (חן, 24.12.26).
   הדף שבתוך ההטמעה שולח {wgHubH: גובה}, וכאן מותאם גובה ההטמעה והקטע שלה, וכל מה שמתחתיה יורד או עולה לבד. */
(function () {
  if (window.__wgHubH) return; window.__wgHubH = 1;
  if (window.top !== window.self) return;
  addEventListener('message', function (e) {
    try {
      var d = e.data; if (!d || typeof d !== 'object' || typeof d.wgHubH !== 'number') return;
      if (!/^https:\/\/hen-kalimian\.github\.io$/.test(e.origin)) return;
      var h = Math.max(300, Math.min(45000, Math.ceil(d.wgHubH)));
      var fr = null, all = document.getElementsByTagName('iframe');
      for (var i = 0; i < all.length; i++) { if (all[i].contentWindow === e.source) { fr = all[i]; break } }
      if (!fr) return;
      var sec = fr.closest('section');
      /* 29.12.26: בדף הקיצורים של ההכשרה (/welcome-1) אין section, והדף נמתח לבד לפי גובה ההטמעה */
      if (!sec && !/^\/welcome-(1|0|mom)\/?$/.test(location.pathname)) return;
      var old = Math.round(fr.getBoundingClientRect().height); if (Math.abs(old - h) < 2) return;
      var secH = sec ? Math.round(sec.getBoundingClientRect().height) : 0;
      var el = fr;
      while (el && el !== sec && el !== document.body) {
        var eh = Math.round(el.getBoundingClientRect().height);
        if (Math.abs(eh - old) <= 2) el.style.setProperty('height', h + 'px', 'important');
        el = el.parentElement;
      }
      if (!sec) return;
      sec.style.setProperty('height', (secH + h - old) + 'px', 'important');
      sec.style.setProperty('min-height', (secH + h - old) + 'px', 'important');
    } catch (x) { /* לא שוברים את האתר */ }
  });
})();
