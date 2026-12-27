// Comportamiento común a todas las páginas: idioma, menú, apariciones al bajar y copiar el correo.
const html = document.documentElement;
const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const all = <T extends HTMLElement>(sel: string, root: ParentNode = document) => Array.from(root.querySelectorAll<T>(sel));

// ---------- Idioma ----------
const titles = { es: document.title, en: html.dataset.titleEn || document.title };
const alts = all<HTMLImageElement>('img[data-alt-en]').map((el) => ({ el, es: el.alt, en: el.dataset.altEn! }));
function setLang(lang: 'es' | 'en') {
  html.dataset.lang = lang;
  html.lang = lang;
  document.title = titles[lang];
  alts.forEach((a) => { a.el.alt = a[lang]; });
  all('[data-ph-es]').forEach((el) => el.setAttribute('placeholder', el.dataset[lang === 'es' ? 'phEs' : 'phEn'] ?? ''));
}
setLang(html.dataset.lang === 'en' ? 'en' : 'es');
all('[data-lang-toggle]').forEach((b) => b.addEventListener('click', () => {
  const next = html.dataset.lang === 'en' ? 'es' : 'en';
  setLang(next);
  try { localStorage.setItem('lang', next); } catch { /* navegación privada */ }
}));

// ---------- Titulares palabra a palabra ----------
function split(el: HTMLElement) {
  const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const texts: Text[] = [];
  while (walk.nextNode()) texts.push(walk.currentNode as Text);
  const count = new Map<Element, number>();
  for (const node of texts) {
    if (!node.data.trim()) continue;
    const lang = node.parentElement!.closest('[data-lang-es],[data-lang-en]') ?? el;
    let i = count.get(lang) ?? 0;
    const out = document.createDocumentFragment();
    for (const part of node.data.split(/(\s+)/)) {
      if (!part) continue;
      if (/^\s+$/.test(part)) { out.append(' '); continue; }
      const w = document.createElement('span'), inner = document.createElement('span');
      w.className = 'w';
      inner.style.setProperty('--i', String(i++));
      inner.textContent = part;
      w.append(inner);
      out.append(w);
    }
    count.set(lang, i);
    node.replaceWith(out);
  }
  el.classList.add('is-split');
}
if (calm) all('[data-split]').forEach((el) => el.classList.add('is-split'));
else all('[data-split]').forEach(split);

// ---------- Apariciones ----------
const seen = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) {
    e.target.classList.add('is-in');
    seen.unobserve(e.target);
  }
}, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
all('[data-in],[data-split],[data-watch]').forEach((el) => seen.observe(el));

// ---------- Movimiento atado al scroll: --p va de 0 (asoma por abajo) a 1 (llega al centro) ----------
const scrubs = all('[data-scrub]');
if (calm) scrubs.forEach((el) => el.style.setProperty('--p', '1'));
else if (scrubs.length) {
  let queued = false;
  const run = () => {
    queued = false;
    for (const el of scrubs) {
      const r = el.getBoundingClientRect();
      const p = (innerHeight - r.top) / (innerHeight / 2 + r.height / 2);
      el.style.setProperty('--p', Math.min(1, Math.max(0, p)).toFixed(4));
    }
  };
  const ask = () => { if (!queued) { queued = true; requestAnimationFrame(run); } };
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', ask);
  run();
}

// ---------- Barra de arriba y menú ----------
const nav = document.querySelector<HTMLElement>('[data-nav]')!;
const menu = document.querySelector<HTMLElement>('[data-menu]')!;
const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]')!;
let lastY = scrollY, acc = 0;
const onScroll = () => {
  const y = scrollY, dy = y - lastY;
  lastY = y;
  acc = Math.sign(dy) === Math.sign(acc) ? acc + dy : dy;
  nav.classList.toggle('is-solid', y > 24);
  if (y < 90 || acc < -24) nav.classList.remove('is-away');
  else if (acc > 60 && !nav.contains(document.activeElement)) nav.classList.add('is-away');
};
addEventListener('scroll', onScroll, { passive: true });
onScroll();
nav.addEventListener('focusin', () => nav.classList.remove('is-away'));

const setMenu = (open: boolean) => {
  html.classList.toggle('menu-open', open);
  toggle.setAttribute('aria-expanded', String(open));
  menu.inert = !open;
  if (open) nav.classList.remove('is-away');
};
toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
menu.addEventListener('click', (e) => { if ((e.target as Element).closest('a')) setMenu(false); });
addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && html.classList.contains('menu-open')) { setMenu(false); toggle.focus(); }
});
matchMedia('(min-width: 901px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });

// ---------- Copiar el correo ----------
all('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(b.dataset.copy!);
    b.classList.add('is-done');
    setTimeout(() => b.classList.remove('is-done'), 2200);
  } catch { /* sin permiso para copiar: el correo sigue a la vista */ }
}));

// Para quien mira el código, que en este oficio son muchos.
console.info('%cHola. Si has abierto esto, nos vamos a entender.\n%cSin cookies, sin rastreadores y sin librerías. ¿Ves algo mejorable? njnavares@protonmail.com', 'font:700 16px sans-serif;color:#ff5d36', 'font:13px monospace');
