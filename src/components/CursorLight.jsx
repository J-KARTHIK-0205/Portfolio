import { useEffect, useRef } from 'react';

/**
 * A soft coloured light that follows the mouse. It glows and leaves a short
 * fading trail while the mouse is moving, and dissolves when it stops.
 * Desktop mouse only, and off when the visitor prefers reduced motion.
 */
export default function CursorLight() {
  const ref = useRef(null);

  useEffect(() => {
    const ok =
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!ok) return undefined;

    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const LIFE = 700; // how long a trail point lasts (ms)
    const STRENGTH = 0.6; // overall brightness: 1 = full, lower = softer
    let w = 0, h = 0, raf = 0, running = false;
    let tx = -999, ty = -999, x = -999, y = -999, lastX = -999, lastY = -999;
    let power = 0; // 0 = still, 1 = moving fast
    let travelled = 0;
    let trail = [];

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };

    const glow = (px, py, r, hue, light, alpha) => {
      alpha *= STRENGTH;
      const g = ctx.createRadialGradient(px, py, 0, px, py, r);
      g.addColorStop(0, `hsla(${hue}, 100%, ${light}%, ${alpha})`);
      g.addColorStop(0.4, `hsla(${hue}, 100%, ${light}%, ${alpha * 0.35})`);
      g.addColorStop(1, `hsla(${hue}, 100%, ${light}%, 0)`);
      ctx.fillStyle = g;
      ctx.fillRect(px - r, py - r, r * 2, r * 2);
    };

    const frame = (now) => {
      const dark = document.documentElement.dataset.theme !== 'light';
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = dark ? 'lighter' : 'source-over';

      x += (tx - x) * 0.16;
      y += (ty - y) * 0.16;
      power *= 0.94;

      // trail
      trail = trail.filter((p) => now - p.t < LIFE);
      for (const p of trail) {
        const k = 1 - (now - p.t) / LIFE;
        glow(p.x, p.y, 24 + 40 * k * p.s, p.hue, dark ? 55 : 50, k * k * (dark ? 0.32 : 0.34) * p.s);
      }

      // main light: wide halo, then a brighter core
      const hue = 8 + 40 * (0.5 + 0.5 * Math.sin(travelled / 260));
      const a = Math.min(1, power * 1.4);
      if (a > 0.01) {
        glow(x, y, 150, hue, 50, a * (dark ? 0.22 : 0.28));
        glow(x, y, 66, hue + 12, dark ? 60 : 50, a * (dark ? 0.4 : 0.45));
        glow(x, y, 22, hue + 25, dark ? 85 : 55, a * (dark ? 0.7 : 0.7));
      }

      if (power > 0.01 || trail.length) raf = requestAnimationFrame(frame);
      else {
        running = false;
        ctx.clearRect(0, 0, w, h);
      }
    };

    const move = (e) => {
      tx = e.clientX;
      ty = e.clientY;
      if (x < -900) { x = tx; y = ty; }
      if (lastX > -900) {
        const d = Math.hypot(tx - lastX, ty - lastY);
        travelled += d;
        power = Math.min(1, power + Math.min(d / 60, 0.35));
        if (d > 3) {
          const hue = 8 + 40 * (0.5 + 0.5 * Math.sin(travelled / 260));
          trail.push({ x: tx, y: ty, t: performance.now(), s: Math.min(1, d / 40 + 0.35), hue });
          if (trail.length > 60) trail.shift();
        }
      }
      lastX = tx;
      lastY = ty;
      if (!running) {
        running = true;
        raf = requestAnimationFrame(frame);
      }
    };
    const leave = () => { lastX = -999; power = 0; };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', move, { passive: true });
    document.documentElement.addEventListener('mouseleave', leave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', move);
      document.documentElement.removeEventListener('mouseleave', leave);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      style={{ position: 'fixed', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 40 }}
    />
  );
}