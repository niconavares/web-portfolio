// Dirige la portada: traduce el scroll en figuras, enciende cada texto y deshace la foto en puntos.
import { COUNT, Field, LAST, type Slots } from './field';

const root = document.querySelector<HTMLElement>('[data-stage]');
const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (root) {
  if (calm) root.classList.add('is-static');
  else start(root).catch(() => root.classList.add('is-static')); // sin WebGL se lee como una página normal
}

async function start(root: HTMLElement) {
  const pin = root.querySelector<HTMLElement>('[data-pin]')!;
  const photo = root.querySelector<HTMLElement>('[data-photo]')!;
  const steps = Array.from(root.querySelectorAll<HTMLElement>('[data-step]'));
  const counter = root.querySelector<HTMLElement>('[data-counter]');
  const rail = root.querySelector<HTMLElement>('[data-rail]');
  const field = new Field(root.querySelector<HTMLCanvasElement>('[data-field]')!);

  // Las letras de «123456» se calculan con la fuente de la web: hay que esperarla.
  await Promise.all([field.load(), document.fonts.load('800 100px "Geist Sans"', '123456')]);
  root.classList.add('is-live');

  const slot = (name: string, el = root.querySelector<HTMLElement>(`[data-slot="${name}"]`)!) => {
    const p = pin.getBoundingClientRect(), r = el.getBoundingClientRect();
    return { x: r.left - p.left, y: r.top - p.top, w: r.width, h: r.height };
  };
  let W = 0, H = 0;
  const layout = () => {
    W = pin.clientWidth;
    H = pin.clientHeight;
    const hole = slot('hole');
    const pad = Math.min(34, W * 0.05);
    const slots: Slots = {
      portrait: slot('portrait'),
      server: slot('server'),
      hole: { x: hole.x - pad, y: hole.y - pad, w: hole.w + pad * 2, h: hole.h + pad * 2 },
      globe: slot('globe'),
      bars: Array.from(root.querySelectorAll<HTMLElement>('[data-slot="bar"]')).map((el) => slot('bar', el)),
      key: slot('key'),
      shield: slot('shield'),
    };
    field.resize(W, H, slots);
  };
  layout();
  let timer = 0;
  new ResizeObserver(() => {
    if (pin.clientWidth === W && Math.abs(pin.clientHeight - H) < 2) return;
    clearTimeout(timer);
    timer = window.setTimeout(layout, 120);
  }).observe(pin);
  // Al cambiar de idioma los textos miden otra cosa: se recolocan los puntos.
  new MutationObserver(() => requestAnimationFrame(layout)).observe(document.documentElement, { attributes: true, attributeFilter: ['data-lang'] });

  // ---------- Scroll ----------
  const target = () => {
    const r = root.getBoundingClientRect();
    const span = r.height - H;
    return span > 0 ? Math.min(1, Math.max(0, -r.top / span)) * LAST : 0;
  };
  let s = target();
  let active = -1;
  const setActive = (k: number) => {
    if (k === active) return;
    active = k;
    steps.forEach((el, i) => el.classList.toggle('is-on', i === k));
    root.dataset.now = String(k);
  };
  const fmt = (n: number) => n.toLocaleString(document.documentElement.lang === 'en' ? 'en-GB' : 'es-ES', { useGrouping: true });
  let shown = '';

  const paint = () => {
    const near = Math.round(s);
    setActive(Math.abs(s - near) < 0.37 ? near : -1);
    // La foto se deshace de izquierda a derecha al ritmo de los puntos.
    photo.style.setProperty('--gone', String(Math.min(1, Math.max(0, Field.hold(Math.min(1, s)) / 0.55))));
    if (counter) {
      const k = s <= 1 ? 0 : s >= 2 ? 1 : Field.hold(s - 1);
      const text = fmt(Math.round(COUNT * k) * 100);
      if (text !== shown) counter.textContent = shown = text;
    }
    rail?.style.setProperty('--p', String(s / LAST));
  };

  // ---------- Ratón: aparta los puntos y abre un agujero en la foto ----------
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  let px = -9999, py = -9999, over = 0;
  if (fine) {
    pin.addEventListener('pointermove', (e) => {
      const r = pin.getBoundingClientRect();
      px = e.clientX - r.left;
      py = e.clientY - r.top;
      over = 1;
    }, { passive: true });
    pin.addEventListener('pointerleave', () => (over = 0));
  }

  // ---------- Bucle ----------
  let visible = true, raf = 0, last = 0, time = 0, intro = s > 0.4 ? 1 : 0;
  let hx = 0, hy = 0, hr = 0;
  if (intro === 1) root.classList.add('is-ready');
  const loop = (now: number) => {
    raf = 0;
    if (!visible || document.hidden) return;
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
    last = now;
    time += dt;
    if (intro < 1) {
      intro = Math.min(1, intro + dt / 2.1);
      if (intro > 0.62) root.classList.add('is-ready');
      if (target() > 0.3) intro = 1;
    }
    s += (target() - s) * (1 - Math.exp(-dt * 8.5));
    if (Math.abs(target() - s) < 0.0004) s = target();

    const e = 1 - Math.exp(-dt * 9);
    field.ptr.on += (over - field.ptr.on) * e;
    if (field.ptr.x < -999) { field.ptr.x = px; field.ptr.y = py; }
    field.ptr.x += (px - field.ptr.x) * (1 - Math.exp(-dt * 16));
    field.ptr.y += (py - field.ptr.y) * (1 - Math.exp(-dt * 16));

    // Agujero de la foto: sigue al ratón; sin ratón, la recorre solo de vez en cuando.
    if (s < 0.4) {
      const b = photo.getBoundingClientRect(), p = pin.getBoundingClientRect();
      const w = b.width, h = b.height;
      let tx: number, ty: number, tr: number;
      const lx = px - (b.left - p.left), ly = py - (b.top - p.top);
      const inside = over && lx > w * 0.08 && lx < w && ly > 0 && ly < h;
      if (inside) { tx = lx; ty = ly; tr = w * 0.15; }
      else {
        const c = (time % 9) / 9; // un paseo de 9 segundos: 4 cruzando la cara y 5 quieto
        const go = Math.min(1, c / 0.45);
        tx = w * (0.2 + 0.62 * go);
        ty = h * (0.36 + 0.13 * Math.sin(go * 5));
        tr = c < 0.45 && !fine ? w * 0.14 : c < 0.45 && time > 4 && !over ? w * 0.14 : 0;
        if (hr < 2) { hx = tx; hy = ty; }
      }
      hx += (tx - hx) * (inside ? 1 - Math.exp(-dt * 14) : e);
      hy += (ty - hy) * (inside ? 1 - Math.exp(-dt * 14) : e);
      hr += (tr - hr) * (1 - Math.exp(-dt * 6));
      photo.style.setProperty('--hx', `${hx.toFixed(1)}px`);
      photo.style.setProperty('--hy', `${hy.toFixed(1)}px`);
      photo.style.setProperty('--hr', `${hr.toFixed(1)}px`);
    }

    paint();
    field.draw(s, time, intro);
    wake();
  };
  const wake = () => {
    if (!raf && visible) raf = requestAnimationFrame(loop);
  };
  new IntersectionObserver((en) => {
    visible = en[0].isIntersecting;
    last = 0;
    wake();
  }, { rootMargin: '10% 0px' }).observe(root);
  document.addEventListener('visibilitychange', () => { last = 0; wake(); });
  paint();
  wake();

  // Con el teclado: si el foco entra en un paso escondido, se baja hasta él.
  steps.forEach((el, i) => el.addEventListener('focusin', () => {
    if (i !== active) window.scrollTo({ top: root.offsetTop + (i / LAST) * (root.offsetHeight - H) });
  }));
}
