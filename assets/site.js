// Menu: one open at a time, opens on hover with a mouse, closes on Escape or a click elsewhere.
const topBar = document.querySelector('.top'), burger = document.querySelector('.burger');
const menus = [...document.querySelectorAll('.md')], wide = matchMedia('(min-width:1120px)');
const openOnly = (d) => menus.forEach((m) => { m.open = m === d; });
let hover, hoverAt = 0;
burger.addEventListener('click', () => {
  const on = topBar.classList.toggle('open');
  burger.setAttribute('aria-expanded', on); burger.textContent = on ? 'Close' : 'Menu';
});
menus.forEach((m) => {
  m.querySelector('summary').addEventListener('click', (e) => {
    e.preventDefault();
    if (m.open && Date.now() - hoverAt < 500) return;
    openOnly(m.open ? null : m);
    if (!wide.matches && m.open) m.scrollIntoView({ block: 'nearest' });
  });
  m.addEventListener('pointerenter', (e) => {
    if (e.pointerType !== 'mouse' || !wide.matches) return;
    clearTimeout(hover); if (!m.open) hover = setTimeout(() => { hoverAt = Date.now(); openOnly(m); }, 90);
  });
  m.addEventListener('pointerleave', (e) => {
    if (e.pointerType !== 'mouse' || !wide.matches) return;
    clearTimeout(hover); hover = setTimeout(() => openOnly(null), 260);
  });
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') openOnly(null); });
document.addEventListener('click', (e) => {
  if (!e.target.closest('.md') || e.target.closest('.panel a')) openOnly(null);
  if (e.target.closest('#menu a')) { topBar.classList.remove('open'); burger.textContent = 'Menu'; burger.setAttribute('aria-expanded', false); }
});

// Contents list: folded on phones, and marks the part you are reading.
const toc = document.querySelector('.toc');
if (toc) {
  if (innerWidth <= 900) toc.open = false;
  const links = [...toc.querySelectorAll('a')], heads = links.map((a) => document.getElementById(a.hash.slice(1)));
  const mark = () => {
    let now = 0;
    heads.forEach((h, i) => { if (h && h.getBoundingClientRect().top < 160) now = i; });
    links.forEach((a, i) => a.classList.toggle('on', i === now));
  };
  addEventListener('scroll', mark, { passive: true }); mark();
}

// Checklist: counts the ticks and remembers them in this browser.
const boxes = [...document.querySelectorAll('.check input')];
if (boxes.length) {
  const out = document.querySelector('.score span'), key = 'checklist-2';
  let saved = [];
  try { saved = JSON.parse(localStorage.getItem(key)) || []; } catch (e) { /* storage is off */ }
  const count = () => { out.textContent = boxes.filter((b) => b.checked).length; };
  boxes.forEach((b, i) => {
    b.checked = saved.includes(i);
    b.addEventListener('change', () => {
      count();
      try { localStorage.setItem(key, JSON.stringify(boxes.map((x, n) => (x.checked ? n : -1)).filter((n) => n >= 0))); } catch (e) { /* storage is off */ }
    });
  });
  count();
}

// Homepage scenes: three sections hold still while they change. With reduced motion or little room, they show as a normal page.
const scenes = [...document.querySelectorAll('[data-scene]')];
if (scenes.length) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (n) => Math.min(1, Math.max(0, n)), part = (p, a, b) => clamp((p - a) / (b - a));
  const all = (el, q) => [...el.querySelectorAll(q)];
  const draw = () => {
    const vh = innerHeight;
    scenes.forEach((el) => {
      const live = el.classList.contains('live'), box = el.getBoundingClientRect(), kind = el.dataset.scene;
      const p = live ? clamp(-box.top / Math.max(1, box.height - vh)) : 1;
      if (kind === 'steps') {
        const n = live ? Math.min(2, Math.floor(p * 3)) : 0;
        el.style.backgroundColor = el.dataset.colors.split(',')[n];
        all(el, '[data-step]').forEach((s, i) => s.classList.toggle('on', i === n));
        all(el, '.bar i').forEach((s, i) => s.classList.toggle('on', i <= n));
      }
      if (kind === 'rows' && box.top < vh * 0.7) el.classList.add('in');
      if (kind === 'ten') {
        const field = el.querySelector('[data-field]'), one = el.querySelector('[data-one]');
        const k = live ? part(p, 0.12, 0.6) : 0, a = live ? part(p, 0.45, 0.65) : 1, e = k * k * (3 - 2 * k);
        all(el, '[data-site]').forEach((s) => {
          const x = field.offsetWidth / 2 - s.offsetLeft - s.offsetWidth / 2, y = field.offsetHeight / 2 - s.offsetTop - s.offsetHeight / 2;
          s.style.transform = live ? `translate(${x * e}px, ${y * e}px)` : '';
          s.style.opacity = live ? 1 - a : 1;
        });
        one.style.opacity = a; one.style.visibility = a ? 'visible' : 'hidden';
        one.style.transform = live ? `translateY(-50%) scale(${0.94 + a * 0.06})` : '';
        all(el, '.lines p').forEach((s, i) => s.classList.toggle('on', (p > 0.45 ? 1 : 0) === i));
      }
    });
  };
  const measure = () => {
    const vh = innerHeight, live = !reduce.matches && vh >= 560 && vh <= 1700;
    scenes.forEach((el) => {
      const stage = el.querySelector('.stage');
      el.classList.toggle('live', live);
      if (stage) {
        el.style.height = ''; stage.style.minHeight = '';
        if (live && stage.scrollHeight > vh + 2) el.classList.remove('live');
        if (el.classList.contains('live')) { stage.style.minHeight = vh + 'px'; el.style.height = vh * Number(el.dataset.len) + 'px'; }
      }
      if (el.dataset.scene === 'cards') {
        const bar = innerWidth < 1120 ? 84 : 12; // a card taller than the screen scrolls to its end first
        all(el, '[data-card]').forEach((c, i) => { c.style.top = (c.offsetHeight <= vh - 80 ? 88 + i * 8 : vh - bar - c.offsetHeight) + 'px'; });
      }
    });
    draw();
  };
  let raf = 0, w = innerWidth, h = innerHeight;
  addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; draw(); }); }, { passive: true });
  addEventListener('resize', () => { if (innerWidth !== w || Math.abs(innerHeight - h) > 120) { w = innerWidth; h = innerHeight; measure(); } });
  reduce.addEventListener('change', measure);
  measure();
  if (document.fonts) document.fonts.ready.then(measure);
}

