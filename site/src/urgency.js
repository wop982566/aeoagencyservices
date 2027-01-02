/* Banner lines, worked out in the visitor's browser from true inputs only: today's date, the spots set in content/copy.mjs,
   the results we publish, and how they arrived. Each visitor starts on a different line, src/app.js types the others after it.
   Keep every line under 40 characters, so it stays on one line on a phone, and never put a waiting time here.
   The position is kept in their own browser and never sent anywhere. */
window.ug = function () {
  var O = __SPOTS__, N = new Date, D = document, y = N.getFullYear(), q = Math.floor(N.getMonth() / 3) + 1, nq = q % 4 + 1,
    days = Math.ceil((new Date(y, q * 3, 1) - N) / 864e5), wk = Math.floor(days / 7), left = O[y + '-Q' + q],
    today = N.toDateString(), v = 0,
    spots = left > 5 ? left + ' spots open for Q' + q : left > 0 ? 'Only ' + left + (left > 1 ? ' spots' : ' spot') + ' left for Q' + q : left === 0 ? 'Q' + q + ' is full. Now booking Q' + nq : 'Now booking Q' + (days < 22 ? nq : q),
    clock = (wk > 1 ? wk + ' weeks' : days + (days > 1 ? ' days' : ' day')) + ' left in Q' + q,
    L = [spots, '100,000+ AI citations for our clients', 'See who AI names, free, in a minute',
      N.getMonth() ? 'Your buyers are asking AI right now' : 'New year, new shortlists. Be on them', 'Be the name AI gives your buyers'],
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
      e.querySelector('span').textContent = wk > 6 ? 'Book early for the first pick of start dates' : clock;
      e.hidden = false;
    }
  });
};
