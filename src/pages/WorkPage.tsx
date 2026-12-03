import {Check, MessageCircle} from 'lucide-react';
import {PageHeaderParticles} from '../components/PageHeaderParticles';
import {PixelImage} from '../components/PixelImage';
import {Reveal} from '../components/Reveal';
import {SITE_CONFIG} from '../config/siteConfig';
import {buildWhatsAppUrl} from '../utils/routing';
import type {ThemeMode} from '../utils/theme';

interface WorkPageProps {
  theme: ThemeMode;
}

export function WorkPage({theme}: WorkPageProps) {
  const {work, images, realProjects, testimonials, clients} = SITE_CONFIG;

  return (
    <div className="theme-surface bg-[var(--bg-page)]">
      {/* Page Header with subtle leaves & dust/fireflies */}
      <section className="theme-surface relative overflow-hidden border-b-2 border-[var(--border-color)] bg-[var(--bg-header-tint)] px-5 pt-36 pb-12 sm:px-8 sm:pt-28 sm:pb-16">
        <PageHeaderParticles theme={theme} />
        <div className="relative z-10 mx-auto max-w-4xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-pixel text-xs font-bold text-[var(--text-green)]">
              WORK
            </p>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl">
              {work.pageTitle}
            </h1>
            <p className="mt-3 text-base text-[var(--text-muted)] sm:text-lg">
              {work.pageSubline}
            </p>
          </div>

          {/* Image 4 on top */}
          <div className="mx-auto mt-8 max-w-md sm:mt-10">
            <PixelImage
              src={images.work.src}
              alt={images.work.alt}
              width={images.work.width}
              height={images.work.height}
              className="aspect-[4/5] w-full"
            />
          </div>
        </div>
      </section>

      {/* Real Client Projects — renders ONLY if SITE_CONFIG.realProjects has items */}
      {realProjects.length > 0 && (
        <section className="px-5 pt-14 sm:px-8 sm:pt-20">
          <div className="mx-auto max-w-5xl">
            <h2 className="text-2xl font-extrabold text-[var(--text-primary)] sm:text-3xl">
              Client projects
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              {realProjects.map((project) => (
                <article key={project.title} className="nexus-card p-6">
                  <p className="font-pixel text-[11px] font-bold text-[var(--text-green)]">
                    {project.category}
                  </p>
                  <h3 className="mt-2 text-xl font-extrabold text-[var(--text-primary)]">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--text-muted)]">
                    {project.summary}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 3 Sample Concept Cards: Restaurant, Salon, Clinic */}
      <section className="px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-5xl space-y-10">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {work.sampleConcepts.map((concept, idx) => (
              <Reveal key={concept.id} delayMs={idx * 70}>
                <article className="nexus-card nexus-card-interactive flex h-full flex-col bg-[var(--bg-surface)] p-6">
                  <p className="font-pixel text-[10px] leading-snug font-bold text-[var(--text-soil)]">
                    {concept.tag}
                  </p>
                  <h2 className="mt-2 text-2xl font-extrabold text-[var(--text-primary)]">
                    {concept.title}
                  </h2>
                  <p className="mt-2 text-sm text-[var(--text-muted)]">
                    {concept.summary}
                  </p>

                  <ul className="mt-5 flex-1 space-y-2.5 border-t-2 border-[var(--border-subtle)] pt-4">
                    {concept.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm font-medium text-[var(--text-primary)]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded border border-[var(--border-color)] bg-[var(--tick-bg)] text-[var(--tick-ink)]"
                        >
                          <Check className="h-3 w-3" />
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Honest note + CTA */}
          <Reveal className="nexus-card bg-[var(--bg-alt)] p-6 text-center sm:p-9">
            <p className="text-base font-semibold text-[var(--text-muted)]">
              {work.realWorkNote}
            </p>
            <div className="mt-5">
              <a
                href={buildWhatsAppUrl(
                  'Hi Meow Web, I saw your sample website concepts and want a site like this for my business.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="nexus-btn-primary w-full text-base sm:w-auto"
              >
                <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{work.ctaLabel}</span>
              </a>
            </div>
          </Reveal>

          {/* Optional Testimonials — renders ONLY if config has items */}
          {testimonials.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-center text-2xl font-extrabold text-[var(--text-primary)]">
                Testimonials
              </h2>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {testimonials.map((t) => (
                  <blockquote key={t.name} className="nexus-card p-6">
                    <p className="text-base text-[var(--text-primary)]">
                      “{t.quote}”
                    </p>
                    <footer className="mt-3 text-sm font-semibold text-[var(--text-muted)]">
                      {t.name} · {t.role}, {t.business}
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          )}

          {/* Optional Clients — renders ONLY if config has items */}
          {clients.length > 0 && (
            <div className="space-y-4 text-center">
              <h2 className="text-xl font-extrabold text-[var(--text-primary)]">
                Clients
              </h2>
              <div className="flex flex-wrap justify-center gap-3">
                {clients.map((c) => (
                  <span
                    key={c.name}
                    className="nexus-card px-4 py-2 text-sm font-bold"
                  >
                    {c.name}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
