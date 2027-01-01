/* Urgency lines, worked out in the visitor's browser from true inputs only: today's date, the spots set in content/copy.mjs,
   how they arrived, and the 30 to 60 day timeline we publish. Each visitor starts on a different line and sees the next one on a later day.
   The position is kept in their own browser and never sent anywhere. */
window.ug = function () {
  var O = __SPOTS__, N = new Date, D = document, y = N.getFullYear(), q = Math.floor(N.getMonth() / 3) + 1, nq = q % 4 + 1,
    days = Math.ceil((new Date(y, q * 3, 1) - N) / 864e5), wk = Math.floor(days / 7), left = O[y + '-Q' + q],
    uk = /aeo-uk/.test(location.pathname), today = N.toDateString(), v = 0,
    spots = left > 5 ? left + ' spots open for Q' + q : left > 0 ? 'Only ' + left + (left > 1 ? ' spots' : ' spot') + ' left for Q' + q : left === 0 ? 'Q' + q + ' is full. Now booking Q' + nq : 'Now booking Q' + (days < 22 ? nq : q),
    clock = (wk > 1 ? wk + ' weeks' : days + (days > 1 ? ' days' : ' day')) + ' left in Q' + q,
    by = new Date(+N + 5184e6).toLocaleDateString(uk ? 'en-GB' : 'en-US', {month: 'long', day: 'numeric'}),
    L = [spots, 'Most brands that start today are cited by ' + by, clock + (days > 44 ? ' to get your brand cited' : '. Get ready for Q' + nq),
      /[1-4]/.test(N.getDay()) ? 'Buyers are asking AI this week. Are you named?' : 'Buyers asked AI all week. Were you named?'],
    s = (D.referrer + ' ' + location.search).match(/(chatgpt|perplexity|gemini|copilot|claude)\./i);
  try { v = JSON.parse(localStorage.wop || '0') } catch (e) {}
  if (!v || v.n == null) v = {n: Math.floor(Math.random() * L.length), d: today};
  else if (v.d != today) { v.n++; v.d = today }
  try { localStorage.wop = JSON.stringify(v) } catch (e) {}
  var me = s ? {chatgpt: 'ChatGPT', perplexity: 'Perplexity', gemini: 'Gemini', copilot: 'Copilot', claude: 'Claude'}[s[1].toLowerCase()] + ' sent you here. It can send buyers too' : L[v.n % L.length];
  D.querySelectorAll('[data-ug]').forEach(function (e) {
    if (e.dataset.ug == 'me') e.textContent = me;
    else if (e.hidden) {
      for (var i = '', k = 0; k < 13; k++) i += '<i' + (k < 13 - Math.max(wk, 1) ? ' class="p"' : '') + '></i>';
      e.querySelector('.qb').innerHTML = i;
      e.querySelector('b').textContent = spots;
      e.querySelector('span').textContent = clock;
      e.hidden = false;
    }
  });
};
