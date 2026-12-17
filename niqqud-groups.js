/* דרגה שלישית בקורס המשחקים (חן, 17.12.26): בתוך "קוראים בקלות" רואים רק את רשימת סימני הניקוד,
   ובלחיצה על סימן נפתחים השלבים שלו. ויקס תומך רק בנושא ושלבים, לכן זו שכבת תצוגה בלבד מעל הרשימה:
   לא משנה שום שלב באתר. הניקוד של השלב הפעיל נפתח לבד. */
(function () {
  if (window.__twkNq) return; window.__twkNq = 1;
  var PROG = 'b0f07b62', SEC = 'קוראים בקלות';
  var GROUPS = [
    ['מתחילים', /^(חזרה על כל האותיות|כתיב פונטי)/],
    ['קמץ ופתח', /^קמץ ופתח/],
    ['דגש ושין-סין', /^(דגש|ש-שמאל|שין)/],
    ['שווא', /^שווא/],
    ['חיריק', /^חיריק/],
    ['חולם', /^חולם/],
    ['שורוק וקובוץ', /^(שורוק|קובוץ)/],
    ['צירה וסגול', /^(צירה|סגול)/]
  ];
  /* הקבוצה לפי הסימן שבתחילת שם השלב, כי "רמה 2: חיריק עם קמץ ופתח" שייך לחיריק */
  var open = null, touched = false;
  function css() {
    if (document.getElementById('twk-nq-css')) return;
    var s = document.createElement('style'); s.id = 'twk-nq-css';
    s.textContent =
      '.twk-nq-h{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;box-sizing:border-box;margin:6px 0 2px;padding:11px 14px;border:1px solid #FBC5D6;border-radius:12px;background:#FDE1EA;color:#4A2C3A;font:700 15px/1.3 Rubik,"Open Sans",Arial,sans-serif;cursor:pointer;text-align:right;direction:rtl}' +
      '.twk-nq-h:hover{background:#FBD3E0}' +
      '.twk-nq-h small{font-weight:500;font-size:12.5px;color:#B8236B;margin-inline-start:6px}' +
      '.twk-nq-h i{flex:none;width:9px;height:9px;border-left:2px solid #B8236B;border-bottom:2px solid #B8236B;transform:rotate(-45deg);transition:transform .2s;margin-top:-4px}' +
      '.twk-nq-h.on i{transform:rotate(135deg);margin-top:4px}' +
      '.twk-nq-in{padding-inline-start:14px!important}';
    document.head.appendChild(s);
  }
  function groupOf(t) { var x = t.replace(/^לילדים\s*-?\s*/, ''); for (var i = 0; i < GROUPS.length; i++) if (GROUPS[i][1].test(x)) return i; return -1; }
  function shortT(t, g) {
    var x = t.replace(/^לילדים\s*-?\s*/, '');
    if (g >= 0) { var n = GROUPS[g][0]; if (x.indexOf(n + ' - רמה') === 0) x = x.slice(n.length + 3); }
    return x;
  }
  function run() {
    if (location.pathname.indexOf(PROG) < 0) return;
    var secs = document.querySelectorAll('[data-hook="section-list-item"]');
    for (var k = 0; k < secs.length; k++) {
      var sec = secs[k], head = sec.querySelector('[data-hook$="accordion-button"]');
      if (!head || head.textContent.trim().indexOf(SEC) !== 0) continue;
      var ul = sec.querySelector('[data-hook="sidebar-layout-for-participant__stepsListTiles"] ul') || sec.querySelector('[data-hook$="stepsListTiles"] ul');
      if (!ul) continue;
      css();
      var lis = [].slice.call(ul.children).filter(function (e) { return e.tagName === 'LI'; });
      var minC = 99; lis.forEach(function (li) { minC = Math.min(minC, li.classList.length); });
      var items = lis.map(function (li) {
        var p = li.querySelector('button p') || li.querySelector('p');
        var orig = p ? (p.getAttribute('data-twk-t') || p.textContent.trim()) : '';
        return { li: li, p: p, t: orig, g: groupOf(orig), act: li.classList.length > minC };
      });
      if (open === null || !touched) { items.forEach(function (it) { if (it.act && it.g >= 0) open = it.g; }); }
      var first = {};
      items.forEach(function (it) {
        if (it.p && !it.p.getAttribute('data-twk-t')) it.p.setAttribute('data-twk-t', it.t);
        var btn = it.li.querySelector('button:not(.twk-nq-h)');
        var h = it.li.querySelector('.twk-nq-h');
        if (it.g < 0) { if (h) h.remove(); it.li.style.display = ''; if (btn) { btn.style.display = ''; btn.classList.remove('twk-nq-in'); } return; }
        if (it.p) { var st = shortT(it.t, it.g); if (it.p.textContent !== st) it.p.textContent = st; }
        var isFirst = !first[it.g]; first[it.g] = 1;
        if (isFirst) {
          var cnt = items.filter(function (x) { return x.g === it.g; }).length;
          if (!h || h.getAttribute('data-g') !== String(it.g)) {
            if (h) h.remove();
            h = document.createElement('button'); h.type = 'button'; h.className = 'twk-nq-h'; h.setAttribute('data-g', it.g);
            h.innerHTML = '<span></span><i></i>';
            h.addEventListener('click', function (ev) { ev.preventDefault(); ev.stopPropagation(); var g = +this.getAttribute('data-g'); touched = true; open = open === g ? -1 : g; run(); }, true);
            it.li.insertBefore(h, it.li.firstChild);
          }
          var lab = GROUPS[it.g][0] + '<small>' + cnt + (cnt === 1 ? ' שלב' : ' שלבים') + '</small>';
          var sp = h.querySelector('span'); if (sp.innerHTML !== lab) sp.innerHTML = lab;
          h.classList.toggle('on', open === it.g);
          it.li.style.display = '';
        } else {
          if (h) h.remove();
          it.li.style.display = open === it.g ? '' : 'none';
        }
        if (btn) btn.classList.add('twk-nq-in');
        /* השלב הראשון יושב באותה שורה עם הכותרת: לפרוס אותו על כל הרוחב כמו שאר השלבים */
        if (isFirst) { it.li.style.flexWrap = 'wrap'; it.li.style.alignItems = 'stretch'; if (btn) { btn.style.width = '100%'; btn.style.flex = '0 0 100%'; btn.style.boxSizing = 'border-box'; } }
        /* סגור: בשורה הראשונה נשארת רק הכותרת, בלי ריווח של השלב שמתחתיה */
        var shut = open !== it.g;
        [].slice.call(it.li.children).forEach(function (c) { if (!c.classList.contains('twk-nq-h')) c.style.display = shut ? 'none' : ''; });
        if (isFirst) { it.li.style.minHeight = shut ? '0' : ''; it.li.style.height = shut ? 'auto' : ''; it.li.style.paddingTop = it.li.style.paddingBottom = shut ? '0' : ''; }
      });
    }
  }
  setInterval(run, 400);
})();
