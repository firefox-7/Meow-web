import {useEffect, useRef, useState} from 'react';
import {Check, MessageCircle, X} from 'lucide-react';
import {SITE_CONFIG} from '../config/siteConfig';
import {buildWhatsAppUrl} from '../utils/routing';
import type {ThemeMode} from '../utils/theme';

interface VisionSectionProps {
  reducedMotion: boolean;
  theme: ThemeMode;
}

function PixelStageIcon({
  type,
  isDark,
}: {
  type: 'page' | 'calendar' | 'gallery' | 'store';
  isDark: boolean;
}) {
  const frame = isDark ? '#5A5E68' : '#23252B';
  const paper = isDark ? '#2B2E36' : '#FAF8F3';
  const ink = isDark ? '#F4F1EA' : '#23252B';
  const green = isDark ? '#8DB77A' : '#6F9A5B';

  if (type === 'page') {
    return (
      <svg
        viewBox="0 0 16 16"
        className="h-7 w-7 shrink-0"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        <rect x="2" y="1" width="12" height="14" fill={frame} />
        <rect x="3" y="2" width="10" height="12" fill={paper} />
        <rect x="3" y="2" width="10" height="3" fill="#4F6D8F" />
        <rect x="4" y="3" width="1" height="1" fill="#D9A25E" />
        <rect x="6" y="3" width="1" height="1" fill="#FAF8F3" />
        <rect x="4" y="7" width="8" height="1" fill={ink} />
        <rect x="4" y="9" width="6" height="1" fill={green} />
        <rect x="4" y="11" width="5" height="1" fill="#C7A484" />
      </svg>
    );
  }
  if (type === 'calendar') {
    return (
      <svg
        viewBox="0 0 16 16"
        className="h-7 w-7 shrink-0"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        <rect x="1" y="3" width="14" height="12" fill={frame} />
        <rect x="4" y="1" width="2" height="3" fill={frame} />
        <rect x="10" y="1" width="2" height="3" fill={frame} />
        <rect x="2" y="4" width="12" height="3" fill="#D9A25E" />
        <rect x="2" y="7" width="12" height="7" fill={paper} />
        <rect x="4" y="8" width="2" height="2" fill="#6F8FAF" />
        <rect x="7" y="8" width="2" height="2" fill="#6F8FAF" />
        <rect x="10" y="8" width="2" height="2" fill={green} />
        <rect x="4" y="11" width="2" height="2" fill="#6F8FAF" />
        <rect x="7" y="11" width="2" height="2" fill="#D9A25E" />
      </svg>
    );
  }
  if (type === 'gallery') {
    return (
      <svg
        viewBox="0 0 16 16"
        className="h-7 w-7 shrink-0"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        <rect x="1" y="2" width="14" height="12" fill={frame} />
        <rect x="2" y="3" width="12" height="10" fill={isDark ? '#2B3B55' : '#9DBFD9'} />
        <rect x="10" y="4" width="2" height="2" fill="#D9A25E" />
        <rect x="2" y="10" width="12" height="3" fill="#4A6B45" />
        <rect x="3" y="8" width="4" height="2" fill={green} />
        <rect x="4" y="7" width="2" height="1" fill={green} />
        <rect x="8" y="7" width="5" height="3" fill={green} />
        <rect x="9" y="6" width="3" height="1" fill={green} />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 16 16"
      className="h-7 w-7 shrink-0"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="12" height="12" fill={frame} />
      <rect x="3" y="3" width="10" height="3" fill="#4F6D8F" />
      <rect x="3" y="7" width="10" height="3" fill={green} />
      <rect x="3" y="11" width="10" height="2" fill="#D9A25E" />
      <rect x="4" y="4" width="2" height="1" fill="#FAF8F3" />
      <rect x="4" y="8" width="2" height="1" fill="#FAF8F3" />
    </svg>
  );
}

function PixelBrowser({stage, isDark}: {stage: 1 | 2 | 3 | 4; isDark: boolean}) {
  const frame = isDark ? '#5A5E68' : '#23252B';
  const body = isDark ? '#1B1D22' : '#FAF8F3';
  const sky = isDark ? '#2B3B55' : '#9DBFD9';
  const card = isDark ? '#2B2E36' : '#EBE6DA';
  const textLine = isDark ? '#F4F1EA' : '#23252B';
  const green = isDark ? '#8DB77A' : '#6F9A5B';

  return (
    <svg
      viewBox="0 0 44 30"
      className="h-12 w-[72px] shrink-0"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="0" y="0" width="44" height="30" fill={frame} />
      <rect x="1" y="1" width="42" height="4" fill="#4F6D8F" />
      <rect x="1" y="5" width="42" height="24" fill={body} />
      <rect x="3" y="2" width="2" height="2" fill="#D9A25E" />
      <rect x="6" y="2" width="2" height="2" fill={green} />
      <rect x="9" y="2" width="2" height="2" fill="#F4F1EA" />

      {/* Stage 1 */}
      <rect x="4" y="8" width="36" height="7" fill={sky} />
      <rect x="7" y="10" width="16" height="2" fill={textLine} />
      <rect x="7" y="13" width="10" height="1" fill={green} />
      <rect x="4" y="18" width="17" height="8" fill={card} />
      <rect x="23" y="18" width="17" height="8" fill="#D9A25E" />

      {/* Stage 2+ */}
      {stage >= 2 && (
        <>
          <rect x="25" y="10" width="12" height="4" fill="#D9A25E" />
          <rect x="27" y="11" width="8" height="2" fill="#23252B" />
        </>
      )}

      {/* Stage 3+ */}
      {stage >= 3 && (
        <>
          <rect x="4" y="18" width="11" height="8" fill={green} />
          <rect x="16" y="18" width="11" height="8" fill={sky} />
          <rect x="28" y="18" width="12" height="8" fill="#D9A25E" />
          <rect x="6" y="20" width="7" height="3" fill={body} />
          <rect x="18" y="20" width="7" height="3" fill={body} />
          <rect x="30" y="20" width="8" height="3" fill="#23252B" />
        </>
      )}

      {/* Stage 4 */}
      {stage >= 4 && (
        <>
          <rect x="4" y="7" width="8" height="20" fill="#4A6B45" />
          <rect x="5" y="9" width="6" height="2" fill="#D9A25E" />
          <rect x="5" y="13" width="6" height="2" fill="#FAF8F3" />
          <rect x="5" y="17" width="6" height="2" fill="#FAF8F3" />
          <rect x="14" y="7" width="26" height="9" fill={sky} />
          <rect x="16" y="9" width="14" height="2" fill={textLine} />
          <rect x="32" y="9" width="6" height="5" fill="#D9A25E" />
          <rect x="14" y="18" width="12" height="9" fill={green} />
          <rect x="28" y="18" width="12" height="9" fill="#4F6D8F" />
        </>
      )}
    </svg>
  );
}

function PixelPlant({
  stage,
  swaying,
  isDark,
}: {
  stage: 1 | 2 | 3 | 4;
  swaying: boolean;
  isDark: boolean;
}) {
  const sky = isDark ? '#25334C' : '#9DBFD9';
  const grass = isDark ? '#4F7347' : '#6F9A5B';
  const leaf = isDark ? '#8DB77A' : '#6F9A5B';
  const leafDark = isDark ? '#587A4F' : '#4A6B45';
  const leafHi = isDark ? '#A6CC94' : '#8BB572';

  return (
    <svg
      viewBox="0 0 48 48"
      className="h-20 w-20 shrink-0"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="0" y="0" width="48" height="48" fill={sky} />
      {isDark && (
        <>
          <rect x="7" y="6" width="2" height="2" fill="#D9A25E" />
          <rect x="38" y="8" width="1" height="1" fill="#F4F1EA" />
        </>
      )}
      <rect x="0" y="38" width="48" height="10" fill={grass} />
      <rect x="10" y="36" width="28" height="6" fill="#8A6A4F" />
      <rect x="14" y="34" width="20" height="3" fill="#8A6A4F" />
      <rect x="12" y="38" width="4" height="2" fill="#6E513A" />
      <rect x="28" y="39" width="5" height="2" fill="#6E513A" />

      {stage === 1 && (
        <g>
          <rect x="21" y="31" width="6" height="5" fill="#23252B" />
          <rect x="22" y="32" width="4" height="3" fill="#D9A25E" />
          <rect x="23" y="30" width="2" height="2" fill={leaf} />
        </g>
      )}

      {stage === 2 && (
        <g className={swaying ? 'animate-vision-sway' : ''}>
          <rect x="23" y="23" width="2" height="12" fill={leafDark} />
          <rect x="15" y="20" width="8" height="5" fill={leaf} />
          <rect x="17" y="19" width="5" height="2" fill={leaf} />
          <rect x="17" y="23" width="6" height="2" fill={leafDark} />
          <rect x="25" y="18" width="8" height="5" fill={leaf} />
          <rect x="26" y="17" width="5" height="2" fill={leaf} />
          <rect x="25" y="21" width="6" height="2" fill={leafDark} />
        </g>
      )}

      {stage === 3 && (
        <g className={swaying ? 'animate-vision-sway' : ''}>
          <rect x="22" y="20" width="4" height="15" fill="#8A6A4F" />
          <rect x="23" y="20" width="1" height="15" fill="#6E513A" />
          <rect x="14" y="12" width="20" height="11" fill={leafDark} />
          <rect x="16" y="10" width="16" height="10" fill={leaf} />
          <rect x="19" y="8" width="10" height="4" fill={leaf} />
          <rect x="18" y="13" width="4" height="3" fill={leafHi} />
          <rect x="26" y="11" width="4" height="3" fill={leafHi} />
        </g>
      )}

      {stage === 4 && (
        <g>
          <rect x="20" y="22" width="8" height="14" fill="#8A6A4F" />
          <rect x="21" y="22" width="2" height="14" fill="#6E513A" />
          <rect x="18" y="34" width="12" height="2" fill="#8A6A4F" />
          <g className={swaying ? 'animate-vision-sway' : ''}>
            <rect x="8" y="10" width="32" height="14" fill={leafDark} />
            <rect x="11" y="6" width="26" height="14" fill={leaf} />
            <rect x="15" y="3" width="18" height="6" fill={leaf} />
            <rect x="13" y="8" width="6" height="4" fill={leafHi} />
            <rect x="24" y="6" width="7" height="4" fill={leafHi} />
            <rect x="30" y="12" width="6" height="4" fill={leafHi} />
            <rect x="12" y="18" width="24" height="4" fill={leafDark} />
            <rect x="5" y="25" width="3" height="2" fill="#D9A25E" />
            <rect x="39" y="27" width="3" height="2" fill={leaf} />
            <rect x="10" y="31" width="2" height="2" fill={leafDark} />
          </g>
        </g>
      )}
    </svg>
  );
}

export function VisionSection({reducedMotion, theme}: VisionSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeStage, setActiveStage] = useState<number>(() =>
    reducedMotion ? 4 : 0,
  );
  const isDark = theme === 'dark';

  useEffect(() => {
    if (reducedMotion) {
      setActiveStage(4);
      return;
    }
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setActiveStage(4);
      return;
    }

    let timers: number[] = [];
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          observer.disconnect();
          setActiveStage(1);
          timers = [
            window.setTimeout(() => setActiveStage(2), 340),
            window.setTimeout(() => setActiveStage(3), 680),
            window.setTimeout(() => setActiveStage(4), 1020),
          ];
        }
      },
      {threshold: 0.15},
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [reducedMotion]);

  const vision = SITE_CONFIG.home.vision;

  return (
    <section
      id="vision"
      ref={sectionRef}
      aria-labelledby="vision-heading"
      data-testid="vision-section"
      data-growth-stage={activeStage}
      className="theme-surface border-y-2 border-[var(--border-color)] bg-[var(--bg-alt)] px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-5xl">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-pixel text-xs font-bold tracking-wider text-[var(--text-green)]">
            {vision.label}
          </p>
          <h2
            id="vision-heading"
            className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl"
          >
            {vision.headline}
          </h2>
          <p className="mt-4 text-lg font-semibold text-[var(--text-primary)]">
            {vision.subline}
          </p>
          <div className="mt-2 space-y-1 text-base text-[var(--text-muted)]">
            {vision.lines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </div>

        {/* Crisp Pixel-Art 4-Stage Growth Illustration */}
        <div
          aria-label="Four growth stages from seed to full tree"
          className="mt-10 grid grid-cols-1 gap-4 md:mt-12 md:grid-cols-4 md:gap-4"
        >
          {vision.growthSteps.map((step, index) => {
            const stageNum = (index + 1) as 1 | 2 | 3 | 4;
            const visible = activeStage >= stageNum;
            return (
              <div
                key={step.number}
                data-stage-visible={visible ? 'true' : 'false'}
                className={`nexus-card relative flex flex-row items-center gap-4 p-4 transition-all duration-300 md:flex-col md:items-stretch md:text-center ${
                  visible
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-3 opacity-0'
                }`}
              >
                <div className="shrink-0 overflow-hidden rounded-lg border-2 border-[var(--border-color)] md:mx-auto">
                  <PixelPlant
                    stage={stageNum}
                    swaying={!reducedMotion && activeStage >= 4}
                    isDark={isDark}
                  />
                </div>

                <div className="flex min-w-0 flex-1 flex-col gap-2 md:items-center">
                  <div className="flex items-center gap-2 md:justify-center">
                    <span className="font-pixel text-[11px] font-bold text-[var(--text-green)]">
                      0{step.number} · {step.stage}
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5 md:justify-center">
                    <PixelStageIcon type={step.icon} isDark={isDark} />
                    <PixelBrowser stage={stageNum} isDark={isDark} />
                  </div>

                  <p className="text-sm font-bold text-[var(--text-primary)]">
                    {step.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Two-column comparison */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="nexus-card bg-[var(--bg-inset)] p-6">
            <h3 className="text-lg font-extrabold text-[var(--text-primary)]">
              {vision.usualWayTitle}
            </h3>
            <ul className="mt-4 space-y-3">
              {vision.usualWayPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-base text-[var(--text-muted)]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[var(--border-color)] bg-[var(--bg-alt)] text-[var(--text-soil)]"
                  >
                    <X className="h-4 w-4" />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="nexus-card bg-[var(--bg-surface)] p-6">
            <h3 className="text-lg font-extrabold text-[var(--text-green)]">
              {vision.ourWayTitle}
            </h3>
            <ul className="mt-4 space-y-3">
              {vision.ourWayPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-base font-semibold text-[var(--text-primary)]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 border-[var(--border-color)] bg-[var(--tick-bg)] text-[var(--tick-ink)]"
                  >
                    <Check className="h-4 w-4" />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 4 Growth Steps Checklist (no prices) */}
        <div className="nexus-card mt-8 bg-[var(--bg-surface)] p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {vision.growthSteps.map((step) => (
              <div
                key={step.number}
                className="theme-surface flex items-start gap-3 rounded-lg bg-[var(--bg-inset)] p-3.5"
              >
                <span
                  aria-hidden="true"
                  className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 border-[var(--border-color)] bg-[var(--tick-bg)] text-[var(--tick-ink)]"
                >
                  <Check className="h-3.5 w-3.5" />
                </span>
                <div>
                  <span className="font-pixel text-[11px] font-bold text-[var(--text-green)]">
                    Step {step.number}
                  </span>
                  <p className="text-base font-bold text-[var(--text-primary)]">
                    {step.label}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t-2 border-[var(--border-subtle)] pt-6 sm:flex-row">
            <p className="text-center text-base font-bold text-[var(--text-primary)] sm:text-left">
              {vision.closingLine}
            </p>
            <a
              href={buildWhatsAppUrl(
                'Hi Meow Web, I want to start small with a starter website for my business.',
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="nexus-btn-primary w-full text-sm sm:w-auto sm:text-base"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{vision.ctaLabel}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
