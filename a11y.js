/* נגישות האתר (חן אישרה 24.12.26): בלי לשנות מבנה, גופנים או גדלים.
   1. טקסט קטן ורוד וכפתורים ורודים: גוון #D3295F במקום #EF406E, כדי שהניגודיות תעמוד בתקן (4.5). כותרות גדולות ולוגו לא משתנים.
   2. שמות השדות בטפסים: טקסט כהה במקום לבן על ורוד בהיר.
   3. תיאורי תמונות, כותרת ראשית לקורא מסך, ושם הלשונית של הסל.
   לא פועל באזורי הקורסים והפורטל. ביטול: להסיר את הקטע מ-loader.js. */
(function () {
  if (window.top !== window.self || window.__twkA11y) return; window.__twkA11y = 1;
  var SKIP = /^\/(participant-page|challenge-page|account|members?|kids)(\/|$)/;
  var ALT = {
 "57b054_70b5e22aee8f429688eb8c753c5d6d10": "",
 "6480a3_3773fc12d9974788b3ccb8355a84166d": "החנות שלי",
 "57b054_b3fdd03e3ec441aa9a21b85678fbf331": "חן מלמדת ילד קריאה בעזרת החוברת קוראים בקלות",
 "57b054_b9fef0a845794f41b5be3ad50a47d55b": "חן יושבת ומשוחחת עם אשת מקצוע",
 "57b054_0238f0fee5d4497cb0a33689e5d786e1": "חן משחקת עם ילד ליד שולחן קטן",
 "57b054_1ad0acef762e4549a5be4ae10ddf80a6": "מספרים בקלות: קלפי מספרים עם תומכי זיכרון",
 "57b054_3ca7ede083514d0a983ee452a157d694": "חן מצביעה למטה בשתי ידיים",
 "57b054_0e6212d797e04e5e8ce5efd105bdfedf": "חן פותחת את ערכת ההכנה לכיתה א׳ ומחזיקה את חוברת הילדים",
 "57b054_158f3a9abe094dd8b7998961e38d9c0d": "ילד מחזיק את הספר האותיות הסודיות של גיא",
 "57b054_94d7c38d00434d52b129e7ec1d2b5d99": "חן משחקת עם ילד ברכבת צעצוע על הרצפה",
 "57b054_2f01aee0947140bda117edd0d5229d4d": "חן מחזיקה את הערכה לתוכנית הליווי וקלפי תומכי זיכרון",
 "57b054_0fef034b7ed44987a46854a0b91769de": "חן וילד לומדים יחד בטאבלט",
 "57b054_2a35df768c14425d8422035aae525338": "ביקורת 5 כוכבים בגוגל משירה: ממליצה ב-100%, אין מה להתלבט! התוכנית חווייתית ומהנה, הילדים משתפים פעולה בכיף, והכי חשוב, הם לומדים",
 "57b054_d55027c1be3b46ddbda2a2856f2f5c3a": "הודעה באינסטגרם: קסם אמיתי חד משמעי! גם עם ילדים בכיתות גבוהות יותר שטרם הצליחו לרכוש את הקריאה. מדהימה שאת",
 "57b054_e520c5e4c5aa49ac85633d0aba6a3a8b": "המלצה בוואטסאפ עם סרטון של ילד מצביע על לוח אותיות: אני מתרגשת, לפני חודש הוא לא ידע את האותיות!",
 "57b054_cb4e60414f234a919d7562fff3b6e8ad": "ביקורת 5 כוכבים בגוגל מאדווה: ההדרכות שלה מאוד ממוקדות ומקצועיות, פרקטיות, וכוללות מגוון חומרים אסתטיים שניתן להשתמש בהם כבר מהרגע הראשון",
 "57b054_577f76d36b23465dbbc9c72ccccb1888": "המלצה בוואטסאפ מהילה: אני מברכת אותך ועליך. גם בעלי אומר לי כל הזמן שאת אחת הבחירות הטובות שלנו בשנים האחרונות",
 "57b054_08b841fbc88640f9a0d8b44844e0b2d0": "ביקורת 5 כוכבים בגוגל ממור: תוכנית ההכשרה מקצועית, איכותית ומדויקת להכנה לכיתה א׳. הילדים מרותקים ונהנים מהלמידה, והם זוכרים את האותיות",
 "57b054_4871fd4cec554a08b5ef11deeba50a12": "חן וילד לומדים יחד בטאבלט",
 "a6dc54_58bcb43d4b9846ca82186e768020fa45": "",
 "57b054_a43a5095529848989c38fc6631c91316": "חן וילד לומדים יחד בטאבלט",
 "57b054_851111c78ccc4f7b99fa176aa88656f7": "המלצה באינסטגרם מליאת: 4 עד 5 חודשים אחרי שרכשנו את הסדנה, היא למדה את כל הניקוד ומצליחה לקרוא משפטים קצרים מסיפורים. היא בת 5.5, בגן חובה",
 "57b054_5bb44622c1fe494d9558f38ca13f9f37": "המלצה בוואטסאפ מאמא לשני בנים, עם תמונות שלהם לומדים: הפכת את הלמידה להנאה. הם מחכים ליום ולשעה קבועה ויודעים את כל האותיות והמספרים",
 "57b054_4c0ee6b7369745098b10f8f1f623a9ea": "המלצה בוואטסאפ מאמא לילדה בת 5.5: היא מבקשת להיכנס לשיעורים, ותוך זמן קצר למדה לזהות את כל האותיות ולכתוב אותן",
 "57b054_4c4772d59dad4207839f12ee0a39c9d7": "לדבר עם ילדים, חן קלימיאן, קלינאית תקשורת",
 "57b054_e87e16012a3f445189bf35b2b1561b30": "ילדה מחייכת ומחזיקה טלפון גדול מקרטון"
};
  var st = document.createElement('style'); st.id = 'twk-a11y-css';
  st.textContent = '[data-twa~=c]{color:#D3295F!important}[data-twa~=b]{background-color:#D3295F!important}[data-twa~=b]:hover{filter:brightness(.94)}' +
    '[data-twa~=d]{background-color:#A06067!important}[data-twa~=e]{color:#8A4A52!important}' +
    '[data-twa~=i],[data-twa~=i]::placeholder{color:#27413C!important;opacity:1!important}[data-twa~=e]::placeholder{color:#8A4A52!important;opacity:1!important}' +
    '.cc-link{color:#D3295F!important}.cc-approve{background-color:#D3295F!important}';
  (document.head || document.documentElement).appendChild(st);
  function rgb(s) { var m = /rgba?\((\d+), (\d+), (\d+)(?:, ([\d.]+))?/.exec(s || ''); return m ? [+m[1], +m[2], +m[3], m[4] === undefined ? 1 : +m[4]] : null; }
  function pink(c) { return c && c[3] > .4 && c[0] >= 200 && c[0] <= 250 && c[1] >= 15 && c[1] <= 125 && c[2] >= 70 && c[2] <= 160 && !(c[0] === 211 && c[1] === 41); }
  function brown(c) { return c && c[3] > .4 && c[0] === 184 && c[1] === 136 && c[2] === 141; }
  function tag(e, k) { var v = e.getAttribute('data-twa') || ''; if ((' ' + v + ' ').indexOf(' ' + k + ' ') < 0) e.setAttribute('data-twa', (v + ' ' + k).trim()); }
  function own(e) { for (var n = e.firstChild; n; n = n.nextSibling) if (n.nodeType === 3 && n.nodeValue.trim()) return true; return false; }
  function scan() {
    if (SKIP.test(location.pathname) || !document.body) return;
    var i, e, s, c, px;
    var btn = document.querySelectorAll('a,button,[role=button]');
    for (i = 0; i < btn.length; i++) {
      e = btn[i]; if (e.className && /twk-|cc-/.test(String(e.className))) continue;
      s = getComputedStyle(e); c = rgb(s.backgroundColor);
      if (s.backgroundImage === 'none' && e.innerText && e.innerText.trim()) { if (pink(c)) tag(e, 'b'); else if (brown(c)) tag(e, 'd'); }
    }
    var tx = document.querySelectorAll('a,button,span,p,h1,h2,h3,h4,h5,h6,label,div[data-hook]');
    for (i = 0; i < tx.length; i++) {
      e = tx[i]; if (!own(e) || e.closest('.twk-timer,.twk-games-btn')) continue;
      s = getComputedStyle(e); px = parseFloat(s.fontSize);
      if (px >= 24 || (px >= 18.66 && +s.fontWeight >= 700)) { if (px >= 26 || !/^rgb\(231, 19, 75/.test(s.color)) continue; }
      c = rgb(s.color);
      if (c && c[0] > 240 && c[1] > 240 && c[2] > 240) { /* טקסט לבן קטן: אם הרקע הקרוב ורוד, מכהים את הרקע */
        for (var q = e, j = 0; q && j < 10; q = q.parentElement, j++) { var g = getComputedStyle(q), k = rgb(g.backgroundColor); if (g.backgroundImage !== 'none') break; if (k && k[3] > .05) { if (pink(k)) tag(q, 'b'); else if (brown(k)) tag(q, 'd'); break; }
          var pv = q.previousElementSibling; if (pv && pv.getAttribute('data-testid') === 'container-bg') { if (pink(rgb(getComputedStyle(pv).backgroundColor))) tag(pv, 'b'); break; } }
        continue;
      }
      if (pink(c)) tag(e, 'c'); else if (brown(c)) tag(e, 'e');
    }
    var inp = document.querySelectorAll('input[placeholder],textarea[placeholder]');
    for (i = 0; i < inp.length; i++) {
      e = inp[i]; if (e.getAttribute('data-twa')) continue; c = rgb(getComputedStyle(e, '::placeholder').color);
      if (c && c[0] > 240 && c[1] > 240 && c[2] > 240) tag(e, 'i'); else if (c && c[0] === 173 && c[1] === 103) tag(e, 'e');
    }
    var im = document.images;
    for (i = 0; i < im.length; i++) {
      e = im[i]; var m = /media\/([^/~]+)/.exec(e.currentSrc || e.src || ''), a = m && Object.prototype.hasOwnProperty.call(ALT, m[1]) ? ALT[m[1]] : null;
      if (a !== null && e.alt !== a) e.alt = a;
      else if (a === null && e.closest('[data-testid=videoPlayer],wix-video,video-player') && !e.hasAttribute('alt')) e.alt = '';
    }
    var tt = document.querySelectorAll('.wixui-image[title]'); for (i = 0; i < tt.length; i++) if (/\.(png|jpe?g|webp|svg)$/i.test(tt[i].title)) tt[i].removeAttribute('title');
    var main = document.querySelector('main') || document.body, h1 = false, hs = main.querySelectorAll('h1,h2,h3,h4,h5,h6'), first = null;
    for (i = 0; i < hs.length; i++) { if (hs[i].tagName === 'H1' || hs[i].getAttribute('aria-level') === '1') h1 = true; else if (!first && hs[i].innerText.trim() && hs[i].offsetHeight) first = hs[i]; }
    if (!h1 && !first) { var best = 0, ps = main.querySelectorAll('p,span'); for (i = 0; i < ps.length; i++) { if (!own(ps[i]) || !ps[i].offsetHeight) continue; var z = parseFloat(getComputedStyle(ps[i]).fontSize); if (z > best && z >= 24) { best = z; first = ps[i].closest('p') || ps[i]; } } }
    if (!h1 && !first) { var ti = main.querySelector('img[src*="6480a3_f526bd49e4874b8bad8fcb88a3e0452b"]'); if (ti) first = ti.parentElement; } /* צור קשר: הכותרת היא תמונה */
    if (!h1 && first && !main.querySelector('iframe[src*="-new/p1.html"]')) { first.setAttribute('role', 'heading'); first.setAttribute('aria-level', '1'); }
    if (/^\/cart-page/.test(location.pathname) && /^Cart Page/.test(document.title)) document.title = document.title.replace('Cart Page', 'סל הקניות');
  }
  function safe() { try { scan(); } catch (x) { /* לא שוברים את האתר */ } }
  var t = 0; function later() { if (!t) t = setTimeout(function () { t = 0; safe(); }, 500); }
  function start() { safe(); new MutationObserver(later).observe(document.body, { childList: true, subtree: true }); addEventListener('load', later); }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
