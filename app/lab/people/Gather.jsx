'use client';
import { useEffect, useRef } from 'react';
import { BODY, TITLE } from './content';
import s from './gather.module.css';

export default function Gather() {
  const canvas = useRef(null);
  useEffect(() => {
    const c = canvas.current, ctx = c.getContext('2d');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let alive = true, dots = [], frame = 0, mx = -999, my = -999, W = 0, H = 0;
    const build = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1), b = c.getBoundingClientRect();
      if (!alive || b.width < 2 || b.height < 2) return false;
      W = b.width; H = b.height; c.width = W * dpr; c.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const off = document.createElement('canvas'); off.width = W; off.height = H;
      const o = off.getContext('2d'); const size = Math.min(W * 0.2, H * 0.34);
      o.font = `${size}px Optima, Arial, sans-serif`; o.textAlign = 'center'; o.textBaseline = 'middle'; o.fillStyle = '#000';
      let fit = size; o.font = `${fit}px Optima, Arial, sans-serif`;
      const wide = o.measureText(TITLE.toUpperCase()).width; if (wide > W * 0.9) { fit = size * W * 0.9 / wide; o.font = `${fit}px Optima, Arial, sans-serif`; }
      o.fillText(TITLE.toUpperCase(), W / 2, H * 0.42);
      const px = o.getImageData(0, 0, W, H).data, gap = W < 600 ? 5 : 6, targets = [];
      for (let y = 0; y < H; y += gap) for (let x = 0; x < W; x += gap) if (px[(Math.floor(y) * Math.floor(W) + Math.floor(x)) * 4 + 3] > 128) targets.push([x, y]);
      dots = targets.map(([tx, ty]) => ({ tx, ty, x: still ? tx : Math.random() * W, y: still ? ty : H + Math.random() * H * 0.4, vx: 0, vy: 0, r: 1.3 + Math.random() * 1.5 }));
    };
    const draw = () => {
      ctx.clearRect(0, 0, W, H); ctx.fillStyle = '#01553d';
      for (const d of dots) {
        if (!still) {
          d.vx += (d.tx - d.x) * 0.012; d.vy += (d.ty - d.y) * 0.012;
          const dx = d.x - mx, dy = d.y - my, q = dx * dx + dy * dy;
          if (q < 9000) { const f = (9000 - q) / 9000 * 1.6; d.vx += dx / Math.sqrt(q + 1) * f; d.vy += dy / Math.sqrt(q + 1) * f; }
          d.vx *= 0.86; d.vy *= 0.86; d.x += d.vx; d.y += d.vy;
        }
        ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 6.283); ctx.fill();
      }
      if (!still) frame = requestAnimationFrame(draw);
    };
    const start = () => { cancelAnimationFrame(frame); if (build() !== false) draw(); };
    document.fonts?.ready.then(start) ?? start();
    const move = (e) => { const b = c.getBoundingClientRect(); mx = e.clientX - b.left; my = e.clientY - b.top; };
    c.addEventListener('pointermove', move); c.addEventListener('pointerleave', () => { mx = my = -999; });
    window.addEventListener('resize', start);
    return () => { alive = false; cancelAnimationFrame(frame); window.removeEventListener('resize', start); };
  }, []);
  return (
    <section className={s.section}>
      <h1 className={s.sr}>{TITLE}</h1>
      <canvas ref={canvas} aria-hidden="true" />
      <p>{BODY}</p>
    </section>
  );
}
