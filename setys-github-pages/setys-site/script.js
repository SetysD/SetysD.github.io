/* ---------- Navigation ---------- */
const burger = document.getElementById('burger');
const links = document.getElementById('links');
burger.addEventListener('click', () => links.classList.toggle('open'));
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));

/* ---------- Back-to-top button ---------- */
const toTop = document.getElementById('toTop');
addEventListener('scroll', () => toTop.classList.toggle('show', scrollY > 600));
toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

/* ---------- Reveal on scroll ---------- */
const io = new IntersectionObserver(es => {
  es.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('show'), (i % 3) * 100);
      io.unobserve(e.target);
    }
  });
}, { threshold: .12 });
document.querySelectorAll('.rv').forEach(el => io.observe(el));

/* ---------- Counters in the mockup ---------- */
document.querySelectorAll('[data-count]').forEach(el => {
  const target = +el.dataset.count, start = performance.now() + 500, dur = 1800;
  (function tick(now) {
    const t = Math.max(0, Math.min((now - start) / dur, 1));
    el.textContent = Math.floor(target * (1 - Math.pow(1 - t, 3))).toLocaleString('en-US');
    if (t < 1) requestAnimationFrame(tick);
  })(start);
});

/* ---------- Source tabs ---------- */
(function () {
  const box = document.getElementById('sources');
  if (!box) return;
  const tabs = [...box.querySelectorAll('.st-tab')];
  const panes = [...box.querySelectorAll('.st-pane')];
  let cur = 0, timer = null;
  function pick(i) {
    cur = i;
    tabs.forEach((t, k) => { t.classList.toggle('on', k === i); t.setAttribute('aria-selected', k === i); });
    panes.forEach((p, k) => p.classList.toggle('on', k === i));
  }
  function start() { stop(); timer = setInterval(() => pick((cur + 1) % tabs.length), 4500); }
  function stop() { if (timer) clearInterval(timer); timer = null; }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => { pick(i); stop(); });
    t.addEventListener('mouseenter', () => pick(i));
  });
  box.addEventListener('mouseenter', stop);
  box.addEventListener('mouseleave', start);
  start();
})();

/* ---------- Copy Discord username ---------- */
document.querySelectorAll('[data-copy]').forEach(btn => btn.addEventListener('click', async () => {
  const label = btn.querySelector('span'), old = label.textContent;
  try { await navigator.clipboard.writeText(btn.dataset.copy); label.textContent = 'Copied!'; }
  catch (e) { label.textContent = btn.dataset.copy; }
  setTimeout(() => label.textContent = old, 1600);
}));

/* ---------- Card spotlight (glow follows the cursor) ---------- */
document.querySelectorAll('.box').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    card.style.setProperty('--mx', x + 'px');
    card.style.setProperty('--my', y + 'px');
  });
});

/* ---------- Nav shrinks a bit on scroll ---------- */
const navEl = document.getElementById('nav');
addEventListener('scroll', () => navEl.style.transform = scrollY > 80 ? 'scale(.94)' : '', { passive: true });

document.querySelectorAll('.ib.off').forEach(a => a.addEventListener('click', e => e.preventDefault()));

document.getElementById('year').textContent = new Date().getFullYear();
