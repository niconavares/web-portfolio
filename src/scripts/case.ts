// El caso: repite la sesión a su velocidad de verdad, enciende las líneas de cada paso y va cerrando la regla.
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s)!;
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(s));

// ---------- A velocidad real ----------
{
  const box = $('[data-replay]');
  const term = $('[data-term]', box), clock = $('[data-clock]', box), fill = $('[data-fill]', box), again = $<HTMLButtonElement>('[data-again]', box);
  const now = $('[data-now]', term), busy = $('[data-busy]', term);
  const lines = $$('[data-at]', term).map((el) => ({ el, at: +el.dataset.at! }));
  const length = +box.dataset.length!;
  const start = Date.UTC(2026, 5, 28, 2, 16, 28, 994);
  const secs = (ms: number) => (ms / 1000).toFixed(1).replace('.', document.documentElement.lang === 'en' ? '.' : ',');
  const gap = lines.findIndex((l) => l.at > 1000);
  let raf = 0;

  const show = (t: number) => {
    clock.textContent = secs(Math.floor(t / 100) * 100);
    fill.style.transform = `scaleX(${t / length})`;
    now.textContent = `${new Date(start + t).toISOString().slice(11, 23)} UTC`;
    lines.forEach((l) => l.el.classList.toggle('is-out', t >= l.at));
    // El aviso de espera ocupa el sitio de la línea que está por salir, mida lo que mida la pantalla
    const waiting = t > 900 && t < lines[gap].at;
    if (waiting && busy.hidden) { busy.style.top = `${lines[gap].el.offsetTop}px`; busy.style.left = `${$('.txt', lines[gap].el).offsetLeft}px`; }
    busy.hidden = !waiting;
  };
  const play = () => {
    cancelAnimationFrame(raf);
    term.classList.add('is-armed');
    again.disabled = true;
    const t0 = performance.now();
    const run = (n: number) => {
      const t = Math.min(length, n - t0);
      show(t);
      if (t < length) raf = requestAnimationFrame(run);
      else again.disabled = false;
    };
    raf = requestAnimationFrame(run);
  };
  again.addEventListener('click', play);
  document.addEventListener('visibilitychange', () => { if (document.hidden && again.disabled) { cancelAnimationFrame(raf); show(length); again.disabled = false; } });
  if (calm) show(length);
  else {
    show(0);
    term.classList.add('is-armed');
    new IntersectionObserver((en, io) => {
      if (!en.some((e) => e.isIntersecting)) return;
      io.disconnect();
      play();
    }, { rootMargin: '0px 0px -42% 0px' }).observe(term);
  }
  // Al cambiar de idioma, el decimal también cambia.
  new MutationObserver(() => { if (!again.disabled) clock.textContent = secs(length); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-lang'] });
}

// ---------- Paso a paso ----------
{
  const root = $('[data-slow]');
  const term = $('[data-term]', root), list = $('[data-lines]', term);
  const lines = $$('li', list), now = $('[data-now]', term);
  const steps = $$('.steps > [data-step]', root);
  const narrow = matchMedia('(max-width: 940px)');
  root.classList.add('is-lit');
  let on = -1;
  const pick = (k: number) => {
    if (k === on) return;
    on = k;
    steps.forEach((el, i) => el.classList.toggle('is-on', i === k));
    // El último paso habla del conjunto: desde la orden hasta que se va.
    const lit = lines.filter((l) => (k === steps.length - 1 ? +l.dataset.at! > 1000 : +l.dataset.step! === k));
    lines.forEach((l) => l.classList.toggle('is-lit', lit.includes(l)));
    // La hora de arriba es la de la última línea encendida.
    const t = lines.slice(0, lines.indexOf(lit[lit.length - 1]) + 1).map((l) => l.querySelector('time')!.textContent).filter(Boolean).pop();
    now.textContent = `${t} UTC`;
    if (!narrow.matches) return list.style.removeProperty('--roll');
    const top = lit[0].offsetTop - list.offsetTop, room = term.clientHeight - list.offsetTop, max = Math.max(0, list.scrollHeight - room + 24);
    list.style.setProperty('--roll', `${-Math.min(max, Math.max(0, top - 12))}px`);
  };
  pick(0);
  const seen = () => {
    const line = narrow.matches ? innerHeight * 0.66 : innerHeight * 0.5;
    let k = 0;
    steps.forEach((el, i) => { if (el.getBoundingClientRect().top < line) k = i; });
    pick(k);
  };
  let queued = false;
  const ask = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; seen(); }); } };
  new IntersectionObserver((en) => {
    if (en[0].isIntersecting) { addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); ask(); }
    else { removeEventListener('scroll', ask); removeEventListener('resize', ask); }
  }, { rootMargin: '20% 0px' }).observe(root);
}

// ---------- La regla: 780, 39, 1 ----------
{
  const rule = $('[data-rule]');
  const parts = $$('[data-part]', rule);
  if (!calm) {
    rule.dataset.at = '0';
    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
    new IntersectionObserver(async (en, io) => {
      if (!en.some((e) => e.isIntersecting)) return;
      io.disconnect();
      for (let i = 0; i < parts.length; i++) {
        parts[i].classList.add('is-on');
        await wait(800);
        rule.dataset.at = String(i + 1);
        await wait(1150);
      }
    }, { threshold: 0.45 }).observe($('.code', rule));
  }
}
