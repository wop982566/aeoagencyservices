/* Cookies and Google Analytics (through Google Tag Manager, GTM-NPQP253L).
   Where the law wants a yes first (Europe, the UK, Switzerland, Quebec, Brazil) nothing at all is loaded from Google before the visitor accepts.
   Everywhere else counting starts after the page is ready, the notice says so, and one click turns it off. A browser that sends "do not sell or share" counts as a no.
   Google's Consent Mode is set as well, with its own country check, for visitors whose clock doesn't match where they are.
   Only analytics is asked for, so the advertising settings stay off. The notice itself is in src/app.js. */
(function () {
  var W = window, z = '', v = '', on = 0, live = /(^|\.)aeoagencyservices\.com$/.test(location.hostname);
  try { z = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; v = localStorage.cookies || '' } catch (e) {}
  var ask = /^(Europe|Arctic)\/|^Atlantic\/(Azores|Canary|Fa|Madeira|Reykjavik|Jan)|^Asia\/(Nicosia|Famagusta)|^America\/(Toronto|Montreal|Blanc-Sablon|Sao_Paulo|Bahia|Fortaleza|Recife|Maceio|Belem|Araguaina|Santarem|Manaus|Cuiaba|Campo_Grande|Porto_|Boa_Vista|Rio_Branco|Eirunepe|Noronha)|^Brazil\//.test(z), gpc = navigator.globalPrivacyControl === true;
  W.dataLayer = W.dataLayer || [];
  W.gtag = function () { W.dataLayer.push(arguments) };
  function set(yes) { return {ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: yes ? 'granted' : 'denied'} }
  function begin() {
    var r = set(0); r.region = 'AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO GB CH BR CA-QC'.split(' ');
    gtag('consent', 'default', set(1)); gtag('consent', 'default', r);
    if (v == 'yes') gtag('consent', 'update', set(1));
  }
  function load() {
    if (on || !live) return; on = 1;
    W.dataLayer.push({'gtm.blocklist': ['html']});   // an old plug-in in Tag Manager that no longer exists and only slowed pages down
    W.dataLayer.push({'gtm.start': Date.now(), event: 'gtm.js'});
    var s = document.createElement('script'); s.async = 1; s.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-NPQP253L'; document.head.append(s);
  }
  W.ck = {ask: ask, choice: v || (gpc ? 'no' : ''), on: function () { return v ? v == 'yes' : !ask && !gpc },
    set: function (yes) {
      v = W.ck.choice = yes ? 'yes' : 'no'; try { localStorage.cookies = v } catch (e) {}
      if (yes) { if (!on) { W.dataLayer = []; begin(); load() } else gtag('consent', 'update', set(1)) }
      else { gtag('consent', 'update', set(0)); document.cookie.split(';').forEach(function (c) { var n = c.split('=')[0].trim(); if (/^_g(a|id|at)/.test(n)) ['', location.hostname, '.' + location.hostname.replace(/^www\./, '')].forEach(function (d) { document.cookie = n + '=;path=/;max-age=0' + (d ? ';domain=' + d : '') }) }) }
    }};
  ['pageshow', 'storage'].forEach(function (e) { addEventListener(e, function () {
    var n = ''; try { n = localStorage.cookies || '' } catch (x) {}
    if (n && n != v) { W.ck.set(n == 'yes'); var c = document.querySelector('.cn'); if (c) c.remove() }
  }) });
  if (W.ck.on()) { begin(); addEventListener('load', function () { setTimeout(function () { W.ck.on() && load() }, 1200) }) }
})();
