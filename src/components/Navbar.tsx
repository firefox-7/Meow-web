import {MessageCircle} from 'lucide-react';
import {
  NAV_ITEMS,
  buildWhatsAppUrl,
  type PageRoute,
} from '../utils/routing';
import type {ThemeMode} from '../utils/theme';
import {BrandLogo} from './BrandLogo';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

function PixelMoonIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      className="h-5 w-5"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="6" y="2" width="4" height="2" fill="currentColor" />
      <rect x="4" y="4" width="3" height="2" fill="currentColor" />
      <rect x="3" y="6" width="3" height="4" fill="currentColor" />
      <rect x="4" y="10" width="3" height="2" fill="currentColor" />
      <rect x="6" y="12" width="5" height="2" fill="currentColor" />
      <rect x="11" y="10" width="2" height="2" fill="currentColor" />
      <rect x="7" y="4" width="1" height="2" fill="currentColor" />
      <rect x="7" y="10" width="2" height="2" fill="currentColor" />
      <rect x="11" y="4" width="1" height="1" fill="#D9A25E" />
      <rect x="13" y="6" width="1" height="1" fill="#D9A25E" />
    </svg>
  );
}

function PixelSunIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      className="h-5 w-5"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Center sun disc */}
      <rect x="6" y="5" width="4" height="6" fill="#D9A25E" />
      <rect x="5" y="6" width="6" height="4" fill="#D9A25E" />
      {/* Pixel rays */}
      <rect x="7" y="1" width="2" height="2" fill="#F4F1EA" />
      <rect x="7" y="13" width="2" height="2" fill="#F4F1EA" />
      <rect x="1" y="7" width="2" height="2" fill="#F4F1EA" />
      <rect x="13" y="7" width="2" height="2" fill="#F4F1EA" />
      <rect x="3" y="3" width="2" height="2" fill="#D9A25E" />
      <rect x="11" y="3" width="2" height="2" fill="#D9A25E" />
      <rect x="3" y="11" width="2" height="2" fill="#D9A25E" />
      <rect x="11" y="11" width="2" height="2" fill="#D9A25E" />
    </svg>
  );
}

export function Navbar({
  currentRoute,
  onNavigate,
  theme,
  onToggleTheme,
}: NavbarProps) {
  const isDark = theme === 'dark';
  const toggleLabel = isDark ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <header className="pointer-events-none fixed inset-x-0 z-40 px-2.5 safe-top-nav sm:px-6">
      <div className="theme-surface pointer-events-auto mx-auto flex max-w-4xl flex-col gap-1 rounded-[28px] border-2 border-[var(--border-color)] bg-[var(--bg-surface-nav)] px-2 py-1.5 shadow-[4px_4px_0_var(--shadow-color)] sm:h-14 sm:flex-row sm:items-center sm:justify-between sm:gap-2 sm:rounded-full sm:px-4 sm:py-0 md:gap-4 md:px-5">
        {/* Mobile Row 1 (Logo left + 44px theme toggle & 44px WhatsApp icon right) / Desktop Left (Logo) */}
        <div className="flex items-center justify-between pl-1.5 pr-0.5 sm:px-0">
          <BrandLogo
            theme={theme}
            variant="nav"
            onNavigateHome={() => onNavigate('home')}
          />

          {/* Mobile-only right controls: 44px round theme toggle + 44px round WhatsApp icon */}
          <div className="flex shrink-0 items-center gap-1.5 sm:hidden">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={toggleLabel}
              title={toggleLabel}
              className="theme-surface inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-[var(--border-color)] bg-[var(--bg-inset)] text-[var(--text-primary)] shadow-[2px_2px_0_var(--shadow-color)] transition-transform active:translate-y-0.5"
            >
              {isDark ? <PixelSunIcon /> : <PixelMoonIcon />}
            </button>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Message on WhatsApp"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-[var(--border-color)] bg-[#D9A25E] text-[#23252B] shadow-[2px_2px_0_var(--shadow-color)] transition-transform active:translate-y-0.5"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Mobile Row 2 (5 equal-width centered links, 14px medium, 44px tall) / Desktop Center */}
        <nav
          aria-label="Main navigation"
          className="grid w-full grid-cols-5 items-center sm:flex sm:w-auto sm:items-center sm:gap-0.5 md:gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const active = currentRoute === item.route;
            return (
              <a
                key={item.route}
                href={item.hash}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.route);
                }}
                aria-current={active ? 'page' : undefined}
                className={`flex min-h-[44px] items-center justify-center rounded-full px-0.5 text-center text-[14px] leading-none font-medium tracking-[-0.015em] whitespace-nowrap transition-colors sm:min-h-[38px] sm:px-2.5 sm:tracking-normal md:px-3.5 ${
                  active
                    ? 'bg-[#D9A25E] font-semibold text-[#23252B]'
                    : 'text-[var(--text-primary)] hover:bg-[var(--bg-hover)]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Desktop Right: 44px theme toggle to the left of WhatsApp button */}
        <div className="hidden shrink-0 items-center gap-2 sm:flex">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={toggleLabel}
            title={toggleLabel}
            className="theme-surface inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-[var(--border-color)] bg-[var(--bg-inset)] text-[var(--text-primary)] shadow-[2px_2px_0_var(--shadow-color)] transition-transform hover:-translate-y-0.5"
          >
            {isDark ? <PixelSunIcon /> : <PixelMoonIcon />}
          </button>

          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 rounded-full border-2 border-[var(--border-color)] bg-[#D9A25E] px-3.5 py-1.5 text-sm font-bold whitespace-nowrap text-[#23252B] shadow-[2px_2px_0_var(--shadow-color)] transition-transform hover:-translate-y-0.5 md:px-4"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </header>
  );
}
