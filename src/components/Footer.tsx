import {SITE_CONFIG} from '../config/siteConfig';
import {
  buildEmailUrl,
  buildInstagramUrl,
  buildWhatsAppUrl,
  type PageRoute,
} from '../utils/routing';
import type {ThemeMode} from '../utils/theme';
import {BrandLogo} from './BrandLogo';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
  onScrollToVision: () => void;
  theme: ThemeMode;
}

export function Footer({onNavigate, onScrollToVision, theme}: FooterProps) {
  return (
    <footer className="theme-surface border-t-2 border-[var(--border-color)] bg-[var(--bg-alt)] px-5 pt-10 pb-24 md:px-8 md:pb-12">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2.5">
          <BrandLogo
            theme={theme}
            variant="footer"
            onNavigateHome={() => onNavigate('home')}
          />
          <p className="text-base font-extrabold text-[var(--text-primary)]">
            {SITE_CONFIG.brand.copyright}
          </p>
          <p className="text-sm text-[var(--text-muted)]">
            {SITE_CONFIG.brand.tagline}
          </p>
        </div>

        <nav
          aria-label="Footer links"
          className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold text-[var(--text-primary)]"
        >
          <button
            type="button"
            onClick={onScrollToVision}
            className="min-h-[44px] cursor-pointer px-1 text-left underline decoration-[var(--text-green)] decoration-2 underline-offset-4 hover:text-[var(--text-green)]"
          >
            Our Vision
          </button>

          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center px-1 hover:text-[var(--text-green)]"
          >
            WhatsApp
          </a>

          <a
            href={buildEmailUrl()}
            className="inline-flex min-h-[44px] items-center px-1 hover:text-[var(--text-green)]"
          >
            {SITE_CONFIG.contact.email}
          </a>

          <a
            href={buildInstagramUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center px-1 hover:text-[var(--text-green)]"
          >
            Instagram ({SITE_CONFIG.contact.instagramHandle})
          </a>

          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="min-h-[44px] cursor-pointer px-1 text-left text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          >
            Contact
          </button>
        </nav>
      </div>
    </footer>
  );
}
