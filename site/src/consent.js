/* Cookies and Google Analytics (through Google Tag Manager, GTM-NPQP253L).
   Where the law wants a yes first (Europe, the UK, Switzerland, Quebec, Brazil) nothing at all is loaded from Google before the visitor accepts.
   Everywhere else counting starts after the page is ready, the notice says so, and one click turns it off. A browser that sends "do not sell or share" counts as a no.
   Google's Consent Mode is set as well, with its own country check, for visitors whose clock doesn't match where they are.
   Only analytics is asked for, so the advertising settings stay off. The notice itself is in src/app.js. */
(function () {
  var W = window, z = '', v = '', on = 0, live = /(^|\.)aeoagencyservices\.com$/.test(location.hostname);
  try { z = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; v = localStorage.cookies || '' } catch (e) {}
  var ask = /^(Europe|Arctic)\/|^Atlantic\/(Azores|Canary|Fa|Madeira|Reykjavik|Jan)|^Asia\/(Nicosia|Famagusta)|^America\/(Toronto|Montreal|Blanc-Sablon|Sao_Paulo|Bahia|Fortaleza|Recife|Maceio|Belem|Araguaina|Santarem|Manaus|Cuiaba|Campo_Grande|Porto_|Boa_Vista|Rio_Branco|Eirunepe|Noronha)|^Brazil\//.test(z), gpc = navigator.globalPrivacyControl === true;
  /* who sent this visitor: an AI assistant, a search engine, a campaign or another website */
  var AI = {chatgpt: 'ChatGPT', openai: 'ChatGPT', perplexity: 'Perplexity', gemini: 'Gemini', copilot: 'Copilot', claude: 'Claude', grok: 'Grok', deepseek: 'DeepSeek', 'meta.ai': 'Meta AI'}, q = new URLSearchParams(location.search), from = '';
  try { from = new URL(document.referrer).hostname.replace(/^www\./, '') } catch (e) {}
  var hit = (from + ' ' + (q.get('utm_source') || '')).toLowerCase().match(/chatgpt|openai|perplexity|gemini|copilot|claude|grok|deepseek|meta\.ai/);
  W.wopAi = hit ? AI[hit[0]] : '';
  W.wopSource = function () {
    if (W.wopAi) return W.wopAi; var u = (q.get('utm_source') || '').slice(0, 40), s = from.match(/^(google|bing|duckduckgo|yahoo|ecosia|search\.brave)\b/);
    return u ? u + (q.get('utm_campaign') ? ' (' + q.get('utm_campaign').slice(0, 40) + ')' : '') : s ? s[1].replace('search.', '').replace(/^./, function (c) { return c.toUpperCase() }) + ' search' : from && from != location.hostname.replace(/^www\./, '') ? from : 'typed the address, a bookmark or an app';
  };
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
    var b = document.body.dataset, a = W.wopAi, f = '', g = document.querySelector('script[src*="app.js"]');
    try { a = a || sessionStorage.ai || ''; if (a) sessionStorage.ai = a; f = JSON.parse(localStorage.visits || '{}').s || '' } catch (e) {}
    W.wopPage = {page_group: b.g || 'other', page_topic: b.c || '', ai_source: a || 'none'}; gtag('set', 'user_properties', {first_source: f || W.wopSource()});
    W.dataLayer.push({'gtm.blocklist': ['html']});   // an old plug-in in Tag Manager that no longer exists and only slowed pages down
    W.dataLayer.push({'gtm.start': Date.now(), event: 'gtm.js'});
    var s = document.createElement('script'); s.async = 1; s.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-NPQP253L'; document.head.append(s);
    if (g) { s = document.createElement('script'); s.src = g.getAttribute('src').replace('app.js', 'track.js'); s.async = 1; document.head.append(s) }
  }
  W.ck = {ask: ask, choice: v || (gpc ? 'no' : ''), on: function () { return v ? v == 'yes' : !ask && !gpc },
    set: function (yes) {
      v = W.ck.choice = yes ? 'yes' : 'no'; try { localStorage.cookies = v } catch (e) {}
      if (yes) { if (!on) { W.dataLayer = []; begin(); load() } else gtag('consent', 'update', set(1)) }
      else { try { localStorage.removeItem('visits'); sessionStorage.removeItem('ai') } catch (e) {} gtag('consent', 'update', set(0)); document.cookie.split(';').forEach(function (c) { var n = c.split('=')[0].trim(); if (/^_g(a|id|at)/.test(n)) ['', location.hostname, '.' + location.hostname.replace(/^www\./, '')].forEach(function (d) { document.cookie = n + '=;path=/;max-age=0' + (d ? ';domain=' + d : '') }) }) }
    }};
  ['pageshow', 'storage'].forEach(function (e) { addEventListener(e, function () {
    var n = ''; try { n = localStorage.cookies || '' } catch (x) {}
    if (n && n != v) { W.ck.set(n == 'yes'); var c = document.querySelector('.cn'); if (c) c.remove() }
  }) });
  if (W.ck.on()) { begin(); addEventListener('load', function () { setTimeout(function () { W.ck.on() && load() }, 1200) }) }
})();
