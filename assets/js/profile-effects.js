(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const fine = window.matchMedia('(pointer: fine)');
  const canvas = document.createElement('canvas');
  canvas.id = 'profile-effects';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  if (!ctx) { canvas.remove(); return; }
  let particles = [];
  let frame = 0;
  let last = null;
  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(innerWidth * ratio);
    canvas.height = Math.round(innerHeight * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    particles = [];
    last = null;
  };
  const clear = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    particles = [];
    last = null;
    ctx.clearRect(0, 0, innerWidth, innerHeight);
  };
  const polygon = (x, y, radius, sides, angle) => {
    ctx.beginPath();
    for (let i = 0; i < sides; i++) {
      const a = angle + i * Math.PI * 2 / sides;
      const px = x + Math.cos(a) * radius;
      const py = y + Math.sin(a) * radius;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
  };
  const draw = () => {
    const now = performance.now();
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    particles = particles.filter(p => now - p.time < p.life);
    particles.forEach(p => {
      const t = (now - p.time) / p.life;
      if (t < 0) return;
      const alpha = (1 - t) * (p.hex ? 0.45 : 0.65);
      const size = p.hex ? 17 * (1 - 0.18 * Math.sin(t * Math.PI)) : p.size * (1 - t * 0.5);
      polygon(p.x, p.y + (p.hex ? 0 : t * 16), size, p.hex ? 6 : 3, p.angle);
      ctx.strokeStyle = `rgba(235,89,41,${alpha})`;
      ctx.fillStyle = `rgba(235,89,41,${alpha * (p.hex ? 0.13 : 0.55)})`;
      ctx.lineWidth = 1;
      ctx.fill();
      ctx.stroke();
    });
    frame = particles.length ? requestAnimationFrame(draw) : 0;
  };
  const start = () => {
    particles = particles.slice(-180);
    if (!frame) frame = requestAnimationFrame(draw);
  };
  const disabled = () => reduced.matches || document.hidden || document.body.classList.contains('lightbox-open');
  document.addEventListener('pointermove', e => {
    if (disabled() || !fine.matches || e.pointerType !== 'mouse') return;
    if (!last) { last = { x: e.clientX, y: e.clientY }; return; }
    if (Math.hypot(e.clientX - last.x, e.clientY - last.y) < 14) return;
    particles.push({ x: e.clientX, y: e.clientY, time: performance.now(), life: 650, size: 4, angle: Math.atan2(e.clientY - last.y, e.clientX - last.x) });
    last = { x: e.clientX, y: e.clientY };
    start();
  }, { passive: true });
  document.addEventListener('pointerdown', e => {
    if (disabled() || e.button !== 0 || e.pointerType !== 'mouse') return;
    if (e.target.closest('a,button,input,textarea,select,label,p,li,h1,h2,h3,h4,img,nav,[role="button"],[contenteditable]')) return;
    if (window.getSelection().toString()) return;
    // Axial hex coordinates keep neighboring cells aligned in a honeycomb.
    for (let q = -2; q <= 2; q++) {
      for (let r = -2; r <= 2; r++) {
        const ring = Math.max(Math.abs(q), Math.abs(r), Math.abs(q + r));
        if (ring > 2) continue;
        particles.push({ x: e.clientX + 27 * q, y: e.clientY + Math.sqrt(3) * 18 * (r + q / 2), time: performance.now() + ring * 45, life: 580, hex: true, angle: 0 });
      }
    }
    start();
  });
  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('blur', clear);
  document.addEventListener('visibilitychange', clear);
  document.addEventListener('pointerleave', () => { last = null; });
  reduced.addEventListener('change', clear);
  resize();
})();
