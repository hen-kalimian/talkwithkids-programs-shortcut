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
    var F = 'wfont_6480a3_17c8ea3cc16a45079e47f5a5f91a7206,wf_17c8ea3cc16a45079e47f5a5f,orig_open_sans_hebrew,"Open Sans",Arial,sans-serif';
    var css = '.twk-tl{direction:rtl;margin:16px 0 0;background:#fff;font-family:' + F + ';color:#2E3A45;text-align:right}'
      + '.twk-tl summary{list-style:none;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:10px;box-sizing:border-box!important;min-height:0;height:auto;padding:5px 16px;background:#DCEFF7;color:#2E3A45;font-weight:400;font-size:14px;line-height:1.5;text-align:center;-webkit-tap-highlight-color:transparent}'
      + '.twk-tl summary::-webkit-details-marker{display:none}'
      + '.twk-tl summary::after{content:"";width:6px;height:6px;border-right:1.5px solid #2E3A45;border-bottom:1.5px solid #2E3A45;transform:rotate(45deg) translate(-2px,-2px);transition:transform .2s;flex:none}'
      + '.twk-tl[open] summary::after{transform:rotate(225deg) translate(-2px,-2px)}'
      + '.twk-tl .twk-list{border:1px solid #DCEFF7;border-top:0}'
      + '.twk-tl p.twk-h{margin:0;padding:12px 14px 8px;font-size:12.5px;line-height:1.4;color:#7b8791;text-align:center}'
      + '.twk-tl button{display:flex;align-items:center;gap:12px;box-sizing:border-box;width:100%;padding:10px 12px;border:0;border-top:1px solid #EDF6FA;background:#fff;cursor:pointer;font:inherit;text-align:right;direction:rtl}'
      + '.twk-tl button:hover,.twk-tl button:focus-visible{background:#F5FAFD;outline:none}'
      + '.twk-tl button b{flex:none;box-sizing:border-box;min-width:52px;padding:4px 6px;background:#FDE3EA;color:#B8236B;font-size:12.5px;font-weight:400;text-align:center;direction:ltr;font-variant-numeric:tabular-nums}'
      + '.twk-tl button span{flex:1;min-width:0;overflow-wrap:break-word;color:#2E3A45;font-size:14px;font-weight:400;line-height:1.45}';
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
        var f = fig.querySelector('iframe'), v = fig.querySelector('video');
        if (v && !f && v.readyState > 0) {
          /* סרטון שמאוחסן בוויקס: נגן רגיל, קופצים ישירות */
          if (v.currentTime >= t - 2 && v.currentTime < t + 20) { if (v.paused) v.play().catch(function () {}); done = true; return stop(); }
          v.currentTime = t; v.play().catch(function () {});
          return;
        }
        if (!f && v) return;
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
      var L = document.createElement('div'); L.className = 'twk-list'; d.appendChild(L);
      var h = document.createElement('p'); h.className = 'twk-h'; h.textContent = 'לחיצה על נושא תעביר לדקה שלו בסרטון'; L.appendChild(h);
      entry.rows.forEach(function (r) {
        var b = document.createElement('button'); b.type = 'button';
        var x = document.createElement('b'); x.textContent = r[0];
        var y = document.createElement('span'); y.textContent = r[1];
        b.appendChild(x); b.appendChild(y);
        b.onclick = function () { seek(fig, secs(r[0])); };
        L.appendChild(b);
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
      /* 24.12.26: הגיעה מקישור של חנה (assistant.js): קופצים לסרטון ולדקה של התשובה */
      try {
        var S = JSON.parse(sessionStorage.getItem('twkSeek') || 'null');
        if (S && Date.now() - S.n > 180000) { sessionStorage.removeItem('twkSeek'); S = null; }
        if (S && S.u.slice(0, 8) === id) {
          var T = secs(S.at), E = data[id].filter(function (e) { return e.rows.some(function (r) { return r[1] === S.tp; }); })[0] || (data[id].length === 1 ? data[id][0] : null);
          if (!E) sessionStorage.removeItem('twkSeek'); else if (figs[E.i]) { sessionStorage.removeItem('twkSeek'); setTimeout(function () { seek(document.querySelectorAll('[data-hook="figure-VIDEO"]')[E.i] || figs[E.i], T); }, 900); }
        }
      } catch (e) {}
    }
    setInterval(tick, 700);
  } catch (e) { /* לא שוברים את האתר */ }
})();
