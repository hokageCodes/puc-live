'use client';
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { BODY, LINK, TITLE } from './content';
import s from './windows.module.css';

const clamp = (n) => Math.min(1, Math.max(0, n));

// The glass tower at night. The title is spelled in lit windows; others glow faintly, and light up near the pointer.
export default function Windows() {
  const wrap = useRef(null);
  const zone = useRef(null);
  const canvas = useRef(null);

  useEffect(() => {
    const cv = canvas.current;
    const ctx = cv.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let alive = true;
    let cells = [];
    let cell = 16;
    let W = 0;
    let H = 0;
    let mx = -1e4;
    let my = -1e4;
    let t0 = performance.now();
    let last = 0;

    const build = () => {
      const w = wrap.current.getBoundingClientRect();
      const z = zone.current.getBoundingClientRect();
      W = w.width;
      H = w.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = W * dpr;
      cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cell = W < 700 ? 8 : Math.max(14, Math.round(W / 86));
      const narrow = W < 700;
      const lines = narrow ? ['Interested', 'in', 'Joining?'] : ['Interested in', 'Joining?'];
      const off = document.createElement('canvas');
      off.width = W;
      off.height = H;
      const o = off.getContext('2d');
      o.font = '700 100px Optima, Arial, sans-serif';
      const widest = Math.max(...lines.map((l) => o.measureText(l).width));
      const zoneH = z.height - (narrow ? 90 : 120);
      const fs = Math.min((W * 0.88 * 100) / widest, (zoneH / lines.length) / 1.02);
      o.font = `700 ${fs}px Optima, Arial, sans-serif`;
      o.textAlign = 'center';
      o.textBaseline = 'middle';
      o.fillStyle = '#000';
      o.strokeStyle = '#000';
      o.lineWidth = fs * 0.045;
      const cy = z.top - w.top + z.height / 2 + (narrow ? 34 : 56);
      lines.forEach((l, i) => {
        const y = cy + (i - (lines.length - 1) / 2) * fs * 1.02;
        o.strokeText(l, W / 2, y);
        o.fillText(l, W / 2, y);
      });
      const data = o.getImageData(0, 0, W, H).data;
      const cols = Math.floor(W / cell);
      const rows = Math.ceil(H / cell);
      const x0 = (W - cols * cell) / 2;
      cells = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = Math.round(x0 + c * cell);
          const y = r * cell;
          const px = Math.min(W - 1, Math.floor(x + cell / 2));
          const py = Math.min(H - 1, Math.floor(y + cell / 2));
          const text = data[(py * Math.floor(W) + px) * 4 + 3] > 120;
          cells.push({ x, y, text, delay: c * 14 + Math.random() * 700, ambient: !text && Math.random() < 0.13, phase: Math.random() * 6.28 });
        }
      }
    };

    const draw = (now) => {
      const t = reduce ? 1e5 : now - t0;
      ctx.clearRect(0, 0, W, H);
      const g = Math.max(1, Math.round(cell / 9));
      for (const c of cells) {
        let fill = '#0a3629';
        if (c.text) {
          const a = clamp((t - c.delay) / 450);
          if (a > 0) fill = `rgb(${10 + 245 * a} ${54 + 177 * a} ${41 + 122 * a})`;
        } else {
          let k = c.ambient ? 0.5 + 0.5 * Math.sin(now / 1800 + c.phase) : 0;
          const d = Math.hypot(c.x + cell / 2 - mx, c.y + cell / 2 - my);
          if (d < 120) k = Math.max(k, 1 - d / 120);
          if (k > 0.02) fill = `rgb(${10 + 24 * k} ${54 + 82 * k} ${41 + 62 * k})`;
        }
        ctx.fillStyle = fill;
        ctx.fillRect(c.x + g, c.y + g, cell - g * 2, cell - g * 2);
      }
    };

    const frame = (now) => {
      if (!alive) return;
      if (now - last > 40) { last = now; draw(now); }
      raf = requestAnimationFrame(frame);
    };

    const start = async () => {
      await document.fonts?.ready;
      if (!alive) return;
      build();
      t0 = performance.now();
      if (reduce) draw(0); else raf = requestAnimationFrame(frame);
    };
    start();

    const move = (e) => {
      if (e.pointerType !== 'mouse') return;
      const b = wrap.current.getBoundingClientRect();
      mx = e.clientX - b.left;
      my = e.clientY - b.top;
    };
    const leave = () => { mx = -1e4; my = -1e4; };
    const el = wrap.current;
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    const ro = new ResizeObserver(() => { if (cells.length) { build(); if (reduce) draw(0); } });
    ro.observe(el);
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (
    <section ref={wrap} className={s.section}>
      <canvas ref={canvas} className={s.canvas} aria-hidden="true" />
      <h1 className={s.sr}>{TITLE}</h1>
      <div ref={zone} className={s.zone} />
      <div className={s.copy}>
        <p>{BODY}</p>
        <Link href={LINK.href}>{LINK.label} <span aria-hidden="true">→</span></Link>
      </div>
    </section>
  );
}
