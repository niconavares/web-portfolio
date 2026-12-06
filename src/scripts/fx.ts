// Capa de efectos de la web, SIN librerías. Todo respeta prefers-reduced-motion
// (y los efectos de puntero solo se activan con ratón/trackpad).
//
//  - Barra de progreso de lectura
//  - Halo que sigue al cursor (fondo) y foco de luz en tarjetas (.spot)
//  - Botones magnéticos ([data-magnetic])
//  - Títulos que se «descifran» al aparecer ([data-scramble])
//  - Contadores animados ([data-count])
//  - Línea de la trayectoria que se dibuja con el scroll ([data-timeline])

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

// ---------- Progreso de lectura + scroll compartido ----------
const scrollHandlers: Array<() => void> = [];
let scrollTicking = false;
function onScrollFrame(fn: () => void) {
  scrollHandlers.push(fn);
  fn();
}
function runScroll() {
  scrollTicking = false;
  for (const fn of scrollHandlers) fn();
}
window.addEventListener(
  'scroll',
  () => {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(runScroll);
    }
  },
  { passive: true }
);
window.addEventListener('resize', () => requestAnimationFrame(runScroll), { passive: true });

function initProgress() {
  const bar = document.querySelector<HTMLElement>('[data-progress]');
  if (!bar) return;
  onScrollFrame(() => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
    bar.style.transform = `scaleX(${p})`;
  });
}

// ---------- Halo del cursor + foco en tarjetas ----------
function initPointer() {
  if (!finePointer) return;
  const glow = document.querySelector<HTMLElement>('[data-cursor-glow]');
  let gx = window.innerWidth / 2,
    gy = window.innerHeight / 3,
    tx = gx,
    ty = gy,
    running = false;

  const step = () => {
    // Seguimiento con inercia: el halo «persigue» al cursor.
    gx += (tx - gx) * 0.12;
    gy += (ty - gy) * 0.12;
    if (glow) glow.style.transform = `translate3d(${gx - 300}px, ${gy - 300}px, 0)`;
    if (Math.abs(tx - gx) > 0.5 || Math.abs(ty - gy) > 0.5) requestAnimationFrame(step);
    else running = false;
  };

  window.addEventListener(
    'pointermove',
    (e) => {
      tx = e.clientX;
      ty = e.clientY;
      if (glow && !glow.classList.contains('is-on')) glow.classList.add('is-on');
      if (!running && !reduced) {
        running = true;
        requestAnimationFrame(step);
      }
      const card = (e.target as Element | null)?.closest?.<HTMLElement>('.spot');
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      }
    },
    { passive: true }
  );
  document.documentElement.addEventListener('pointerleave', () => glow?.classList.remove('is-on'));
}

// ---------- Botones magnéticos ----------
function initMagnetic() {
  if (!finePointer || reduced) return;
  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    const strength = Number(el.dataset.magnetic) || 0.28;
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      el.style.transform = `translate3d(${dx * strength}px, ${dy * strength}px, 0)`;
    });
    el.addEventListener('pointerleave', () => {
      el.style.transform = '';
    });
  });
}

// ---------- Texto que se descifra ----------
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&/<>_=+*';
function scrambleText(el: HTMLElement, duration = 900) {
  const final = el.dataset.final ?? el.textContent ?? '';
  el.dataset.final = final;
  const chars = [...final];
  const start = performance.now();
  // Cada letra se «resuelve» en un instante distinto, de izquierda a derecha con algo de azar.
  const resolveAt = chars.map((_, i) => (i / Math.max(1, chars.length)) * 0.65 + Math.random() * 0.35);
  const tick = (now: number) => {
    const t = Math.min(1, (now - start) / duration);
    let out = '';
    for (let i = 0; i < chars.length; i++) {
      const c = chars[i];
      if (c === ' ' || t >= resolveAt[i]) out += c;
      else out += GLYPHS[(Math.random() * GLYPHS.length) | 0];
    }
    el.textContent = out;
    if (t < 1) requestAnimationFrame(tick);
    else el.textContent = final;
  };
  requestAnimationFrame(tick);
}

function initScramble() {
  const targets = document.querySelectorAll<HTMLElement>('[data-scramble]');
  if (reduced || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        io.unobserve(entry.target);
        const host = entry.target as HTMLElement;
        // Descifra cada variante de idioma (la oculta no se ve, pero queda lista).
        const parts = host.querySelectorAll<HTMLElement>('[data-lang-es], [data-lang-en]');
        const delay = Number(host.dataset.scrambleDelay) || 120;
        setTimeout(() => {
          (parts.length ? Array.from(parts) : [host]).forEach((p) => scrambleText(p));
        }, delay);
      }
    },
    { threshold: 0.4 }
  );
  targets.forEach((t) => io.observe(t));
}

// ---------- Contadores ----------
const fmt = new Intl.NumberFormat('es-ES');
function initCounters() {
  const els = document.querySelectorAll<HTMLElement>('[data-count]');
  if (reduced || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        io.unobserve(entry.target);
        const el = entry.target as HTMLElement;
        const to = Number(el.dataset.count);
        const suffix = el.dataset.suffix ?? '';
        const dur = to > 1000 ? 2200 : 1400;
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(2, -10 * t); // ease-out expo
          const v = t >= 1 ? to : Math.floor(to * eased);
          el.textContent = fmt.format(v).replace(/ /g, '.') + suffix;
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    },
    { threshold: 0.6 }
  );
  // El HTML lleva el número real (buscadores, sin JS); solo se pone a 0 al empezar a contar.
  els.forEach((el) => io.observe(el));
}

// ---------- Trayectoria: la línea se dibuja con el scroll ----------
function initTimeline() {
  const list = document.querySelector<HTMLElement>('[data-timeline]');
  const line = list?.querySelector<HTMLElement>('[data-timeline-line]');
  if (!list || !line) return;
  const items = Array.from(list.querySelectorAll<HTMLElement>(':scope > li'));
  if (reduced) {
    line.style.transform = 'scaleY(1)';
    items.forEach((li) => li.classList.add('is-lit'));
    return;
  }
  onScrollFrame(() => {
    const r = list.getBoundingClientRect();
    const focus = window.innerHeight * 0.62;
    const p = Math.min(1, Math.max(0, (focus - r.top) / r.height));
    line.style.transform = `scaleY(${p})`;
    const reach = r.top + p * r.height;
    items.forEach((li) => li.classList.toggle('is-lit', li.getBoundingClientRect().top + 8 <= reach));
  });
}

function init() {
  document.documentElement.classList.add('fx-ready');
  initProgress();
  initPointer();
  initMagnetic();
  initScramble();
  initCounters();
  initTimeline();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
