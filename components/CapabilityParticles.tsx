'use client';
import { useEffect, useRef } from 'react';

/* Subtle "light & bug" backdrop: a soft light glow with a few
   particles ("bugs") drifting gently toward it. Deliberately
   restrained — low opacity, slow motion, professional. */

interface P { x: number; y: number; vx: number; vy: number; r: number }

export default function CapabilityParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let w = 0, h = 0, raf = 0, last = 0;
    const parts: P[] = [];

    function size() {
      if (!canvas) return;
      const dpr = window.devicePixelRatio || 1;
      w = canvas.offsetWidth; h = canvas.offsetHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function seed() {
      parts.length = 0;
      const n = Math.max(14, Math.min(34, Math.round(w / 60)));
      for (let i = 0; i < n; i++) {
        // vary by index so no Math.random reliance at module init
        const a = (i / n) * Math.PI * 2;
        parts.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: Math.cos(a) * (4 + Math.random() * 8),
          vy: Math.sin(a) * (4 + Math.random() * 8),
          r: 0.8 + Math.random() * 1.6,
        });
      }
    }

    function frame(ts: number) {
      const dt = Math.min((ts - last) / 1000, 0.05);
      last = ts;
      ctx!.clearRect(0, 0, w, h);

      // soft central light
      const lx = w * 0.5, ly = h * 0.5;
      const glow = ctx!.createRadialGradient(lx, ly, 0, lx, ly, Math.min(w, h) * 0.55);
      glow.addColorStop(0, 'rgba(201,168,76,0.10)');
      glow.addColorStop(0.5, 'rgba(201,168,76,0.03)');
      glow.addColorStop(1, 'rgba(201,168,76,0)');
      ctx!.fillStyle = glow;
      ctx!.fillRect(0, 0, w, h);

      for (const p of parts) {
        // gentle pull toward the light
        const dx = lx - p.x, dy = ly - p.y;
        const d = Math.sqrt(dx * dx + dy * dy) || 1;
        p.vx += (dx / d) * 6 * dt;
        p.vy += (dy / d) * 6 * dt;
        // mild damping + speed cap
        p.vx *= 0.99; p.vy *= 0.99;
        p.x += p.vx * dt * 6;
        p.y += p.vy * dt * 6;
        // wrap
        if (p.x < -10) p.x = w + 10; if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10; if (p.y > h + 10) p.y = -10;

        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx!.fillStyle = 'rgba(240,208,128,0.55)';
        ctx!.fill();
      }
      raf = requestAnimationFrame(frame);
    }

    function drawStatic() {
      ctx!.clearRect(0, 0, w, h);
      const lx = w * 0.5, ly = h * 0.5;
      const glow = ctx!.createRadialGradient(lx, ly, 0, lx, ly, Math.min(w, h) * 0.55);
      glow.addColorStop(0, 'rgba(201,168,76,0.10)');
      glow.addColorStop(1, 'rgba(201,168,76,0)');
      ctx!.fillStyle = glow; ctx!.fillRect(0, 0, w, h);
      for (const p of parts) {
        ctx!.beginPath(); ctx!.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx!.fillStyle = 'rgba(240,208,128,0.45)'; ctx!.fill();
      }
    }

    size(); seed();
    if (reduce) { drawStatic(); }
    else { last = performance.now(); raf = requestAnimationFrame(frame); }

    const onResize = () => { size(); seed(); if (reduce) drawStatic(); };
    window.addEventListener('resize', onResize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', onResize); };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ display: 'block' }}
    />
  );
}
