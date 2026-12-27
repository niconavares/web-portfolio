// El mapa de técnicas: elegir una y ver su prueba, y dibujar encima el ataque del caso.
const root = document.querySelector<HTMLElement>('[data-map]')!;
const board = root.querySelector<HTMLElement>('[data-board]')!;
const dots = Array.from(board.querySelectorAll<HTMLElement>('[data-tech]'));
const cards = Array.from(root.querySelectorAll<HTMLElement>('[data-card]'));
const line = root.querySelector<SVGPathElement>('[data-line]')!;
const head = root.querySelector<SVGCircleElement>('[data-head]')!;
const play = root.querySelector<HTMLButtonElement>('[data-play]')!;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const narrow = matchMedia('(max-width: 940px)');
const route = root.dataset.route!.split(' ').map((r) => {
  const [tac, id] = r.split('/');
  return dots.find((d) => d.dataset.tech === id && d.dataset.tac === tac)!;
});
root.classList.add('is-live');

// La barra con la prueba sale cuando el mapa ya se ve: antes taparía el título al llegar.
const info = root.querySelector<HTMLElement>('.info')!;
new IntersectionObserver(([e]) => info.classList.toggle('is-up', e.isIntersecting || e.boundingClientRect.top < 0), { rootMargin: '0px 0px -36% 0px' }).observe(board);

const pick = (el: HTMLElement, one = false) => {
  const id = el.dataset.tech;
  dots.forEach((d) => d.classList.toggle('is-on', one ? d === el : d.dataset.tech === id));
  cards.forEach((c) => c.classList.toggle('is-on', c.dataset.card === id));
};
pick(route[0]);

// ---------- El recorrido ----------
let raf = 0, wired = false, stops: number[] = [];
const draw = () => {
  const b = board.getBoundingClientRect();
  const tall = narrow.matches;
  const p = route.map((d) => {
    const r = d.getBoundingClientRect();
    return [r.left - b.left + (tall ? r.width / 2 : 7.5), r.top - b.top + r.height / 2];
  });
  // Tramos rectos, como una constelación; cada uno termina antes de tocar el punto.
  let d = `M${p[0][0]} ${p[0][1]}`;
  stops = [0];
  for (let i = 1; i < p.length; i++) {
    d += ` L${p[i][0]} ${p[i][1]}`;
    line.setAttribute('d', d);
    stops.push(line.getTotalLength());
  }
};
const show = (at: number) => {
  const total = stops[stops.length - 1];
  line.style.strokeDasharray = `${at} ${total}`;
  const q = line.getPointAtLength(at);
  head.setAttribute('cx', String(q.x));
  head.setAttribute('cy', String(q.y));
};
const erase = () => {
  cancelAnimationFrame(raf);
  wired = false;
  line.removeAttribute('d');
  head.setAttribute('r', '0');
  board.classList.remove('is-wired');
  dots.forEach((d) => d.classList.remove('on-route'));
  label();
};
const label = () => {
  play.querySelector<HTMLElement>('[data-off]')!.hidden = wired;
  play.querySelector<HTMLElement>('[data-on]')!.hidden = !wired;
};
const trace = () => {
  draw();
  wired = true;
  label();
  board.classList.add('is-wired');
  const total = stops[stops.length - 1];
  route.forEach((d) => d.classList.add('on-route'));
  if (calm) return show(total);
  head.setAttribute('r', '5');
  // En cada parada se queda un momento, lo justo para leer de qué va.
  const REST = 1250, MOVE = 620;
  let k = 0, t0 = performance.now();
  pick(route[0], true);
  show(0);
  const run = (now: number) => {
    const t = now - t0 - REST;
    if (t >= 0) {
      const f = Math.min(1, t / MOVE), e = f * f * (3 - 2 * f);
      show(stops[k] + (stops[k + 1] - stops[k]) * e);
      if (f === 1) {
        k++;
        t0 = now;
        pick(route[k], true);
        if (k === route.length - 1) return head.setAttribute('r', '0');
      }
    }
    raf = requestAnimationFrame(run);
  };
  raf = requestAnimationFrame(run);
};

play.addEventListener('click', () => {
  if (wired) return erase();
  if (narrow.matches) board.scrollIntoView({ block: 'start' }); // el mapa es más alto que el móvil: se empieza por arriba
  trace();
});
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
dots.forEach((d) => {
  const go = () => { if (wired) erase(); pick(d); };
  if (fine) d.addEventListener('pointerenter', go);
  d.addEventListener('focus', () => { if (d.matches(':focus-visible')) go(); });
  d.addEventListener('click', go);
});
let wait = 0;
addEventListener('resize', () => {
  if (!wired) return;
  cancelAnimationFrame(raf);
  clearTimeout(wait);
  wait = window.setTimeout(() => { draw(); show(stops[stops.length - 1]); head.setAttribute('r', '0'); }, 150);
});

// La primera vez que se ve, llueve el mapa y se dibuja solo el ataque.
new IntersectionObserver((en, io) => {
  if (!en.some((e) => e.isIntersecting)) return;
  io.disconnect();
  board.classList.add('is-in');
  if (calm) return board.classList.add('is-set');
  setTimeout(() => board.classList.add('is-set'), 2400);
  // En el móvil no cabe entero, así que ahí espera a que se pida.
  setTimeout(() => { if (!wired && !narrow.matches && !board.contains(document.activeElement)) trace(); }, 2500);
}, { threshold: 0.3 }).observe(board);
