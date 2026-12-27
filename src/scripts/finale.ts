// Cierre. Usa el mismo motor de puntos que la portada, pero solo la parte de juntarse.
// No se carga nada hasta que falta poco para llegar.
const root = document.querySelector<HTMLElement>('[data-finale]')!;
const canvas = root.querySelector<HTMLCanvasElement>('[data-dust]')!;
const face = root.querySelector<HTMLElement>('[data-face]')!;

const start = async () => {
  const { Field } = await import('./field');
  const field = new Field(canvas);
  await field.load();
  root.classList.add('is-live');
  let W = 0, H = 0, k = 0, raf = 0, last = 0, seen = false;
  const place = () => {
    W = canvas.clientWidth;
    H = canvas.clientHeight;
    const b = canvas.getBoundingClientRect(), r = face.getBoundingClientRect();
    field.resizeFace(W, H, { x: r.left - b.left, y: r.top - b.top, w: r.width, h: r.height });
  };
  const target = () => {
    const r = root.getBoundingClientRect();
    return Math.min(1, Math.max(0, (H * 0.25 - r.top) / (r.height - H * 1.25)));
  };
  const loop = (now: number) => {
    raf = 0;
    if (!seen || field.lost) return;
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
    last = now;
    k += (target() - k) * (1 - Math.exp(-dt * 8));
    field.draw(0, now / 1000, Math.min(1, k / 0.86));
    root.style.setProperty('--say', Math.min(1, Math.max(0, (k - 0.5) / 0.3)).toFixed(3));
    raf = requestAnimationFrame(loop);
  };
  place();
  k = target();
  addEventListener('resize', place);
  new IntersectionObserver((en) => {
    seen = en[0].isIntersecting;
    last = 0;
    if (seen && !raf) raf = requestAnimationFrame(loop);
  }).observe(root);
};

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  new IntersectionObserver((en, io) => {
    if (!en.some((e) => e.isIntersecting)) return;
    io.disconnect();
    start().catch(() => root.classList.remove('is-live')); // sin WebGL se queda la foto
  }, { rootMargin: '150% 0px' }).observe(root);
}
