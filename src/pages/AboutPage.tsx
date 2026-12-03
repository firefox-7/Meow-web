import {ExternalLink, MessageCircle} from 'lucide-react';
import {PageHeaderParticles} from '../components/PageHeaderParticles';
import {PixelImage} from '../components/PixelImage';
import {Reveal} from '../components/Reveal';
import {SITE_CONFIG} from '../config/siteConfig';
import {useLightbox} from '../context/LightboxContext';
import {buildInstagramUrl, buildWhatsAppUrl} from '../utils/routing';
import type {ThemeMode} from '../utils/theme';

interface AboutPageProps {
  theme: ThemeMode;
}

export function AboutPage({theme}: AboutPageProps) {
  const {openLightbox} = useLightbox();
  const {about, images, brand, contact} = SITE_CONFIG;

  return (
    <div className="theme-surface bg-[var(--bg-page)]">
      {/* Page Header with subtle leaves & dust/fireflies */}
      <section className="theme-surface relative overflow-hidden border-b-2 border-[var(--border-color)] bg-[var(--bg-header-tint)] px-5 pt-36 pb-12 sm:px-8 sm:pt-28 sm:pb-16">
        <PageHeaderParticles theme={theme} />
        <div className="relative z-10 mx-auto max-w-4xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-pixel text-xs font-bold text-[var(--text-green)]">
              ABOUT
            </p>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl">
              {about.pageTitle}
            </h1>
            <p className="mt-3 text-base font-medium text-[var(--text-muted)] sm:text-lg">
              {brand.ownerRole}
            </p>
          </div>

          {/* Image 2 on top */}
          <div className="mx-auto mt-8 max-w-md sm:mt-10">
            <PixelImage
              src={images.about.src}
              alt={images.about.alt}
              width={images.about.width}
              height={images.about.height}
              className="aspect-[4/5] w-full"
            />
          </div>
        </div>
      </section>

      {/* Bio + Real Photo Avatar */}
      <section className="px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-3xl space-y-10">
          <Reveal className="nexus-card bg-[var(--bg-surface)] p-6 sm:p-8">
            <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
              {/* Real photo circular avatar with "The real me" caption */}
              <figure className="flex shrink-0 flex-col items-center">
                <button
                  type="button"
                  data-lightbox-handled="true"
                  onClick={(e) => {
                    openLightbox({
                      src: images.realMe.src,
                      alt: images.realMe.alt,
                      caption: images.realMe.caption,
                      pixelated: false,
                      triggerEl: e.currentTarget,
                    });
                  }}
                  aria-label={`Enlarge photo: ${images.realMe.caption}`}
                  className="zoomable-trigger h-28 w-28 overflow-hidden rounded-full border-2 border-[var(--border-color)] bg-[var(--bg-alt)] p-0 shadow-[3px_3px_0_var(--shadow-color)]"
                >
                  <img
                    src={images.realMe.src}
                    alt={images.realMe.alt}
                    width={images.realMe.width}
                    height={images.realMe.height}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="page-image-dim h-full w-full object-cover object-top"
                  />
                </button>
                <figcaption className="mt-2 font-pixel text-[11px] font-bold text-[var(--text-green)]">
                  {images.realMe.caption}
                </figcaption>
              </figure>

              <div className="space-y-4 text-center sm:text-left">
                <p className="text-lg leading-relaxed font-semibold text-[var(--text-primary)]">
                  {about.bio}
                </p>
                <p className="text-base leading-relaxed text-[var(--text-muted)]">
                  {about.philosophyNote}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Skills as chips + clearly marked tools placeholder */}
          <Reveal className="nexus-card bg-[var(--bg-surface)] p-6 sm:p-8">
            <h2 className="text-2xl font-extrabold text-[var(--text-primary)]">
              {about.skillsTitle}
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {about.skills.map((skill) => (
                <li
                  key={skill}
                  className="theme-surface rounded-lg border-2 border-[var(--border-color)] bg-[var(--bg-inset)] px-3.5 py-2 text-sm font-bold text-[var(--text-primary)] shadow-[2px_2px_0_var(--shadow-color)]"
                >
                  {skill}
                </li>
              ))}
            </ul>

            <div className="mt-6 border-t-2 border-[var(--border-subtle)] pt-5">
              <p className="font-pixel text-[11px] font-bold text-[var(--text-denim)]">
                {about.toolsLabel}
              </p>
              <p className="mt-1.5 text-sm font-medium text-[var(--text-muted)]">
                {about.toolsPlaceholder}
              </p>
            </div>
          </Reveal>

          {/* WhatsApp and Instagram Buttons */}
          <Reveal className="flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="nexus-btn-primary w-full text-base sm:w-auto"
            >
              <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>

            <a
              href={buildInstagramUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="nexus-btn-secondary w-full text-base sm:w-auto"
            >
              <span>Instagram ({contact.instagramHandle})</span>
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
