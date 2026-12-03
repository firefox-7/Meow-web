import {useEffect, useRef, useState} from 'react';
import {ArrowDown, ArrowRight, MessageCircle} from 'lucide-react';
import {SITE_CONFIG} from '../config/siteConfig';
import {ambientWindAudio} from '../utils/ambientAudio';
import {buildWhatsAppUrl, type PageRoute} from '../utils/routing';
import type {ThemeMode} from '../utils/theme';
import {sampleGlobalWind} from '../utils/wind';

interface HeroSceneProps {
  onNavigate: (route: PageRoute) => void;
  reducedMotion: boolean;
  theme: ThemeMode;
}

interface Cloud {
  x: number;
  y: number;
  speed: number;
  variant: 0 | 1 | 2;
}

interface Leaf {
  x: number;
  y: number;
  baseVx: number;
  baseVy: number;
  pushVx: number;
  pushVy: number;
  phase: number;
  rot: number;
  rotTimer: number;
  color: string;
  state: 'falling' | 'resting';
  restTimer: number;
  restY: number;
  opacity: number;
  glow: number;
}

interface Bird {
  x: number;
  y: number;
  speed: number;
  flapTimer: number;
  frame: 0 | 1;
}

interface Butterfly {
  x: number;
  y: number;
  homeX: number;
  homeY: number;
  pushVx: number;
  pushVy: number;
  color: string;
  flapTimer: number;
  frame: 0 | 1;
  state: 'flying' | 'landed';
  stateTimer: number;
  glow: number;
}

interface DustMote {
  x: number;
  y: number;
  baseVy: number;
  pushVx: number;
  pushVy: number;
  phase: number;
  baseColor: string;
  glow: number;
}

function isAutostartMode(): boolean {
  if (typeof window === 'undefined') return false;
  return new URLSearchParams(window.location.search).get('autostart') === '1';
}

function getInitialIsDesktop(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(min-width: 768px)').matches;
}

