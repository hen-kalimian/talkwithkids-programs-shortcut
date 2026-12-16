/* עיצוב נקי ואחיד לדפי השיעורים בכל הקורסים (חן, 17.12.26): גופן אחד, מסגרת אחת דקה, כל הכפתורים באותה צורה ובאותו אורך,
   בלי רקעים צבעוניים ובלי שורות ריקות. שכבת תצוגה בלבד, התוכן בוויקס לא משתנה. לא להוסיף צבעים, רקעים או סוגי מסגרת נוספים. */
(function () {
  try {
    if (window.top !== window.self || window.__twkCourseStyle) return;
    window.__twkCourseStyle = 1;
    var F = 'wfont_6480a3_17c8ea3cc16a45079e47f5a5f91a7206,wf_17c8ea3cc16a45079e47f5a5f,orig_open_sans_hebrew,"Open Sans",Arial,sans-serif';
    var S = '[data-hook="program-step"] ', B = S + 'a[data-hook~="button-viewer"],' + S + '.twk-tl summary';
    var css = S + '.twk-root,' + S + '.twk-root p,' + S + '.twk-root span,' + S + '.twk-root li,' + S + '.twk-root h1,' + S + '.twk-root h2,' + S + '.twk-root h3,' + S + '.twk-root h4{font-family:' + F + '!important}'
      + S + '.twk-root p span,' + S + '.twk-root li span,' + S + '.twk-root h1 span,' + S + '.twk-root h2 span,' + S + '.twk-root h3 span,' + S + '.twk-root h4 span{color:#3A3236!important;background-color:transparent!important}'
      + S + '.twk-root a:not([data-hook~="button-viewer"]) span,' + S + '.twk-root a:not([data-hook~="button-viewer"]){color:#B8236B!important}'
      + S + '.twk-root>*{margin-top:0!important;margin-bottom:0!important}'
      + S + '.twk-root>.twk-hide{display:none!important}'
      + S + '.twk-root>.twk-gap{height:10px!important;min-height:0!important;overflow:hidden!important;padding:0!important}'
      + S + '.twk-root>.twk-media,' + S + '.twk-root>.twk-tl{margin-top:12px!important}'
      + S + '.twk-root>.twk-btn{margin-top:10px!important}'
      + S + '.twk-root>.twk-btn *{max-width:100%}'
      + B + '{display:flex!important;align-items:center!important;justify-content:center!important;gap:10px;box-sizing:border-box!important;width:100%!important;max-width:420px!important;height:auto!important;min-height:44px!important;margin:0 auto!important;padding:10px 16px!important;background:#fff!important;border:1px solid #EBC3CF!important;border-radius:8px!important;box-shadow:none!important;color:#3A3236!important;font-family:' + F + '!important;font-size:14px!important;font-weight:400!important;line-height:1.45!important;text-align:center!important;text-decoration:none!important}'
      + S + 'a[data-hook~="button-viewer"] *{color:#3A3236!important;font-family:' + F + '!important;font-size:14px!important;font-weight:400!important;background:transparent!important}'
      + S + 'a[data-hook~="button-viewer"]:hover,' + S + '.twk-tl summary:hover{background:#FFF7F9!important}'
      + S + '.twk-root div:has(>a[data-hook~="button-viewer"]){width:100%!important}'
      + S + '.twk-tl{background:transparent!important}'
      + S + '.twk-tl .twk-list{max-width:420px;box-sizing:border-box;margin:6px auto 0;border:1px solid #EBC3CF!important;border-radius:8px;overflow:hidden;background:#fff}'
      + S + '.twk-tl button{border-top:1px solid #F6E6EB!important}'
      + S + '.twk-tl button b{background:transparent!important;color:#B8236B!important;min-width:42px!important;padding:0!important}'
      + S + '.twk-tl button:hover{background:#FFF7F9!important}';
    function kind(c) {
      if (c.classList.contains('twk-tl')) return 'tl';
      if (c.querySelector('a[data-hook~="button-viewer"]')) return 'btn';
      if (c.querySelector('iframe,img,video,figure,svg,table,hr,input,canvas,[data-hook*="video"],[data-hook*="file"],[data-hook*="gallery"],[data-hook*="html"]') || /^(FIGURE|IFRAME|IMG|TABLE|HR|DETAILS)$/.test(c.tagName)) return 'media';
      return (c.textContent || '').replace(/[\s\u200b\u200e\u200f\ufeff]/g, '') ? 'text' : 'empty';
    }
    function root(step) {
      var best = null, n = 0;
      [].forEach.call(step.querySelectorAll('div'), function (d) {
        if (d.closest('figure,a,details')) return;
        var k = 0; for (var c = d.firstElementChild; c; c = c.nextElementSibling) if (/^(P|FIGURE|H1|H2|H3|DETAILS)$/.test(c.tagName) || c.querySelector('p,figure,a[data-hook~="button-viewer"],iframe')) k++;
        if (k > n) { n = k; best = d; }
      });
      return best;
    }
    function tick() {
      if (!/\/participant-page\//.test(location.pathname)) return;
      if (!document.getElementById('twk-course-css')) { var st = document.createElement('style'); st.id = 'twk-course-css'; st.textContent = css; (document.head || document.documentElement).appendChild(st); }
      var step = document.querySelector('[data-hook="program-step"]'); if (!step) return;
      var r = root(step); if (!r) return;
      [].forEach.call(step.querySelectorAll('.twk-root'), function (o) { if (o !== r) o.classList.remove('twk-root'); });
      r.classList.add('twk-root');
      var kids = [].slice.call(r.children), ks = kids.map(kind);
      kids.forEach(function (c, i) {
        var hide = false, gap = false;
        if (ks[i] === 'empty') {
          var a = i - 1; while (a >= 0 && ks[a] === 'empty') a--;
          var b = i + 1; while (b < ks.length && ks[b] === 'empty') b++;
          gap = a === i - 1 && a >= 0 && b < ks.length && ks[a] === 'text' && ks[b] === 'text';
          hide = !gap;
        }
        c.classList.toggle('twk-hide', hide); c.classList.toggle('twk-gap', gap);
        c.classList.toggle('twk-btn', ks[i] === 'btn'); c.classList.toggle('twk-media', ks[i] === 'media' && i > 0);
      });
    }
    setInterval(tick, 500); tick();
  } catch (e) { /* לא שוברים את האתר */ }
})();
