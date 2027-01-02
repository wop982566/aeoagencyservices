/* Banner lines, worked out in the visitor's browser from true inputs only: today's date, the spots set in content/copy.mjs,
   the results we publish, and how they arrived. Each visitor starts on a different line, src/app.js types the others after it.
   Keep every line under 40 characters, so it stays on one line on a phone, and never put a waiting time here.
   The position is kept in their own browser and never sent anywhere. */
/* days left in the offer from content/offer.mjs, or 0 when it is over */
window.jan = function () {
  var o = __OFFER__, n = new Date, z = new Date(o.until + 'T23:59:59');
  return n >= new Date(o.from + 'T00:00:00') && n <= z ? Math.max(1, Math.ceil((z - n) / 864e5)) : 0;
};
/* the ticker above the menu. All messages sit in one place, so its height never changes; src/app.js moves them along.
   The offer comes first while it runs and drops out by itself. Articles start with the free questions. Hidden for a week once somebody closes it */
window.ob = function () {
  var b = document.querySelector('.ob'), d = jan(), q = b && b.dataset.q, c = '/book-a-call#cal', t = 0, n = new Date, k = Math.floor(n.getMonth() / 3) + 1, left = __SPOTS__[n.getFullYear() + '-Q' + k];
  try { t = +localStorage.obx || 0 } catch (e) {}
  if (!b || Date.now() - t < 6048e5) return;
  var L = [['<b>Free: the 10 questions your buyers ask AI</b><span class="ol"> and who ChatGPT names.</span>', 'Get mine', q],
    ['<b>Is AI recommending your competitor?</b><span class="ol"> Find out free, in about a minute.</span>', 'Check now', q]];
  if (left > 0) L.push(['<b>Only ' + left + ' client ' + (left > 1 ? 'spots' : 'spot') + ' left for Q' + k + '.</b><span class="ol"> Start with a free 30-minute call.</span>', 'Book my call', c]);
  if (d) L.splice(/Blog-Page\/./.test(location.pathname) ? 1 : 0, 0, ['<b><span class="ol">January offer: your first month</span><span class="os">First month</span> at half price</b><span class="ol"> on any plan. Book by January 31.</span> <em>' + (d > 1 ? d + ' days left' : 'Last day') + '</em>', 'Claim half price', c]);
  else L.splice(1, 0, ['<b>Pay for __LONG__ months, save __AHEAD__%</b><span class="ol"> on any plan.</span>', 'See prices', '/Pricing-page?pay=__LONG__#plans']);
  b.firstChild.innerHTML = L.map(function (x, i) { return '<div class="obi' + (i ? '' : ' on') + '"><p>' + x[0] + '</p><a href="' + x[2] + '">' + x[1] + '</a></div>' }).join('');
  b.querySelector('button').onclick = function () { b.hidden = true; try { localStorage.obx = Date.now() } catch (e) {} };
  b.hidden = false;
};
/* the same offer on the price cards and beside the calendar. months and off come from the payment switch in src/app.js */
window.jo = function (months, off) {
  if (!jan()) return document.querySelectorAll('.jo').forEach(function (e) { e.hidden = true });
  var m = function (n) { return '$' + n.toLocaleString('en-US', {minimumFractionDigits: n % 1 ? 2 : 0}) }, k = months || 1;
  document.querySelectorAll('.jo').forEach(function (e) {
    var f = +e.dataset.p, p = Math.floor(f * (100 - (off || 0)) / 100);
    e.innerHTML = !f ? e.dataset.t
      : k > 1 ? '<b>' + m(p * (k - .5)) + ' for your first ' + k + ' months</b> when you book by January 31, because the first one is half price. Then ' + m(p * k) + '.'
      : '<b>' + m(f / 2) + ' for your first month</b> when you book by January 31. Then ' + m(f) + ' a month.';
    e.hidden = false;
  });
};
window.ug = function () {
  var O = __SPOTS__, N = new Date, D = document, y = N.getFullYear(), q = Math.floor(N.getMonth() / 3) + 1, nq = q % 4 + 1,
    days = Math.ceil((new Date(y, q * 3, 1) - N) / 864e5), wk = Math.floor(days / 7), left = O[y + '-Q' + q],
    today = N.toDateString(), v = 0,
    spots = left > 5 ? left + ' spots open for Q' + q : left > 0 ? 'Only ' + left + ' client ' + (left > 1 ? 'spots' : 'spot') + ' left for Q' + q : left === 0 ? 'Q' + q + ' is full. Now booking Q' + nq : 'Now booking Q' + (days < 22 ? nq : q),
    clock = (wk > 1 ? wk + ' weeks' : days + (days > 1 ? ' days' : ' day')) + ' left in Q' + q,
    L = [spots, '100,000+ AI citations for our clients', 'See who AI names, free, in a minute',
      jan() ? 'January only: first month at half price' : 'Your buyers are asking AI right now', 'Be the name AI gives your buyers'],
    s = (D.referrer + ' ' + location.search).match(/(chatgpt|perplexity|gemini|copilot|claude)\./i);
  try { v = JSON.parse(localStorage.wop || '0') } catch (e) {}
  if (!v || v.n == null) v = {n: Math.floor(Math.random() * L.length), d: today};
  else if (v.d != today) { v.n++; v.d = today }
  try { localStorage.wop = JSON.stringify(v) } catch (e) {}
  var me = s ? {chatgpt: 'ChatGPT', perplexity: 'Perplexity', gemini: 'Gemini', copilot: 'Copilot', claude: 'Claude'}[s[1].toLowerCase()] + ' sent you here. Buyers can be next' : L[v.n % L.length];
  window.ugl = [me].concat(L.filter(function (x) { return x != me && x != spots }), me == spots ? [] : spots);
  D.querySelectorAll('[data-ug]').forEach(function (e) {
    if (e.dataset.ug == 'me') e.textContent = me;
    else if (e.hidden) {
      for (var i = '', k = 0; k < 13; k++) i += '<i' + (k < 13 - Math.max(wk, 1) ? ' class="p"' : '') + '></i>';
      e.querySelector('.qb').innerHTML = i;
      e.querySelector('b').textContent = spots;
      e.querySelector('span').textContent = wk > 6 ? 'Start before they fill' : clock;
      e.hidden = false;
    }
  });
};
