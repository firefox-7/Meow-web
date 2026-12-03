import {SITE_CONFIG} from '../config/siteConfig';
import {useLightbox} from '../context/LightboxContext';
import {LOGO_PATHS, type ThemeMode} from '../utils/theme';

interface BrandLogoProps {
  theme: ThemeMode;
  variant: 'nav' | 'footer';
  onNavigateHome: () => void;
}

export function BrandLogo({theme, variant, onNavigateHome}: BrandLogoProps) {
  const {openLightbox} = useLightbox();
  const isDark = theme === 'dark';
  const logoSrc = isDark ? LOGO_PATHS.dark : LOGO_PATHS.light;
  const bgColor = isDark ? '#060B2C' : '#FCF5EB';

  const badgeSize =
    variant === 'nav' ? 'h-9 w-9 sm:h-10 sm:w-10' : 'h-12 w-12';
  const wordmarkSize =
    variant === 'nav'
      ? 'text-[15px] sm:text-[17px]'
      : 'text-xl';

  return (
    <div className="inline-flex shrink-0 items-center gap-2 sm:gap-2.5">
      <button
        type="button"
        data-lightbox-handled="true"
        onClick={(e) => {
          openLightbox({
            src: logoSrc,
            alt: 'Meow Web logo',
            caption: SITE_CONFIG.brand.name,
            pixelated: true,
            bgColor,
            triggerEl: e.currentTarget,
          });
        }}
        aria-label="Enlarge Meow Web logo"
        title="Enlarge Meow Web logo"
        className={`zoomable-trigger relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-xl border-2 border-[var(--border-color)] shadow-[2px_2px_0_var(--shadow-color)] transition-colors duration-200 ${badgeSize} ${
          isDark ? 'bg-[#060B2C]' : 'bg-[#FCF5EB]'
        }`}
      >
        <img
          src={logoSrc}
          alt="Meow Web logo"
          width={isDark ? 1254 : 1312}
          height={isDark ? 1254 : 1199}
          loading={variant === 'nav' ? 'eager' : 'lazy'}
          decoding={variant === 'nav' ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          className={`block h-full w-full object-contain pixel-render ${
            isDark ? 'scale-[1.34]' : 'scale-[1.08]'
          }`}
        />
      </button>

      <a
        href="#/"
        onClick={(e) => {
          e.preventDefault();
          onNavigateHome();
        }}
        aria-label="Meow Web Home"
        className={`inline-flex min-h-[44px] items-center font-extrabold tracking-tight whitespace-nowrap text-[var(--text-primary)] hover:text-[var(--text-green)] sm:min-h-0 ${wordmarkSize}`}
      >
        {SITE_CONFIG.brand.name}
      </a>
    </div>
  );
}
