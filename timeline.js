/* "לצפייה בציר הזמן לפי נושאים": חלון סגור מתחת לסרטוני השיעורים בהכשרה המקצועית (חן, 16.12.26).
   הנתונים ב-timelines.json: מזהה שלב -> [{i: מספר הסרטון בשלב, v: מזהה וימאו, rows: [["0:00","נושא"],...]}]. לחיצה על נושא קופצת לדקה שלו. */
(function () {
  try {
    if (window.top !== window.self || window.__twkTimeline) return;
    window.__twkTimeline = 1;
    var BASE = 'https://hen-kalimian.github.io/talkwithkids-programs-shortcut/', data = window.__twkTimelineData || null, loading = false;
    var ORIGIN = 'https://player.vimeo.com';
    function load() {
      if (data || loading) return;
      loading = true;
      fetch(BASE + 'timelines.json?v=' + Math.floor(Date.now() / 6e5)).then(function (r) { return r.json(); })
        .then(function (j) { data = j; }).catch(function () { setTimeout(function () { loading = false; }, 15000); });
    }
    var css = '.twk-tl{direction:rtl;margin:12px 0 18px;border:1.5px solid #FBC5D6;border-radius:18px;background:#fff;font-family:Rubik,"Open Sans",Arial,sans-serif;overflow:hidden;text-align:right}'
      + '.twk-tl summary{list-style:none;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:10px;padding:14px 16px;background:#FDE1EA;color:#B8236B;font-weight:700;font-size:17px;line-height:1.3;text-align:center}'
      + '.twk-tl summary::-webkit-details-marker{display:none}'
      + '.twk-tl summary::after{content:"";width:8px;height:8px;border-right:2.5px solid #B8236B;border-bottom:2.5px solid #B8236B;transform:rotate(45deg) translate(-2px,-2px);transition:transform .2s;flex:none}'
      + '.twk-tl[open] summary::after{transform:rotate(225deg) translate(-2px,-2px)}'
      + '.twk-tl p.twk-h{margin:0;padding:12px 16px 4px;font-size:13.5px;color:#7a6a70;text-align:center}'
      + '.twk-tl button{display:flex;align-items:center;gap:12px;width:100%;padding:12px 14px;border:0;border-top:1px solid #FDE1EA;background:#fff;cursor:pointer;font:inherit;text-align:right;direction:rtl}'
      + '.twk-tl button:hover,.twk-tl button:focus-visible{background:#FFF5F8;outline:none}'
      + '.twk-tl button b{flex:none;min-width:58px;padding:6px 8px;border-radius:99px;background:#FDE1EA;color:#B8236B;font-size:14px;font-weight:700;text-align:center;direction:ltr;font-variant-numeric:tabular-nums;box-sizing:border-box}'
      + '.twk-tl button span{flex:1;min-width:0;overflow-wrap:break-word;color:#3d3438;font-size:15.5px;line-height:1.4}';
    function secs(t) { return t.split(':').reduce(function (a, b) { return a * 60 + +b; }, 0); }
    var job = 0;
    function seek(fig, t) {
      var me = ++job, t0 = Date.now(), done = false, clicked = false;
      fig.scrollIntoView({ behavior: 'smooth', block: 'center' });
      function onMsg(ev) {
        if (ev.origin !== ORIGIN) return;
        var f = fig.querySelector('iframe'); if (!f || ev.source !== f.contentWindow) return;
        var d = ev.data; try { if (typeof d === 'string') d = JSON.parse(d); } catch (e) { return; }
        if (d && d.method === 'getCurrentTime' && d.value >= t - 2 && d.value < t + 20) { done = true; stop(); }
      }
      function stop() { clearInterval(iv); window.removeEventListener('message', onMsg); }
      function send(m, v) { var f = fig.querySelector('iframe'); if (f && f.contentWindow) f.contentWindow.postMessage(JSON.stringify(v === undefined ? { method: m } : { method: m, value: v }), ORIGIN); }
      window.addEventListener('message', onMsg);
      var n = 0;
      function step() {
        if (me !== job || done || Date.now() - t0 > 20000) return stop();
        var f = fig.querySelector('iframe');
        if (!f) {
          if (!clicked) { var p = fig.querySelector('[data-hook="video-player"]') || fig; var k = p.querySelector('button,[role="button"]') || p; k.click(); clicked = true; }
          return;
        }
        if (n % 3 === 0) { send('setCurrentTime', t); send('play'); } else send('getCurrentTime');
        n++;
      }
      var iv = setInterval(step, 500); step();
    }
    function build(entry, fig) {
      var d = document.createElement('details'); d.className = 'twk-tl'; d.setAttribute('data-v', entry.v);
      var s = document.createElement('summary'); s.textContent = 'לצפייה בציר הזמן לפי נושאים'; d.appendChild(s);
      var h = document.createElement('p'); h.className = 'twk-h'; h.textContent = 'לחיצה על נושא תעביר לדקה שלו בסרטון'; d.appendChild(h);
      entry.rows.forEach(function (r) {
        var b = document.createElement('button'); b.type = 'button';
        var x = document.createElement('b'); x.textContent = r[0];
        var y = document.createElement('span'); y.textContent = r[1];
        b.appendChild(x); b.appendChild(y);
        b.onclick = function () { seek(fig, secs(r[0])); };
        d.appendChild(b);
      });
      return d;
    }
    function tick() {
      var m = location.pathname.match(/\/participant-page\/[^/]+\/step\/([0-9a-f]{8})/);
      var id = m && m[1];
      if (m) load();
      [].forEach.call(document.querySelectorAll('.twk-tl'), function (e) { if (e.getAttribute('data-step') !== id) e.remove(); });
      if (!id || !data || !data[id]) return;
      if (!document.getElementById('twk-tl-css')) { var st = document.createElement('style'); st.id = 'twk-tl-css'; st.textContent = css; document.head.appendChild(st); }
      var figs = document.querySelectorAll('[data-hook="figure-VIDEO"]');
      data[id].forEach(function (entry) {
        var fig = figs[entry.i]; if (!fig) return;
        var old = document.querySelector('.twk-tl[data-v="' + entry.v + '"]');
        if (old && old.__fig === fig && old.previousElementSibling === fig) return;
        if (old) old.remove();
        var d = build(entry, fig); d.__fig = fig; d.setAttribute('data-step', id);
        fig.parentNode.insertBefore(d, fig.nextSibling);
      });
    }
    setInterval(tick, 700);
  } catch (e) { /* לא שוברים את האתר */ }
})();