export function HeroScene({onNavigate, reducedMotion, theme}: HeroSceneProps) {
  const [heroLoaded, setHeroLoaded] = useState<boolean>(() => isAutostartMode());
  const [loaderGone, setLoaderGone] = useState<boolean>(() => isAutostartMode());
  const [isCtaHeld, setIsCtaHeld] = useState(false);
  const [isDesktopViewport, setIsDesktopViewport] = useState<boolean>(
    getInitialIsDesktop,
  );

  const isDark = theme === 'dark';
  const themeRef = useRef<ThemeMode>(theme);
  themeRef.current = theme;

  const activeHeroImage = isDesktopViewport
    ? SITE_CONFIG.images.heroDesktop
    : SITE_CONFIG.images.hero;

  const heroSectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sceneShiftRef = useRef<HTMLDivElement | null>(null);
  const backLayerRef = useRef<HTMLDivElement | null>(null);
  const midLayerRef = useRef<HTMLDivElement | null>(null);
  const frontLayerRef = useRef<HTMLDivElement | null>(null);
  const goldenTintRef = useRef<HTMLDivElement | null>(null);
  const vignetteRef = useRef<HTMLDivElement | null>(null);
  const ctaButtonRef = useRef<HTMLAnchorElement | null>(null);

  const pointerRef = useRef<{x: number; y: number; active: boolean}>({
    x: -999,
    y: -999,
    active: false,
  });
  const ctaHoldRef = useRef(false);
  const ctaOriginRef = useRef<{x: number; y: number}>({x: 0.3, y: 0.5});

  // Track responsive breakpoint to swap between mobile portrait and desktop widescreen hero
  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = (e: MediaQueryListEvent) => setIsDesktopViewport(e.matches);
    setIsDesktopViewport(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Fallback so loader never blocks if image finishes before hydration or from cache
  useEffect(() => {
    if (heroLoaded) return;
    const img = new Image();
    img.src = activeHeroImage.src;
    if (img.complete) {
      setHeroLoaded(true);
      return;
    }
    const timer = window.setTimeout(() => setHeroLoaded(true), 1200);
    return () => window.clearTimeout(timer);
  }, [heroLoaded, activeHeroImage.src]);

  // Remove loader from DOM after 1s fade out
  useEffect(() => {
    if (!heroLoaded || loaderGone) return;
    const timer = window.setTimeout(() => setLoaderGone(true), 1050);
    return () => window.clearTimeout(timer);
  }, [heroLoaded, loaderGone]);

  // Sync CTA hold state with ambient audio low-pass muffle and guarantee release on window pointerup
  useEffect(() => {
    ctaHoldRef.current = isCtaHeld;
    ambientWindAudio.setMuffled(isCtaHeld);
    if (!isCtaHeld) return;

    if (ctaButtonRef.current && heroSectionRef.current) {
      const btnRect = ctaButtonRef.current.getBoundingClientRect();
      const heroRect = heroSectionRef.current.getBoundingClientRect();
      ctaOriginRef.current = {
        x: (btnRect.left + btnRect.width / 2 - heroRect.left) / Math.max(1, heroRect.width),
        y: (btnRect.top + btnRect.height / 2 - heroRect.top) / Math.max(1, heroRect.height),
      };
    }

    const release = () => setIsCtaHeld(false);
    window.addEventListener('pointerup', release, {passive: true, once: true});
    window.addEventListener('touchend', release, {passive: true, once: true});
    window.addEventListener('pointercancel', release, {passive: true, once: true});
    return () => {
      window.removeEventListener('pointerup', release);
      window.removeEventListener('touchend', release);
      window.removeEventListener('pointercancel', release);
    };
  }, [isCtaHeld]);

  // Scroll parallax (desktop only), warm golden-hour tint, and velocity vignette tightening
  useEffect(() => {
    if (reducedMotion) return;

    let lastScrollY = window.scrollY;
    let lastTime = performance.now();
    let rafId = 0;

    const updateScrollEffects = () => {
      rafId = 0;
      const section = heroSectionRef.current;
      if (!section) return;

      const now = performance.now();
      const scrollY = window.scrollY;
      const dt = Math.max(16, now - lastTime);
      const speed = Math.min(1, Math.abs(scrollY - lastScrollY) / dt / 1.8);
      lastScrollY = scrollY;
      lastTime = now;

      const heroH = Math.max(1, section.offsetHeight);
      const progress = Math.max(0, Math.min(1, scrollY / heroH));

      // Warm golden-hour tint fades in gently as hero scrolls away
      if (goldenTintRef.current) {
        goldenTintRef.current.style.opacity = (progress * 0.24).toFixed(3);
      }

      // Soft vignette tightens subtly on fast scroll
      if (vignetteRef.current) {
        const vigOpacity = 0.22 + speed * 0.34 + progress * 0.1;
        vignetteRef.current.style.opacity = Math.min(0.65, vigOpacity).toFixed(3);
      }

      // Desktop-only light layered scroll parallax via cheap GPU translate3d
      const isDesktop = window.innerWidth >= 768;
      if (isDesktop) {
        if (backLayerRef.current) {
          backLayerRef.current.style.transform = `translate3d(0, ${Math.round(scrollY * 0.06)}px, 0)`;
        }
        if (midLayerRef.current) {
          midLayerRef.current.style.transform = `translate3d(0, ${Math.round(scrollY * 0.11)}px, 0)`;
        }
        if (frontLayerRef.current) {
          frontLayerRef.current.style.transform = `translate3d(0, ${Math.round(scrollY * 0.16)}px, 0)`;
        }
      } else {
        if (backLayerRef.current) backLayerRef.current.style.transform = '';
        if (midLayerRef.current) midLayerRef.current.style.transform = '';
        if (frontLayerRef.current) frontLayerRef.current.style.transform = '';
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateScrollEffects);
      }
    };

    window.addEventListener('scroll', onScroll, {passive: true});
    updateScrollEffects();

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  // Passive touch & mouse tracking for particle push + desktop-only subtle scene shift
  useEffect(() => {
    if (reducedMotion) return;
    const section = heroSectionRef.current;
    if (!section) return;

    const updatePointer = (clientX: number, clientY: number, isDesktopMouse: boolean) => {
      const rect = section.getBoundingClientRect();
      const nx = (clientX - rect.left) / Math.max(1, rect.width);
      const ny = (clientY - rect.top) / Math.max(1, rect.height);
      pointerRef.current = {x: nx, y: ny, active: true};

      if (isDesktopMouse && window.innerWidth >= 768 && sceneShiftRef.current) {
        const shiftX = Math.round((nx - 0.5) * 8);
        const shiftY = Math.round((ny - 0.5) * 5);
        sceneShiftRef.current.style.transform = `translate3d(${shiftX}px, ${shiftY}px, 0)`;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      updatePointer(e.clientX, e.clientY, e.pointerType === 'mouse');
    };

    const onPointerLeave = () => {
      pointerRef.current.active = false;
      if (sceneShiftRef.current) {
        sceneShiftRef.current.style.transform = 'translate3d(0, 0, 0)';
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (touch) {
        updatePointer(touch.clientX, touch.clientY, false);
      }
    };

    const onTouchEnd = () => {
      pointerRef.current.active = false;
    };

    section.addEventListener('pointermove', onPointerMove, {passive: true});
    section.addEventListener('pointerleave', onPointerLeave, {passive: true});
    section.addEventListener('touchmove', onTouchMove, {passive: true});
    section.addEventListener('touchend', onTouchEnd, {passive: true});

    return () => {
      section.removeEventListener('pointermove', onPointerMove);
      section.removeEventListener('pointerleave', onPointerLeave);
      section.removeEventListener('touchmove', onTouchMove);
      section.removeEventListener('touchend', onTouchEnd);
    };
  }, [reducedMotion]);

  // Single pixelated canvas for clouds, leaves, birds, butterflies, and dust (30fps cap)
  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    const section = heroSectionRef.current;
    if (!canvas || !section) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isLowEnd =
      typeof navigator !== 'undefined' &&
      typeof navigator.hardwareConcurrency === 'number' &&
      navigator.hardwareConcurrency <= 4;

    const pixelScale = 3;
    let width = 160;
    let height = 240;
    let isMobile = window.innerWidth < 768;

    const resize = () => {
      const rect = section.getBoundingClientRect();
      isMobile = window.innerWidth < 768;
      width = Math.max(110, Math.floor(rect.width / pixelScale));
      height = Math.max(140, Math.floor(rect.height / pixelScale));
      canvas.width = width;
      canvas.height = height;
    };
    resize();

    const leafCount = isLowEnd
      ? isMobile
        ? 4
        : 8
      : isMobile
        ? 6
        : 14;
    const birdCount = isMobile ? 2 : 4;
    const butterflyCount = isMobile ? 2 : 3;
    const dustCount = isLowEnd
      ? isMobile
        ? 10
        : 22
      : isMobile
        ? 15
        : 40;

    // 4 drifting pixel clouds
    const clouds: Cloud[] = [
      {x: width * 0.12, y: height * 0.11, speed: 2.1, variant: 0},
      {x: width * 0.56, y: height * 0.08, speed: 1.5, variant: 1},
      {x: width * 0.84, y: height * 0.36, speed: 1.8, variant: 2},
      {x: width * 0.34, y: height * 0.44, speed: 1.3, variant: 1},
    ];

    const leafPalette = ['#6F9A5B', '#4A6B45', '#7BA564', '#6F9A5B', '#D9A25E'];
    const spawnLeaf = (randomY: boolean): Leaf => {
      const canopyMinX = isMobile ? width * 0.32 : width * 0.62;
      return {
        x: canopyMinX + Math.random() * (width - canopyMinX - 4),
        y: randomY ? Math.random() * height * 0.88 : height * (0.04 + Math.random() * 0.22),
        baseVx: -(2 + Math.random() * 4),
        baseVy: 6 + Math.random() * 6,
        pushVx: 0,
        pushVy: 0,
        phase: Math.random() * Math.PI * 2,
        rot: Math.floor(Math.random() * 4),
        rotTimer: Math.random() * 0.5,
        color: leafPalette[Math.floor(Math.random() * leafPalette.length)],
        state: 'falling',
        restTimer: 0,
        restY: height * (0.74 + Math.random() * 0.2),
        opacity: 1,
        glow: 0,
      };
    };

    const leaves: Leaf[] = Array.from({length: leafCount}, () => spawnLeaf(true));

    // Birds keep strictly away from the headline/button band (high sky 7-16% or low sky above skyline 53-57%)
    const birds: Bird[] = Array.from({length: birdCount}, (_, i) => ({
      x: (i / birdCount) * width + Math.random() * 20,
      y:
        i % 2 === 0
          ? height * (0.07 + Math.random() * 0.08)
          : height * (0.53 + Math.random() * 0.04),
      speed: 7 + Math.random() * 4,
      flapTimer: Math.random() * 0.4,
      frame: i % 2 === 0 ? 0 : 1,
    }));

    // Perch spots: bottom-left flowers, lower meadow flowers, and laptop edge
    const getPerches = () => [
      {x: width * (isMobile ? 0.14 : 0.08), y: height * 0.8},
      {x: width * (isMobile ? 0.72 : 0.65), y: height * 0.82},
      {x: width * (isMobile ? 0.64 : 0.86), y: height * 0.72},
    ];

    const butterflies: Butterfly[] = Array.from({length: butterflyCount}, (_, i) => {
      const perches = getPerches();
      const target = perches[i % perches.length];
      return {
        x: target.x + (Math.random() - 0.5) * 20,
        y: target.y - 10 - Math.random() * 16,
        homeX: target.x,
        homeY: target.y,
        pushVx: 0,
        pushVy: 0,
        color: i === 0 ? '#D9A25E' : i === 1 ? '#FAF8F3' : '#E6BE82',
        flapTimer: Math.random() * 0.3,
        frame: 0,
        state: 'flying',
        stateTimer: 2.5 + Math.random() * 3,
        glow: 0,
      };
    });

    const dust: DustMote[] = Array.from({length: dustCount}, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      baseVy: -(2.4 + Math.random() * 3.2),
      pushVx: 0,
      pushVy: 0,
      phase: Math.random() * Math.PI * 2,
      baseColor: i % 3 === 0 ? '#D9A25E' : '#FAF8F3',
      glow: 0,
    }));

    // Subtle twilight stars shown only in dark mode
    const stars = Array.from({length: isMobile ? 14 : 26}, () => ({
      x: Math.random(),
      y: 0.04 + Math.random() * 0.4,
      phase: Math.random() * Math.PI * 2,
      warm: Math.random() < 0.25,
    }));

    const handleResize = () => {
      const prevW = width;
      const prevH = height;
      resize();
      const sx = width / Math.max(1, prevW);
      const sy = height / Math.max(1, prevH);
      for (const c of clouds) {
        c.x *= sx;
        c.y *= sy;
      }
      for (const b of birds) {
        b.x *= sx;
        b.y *= sy;
      }
      for (const l of leaves) {
        l.x *= sx;
        l.y *= sy;
        l.restY = height * (0.74 + Math.random() * 0.2);
      }
      for (const d of dust) {
        d.x *= sx;
        d.y *= sy;
      }
      const nextPerches = getPerches();
      butterflies.forEach((bf, i) => {
        bf.x *= sx;
        bf.y *= sy;
        bf.homeX = nextPerches[i % nextPerches.length].x;
        bf.homeY = nextPerches[i % nextPerches.length].y;
      });
    };

    let inView = true;
    let rafId = 0;
    let lastFrame = 0;
    const frameInterval = 1000 / 30;
    let simTime = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
      },
      {threshold: 0.01},
    );
    observer.observe(section);

    const drawCloud = (
      cx: number,
      cy: number,
      variant: 0 | 1 | 2,
      darkMode: boolean,
    ) => {
      const px = Math.round(cx);
      const py = Math.round(cy);
      ctx.globalAlpha = darkMode ? 0.34 : 0.72;
      ctx.fillStyle = darkMode ? '#6B7C96' : '#FAF8F3';
      const shadowFill = darkMode ? '#46546B' : '#D5E5F0';
      if (variant === 0) {
        ctx.fillRect(px + 3, py, 9, 2);
        ctx.fillRect(px + 1, py + 2, 15, 3);
        ctx.fillRect(px, py + 4, 18, 2);
        ctx.fillStyle = shadowFill;
        ctx.fillRect(px + 1, py + 5, 16, 1);
      } else if (variant === 1) {
        ctx.fillRect(px + 4, py, 6, 2);
        ctx.fillRect(px + 1, py + 2, 12, 2);
        ctx.fillRect(px, py + 3, 14, 2);
        ctx.fillStyle = shadowFill;
        ctx.fillRect(px + 1, py + 4, 12, 1);
      } else {
        ctx.fillRect(px + 2, py, 5, 1);
        ctx.fillRect(px, py + 1, 10, 2);
        ctx.fillStyle = shadowFill;
        ctx.fillRect(px + 1, py + 2, 8, 1);
      }
      ctx.globalAlpha = 1;
    };

    const applyPointerAndHold = (
      item: {x: number; y: number; pushVx: number; pushVy: number; glow: number},
      dt: number,
    ) => {
      item.glow = Math.max(0, item.glow - dt * 2.2);

      // Interactive pointer push
      if (pointerRef.current.active) {
        const px = pointerRef.current.x * width;
        const py = pointerRef.current.y * height;
        const dx = item.x - px;
        const dy = item.y - py;
        const dist = Math.hypot(dx, dy);
        const radius = isMobile ? 26 : 34;
        if (dist > 0.5 && dist < radius) {
          const force = (1 - dist / radius) * 62;
          item.pushVx += (dx / dist) * force * dt;
          item.pushVy += (dy / dist) * force * dt;
          item.glow = Math.min(1, item.glow + (1 - dist / radius) * 0.9);
        }
      }

      // CTA hold: drift particles outward as glowing amber pixels
      if (ctaHoldRef.current) {
        const ox = ctaOriginRef.current.x * width;
        const oy = ctaOriginRef.current.y * height;
        const dx = item.x - ox;
        const dy = item.y - oy;
        const dist = Math.max(4, Math.hypot(dx, dy));
        item.pushVx += (dx / dist) * 24 * dt;
        item.pushVy += (dy / dist) * 24 * dt;
        item.glow = Math.min(1, item.glow + dt * 3.5);
      }

      // Spring-back damping applies ONLY to interactive push velocity, never intrinsic drift/gravity
      item.pushVx *= Math.pow(0.18, dt);
      item.pushVy *= Math.pow(0.18, dt);
    };

    const draw = (now: number) => {
      rafId = requestAnimationFrame(draw);
      if (!inView || document.hidden) return;
      if (now - lastFrame < frameInterval) return;

      const rawDt = Math.min(0.05, (now - lastFrame) / 1000 || 0.033);
      lastFrame = now;

      // CTA hold slows down the ambient scene rhythm
      const timeScale = ctaHoldRef.current ? 0.28 : 1;
      const dt = rawDt * timeScale;
      simTime += dt;

      const wind = sampleGlobalWind(simTime);
      const darkMode = themeRef.current === 'dark';
      ctx.clearRect(0, 0, width, height);

      // 0. Calm twilight pixel stars in dark mode
      if (darkMode) {
        for (const s of stars) {
          const twinkle = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(simTime * 1.1 + s.phase));
          ctx.globalAlpha = twinkle;
          ctx.fillStyle = s.warm ? '#E8B86D' : '#F4F1EA';
          ctx.fillRect(Math.round(s.x * width), Math.round(s.y * height), 1, 1);
        }
        ctx.globalAlpha = 1;
      }

      // 1. Drifting pixel clouds
      for (const c of clouds) {
        c.x += (c.speed + wind.strength * 1.4) * dt;
        if (c.x > width + 24) {
          c.x = -24;
        }
        drawCloud(c.x, c.y, c.variant, darkMode);
      }

      // 2. Stepped pixel haze bands near skyline (y ~60–65%)
      const hazeY1 = Math.round(height * 0.6);
      const hazeY2 = Math.round(height * 0.64);
      ctx.fillStyle = darkMode ? '#8DA3BF' : '#F4F1EA';
      ctx.globalAlpha = darkMode ? 0.07 : 0.09;
      ctx.fillRect(0, hazeY1, width, 2);
      ctx.globalAlpha = darkMode ? 0.04 : 0.06;
      ctx.fillRect(0, hazeY2, width, 2);
      ctx.globalAlpha = 1;

      // 3. 2-frame wing-flap birds across sky
      ctx.fillStyle = darkMode ? '#9BB7D4' : '#334558';
      ctx.globalAlpha = darkMode ? 0.65 : 1;
      for (const b of birds) {
        b.x += (b.speed + wind.strength * 2.5) * dt;
        b.flapTimer += dt;
        if (b.flapTimer > 0.26) {
          b.flapTimer = 0;
          b.frame = b.frame === 0 ? 1 : 0;
        }
        if (b.x > width + 10) {
          b.x = -10;
        }
        const bx = Math.round(b.x);
        const by = Math.round(b.y + Math.sin(simTime * 1.5 + b.speed) * 1.2);
        if (b.frame === 0) {
          // Wings up
          ctx.fillRect(bx, by, 1, 1);
          ctx.fillRect(bx + 1, by + 1, 1, 1);
          ctx.fillRect(bx + 2, by + 1, 1, 1);
          ctx.fillRect(bx + 3, by, 1, 1);
        } else {
          // Wings level/down
          ctx.fillRect(bx, by + 1, 1, 1);
          ctx.fillRect(bx + 1, by, 2, 1);
          ctx.fillRect(bx + 3, by + 1, 1, 1);
        }
      }
      ctx.globalAlpha = 1;

      // 4. Floating sunlit dust motes (light) / warm glowing amber fireflies (dark)
      for (const d of dust) {
        applyPointerAndHold(d, rawDt);
        d.x +=
          (wind.strength * 2.2 + Math.sin(simTime * 0.8 + d.phase) * 1.2) * dt +
          d.pushVx * rawDt;
        d.y += d.baseVy * dt + d.pushVy * rawDt;

        if (d.y < -3) {
          d.y = height + 2;
          d.x = Math.random() * width;
        } else if (d.y > height + 4) {
          d.y = -2;
        }
        if (d.x > width + 3) d.x = -2;
        if (d.x < -3) d.x = width + 2;

        const dx = Math.round(d.x);
        const dy = Math.round(d.y);

        if (darkMode) {
          const blink = 0.5 + 0.5 * Math.sin(simTime * 1.1 + d.phase);
          if (blink > 0.3 || d.glow > 0.2) {
            ctx.globalAlpha = Math.min(0.45, (blink - 0.2) * 0.4 + d.glow * 0.3);
            ctx.fillStyle = '#D9A25E';
            ctx.fillRect(dx - 1, dy - 1, 3, 3);
            ctx.globalAlpha = Math.min(1, blink + d.glow * 0.4);
            ctx.fillStyle = '#F5CA7A';
            ctx.fillRect(dx, dy, 1, 1);
          }
        } else {
          const pulse = 0.22 + 0.58 * (0.5 + 0.5 * Math.sin(simTime * 1.5 + d.phase));
          ctx.globalAlpha = Math.min(1, pulse + d.glow * 0.45);
          ctx.fillStyle = d.glow > 0.25 ? '#E8B86D' : d.baseColor;
          const size = d.glow > 0.45 ? 2 : 1;
          ctx.fillRect(dx, dy, size, size);
        }
      }
      ctx.globalAlpha = 1;

      // 5. Falling leaves with 90-degree rotation steps & resting on grass
      for (const l of leaves) {
        applyPointerAndHold(l, rawDt);

        if (l.state === 'falling') {
          const sway = Math.sin(simTime * 2.2 + l.phase) * 7;
          l.x += (l.baseVx - wind.strength * 8 + sway) * dt + l.pushVx * rawDt;
          l.y += (l.baseVy + wind.gust * 2.5) * dt + l.pushVy * rawDt;
          l.rotTimer += dt;
          if (l.rotTimer > 0.38) {
            l.rotTimer = 0;
            l.rot = (l.rot + 1) % 4;
          }

          if (l.y >= l.restY) {
            l.y = l.restY;
            l.state = 'resting';
            l.restTimer = 2.4 + Math.random() * 2.2;
          } else if (l.x < -8 || l.x > width + 8) {
            Object.assign(l, spawnLeaf(false));
          }
        } else {
          // Rest on grass, then fade out and respawn in canopy
          l.x += l.pushVx * rawDt * 0.4;
          l.restTimer -= dt;
          if (l.restTimer < 0.9) {
            l.opacity = Math.max(0, l.restTimer / 0.9);
          }
          if (l.restTimer <= 0) {
            Object.assign(l, spawnLeaf(false));
          }
        }

        const lx = Math.round(l.x);
        const ly = Math.round(l.y);
        ctx.globalAlpha = l.opacity;
        ctx.fillStyle = l.glow > 0.3 ? '#E8B86D' : l.color;
        if (l.rot === 0) {
          ctx.fillRect(lx, ly, 3, 1);
          ctx.fillRect(lx + 1, ly + 1, 2, 1);
        } else if (l.rot === 1) {
          ctx.fillRect(lx + 1, ly, 1, 3);
          ctx.fillRect(lx, ly + 1, 1, 2);
        } else if (l.rot === 2) {
          ctx.fillRect(lx, ly + 1, 3, 1);
          ctx.fillRect(lx, ly, 2, 1);
        } else {
          ctx.fillRect(lx, ly, 1, 3);
          ctx.fillRect(lx + 1, ly, 1, 2);
        }
      }
      ctx.globalAlpha = 1;

      // 6. Butterflies wandering near grass & occasionally landing on flowers or laptop
      const perches = getPerches();
      for (const bf of butterflies) {
        applyPointerAndHold(bf, rawDt);
        bf.stateTimer -= dt;

        if (bf.state === 'flying') {
          bf.flapTimer += dt;
          if (bf.flapTimer > 0.14) {
            bf.flapTimer = 0;
            bf.frame = bf.frame === 0 ? 1 : 0;
          }
          const dx = bf.homeX - bf.x;
          const dy = bf.homeY - bf.y;
          bf.x +=
            (dx * 0.45 + Math.sin(simTime * 2.7 + bf.homeX) * 9 + wind.strength * 2.5) *
              dt +
            bf.pushVx * rawDt;
          bf.y +=
            (dy * 0.45 + Math.cos(simTime * 3.1 + bf.homeY) * 6) * dt +
            bf.pushVy * rawDt;

          if (bf.stateTimer <= 0 && Math.hypot(dx, dy) < 8) {
            bf.state = 'landed';
            bf.stateTimer = 2.0 + Math.random() * 2.5;
          } else if (bf.stateTimer <= -2) {
            const next = perches[Math.floor(Math.random() * perches.length)];
            bf.homeX = next.x;
            bf.homeY = next.y;
            bf.stateTimer = 3.2 + Math.random() * 2.5;
          }
        } else {
          // Resting on flower or laptop; flutter off if pointer approaches
          bf.flapTimer += dt;
          if (bf.flapTimer > 0.6) {
            bf.flapTimer = 0;
            bf.frame = bf.frame === 0 ? 1 : 0;
          }
          if (bf.stateTimer <= 0 || bf.glow > 0.2) {
            bf.state = 'flying';
            const next = perches[Math.floor(Math.random() * perches.length)];
            bf.homeX = next.x + (Math.random() - 0.5) * 18;
            bf.homeY = next.y - 6 - Math.random() * 14;
            bf.stateTimer = 3.5 + Math.random() * 3;
          }
        }

        const bx = Math.round(bf.x);
        const by = Math.round(bf.y);
        ctx.fillStyle = bf.glow > 0.3 ? '#F4C97A' : bf.color;
        if (bf.frame === 0) {
          ctx.fillRect(bx - 1, by, 1, 2);
          ctx.fillRect(bx + 1, by, 1, 2);
          ctx.fillStyle = '#23252B';
          ctx.fillRect(bx, by, 1, 2);
        } else {
          ctx.fillRect(bx - 1, by + 1, 1, 1);
          ctx.fillRect(bx + 1, by + 1, 1, 1);
          ctx.fillStyle = '#23252B';
          ctx.fillRect(bx, by, 1, 2);
        }
      }
    };

    rafId = requestAnimationFrame(draw);
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
    };
  }, [reducedMotion]);

  const handleCtaHoldStart = () => {
    if (!reducedMotion) setIsCtaHeld(true);
  };
  const handleCtaHoldEnd = () => {
    setIsCtaHeld(false);
  };

  const canopyClip = isDesktopViewport
    ? 'polygon(58% 0%, 100% 0%, 100% 36%, 58% 36%)'
    : 'polygon(25% 0%, 100% 0%, 100% 34%, 25% 34%)';

  const smallTreeClip = isDesktopViewport
    ? 'polygon(0% 41%, 15% 41%, 15% 72%, 0% 72%)'
    : 'polygon(0% 43%, 28% 43%, 28% 66%, 0% 66%)';

  const smallTreeOrigin = isDesktopViewport ? '3% 70%' : '8% 64%';

  const grassBackClip = isDesktopViewport
    ? 'polygon(0% 68%, 77% 68%, 77% 83%, 0% 83%)'
    : 'inset(68% 0% 18% 0%)';

  const grassFrontClip = isDesktopViewport
    ? 'polygon(0% 82%, 77% 82%, 77% 100%, 0% 100%)'
    : 'inset(82% 0% 0% 0%)';

  const laptopStyle = isDesktopViewport
    ? {left: '86%', top: '67%', width: '9%', height: '10.5%'}
    : {left: '65%', top: '70%', width: '18%', height: '9%'};

  return (
    <section
      ref={heroSectionRef}
      aria-label="Meow Web Hero"
      data-testid="hero-section"
      data-cta-held={isCtaHeld ? 'true' : 'false'}
      data-hero-variant={isDesktopViewport ? 'desktop' : 'mobile'}
      className={`relative h-[100svh] min-h-[640px] max-h-[1040px] w-full overflow-hidden border-b-2 border-[var(--border-color)] transition-colors duration-200 ${
        isDark ? 'bg-[#1D2534]' : 'bg-[#9DBFD9]'
      }`}
    >
      {/* 1. Full-screen loader with single pulsing amber pixel dot, fades out over 1s */}
      {!loaderGone && (
        <div
          aria-hidden="true"
          className={`fixed inset-0 z-50 flex items-center justify-center bg-[var(--bg-page)] transition-opacity duration-1000 ${
            heroLoaded ? 'pointer-events-none opacity-0' : 'opacity-100'
          }`}
        >
          <span className="h-3.5 w-3.5 rounded-[2px] border border-[var(--border-color)] bg-[#D9A25E] animate-pixel-dot" />
        </div>
      )}

      {/* Scene wrapper shifted gently toward cursor on desktop */}
      <div
        ref={sceneShiftRef}
        className="absolute inset-0 transition-transform duration-200 ease-out will-change-transform"
      >
        {/* Full-bleed artwork container: portrait hero on mobile, 16:9 widescreen hero on desktop/laptop */}
        <div
          className="relative h-full w-full transition-[filter] duration-300"
          style={{
            filter: isDark
              ? 'brightness(0.58) contrast(1.06) saturate(0.84) hue-rotate(-6deg)'
              : 'none',
          }}
        >
          {/* Layer 1 (Back): complete base hero image — guarantees zero visible seams */}
          <div
            ref={backLayerRef}
            data-no-lightbox="true"
            className="absolute inset-0 will-change-transform"
          >
            <img
              src={activeHeroImage.src}
              alt={activeHeroImage.alt}
              width={activeHeroImage.width}
              height={activeHeroImage.height}
              loading="eager"
              fetchPriority="high"
              decoding="sync"
              referrerPolicy="no-referrer"
              data-no-lightbox="true"
              onLoad={() => setHeroLoaded(true)}
              className="h-full w-full object-cover object-center pixel-render"
            />
          </div>

          {/* Layer 2 (Middle): Tree canopy sway (top-right canopy + left small tree) */}
          {!reducedMotion && (
            <div
              ref={midLayerRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 will-change-transform"
            >
              {/* Big tree canopy top-right, rotating gently around trunk pivot */}
              <img
                src={activeHeroImage.src}
                alt=""
                referrerPolicy="no-referrer"
                className="absolute inset-0 h-full w-full object-cover object-center pixel-render animate-canopy-sway"
                style={{
                  clipPath: canopyClip,
                  transformOrigin: '96% 24%',
                }}
              />
              {/* Small tree on the left */}
              <img
                src={activeHeroImage.src}
                alt=""
                referrerPolicy="no-referrer"
                className="absolute inset-0 h-full w-full object-cover object-center pixel-render animate-canopy-sway"
                style={{
                  clipPath: smallTreeClip,
                  transformOrigin: smallTreeOrigin,
                  animationDuration: '8s',
                }}
              />
            </div>
          )}

          {/* Layer 3 (Front): Overlapping grass layers with subtle stepped skew */}
          {!reducedMotion && (
            <div
              ref={frontLayerRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 will-change-transform"
            >
              <img
                src={activeHeroImage.src}
                alt=""
                referrerPolicy="no-referrer"
                className="absolute inset-0 h-full w-full scale-x-[1.03] object-cover object-center pixel-render animate-grass-sway-back"
                style={{
                  clipPath: grassBackClip,
                  transformOrigin: '50% 100%',
                }}
              />
              <img
                src={activeHeroImage.src}
                alt=""
                referrerPolicy="no-referrer"
                className="absolute inset-0 h-full w-full scale-x-[1.04] object-cover object-center pixel-render animate-grass-sway-front"
                style={{
                  clipPath: grassFrontClip,
                  transformOrigin: '50% 100%',
                }}
              />
            </div>
          )}

          {/* 10. Laptop screen subtle pulse & tiny pixel typing cursor flicker */}
          {!reducedMotion && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute"
              style={laptopStyle}
            >
              <div className="h-full w-full -skew-x-3 rotate-[5deg] rounded-[2px] bg-[#F4F1EA] mix-blend-soft-light animate-laptop-flicker" />
              <span className="absolute top-[38%] left-[24%] h-1.5 w-1 bg-[#FAF8F3] opacity-75 animate-pixel-dot" />
            </div>
          )}
        </div>
      </div>

      {/* Calm twilight sky veil in dark mode for crisp text contrast */}
      {isDark && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[5] transition-opacity duration-300"
          style={{
            background:
              'linear-gradient(180deg, rgba(16, 22, 34, 0.56) 0%, rgba(20, 27, 42, 0.4) 48%, rgba(18, 24, 34, 0.22) 74%, rgba(16, 20, 28, 0.34) 100%)',
          }}
        />
      )}

      {/* Single low-res upscaled pixelated canvas for clouds, leaves, birds, butterflies & dust/fireflies */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        data-testid="hero-canvas"
        className="pointer-events-none absolute inset-0 z-10 h-full w-full pixel-render"
      />

      {/* 12. Warm golden-hour scroll fade tint */}
      <div
        ref={goldenTintRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-[#D9A25E] opacity-0 mix-blend-multiply"
      />

      {/* 13. Soft edge vignette that tightens on fast scroll */}
      <div
        ref={vignetteRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 opacity-20"
        style={{
          background: isDark
            ? 'radial-gradient(circle at 50% 45%, transparent 50%, rgba(10, 12, 18, 0.62) 100%)'
            : 'radial-gradient(circle at 50% 45%, transparent 56%, rgba(35, 37, 43, 0.42) 100%)',
        }}
      />

      {/* Hero copy & actions: strictly in the open sky area, never over tree canopy, laptop, or under top pill */}
      <div className="relative z-20 mx-auto flex h-full max-w-6xl flex-col justify-between px-5 pt-[max(148px,21svh)] pb-20 sm:px-8 sm:pt-28 md:justify-start md:pt-[15svh] md:pb-16">
        <div className="max-w-[330px] sm:max-w-[440px] md:max-w-[520px] lg:max-w-[560px]">
          {/* Small badge */}
          <div
            className={`theme-surface mb-3 inline-flex items-center rounded-md border-2 border-[var(--border-color)] bg-[var(--bg-surface)] px-2.5 py-1 shadow-[2px_2px_0_var(--shadow-color)] ${
              heroLoaded ? 'hero-fade-in' : 'opacity-0'
            }`}
            style={{animationDelay: '220ms'}}
          >
            <span className="font-pixel text-[11px] font-bold text-[var(--text-green)]">
              {SITE_CONFIG.brand.availabilityBadge}
            </span>
          </div>

          {/* Headline: stepped pixel reveal, high-contrast ink in both daylight and twilight */}
          <h1
            className={`text-[2rem] leading-[1.08] font-extrabold tracking-tight sm:text-[2.6rem] lg:text-[3.5rem] ${
              isDark ? 'text-[#F4F1EA]' : 'text-[#23252B]'
            } ${heroLoaded ? 'hero-step-in' : 'opacity-0'}`}
          >
            {SITE_CONFIG.home.heroHeadline}
          </h1>

          {/* Subline */}
          <p
            className={`mt-3 max-w-[34ch] text-base leading-snug font-semibold sm:mt-4 sm:text-lg ${
              isDark ? 'text-[#F4F1EA]/90' : 'text-[#23252B]/90'
            } ${heroLoaded ? 'hero-fade-in' : 'opacity-0'}`}
            style={{animationDelay: '180ms'}}
          >
            {SITE_CONFIG.home.heroSubline}
          </p>

          {/* Primary & secondary buttons */}
          <div
            className={`mt-5 flex flex-wrap items-center gap-3 sm:mt-6 ${
              heroLoaded ? 'hero-fade-in' : 'opacity-0'
            }`}
            style={{animationDelay: '280ms'}}
          >
            <a
              ref={ctaButtonRef}
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={handleCtaHoldStart}
              onMouseLeave={handleCtaHoldEnd}
              onPointerDown={handleCtaHoldStart}
              onPointerUp={handleCtaHoldEnd}
              onPointerCancel={handleCtaHoldEnd}
              onBlur={handleCtaHoldEnd}
              className="nexus-btn-primary text-sm sm:text-base"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{SITE_CONFIG.home.primaryCta}</span>
            </a>

            <button
              type="button"
              onClick={() => onNavigate('work')}
              className="nexus-btn-secondary text-sm sm:text-base"
            >
              <span>{SITE_CONFIG.home.secondaryCta}</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Small scroll hint */}
        <a
          href="#trust-strip"
          onClick={(e) => {
            e.preventDefault();
            document
              .getElementById('trust-strip')
              ?.scrollIntoView({behavior: reducedMotion ? 'auto' : 'smooth'});
          }}
          className={`theme-surface inline-flex w-fit items-center gap-1.5 self-start rounded-md border border-[var(--border-color)] bg-[var(--bg-surface-nav)] px-2.5 py-1 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface)] md:absolute md:bottom-6 md:left-8 ${
            heroLoaded ? 'hero-fade-in' : 'opacity-0'
          }`}
          style={{animationDelay: '380ms'}}
        >
          <span className="font-pixel text-[10px]">
            {SITE_CONFIG.home.scrollHint}
          </span>
          <ArrowDown
            className="h-3.5 w-3.5 animate-scroll-bob"
            aria-hidden="true"
          />
        </a>
      </div>
    </section>
  );
}
