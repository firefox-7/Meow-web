import {ArrowRight, Mail, MessageCircle, Phone} from 'lucide-react';
import {HeroScene} from '../components/HeroScene';
import {Reveal} from '../components/Reveal';
import {VisionSection} from '../components/VisionSection';
import {SITE_CONFIG} from '../config/siteConfig';
import {getPerPagePriceLine, getStarterWebsiteRange} from '../utils/pricing';
import {
  buildEmailUrl,
  buildPhoneUrl,
  buildWhatsAppUrl,
  type PageRoute,
} from '../utils/routing';
import type {ThemeMode} from '../utils/theme';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
  reducedMotion: boolean;
  theme: ThemeMode;
}

export function HomePage({onNavigate, reducedMotion, theme}: HomePageProps) {
  const perPageLine = getPerPagePriceLine(SITE_CONFIG.pricing);
  const starterRange = getStarterWebsiteRange(SITE_CONFIG.pricing);

  return (
    <div>
      {/* 1. Full-screen pixel-art Hero */}
      <HeroScene
        onNavigate={onNavigate}
        reducedMotion={reducedMotion}
        theme={theme}
      />

      {/* 2. Calm Trust Strip (no numbers, no fake stats) */}
      <section
        id="trust-strip"
        aria-label="Key benefits"
        className="theme-surface border-b-2 border-[var(--border-color)] bg-[var(--bg-surface)] px-5 py-6 sm:px-8"
      >
        <ul className="mx-auto grid max-w-5xl grid-cols-2 gap-3 text-center text-sm font-bold text-[var(--text-primary)] sm:text-base md:grid-cols-4">
          {SITE_CONFIG.home.trustStrip.map((item) => (
            <li
              key={item}
              className="theme-surface flex min-h-[44px] items-center justify-center rounded-lg border-2 border-[var(--border-subtle)] bg-[var(--bg-inset)] px-3 py-2"
            >
              {item}
            </li>
          ))}
        </ul>
      </section>

      {/* Optional Stats Section — renders ONLY if SITE_CONFIG.stats has items */}
      {SITE_CONFIG.stats.length > 0 && (
        <section
          aria-label="Statistics"
          className="theme-surface bg-[var(--bg-page)] px-5 py-12 sm:px-8"
        >
          <div className="mx-auto grid max-w-5xl grid-cols-2 gap-4 md:grid-cols-4">
            {SITE_CONFIG.stats.map((stat) => (
              <div key={stat.label} className="nexus-card p-5 text-center">
                <p className="text-2xl font-extrabold tabular-nums text-[var(--text-primary)]">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-[var(--text-muted)]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 3. Pricing Teaser */}
      <section
        aria-labelledby="pricing-teaser-heading"
        className="theme-surface bg-[var(--bg-page)] px-5 py-16 sm:px-8 sm:py-24"
      >
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="font-pixel text-xs font-bold text-[var(--text-green)]">
            TRANSPARENT PRICING
          </p>
          <h2
            id="pricing-teaser-heading"
            className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl"
          >
            {SITE_CONFIG.home.pricingTeaserHeadline}
          </h2>

          <div className="nexus-card mx-auto mt-8 max-w-xl bg-[var(--bg-surface)] p-6 sm:p-8">
            <p className="text-xl font-extrabold tabular-nums text-[var(--text-primary)] sm:text-2xl">
              {perPageLine}
            </p>
            <p className="mt-2 text-base font-semibold tabular-nums text-[var(--text-muted)]">
              {starterRange.label}
            </p>
            <div className="mt-6">
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="nexus-btn-primary w-full text-sm sm:w-auto sm:text-base"
              >
                <span>{SITE_CONFIG.home.pricingTeaserCta}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 4. How It Works (4 short cards) */}
      <section
        aria-labelledby="how-it-works-heading"
        className="theme-surface border-t-2 border-[var(--border-subtle)] bg-[var(--bg-page)] px-5 py-16 sm:px-8 sm:py-24"
      >
        <div className="mx-auto max-w-5xl">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="font-pixel text-xs font-bold text-[var(--text-green)]">
              PROCESS
            </p>
            <h2
              id="how-it-works-heading"
              className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl"
            >
              {SITE_CONFIG.home.howItWorksTitle}
            </h2>
            <p className="mt-3 text-base text-[var(--text-muted)]">
              {SITE_CONFIG.home.howItWorksSubline}
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SITE_CONFIG.home.howItWorksSteps.map((item, idx) => (
              <Reveal key={item.step} delayMs={idx * 60}>
                <article className="nexus-card nexus-card-interactive flex h-full flex-col p-5">
                  <span className="font-pixel text-xs font-bold text-[var(--text-denim)]">
                    {item.step}
                  </span>
                  <h3 className="mt-2 text-xl font-extrabold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-base text-[var(--text-muted)]">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. OUR VISION (#vision) */}
      <VisionSection reducedMotion={reducedMotion} theme={theme} />

      {/* Optional Testimonials — renders ONLY if SITE_CONFIG.testimonials has items */}
      {SITE_CONFIG.testimonials.length > 0 && (
        <section
          aria-label="Client testimonials"
          className="theme-surface bg-[var(--bg-page)] px-5 py-16 sm:px-8"
        >
          <div className="mx-auto max-w-5xl">
            <h2 className="text-center text-3xl font-extrabold text-[var(--text-primary)]">
              What clients say
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
              {SITE_CONFIG.testimonials.map((t) => (
                <blockquote key={t.name} className="nexus-card p-6">
                  <p className="text-base text-[var(--text-primary)]">
                    “{t.quote}”
                  </p>
                  <footer className="mt-4 text-sm font-semibold text-[var(--text-muted)]">
                    {t.name} · {t.role}, {t.business}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Optional Clients — renders ONLY if SITE_CONFIG.clients has items */}
      {SITE_CONFIG.clients.length > 0 && (
        <section
          aria-label="Clients"
          className="theme-surface bg-[var(--bg-surface)] px-5 py-12 sm:px-8"
        >
          <div className="mx-auto max-w-5xl text-center">
            <h2 className="text-xl font-extrabold text-[var(--text-primary)]">
              Businesses we have worked with
            </h2>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              {SITE_CONFIG.clients.map((client) => (
                <div
                  key={client.name}
                  className="nexus-card px-4 py-2.5 text-sm font-bold"
                >
                  {client.name} ·{' '}
                  <span className="text-[var(--text-muted)]">
                    {client.category}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. Final CTA Band */}
      <section
        aria-labelledby="final-cta-heading"
        className="theme-surface bg-[var(--bg-page)] px-5 py-16 sm:px-8 sm:py-24"
      >
        <Reveal className="nexus-card mx-auto max-w-4xl bg-[var(--bg-surface)] p-7 text-center sm:p-12">
          <p className="font-pixel text-xs font-bold text-[var(--text-green)]">
            START SMALL
          </p>
          <h2
            id="final-cta-heading"
            className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl"
          >
            {SITE_CONFIG.home.finalCta.headline}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-[var(--text-muted)]">
            {SITE_CONFIG.home.finalCta.subline}
          </p>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="nexus-btn-primary w-full text-base sm:w-auto"
            >
              <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>

            <a
              href={buildPhoneUrl()}
              className="nexus-btn-secondary w-full text-base sm:w-auto"
            >
              <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>Call {SITE_CONFIG.contact.phone}</span>
            </a>

            <a
              href={buildEmailUrl()}
              className="nexus-btn-secondary w-full text-base sm:w-auto"
            >
              <Mail className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>Email</span>
            </a>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