// On phones, tables with three or more columns stack: each cell then shows its column name.
document.querySelectorAll('.prose table').forEach((t) => {
  const heads = [...t.querySelectorAll('thead th')].map((h) => h.textContent.trim());
  if (heads.length < 3) return;
  t.querySelectorAll('tbody tr').forEach((r) => [...r.cells].forEach((c, i) => { if (i && heads[i]) c.dataset.label = heads[i]; }));
});

// Homepage banner: soft water ripples follow the cursor. Nothing is created until the first move, the drawing stops when the
// water is still or the banner is off screen, and it turns itself off on a slow device. It never starts with reduced motion.
const banner = document.querySelector('[data-hero]');
if (banner) {
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  let canvas, ctx, cell = 5, off = false, cost = 0, drawn = 0;
  let w = 0, h = 0, now, before, image, running = false, last = 0, lastX = null, lastY = null;
  const size = () => {
    if (!canvas) {
      canvas = document.createElement('canvas'); ctx = canvas.getContext('2d');
      canvas.setAttribute('aria-hidden', 'true'); canvas.className = 'ripple'; banner.prepend(canvas);
    }
    cell = Math.max(5, Math.sqrt(banner.clientWidth * banner.clientHeight / 50000)); // big screens keep the same amount of work
    w = Math.ceil(banner.clientWidth / cell) + 2; h = Math.ceil(banner.clientHeight / cell) + 2;
    canvas.width = w; canvas.height = h; now = new Float32Array(w * h); before = new Float32Array(w * h); image = ctx.createImageData(w, h);
  };
  const drop = (x, y, r, force) => {
    for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) {
      const a = Math.round(x) + i, b = Math.round(y) + j, d = Math.hypot(i, j) / r;
      if (d < 1 && a > 0 && b > 0 && a < w - 1 && b < h - 1) now[b * w + a] -= force * (1 + Math.cos(Math.PI * d)) / 2;
    }
  };
  const step = () => {
    let most = 0;
    for (let y = 1; y < h - 1; y++) for (let x = 1, i = y * w + 1; x < w - 1; x++, i++) {
      const v = ((now[i - 1] + now[i + 1] + now[i - w] + now[i + w]) / 2 - before[i]) * 0.972;
      before[i] = v; if (v > most) most = v; else if (-v > most) most = -v;
    }
    [now, before] = [before, now];
    return most;
  };
  const paint = () => {
    const px = image.data;
    for (let y = 1; y < h - 1; y++) for (let x = 1, i = y * w + 1; x < w - 1; x++, i++) {
      const s = now[i - 1] - now[i + 1] + now[i - w] - now[i + w], light = s > 0, p = i * 4;
      px[p] = light ? 255 : 86; px[p + 1] = light ? 255 : 86; px[p + 2] = light ? 255 : 240;
      px[p + 3] = light ? Math.min(235, s * 34) : Math.min(100, -s * 13);
    }
    ctx.putImageData(image, 0, 0);
  };
  const frame = (t) => {
    if (t - last < 15) { requestAnimationFrame(frame); return; }
    last = t;
    const start = performance.now(), still = !w || off || calm.matches || banner.getBoundingClientRect().bottom < 0 || step() < 0.05;
    if (still) { now.fill(0); before.fill(0); ctx.clearRect(0, 0, canvas.width, canvas.height); running = false; return; }
    paint();
    cost += performance.now() - start; drawn++;
    if (drawn === 20) { if (cost / drawn > 8) off = true; cost = drawn = 0; }
    requestAnimationFrame(frame);
  };
  const touch = (x, y, r, force) => {
    if (off || calm.matches) return;
    if (!w) size();
    drop(x / cell, y / cell, r, force);
    if (!running) { running = true; requestAnimationFrame(frame); }
  };
  const at = (e) => { const box = banner.getBoundingClientRect(); return [e.clientX - box.left, e.clientY - box.top]; };
  banner.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const [x, y] = at(e);
    if (lastX === null) { lastX = x; lastY = y; }
    const far = Math.hypot(x - lastX, y - lastY), n = Math.min(12, Math.floor(far / 8));
    if (!n) return;
    for (let k = 1; k <= n; k++) touch(lastX + (x - lastX) * k / n, lastY + (y - lastY) * k / n, 5, 2.4);
    lastX = x; lastY = y;
  });
  banner.addEventListener('pointerleave', () => { lastX = null; });
  banner.addEventListener('pointerdown', (e) => touch(...at(e), 6, 14));
  addEventListener('resize', () => { w = 0; });
}
