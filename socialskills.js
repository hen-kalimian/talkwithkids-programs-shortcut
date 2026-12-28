/* מד הרגשות להורדה בדף "מיומנויות חברתיות" (חן, 28.12.26), בלי עורך. כרטיס בסוף רשימת הקבצים. */
(function () {
  if (window.__twkSocial) return; window.__twkSocial = 1;
  var PDF = 'https://www.talkwithkids.co.il/_files/ugd/57b054_1ebf798c8948421fa4c0b00fa9e3fcab.pdf';
  var IMG = 'https://static.wixstatic.com/media/57b054_f1230d2d17d843c5b0be72cf5b05bca3~mv2.png/v1/fit/w_900,h_640,al_c,q_85/gauge.png';
  var SEC = 'comp-lvt4c2yg';
  var css = document.createElement('style');
  css.textContent = '#' + SEC + '{padding-bottom:var(--twk-g,420px)!important}' +
    '.twk-gauge{position:absolute;bottom:24px;left:50%;transform:translateX(-50%);width:440px;max-width:88%;box-sizing:border-box;direction:rtl;text-align:center;text-decoration:none!important;display:block;z-index:3}' +
    '.twk-gauge img{display:block;width:100%;height:auto;aspect-ratio:1.414;border-radius:14px;box-shadow:0 4px 14px rgba(184,35,107,.14)}' +
    '.twk-gauge b,.twk-gauge b *{display:block;margin:12px 0 10px;font-family:Rubik,"Open Sans",Arial,sans-serif!important;font-weight:700!important;font-size:20px!important;line-height:1.3!important;color:#3a2433}' +
    '.twk-gauge span{display:inline-block;background:#D14175;color:#fff;font:700 17px/1.2 Rubik,"Open Sans",Arial,sans-serif;padding:11px 26px;border-radius:999px}';
  function on() { return /^\/socialskills\/?$/.test(location.pathname); }
  setInterval(function () {
    if (!on()) return;
    var s = document.getElementById(SEC); if (!s) return;
    if (!css.isConnected) document.head.appendChild(css);
    var a = s.querySelector('.twk-gauge');
    if (!a) {
      a = document.createElement('a'); a.className = 'twk-gauge'; a.href = PDF; a.target = '_blank'; a.rel = 'noopener';
      a.innerHTML = '<img alt="מד הרגשות שלי: חמש דמויות מ״מצוין״ עד ״ממש לא טוב״" src="' + IMG + '"><b>מד הרגשות שלי</b><span>להורדה ולהדפסה</span>';
      s.appendChild(a);
    }
    var h = (a.offsetHeight + 60) + 'px'; if (s.style.getPropertyValue('--twk-g') !== h) s.style.setProperty('--twk-g', h);
  }, 700);
})();
