// El turno: decidir con botones, con las flechas del teclado o arrastrando la carta.
const root = document.querySelector<HTMLElement>('[data-shift]')!;
const deck = root.querySelector<HTMLElement>('[data-deck]')!;
const cards = Array.from(deck.querySelectorAll<HTMLElement>('[data-card]'));
const end = deck.querySelector<HTMLElement>('[data-end]')!;
const all = [...cards, end];
const digits = Array.from(root.querySelectorAll<HTMLElement>('[data-hours] i'));
const times = root.querySelector<HTMLElement>('[data-hours]')!.dataset.times!.split(' ');
const voice = root.querySelector<HTMLElement>('[data-voice]')!;
const tally = Array.from(root.querySelectorAll('[data-tally] i'));
const verdicts = Array.from(end.querySelectorAll<HTMLElement>('[data-min]'));
const slots = verdicts.map((v) => {
  // «§» es el hueco del número: se cambia por un <span> en cada idioma.
  const out: HTMLElement[] = [];
  v.querySelectorAll('span').forEach((s) => {
    const [a, b] = s.textContent!.split('§');
    if (b === undefined) return;
    const n = document.createElement('span');
    s.replaceChildren(a, n, b);
    out.push(n);
  });
  return out;
});

let at = 0, hits: boolean[] = [];
root.classList.add('is-live');

const part = (c: HTMLElement, s: string) => c.querySelector<HTMLElement>(s);
const lay = () => {
  all.forEach((c, i) => {
    c.style.setProperty('--d', String(Math.max(0, i - at)));
    c.inert = i !== at;
  });
  const t = times[at].replace(':', '');
  digits.forEach((d, i) => d.style.setProperty('--n', t[i]));
  root.style.setProperty('--sun', String([0, 0.12, 0.27, 0.45, 0.68, 1][at]));
};

const decide = (what: 'close' | 'raise') => {
  const c = cards[at];
  if (!c || c.classList.contains('is-turned')) return;
  const ok = c.dataset.right === what;
  hits[at] = ok;
  settle(c);
  c.classList.add('is-turned');
  c.classList.toggle('left', what === 'close');
  c.classList.toggle('is-same', ok);
  c.style.setProperty('--way', what === 'close' ? '-1' : '1');
  part(c, '[data-front]')!.inert = true;
  const back = part(c, '[data-back]')!;
  back.inert = false;
  voice.textContent = Array.from(back.querySelectorAll('p,h4')).map((p) => (p as HTMLElement).innerText).join(' ');
  part(c, '[data-next]')!.focus({ preventScroll: true });
};

const next = () => {
  const c = cards[at];
  c.classList.add('is-out');
  at++;
  lay();
  if (at === cards.length) {
    const n = hits.filter(Boolean).length;
    const pick = verdicts.findIndex((v) => n >= +v.dataset.min!);
    verdicts.forEach((v, i) => v.classList.toggle('is-on', i === pick));
    slots[pick].forEach((s) => (s.textContent = String(n)));
    tally.forEach((d, i) => d.classList.toggle('hit', hits[i]));
    voice.textContent = verdicts[pick].innerText;
    part(end, 'a')!.focus({ preventScroll: true });
  } else part(cards[at], '[data-do]')!.focus({ preventScroll: true });
};

const restart = () => {
  at = 0;
  hits = [];
  cards.forEach((c) => {
    c.classList.remove('is-out', 'is-turned', 'left', 'is-same');
    part(c, '[data-front]')!.inert = false;
    part(c, '[data-back]')!.inert = true;
  });
  lay();
  part(cards[0], '[data-do]')!.focus({ preventScroll: true });
};

cards.forEach((c) => {
  part(c, '[data-back]')!.inert = true;
  c.querySelectorAll<HTMLElement>('[data-do]').forEach((b) => b.addEventListener('click', () => decide(b.dataset.do as 'close' | 'raise')));
  part(c, '[data-next]')!.addEventListener('click', next);
});
part(end, '[data-restart]')!.addEventListener('click', restart);
deck.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
    if (!cards[at] || cards[at].classList.contains('is-turned')) return;
    e.preventDefault();
    decide(e.key === 'ArrowLeft' ? 'close' : 'raise');
  }
});

// ---------- Arrastrar ----------
let drag: { c: HTMLElement; id: number; x: number; y: number; on: boolean } | null = null;
function settle(c: HTMLElement) {
  c.classList.remove('is-drag');
  for (const k of ['--x', '--tilt', '--ol', '--or']) c.style.removeProperty(k);
}
deck.addEventListener('pointerdown', (e) => {
  const c = cards[at];
  if (!c || e.button || c.classList.contains('is-turned') || !(e.target as Element).closest('[data-front]') || (e.target as Element).closest('button')) return;
  drag = { c, id: e.pointerId, x: e.clientX, y: e.clientY, on: false };
});
addEventListener('pointermove', (e) => {
  if (!drag || e.pointerId !== drag.id) return;
  const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
  if (!drag.on) {
    if (Math.abs(dx) < 7) return;
    if (Math.abs(dy) > Math.abs(dx)) { drag = null; return; }
    drag.on = true;
    drag.c.classList.add('is-drag');
    deck.setPointerCapture(e.pointerId);
  }
  drag.c.style.setProperty('--x', `${dx}px`);
  drag.c.style.setProperty('--tilt', `${dx * 0.045}deg`);
  drag.c.style.setProperty('--ol', String(Math.min(1, Math.max(0, -dx - 20) / 80)));
  drag.c.style.setProperty('--or', String(Math.min(1, Math.max(0, dx - 20) / 80)));
}, { passive: true });
const drop = (e: PointerEvent) => {
  if (!drag || e.pointerId !== drag.id) return;
  const { c, on } = drag, dx = e.clientX - drag.x;
  drag = null;
  if (!on) return;
  if (e.type === 'pointerup' && Math.abs(dx) > 100) decide(dx < 0 ? 'close' : 'raise');
  else settle(c);
};
addEventListener('pointerup', drop);
addEventListener('pointercancel', drop);

lay();
