/* דפי הנחיתה נפתחים מיד (חן, 29.12.26: "שפר כל מה שאפשר"). ויקס טוענת את התוכן המוטמע רק בסוף, אחרי 4 עד 9 שניות של מסך ריק.
   כאן החלק הראשון מוצג מיד מעל המקום שלו, ומוסר לבד ברגע שההטמעה של ויקס מוכנה מתחתיו. לא נוגעים בדף עצמו.
   נטען מהקטע "מהירות" בהגדרות האתר. דף שנבנה מחדש: לעדכן כאן את id של ההטמעה הראשונה; id שלא נמצא = לא קורה כלום. */
(function () {
  try {
    if (window.top !== window.self || window.__twkHero) return; window.__twkHero = 1;
    var G = 'https://hen-kalimian.github.io/', P = G + 'talkwithkids-prep-links/';
    var M = { course: ['comp-mvnq7uvn', P + 'course-new/p1.html'], book: ['comp-mvqgqdui', P + 'book-new/p1.html'], teach: ['comp-mvqzpqhg', P + 'teach-new/p1.html'],
      toddler: ['comp-mvuu16k4', P + 'toddler-new/p1.html'], autism: ['comp-myb6lpai', P + 'autism-new/p1.html'],
      vaad: ['comp-mvqhk9tx', P + 'vaad-new/p1.html'], sale: ['comp-mvnumvuh', P + 'sale-new/s1.html'], sale1: ['comp-mvr4gr5t', P + 'sale1-new/p1.html'], /* 31.12.26 */
      syllabus: ['comp-mxutla03', G + 'talkwithkids-training-links/syllabus.html'], coursesyllabus: ['comp-mxvr2h0f', G + 'talkwithkids-training-links/coursesyllabus.html'], mom: ['comp-mvlgaj87', G + 'writing-games/mom-landing/part1.html'],
      /* 31.12.26: דפים שנשארו לבנים עד 30 שניות. 1 בסוף = התצוגה המיידית נשארת (סרטון או שאלון: החלפה הייתה מתחילה אותם מהתחלה) */
      welcome: ['comp-mvira2a1', P + 'welcome.html', 1], welcome1: ['comp-mvirbwoe', G + 'talkwithkids-training-links/welcome.html', 1], how: ['comp-mvjoqp3g', G + 'talkwithkids-training-links/welcome-general.html', 1],
      ask: ['comp-mu2ytaus', G + 'talkwithkids-quiz-hachshara/', 1], workbook: ['comp-mv82ygsk', G + 'workbook-embed/'], 'welcome-mom': ['comp-mvirecwl', G + 'writing-games/mom-club-home/'] };
    M.call = ['comp-myeg9y0f', P + 'call-new/p1.html']; M.call1 = ['comp-myegb1sb', P + 'call1-new/p1.html']; /* 2.1.27 */
    var path = location.pathname, m = M[path.replace(/\//g, '')]; if (!m) return;
    var f = null, real = null, ready = false, done = false, t0 = Date.now();
    function place() {
      var c = document.getElementById(m[0]); if (!c) return false;
      var r = c.getBoundingClientRect(); if (r.width < 100 || r.height < 100) return false;
      var s = f.style; s.left = (r.left + window.pageXOffset) + 'px'; s.top = (r.top + window.pageYOffset) + 'px'; s.width = r.width + 'px'; s.height = r.height + 'px'; return true;
    }
    function stop() { if (done) return; done = true; clearInterval(t); if (f) f.remove(); }
    function tick() {
      if (location.pathname !== path) return stop();
      if (!document.body) return;
      if (!f) {
        var c = document.getElementById(m[0]); if (!c) { if (Date.now() - t0 > 15000) stop(); return; }
        if (c.querySelector('iframe')) return stop(); /* ויקס כבר הקדימה */
        f = document.createElement('iframe'); f.src = m[1]; f.title = 'תוכן הדף'; f.id = 'twk-early-hero';
        f.setAttribute('scrolling', 'no'); f.setAttribute('allow', 'fullscreen; autoplay'); f.setAttribute('allowfullscreen', '');
        f.style.cssText = 'position:absolute;border:0;margin:0;z-index:1;background:transparent;display:block';
        var st = document.createElement('style'); st.textContent = '.cc-wrap{z-index:9}'; document.head.appendChild(st); /* חלון העוגיות תמיד מעל */
        if (!place()) { f = null; return; }
        document.body.appendChild(f); return;
      }
      place();
      if (!real) {
        var c2 = document.getElementById(m[0]), i = c2 && c2.querySelector('iframe[src*="github.io"]');
        if (i && m[2]) { real = i; i.src = 'about:blank'; i.style.visibility = 'hidden'; return; } /* שלא יתנגנו שני סרטונים יחד */
        if (i) { real = i; i.addEventListener('load', function () { setTimeout(function () { ready = true; }, 700); }); setTimeout(function () { ready = true; }, 8000); }
      }
      /* מי שכבר לחצה בתוך התצוגה (סרטון, קרוסלה): לא מחליפים לה באמצע */
      if (ready && !m[2] && document.activeElement !== f) stop();
      if (!real && !m[2] && Date.now() - t0 > 60000) stop();
    }
    var t = setInterval(tick, 60); tick();
    window.addEventListener('resize', function () { if (f && !done) place(); });
  } catch (e) { /* לא שוברים את האתר */ }
})();
