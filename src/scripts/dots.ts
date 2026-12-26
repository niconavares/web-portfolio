// Retrato de puntos en un lienzo 2D (perfil). Mismos 11.320 puntos que la portada, sin WebGL.
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll<HTMLCanvasElement>('[data-dots]').forEach(async (canvas) => {
  const res = await fetch('/datos/retrato.bin');
  if (!res.ok) return;
  const d = new Uint8Array(await res.arrayBuffer());
  const n = d.length / 4;
  const ctx = canvas.getContext('2d')!;
  let W = 0, H = 0, k = 1, t = calm ? 1 : 0, raf = 0;
  const mouse = { x: -999, y: -999, on: 0, goal: 0 };
  const size = () => {
    W = canvas.clientWidth;
    H = canvas.clientHeight;
    k = Math.min(devicePixelRatio || 1, 2);
    canvas.width = W * k;
    canvas.height = H * k;
  };
  const paint = () => {
    ctx.setTransform(k, 0, 0, k, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const paths = [new Path2D(), new Path2D(), new Path2D(), new Path2D()];
    const hot = new Path2D();
    const e = 1 - Math.pow(1 - t, 4), R = W * 0.13;
    for (let i = 0; i < n; i++) {
      const o = i * 4, l = d[o + 3] / 255;
      let x = (((d[o] << 4) | (d[o + 1] >> 4)) / 4095) * W, y = ((((d[o + 1] & 15) << 8) | d[o + 2]) / 4095) * H;
      const a = i * 2.399, far = (1 - e) * (60 + (i % 97) * 4);
      x += Math.cos(a) * far;
      y += Math.sin(a) * far;
      let r = (W / 1400) * (1 + 1.6 * l), warm = false;
      if (mouse.on > 0.01) {
        const dx = x - mouse.x, dy = y - mouse.y, m = Math.hypot(dx, dy);
        if (m < R) {
          const q = (1 - m / R) * mouse.on;
          x += (dx / (m || 1)) * q * 16;
          y += (dy / (m || 1)) * q * 16;
          r *= 1 + q * 0.7;
          warm = q > 0.14;
        }
      }
      const p = warm ? hot : paths[Math.min(3, (l * 4) | 0)];
      p.moveTo(x + r, y);
      p.arc(x, y, r, 0, 6.2832);
    }
    paths.forEach((p, i) => { ctx.globalAlpha = (0.4 + i * 0.2) * Math.min(1, t * 2.5); ctx.fillStyle = '#ece6d9'; ctx.fill(p); });
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#ff5d36';
    ctx.fill(hot);
  };
  const loop = () => {
    raf = 0;
    t = Math.min(1, t + 1 / 95);
    mouse.on += (mouse.goal - mouse.on) * 0.14;
    paint();
    if (t < 1 || mouse.goal || mouse.on > 0.01) raf = requestAnimationFrame(loop);
  };
  const wake = () => { if (!raf) raf = requestAnimationFrame(loop); };
  size();
  wake();
  new ResizeObserver(() => { if (canvas.clientWidth !== W) { size(); wake(); } }).observe(canvas);
  if (!calm && matchMedia('(hover: hover)').matches) {
    canvas.addEventListener('pointermove', (e) => { const b = canvas.getBoundingClientRect(); mouse.x = e.clientX - b.left; mouse.y = e.clientY - b.top; mouse.goal = 1; wake(); });
    canvas.addEventListener('pointerleave', () => { mouse.goal = 0; wake(); });
  }
});
