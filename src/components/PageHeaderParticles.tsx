import {useEffect, useRef} from 'react';
import type {ThemeMode} from '../utils/theme';
import {sampleGlobalWind} from '../utils/wind';

interface PageHeaderParticlesProps {
  theme: ThemeMode;
}

/**
 * Light falling leaves & floating pixel dust/fireflies for inner page headers.
 * Single low-resolution canvas upscaled with image-rendering: pixelated, capped at 30fps.
 */
export function PageHeaderParticles({theme}: PageHeaderParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef<ThemeMode>(theme);
  themeRef.current = theme;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isMobile = window.innerWidth < 768;
    const isLowEnd =
      typeof navigator !== 'undefined' &&
      typeof navigator.hardwareConcurrency === 'number' &&
      navigator.hardwareConcurrency <= 4;

    const pixelScale = 3;
    let width = 120;
    let height = 40;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(80, Math.floor(rect.width / pixelScale));
      height = Math.max(40, Math.floor(rect.height / pixelScale));
      canvas.width = width;
      canvas.height = height;
    };
    resize();

    const leafCount = isLowEnd ? 3 : isMobile ? 4 : 8;
    const dustCount = isLowEnd ? 6 : isMobile ? 10 : 18;

    const leaves = Array.from({length: leafCount}, (_, i) => ({
      x: ((i + 0.5) / leafCount) * width + Math.random() * 16,
      y: Math.random() * height,
      vy: 4 + Math.random() * 4,
      phase: Math.random() * Math.PI * 2,
      rot: Math.floor(Math.random() * 4),
      rotTimer: Math.random() * 0.8,
      tone: i % 4 === 0 ? 'amber' : i % 2 === 0 ? 'lightGreen' : 'deepGreen',
    }));

    const dust = Array.from({length: dustCount}, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vy: -(1.5 + Math.random() * 2.5),
      phase: Math.random() * Math.PI * 2,
      isAmber: i % 3 === 0,
    }));

    let inView = true;
    let rafId = 0;
    let lastFrame = 0;
    const frameInterval = 1000 / 30;
    const startTime = performance.now();

    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
      },
      {threshold: 0.01},
    );
    observer.observe(canvas);

    const draw = (now: number) => {
      rafId = requestAnimationFrame(draw);
      if (!inView || document.hidden) return;
      if (now - lastFrame < frameInterval) return;

      const dt = Math.min(0.05, (now - lastFrame) / 1000 || 0.033);
      lastFrame = now;

      const t = (now - startTime) / 1000;
      const wind = sampleGlobalWind(t);
      const isDark = themeRef.current === 'dark';

      ctx.clearRect(0, 0, width, height);

      // Dust motes (light) -> slow-blinking amber fireflies (dark)
      for (const d of dust) {
        d.y += d.vy * dt;
        d.x += (wind.strength * 2.4 + Math.sin(t * 0.9 + d.phase) * 1.1) * dt;
        if (d.y < -2) {
          d.y = height + 2;
          d.x = Math.random() * width;
        }
        if (d.x > width + 2) d.x = -2;
        if (d.x < -2) d.x = width + 2;

        const px = Math.round(d.x);
        const py = Math.round(d.y);

        if (isDark) {
          const blink = 0.5 + 0.5 * Math.sin(t * 0.9 + d.phase);
          if (blink > 0.35) {
            ctx.globalAlpha = (blink - 0.35) * 0.45;
            ctx.fillStyle = '#D9A25E';
            ctx.fillRect(px - 1, py - 1, 3, 3);
            ctx.globalAlpha = Math.min(1, blink);
            ctx.fillStyle = '#F5CA7A';
            ctx.fillRect(px, py, 1, 1);
          }
        } else {
          const alpha = 0.25 + 0.45 * (0.5 + 0.5 * Math.sin(t * 1.4 + d.phase));
          ctx.globalAlpha = alpha;
          ctx.fillStyle = d.isAmber ? '#D9A25E' : '#FAF8F3';
          ctx.fillRect(px, py, 1, 1);
        }
      }

      // Gently drifting pixel leaves with theme-aware green shades
      ctx.globalAlpha = 0.85;
      for (const l of leaves) {
        l.y += l.vy * dt;
        l.x += (wind.strength * 5.2 + Math.sin(t * 1.8 + l.phase) * 4.5) * dt;
        l.rotTimer += dt;
        if (l.rotTimer > 0.55) {
          l.rotTimer = 0;
          l.rot = (l.rot + 1) % 4;
        }
        if (l.y > height + 4) {
          l.y = -3;
          l.x = Math.random() * width;
        }
        if (l.x > width + 4) l.x = -3;

        const px = Math.round(l.x);
        const py = Math.round(l.y);
        if (l.tone === 'amber') {
          ctx.fillStyle = '#D9A25E';
        } else if (l.tone === 'lightGreen') {
          ctx.fillStyle = isDark ? '#8DB77A' : '#6F9A5B';
        } else {
          ctx.fillStyle = isDark ? '#6F9A5B' : '#4A6B45';
        }

        if (l.rot % 2 === 0) {
          ctx.fillRect(px, py, 3, 1);
          ctx.fillRect(px + 1, py + 1, 2, 1);
        } else {
          ctx.fillRect(px, py, 1, 3);
          ctx.fillRect(px + 1, py + 1, 1, 2);
        }
      }
      ctx.globalAlpha = 1;
    };

    rafId = requestAnimationFrame(draw);
    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full pixel-render opacity-80"
    />
  );
}
