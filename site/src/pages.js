/* Behaviour for the sections that belong to one page each. Everything works, and reads properly, without it. */
(() => {
const D = document, $ = (s, e = D) => e.querySelector(s), $$ = (s, e = D) => [...e.querySelectorAll(s)];
/* still pixel drawings inside a page */
const P = ['#0f2b1f', '#124030', '#146044', '#138157', '#13a067', '#13b973', '#4fdba0', '#c9f7e1'];
$$('canvas[data-build]').forEach(c => {
 const s = (window.WOP_SHAPES || {})[c.dataset.build]; if (!s) return;
 const W = c.width, H = c.height, k = Math.min(W / s.w, H / s.h), x = c.getContext('2d'), ox = (W - s.w * k) / 2, oy = (H - s.h * k) / 2;
 c.style.aspectRatio = W + '/' + H; c.width = W * 2; c.height = H * 2; x.scale(2, 2);
 [...s.d].forEach((q, i) => { if (q != '.') { x.fillStyle = P[+q]; x.fillRect(ox + (i % s.w) * k, oy + Math.floor(i / s.w) * k, k * .84, k * .84) } });
});
/* tabs: click, or arrow keys */
$$('[data-tabs]').forEach(t => {
 const B = $$('[role=tab]', t), go = i => B.forEach((b, j) => { b.setAttribute('aria-selected', i == j); b.tabIndex = i == j ? 0 : -1; D.getElementById(b.getAttribute('aria-controls')).hidden = i != j });
 B.forEach((b, i) => { b.onclick = () => go(i); b.onkeydown = e => { const d = {ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1}[e.key]; if (d) { e.preventDefault(); const n = (i + d + B.length) % B.length; go(n); B[n].focus() } } });
});
/* the part of the page a service works on lights up as you read or point at it */
$$('[data-xr]').forEach(x => {
 const L = $$('.xl li', x), K = $$('.k', x), on = k => { L.forEach(l => l.classList.toggle('on', l.dataset.k == k)); K.forEach(l => l.classList.toggle('on', l.dataset.k == k)) }; on(1);
 L.forEach(l => l.addEventListener('pointerenter', () => on(l.dataset.k))); K.forEach(l => l.addEventListener('pointerenter', () => on(l.dataset.k)));
 if (innerWidth > 900) { const io = new IntersectionObserver(E => E.forEach(e => e.isIntersecting && on(e.target.dataset.k)), {rootMargin: '-42% 0px -50%'}); L.forEach(l => io.observe(l)) }
 else { let i = 1; const m = $('.xm', x); let h; new IntersectionObserver(([e]) => { clearInterval(h); if (e.isIntersecting) h = setInterval(() => on(i = i % L.length + 1), 1900) }).observe(m) }
});
$$('.cm button').forEach(b => b.onclick = () => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') != 'true'));
/* local time in each city, and a question that suits the hour */
const z = $('.zn'); if (z) {
 const Q = JSON.parse(z.dataset.q), A = $$('article', z), tick = () => A.forEach((a, i) => {
  const n = new Date, o = {timeZone: a.dataset.tz}, h = +n.toLocaleString('en-AU', {...o, hour: 'numeric', hourCycle: 'h23'}), t = $('time', a);
  t.textContent = n.toLocaleTimeString('en-US', {...o, hour: 'numeric', minute: '2-digit'}); a.classList.toggle('nt1', h < 6 || h > 18);
  $('.znq', a).textContent = Q[h < 5 || h > 21 ? 'night' : h < 9 ? 'early' : h < 17 ? 'day' : 'eve'][i];
 }); tick(); setInterval(tick, 20000);
}
/* check your own site: counts ticks and says what that means */
$$('[data-score]').forEach(s => {
 const C = $$('input', s), n = $('.scn', s), I = $$('.scb i', s), u = () => { const k = C.filter(c => c.checked).length, T = C.length; I.forEach((i, j) => i.classList.toggle('f', j < k));
  n.innerHTML = `<b>${k}</b> of ${T}`; if (k) n.append(k == T ? '. You are ahead of most sites we look at.' : '. ' + s.dataset.last) };
 C.forEach(c => c.onchange = u);
});
const f = $('#dif'); if (f) f.onchange = () => $('.cpt').classList.toggle('only', f.checked);
})();
