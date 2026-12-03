import {ArrowRight, Check, MessageCircle, Plus} from 'lucide-react';
import {PageHeaderParticles} from '../components/PageHeaderParticles';
import {PixelImage} from '../components/PixelImage';
import {Reveal} from '../components/Reveal';
import {SITE_CONFIG} from '../config/siteConfig';
import {getPerPagePriceLine, getStarterWebsiteRange} from '../utils/pricing';
import {buildWhatsAppUrl} from '../utils/routing';
import type {ThemeMode} from '../utils/theme';

interface ServicesPageProps {
  onScrollToVision: () => void;
  theme: ThemeMode;
}

export function ServicesPage({onScrollToVision, theme}: ServicesPageProps) {
  const {services, images, pricing, home} = SITE_CONFIG;
  const perPageLine = getPerPagePriceLine(pricing);
  const starterRange = getStarterWebsiteRange(pricing);

  return (
    <div className="theme-surface bg-[var(--bg-page)]">
      {/* Page Header with subtle leaves & dust/fireflies */}
      <section className="theme-surface relative overflow-hidden border-b-2 border-[var(--border-color)] bg-[var(--bg-header-tint)] px-5 pt-36 pb-12 sm:px-8 sm:pt-28 sm:pb-16">
        <PageHeaderParticles theme={theme} />
        <div className="relative z-10 mx-auto max-w-4xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-pixel text-xs font-bold text-[var(--text-green)]">
              SERVICES &amp; PRICING
            </p>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl">
              {services.pageTitle}
            </h1>
            <p className="mt-3 text-base text-[var(--text-muted)] sm:text-lg">
              {services.pageSubline}
            </p>
          </div>

          {/* Image 3 on top */}
          <div className="mx-auto mt-8 max-w-md sm:mt-10">
            <PixelImage
              src={images.services.src}
              alt={images.services.alt}
              width={images.services.width}
              height={images.services.height}
              className="aspect-[4/5] w-full"
            />
          </div>
        </div>
      </section>

      {/* Main Pricing Card + Included vs Extras */}
      <section className="px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-5xl space-y-10">
          {/* One clear pricing card */}
          <Reveal className="nexus-card mx-auto max-w-2xl bg-[var(--bg-surface)] p-6 text-center sm:p-9">
            <p className="font-pixel text-xs font-bold text-[var(--text-green)]">
              PER-PAGE PRICING
            </p>
            <p className="mt-3 text-2xl font-extrabold tabular-nums text-[var(--text-primary)] sm:text-3xl">
              {perPageLine}
            </p>
            <p className="mt-3 text-lg font-bold tabular-nums text-[var(--text-denim)] sm:text-xl">
              {starterRange.label}
            </p>
          </Reveal>

          {/* Two Columns: Included vs Extras */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Reveal className="nexus-card bg-[var(--bg-surface)] p-6 sm:p-8">
              <h2 className="font-pixel text-xs font-bold text-[var(--text-green)]">
                {services.includedTitle}
              </h2>
              <ul className="mt-5 space-y-3.5">
                {services.included.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-base font-semibold text-[var(--text-primary)]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 border-[var(--border-color)] bg-[var(--tick-bg)] text-[var(--tick-ink)]"
                    >
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal
              className="nexus-card bg-[var(--bg-surface)] p-6 sm:p-8"
              delayMs={80}
            >
              <h2 className="font-pixel text-xs font-bold text-[var(--text-denim)]">
                {services.extrasTitle}
              </h2>
              <ul className="mt-5 space-y-3">
                {services.extras.map((extra) => (
                  <li
                    key={extra}
                    className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-2.5 last:border-b-0 last:pb-0"
                  >
                    <span className="flex items-center gap-2.5 text-base font-medium text-[var(--text-primary)]">
                      <span
                        aria-hidden="true"
                        className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[var(--border-color)] bg-[var(--bg-inset)] text-[var(--text-primary)]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </span>
                      <span>{extra}</span>
                    </span>
                    <span className="shrink-0 text-xs font-bold text-[var(--text-muted)]">
                      {services.extrasPriceLabel}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Extras WhatsApp CTA */}
          <Reveal className="nexus-card bg-[var(--bg-alt)] p-6 text-center sm:p-8">
            <p className="text-lg font-bold text-[var(--text-primary)]">
              {services.extrasNote}
            </p>
            <div className="mt-5">
              <a
                href={buildWhatsAppUrl(
                  'Hi Meow Web, I would like a quick quote for my website.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="nexus-btn-primary w-full text-base sm:w-auto"
              >
                <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{services.quoteCta}</span>
              </a>
            </div>
          </Reveal>

          {/* Short "Start small, then grow" 4-step strip linking to Vision section */}
          <Reveal className="nexus-card bg-[var(--bg-surface)] p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="font-pixel text-[11px] font-bold text-[var(--text-green)]">
                  OUR VISION
                </p>
                <h2 className="mt-1 text-2xl font-extrabold text-[var(--text-primary)]">
                  {services.visionStripTitle}
                </h2>
              </div>
              <button
                type="button"
                onClick={onScrollToVision}
                className="nexus-btn-secondary w-full text-sm sm:w-auto"
              >
                <span>{services.visionStripCta}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </div>

            <ol className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {home.vision.growthSteps.map((step) => (
                <li
                  key={step.number}
                  className="theme-surface rounded-lg border-2 border-[var(--border-subtle)] bg-[var(--bg-inset)] p-4"
                >
                  <span className="font-pixel text-[11px] font-bold text-[var(--text-denim)]">
                    0{step.number} · {step.stage}
                  </span>
                  <p className="mt-1.5 text-sm font-bold text-[var(--text-primary)]">
                    {step.label}
                  </p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
