/* צפייה בקובץ בתוך העמוד, עם "סגירה" ו"הורדה", בלי לפתוח לשונית (חן, 31.12.26).
   תופס לחיצה על קישור לקובץ (PDF, תמונה, מצגת, דרייב) באתר. PDF מוצג עם pdf.js (dl-lib), כי באייפון PDF בתוך עמוד מציג רק את העמוד הראשון.
   אם משהו נכשל, הקובץ נפתח כרגיל. לא פועל בתוך התוכניות (participant-page). ביטול: להסיר את הקטע של file-view.js ב-loader.js. */
(function () {
  if (window.__twkView) return; window.__twkView = 1;
  var B = 'https://hen-kalimian.github.io/talkwithkids-programs-shortcut/dl-lib/';
  var CSS = '#twkv{position:fixed;inset:0;z-index:2147483000;background:#FEF0F4;direction:rtl;font-family:"Open Sans",Rubik,Arial,sans-serif;color:#3A2225;display:flex;flex-direction:column}#twkv *{box-sizing:border-box}' +
    '#twkv .h{flex:none;display:flex;align-items:center;gap:10px;background:#fff;padding:10px 14px;padding-top:calc(10px + env(safe-area-inset-top));box-shadow:0 2px 12px rgba(184,35,107,.14);z-index:1}' +
    '#twkv .h b{flex:1;min-width:0;text-align:center;font:700 17px/1.3 Rubik,"Open Sans",Arial,sans-serif;color:#B8236B;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}' +
    '#twkv button{flex:none;display:inline-flex;align-items:center;justify-content:center;min-height:46px;min-width:92px;padding:0 18px;border-radius:999px;font:700 16px/1.2 "Open Sans",Arial,sans-serif;cursor:pointer;border:2px solid #D14175;touch-action:manipulation}' +
    '#twkv .c{background:#fff;color:#B8236B}#twkv .d{background:#D14175;color:#fff}#twkv .d[disabled]{opacity:.55;cursor:default}#twkv button:focus-visible{outline:3px solid #3A2225;outline-offset:2px}' +
    '#twkv .b{flex:1;min-height:0;overflow:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;padding:14px 12px calc(28px + env(safe-area-inset-bottom));text-align:center}' +
    '#twkv .p{display:block;margin:0 auto 14px;background:#fff;border-radius:8px;box-shadow:0 2px 10px rgba(58,34,37,.13);overflow:hidden;max-width:900px;width:100%;position:relative}#twkv .p canvas,#twkv .p img{display:block;width:100%;height:auto}' +
    '#twkv .m{font-size:17px;line-height:1.6;padding:56px 16px;max-width:520px;margin:0 auto}#twkv .bar{height:8px;border-radius:8px;background:#fff;overflow:hidden;margin:14px auto 0;max-width:260px}#twkv .bar i{display:block;height:100%;width:8%;background:#EF406E;transition:width .2s}' +
    '#twkv iframe{display:block;width:100%;height:100%;border:0;background:#fff;border-radius:8px}#twkv .b.fr{padding:10px;overflow:hidden}@media(max-width:600px){#twkv .h{padding-left:10px;padding-right:10px;gap:8px}#twkv .h b{font-size:15px}#twkv button{min-width:82px;padding:0 14px}}';
  var box = null, state = null;
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  /* איזה קובץ זה, ואיך מציגים ומורידים אותו */
  function kind(u) {
    var x; try { x = new URL(u, location.href); } catch (e) { return null; } var h = x.hostname, p = x.pathname, m;
    var wix = /(^|\.)(usrfiles\.com|filesusr\.com|wixstatic\.com|talkwithkids\.co\.il)$/.test(h) || h === 'hen-kalimian.github.io';
    if (wix && /\.pdf$/i.test(p)) return { k: 'pdf', u: x.href, e: 'pdf' };
    if (wix && (m = /\.(png|jpe?g|webp|gif)$/i.exec(p))) return { k: 'img', u: x.href, e: m[1].toLowerCase() };
    if (wix && (m = /\.(pptx?|docx?)$/i.exec(p))) return { k: 'frame', u: x.href, e: m[1].toLowerCase(), fr: 'https://view.officeapps.live.com/op/embed.aspx?src=' + encodeURIComponent(x.href) };
    if (wix && /\.mp4$/i.test(p)) return { k: 'vid', u: x.href, go: x.href };
    if (h === 'drive.google.com' && (m = /\/file\/d\/([\w-]+)/.exec(p))) return { k: 'note', u: x.href, go: 'https://drive.google.com/uc?export=download&id=' + m[1] };
    if (h === 'docs.google.com' && (m = /^\/document\/d\/([\w-]+)/.exec(p))) return { k: 'frame', u: x.href, fr: 'https://docs.google.com/document/d/' + m[1] + '/preview', go: 'https://docs.google.com/document/d/' + m[1] + '/export?format=docx' };
    return null;
  }
  function name(a) { var t = a.querySelector('.t, b, h2, h3'); t = ((t || a).textContent || '').replace(/\s+/g, ' ').trim(); return t && t.length < 90 && !/^(להורדה|הורדה|לצפייה|לחצי כאן|לחצו כאן|PDF)$/.test(t) ? t : (a.getAttribute('aria-label') || a.title || 'קובץ מהאתר'); }
  function lib(cb, no) {
    if (window.pdfjsLib) return cb(window.pdfjsLib);
    var def = window.define; window.define = undefined; /* האתר משתמש ב-AMD, והספרייה צריכה להירשם על window */
    var s = document.createElement('script'); s.src = B + 'pdf.min.js'; s.onload = function () { window.define = def; if (!window.pdfjsLib) return no(); window.pdfjsLib.GlobalWorkerOptions.workerSrc = B + 'pdf.worker.min.js'; cb(window.pdfjsLib); }; s.onerror = function () { window.define = def; no(); }; document.head.appendChild(s);
  }
  function close(back) {
    if (!box) return; var s = state; state = null; if (s.io) s.io.disconnect(); if (s.pdf) try { s.pdf.destroy(); } catch (e) { } if (s.obj) URL.revokeObjectURL(s.obj);
    box.parentNode.removeChild(box); box = null; document.documentElement.style.overflow = s.of; document.body.style.overflow = s.bf; removeEventListener('keydown', keys, true);
    if (s.pushed && !back) { skip = 1; history.back(); setTimeout(function () { skip = 0; }, 600); }
    scrollTo(0, s.y); if (s.from && s.from.isConnected) try { s.from.focus({ preventScroll: true }); } catch (e) { }
  }
  var skip = 0;
  addEventListener('popstate', function (e) { if (skip) { skip = 0; e.stopImmediatePropagation(); return; } if (box) { e.stopImmediatePropagation(); close(true); } }, true);
  function keys(e) {
    if (!box) return; if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); }
    if (e.key === 'Tab') { var f = [].slice.call(box.querySelectorAll('button:not([disabled])')); if (!f.length) return; var i = f.indexOf(document.activeElement); e.preventDefault(); f[(i + (e.shiftKey ? f.length - 1 : 1)) % f.length].focus(); }
  }
  function get(s, u, cb, no) {
    fetch(u).then(function (r) {
      if (!r.ok) throw 0; var n = +r.headers.get('Content-Length') || 0, got = 0, parts = [], type = r.headers.get('Content-Type') || '';
      if (!r.body || !r.body.getReader) return r.blob(); var rd = r.body.getReader();
      return (function next() { return rd.read().then(function (o) { if (o.done) return new Blob(parts, { type: type }); parts.push(o.value); got += o.value.length; var i = box && state === s && box.querySelector('.bar i'); if (i && n) i.style.width = Math.max(8, Math.round(got / n * 100)) + '%'; return next(); }); })();
    }).then(function (b) { if (state === s) cb(b); }).catch(function () { if (state === s) no(); });
  }
  function save(s) {
    if (s.f.go) { location.href = s.f.go; return; } if (!s.blob) return;
    var fn = s.t.replace(/[\\/:*?"<>|]/g, '').slice(0, 80) + '.' + s.f.e, mob = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    /* באייפון ובאייפד: חלון השמירה של המכשיר (שמירה לקבצים, לתמונות, הדפסה, וואטסאפ) */
    if (mob && navigator.canShare) try { var file = new File([s.blob], fn, { type: s.blob.type }); if (navigator.canShare({ files: [file] })) { navigator.share({ files: [file] }).catch(function (e) { if (e && e.name !== 'AbortError') link(s, fn); }); return; } } catch (e) { }
    link(s, fn);
  }
  function link(s, fn) {
    if (/FBAN|FBAV|FB_IAB|Instagram/i.test(navigator.userAgent)) { location.href = s.f.u; return; } /* דפדפן פנימי של אינסטגרם ופייסבוק לא שומר קובץ מתוך העמוד */
    s.obj = s.obj || URL.createObjectURL(s.blob); var a = document.createElement('a'); a.href = s.obj; a.download = fn; a.setAttribute('data-twkv', '1'); document.body.appendChild(a); a.click(); document.body.removeChild(a); }
  function fail(s) { if (state !== s) return; var u = s.f.u; close(); location.href = u; }
  function pages(s, b) {
    lib(function (P) {
      b.arrayBuffer().then(function (buf) { return P.getDocument({ data: buf, cMapUrl: 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/cmaps/', cMapPacked: true, standardFontDataUrl: 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/standard_fonts/' }).promise; }).then(function (pdf) {
        if (state !== s) { pdf.destroy(); return; } s.pdf = pdf;
        return pdf.getPage(1).then(function (p1) {
          if (state !== s) return; var v = p1.getViewport({ scale: 1 }), bd = box.querySelector('.b'); bd.innerHTML = '';
          function off(d) { var c = d.querySelector('canvas'); if (c) { c.width = c.height = 0; d.removeChild(c); d.__on = 0; } }
          function on(d) {
            if (d.__on) return; d.__on = 1; pdf.getPage(d.__n).then(function (p) {
              if (state !== s || !d.__on) return; var w = d.clientWidth, v1 = p.getViewport({ scale: 1 }), z = Math.min(w * Math.min(devicePixelRatio || 1, 2.5), 1800) / v1.width, vp = p.getViewport({ scale: z }), c = document.createElement('canvas');
              c.width = Math.round(vp.width); c.height = Math.round(vp.height); d.style.aspectRatio = v1.width + '/' + v1.height; return p.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise.then(function () { if (state === s && d.__on) { d.innerHTML = ''; d.appendChild(c); } });
            }).catch(function () { d.__on = 0; });
          }
          s.io = new IntersectionObserver(function (l) { l.forEach(function (x) { if (x.isIntersecting) on(x.target); else off(x.target); }); }, { root: bd, rootMargin: '900px 0px' });
          for (var i = 1; i <= pdf.numPages; i++) { var d = document.createElement('div'); d.className = 'p'; d.__n = i; d.style.aspectRatio = v.width + '/' + v.height; d.setAttribute('role', 'img'); d.setAttribute('aria-label', s.t + ', עמוד ' + i + ' מתוך ' + pdf.numPages); bd.appendChild(d); s.io.observe(d); }
        });
      }).catch(function () { fail(s); });
    }, function () { fail(s); });
  }
  function open(f, t, from) {
    if (box) close(true); if (!document.getElementById('twkvc')) { var st = document.createElement('style'); st.id = 'twkvc'; st.textContent = CSS; document.head.appendChild(st); }
    var s = state = { f: f, t: t, from: from, y: scrollY, of: document.documentElement.style.overflow, bf: document.body.style.overflow };
    box = document.createElement('div'); box.id = 'twkv'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', t);
    box.innerHTML = '<div class="h"><button type="button" class="c">סגירה</button><b>' + esc(t) + '</b><button type="button" class="d"' + (f.go ? '' : ' disabled') + '>הורדה</button></div><div class="b"><div class="m" role="status">רגע, הקובץ נפתח<div class="bar"><i></i></div></div></div>';
    document.body.appendChild(box); document.documentElement.style.overflow = 'hidden'; document.body.style.overflow = 'hidden';
    box.querySelector('.c').onclick = function () { close(); }; var dn = box.querySelector('.d'), bd = box.querySelector('.b'); dn.onclick = function () { save(s); };
    addEventListener('keydown', keys, true); try { history.pushState(history.state, '', location.href); s.pushed = 1; } catch (e) { } box.querySelector('.c').focus({ preventScroll: true });
    if (f.k === 'note') { bd.innerHTML = '<div class="m">הקובץ הזה נפתח באפליקציית TouchChat.<br>לחצו על "הורדה", ואחר כך פתחו אותו מתוך האפליקציה.</div>'; return; }
    if (f.k === 'vid') { dn.style.visibility = 'hidden'; bd.innerHTML = '<div class="p"><video controls playsinline autoplay src="' + esc(f.u) + '" style="display:block;width:100%;max-height:78vh;background:#000"></video></div>'; return; }
    if (f.k === 'frame') { bd.className = 'b fr'; bd.innerHTML = '<iframe title="' + esc(t) + '" src="' + esc(f.fr) + '"></iframe>'; if (!f.go) get(s, f.u, function (b) { s.blob = b; dn.disabled = false; }, function () { s.f.go = f.u; dn.disabled = false; }); return; }
    get(s, f.u, function (b) {
      s.blob = b; dn.disabled = false; if (f.k === 'pdf') return pages(s, b);
      var im = new Image(); im.alt = t; im.onload = function () { if (state !== s) return; bd.innerHTML = '<div class="p"></div>'; bd.firstChild.appendChild(im); }; im.onerror = function () { fail(s); }; im.src = s.obj = URL.createObjectURL(b);
    }, function () { fail(s); });
  }
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || /participant-page/.test(location.pathname)) return;
    var a = e.target.closest && e.target.closest('a[href]'); if (!a || a.hasAttribute('data-twkv') || a.closest('#twkv')) return;
    var f = kind(a.href); if (!f) return; if ((f.k === 'img' || f.k === 'vid') && !a.closest('#twkfld,#twkdl') && !/\/ugd\//.test(a.href)) return;
    e.preventDefault(); e.stopPropagation(); open(f, name(a), a);
  }, true);
  window.__twkOpenFile = function (u, t) { var f = kind(u); if (f) open(f, t || 'קובץ מהאתר'); return !!f; };
})();
