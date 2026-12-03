import {useCallback, useEffect, useRef, useState} from 'react';
import {Footer} from './components/Footer';
import {MobileStickyBar} from './components/MobileStickyBar';
import {Navbar} from './components/Navbar';
import {LightboxProvider} from './context/LightboxContext';
import {AboutPage} from './pages/AboutPage';
import {ContactPage} from './pages/ContactPage';
import {HomePage} from './pages/HomePage';
import {ServicesPage} from './pages/ServicesPage';
import {WorkPage} from './pages/WorkPage';
import {ambientWindAudio} from './utils/ambientAudio';
import {
  getHashForRoute,
  getPageTitle,
  parseHashRoute,
  type PageRoute,
} from './utils/routing';
import {
  applyThemeToDocument,
  getStoredTheme,
  readInitialTheme,
  saveThemePreference,
  type ThemeMode,
} from './utils/theme';

function getInitialReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() =>
    typeof window === 'undefined'
      ? 'home'
      : parseHashRoute(window.location.hash),
  );
  const [theme, setTheme] = useState<ThemeMode>(readInitialTheme);
  const [reducedMotion, setReducedMotion] = useState<boolean>(
    getInitialReducedMotion,
  );
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [visionScrollToken, setVisionScrollToken] = useState(0);
  const skipNextScrollTopRef = useRef(false);

  // Apply theme to <html> on mount and every toggle
  useEffect(() => {
    applyThemeToDocument(theme);
  }, [theme]);

  // Follow system prefers-color-scheme changes only when no manual preference is saved
  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e: MediaQueryListEvent) => {
      if (getStoredTheme() === null) {
        setTheme(e.matches ? 'dark' : 'light');
      }
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Respect dynamic prefers-reduced-motion changes
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
      if (e.matches && ambientWindAudio.getEnabled()) {
        void ambientWindAudio.setEnabled(false);
        setSoundEnabled(false);
      }
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Sync canonical link to runtime URL
  useEffect(() => {
    const canonical = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    if (canonical) {
      canonical.href = `${window.location.origin}${window.location.pathname}`;
    }
  }, []);

  // Hash routing listener + normalize unknown hash routes to Home
  useEffect(() => {
    const syncFromHash = () => {
      const parsed = parseHashRoute(window.location.hash);
      setRoute(parsed);
      const expectedHash = getHashForRoute(parsed);
      if (
        window.location.hash &&
        window.location.hash !== expectedHash &&
        parsed === 'home'
      ) {
        window.history.replaceState(null, '', expectedHash);
      }
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    window.addEventListener('popstate', syncFromHash);
    return () => {
      window.removeEventListener('hashchange', syncFromHash);
      window.removeEventListener('popstate', syncFromHash);
    };
  }, []);

  // Update document title and scroll to top on page change (unless jumping to #vision)
  useEffect(() => {
    document.title = getPageTitle(route);
    if (skipNextScrollTopRef.current) {
      skipNextScrollTopRef.current = false;
      return;
    }
    window.scrollTo({top: 0, left: 0, behavior: 'auto'});
  }, [route]);

  // Execute smooth JS scroll to #vision after switching to Home (without changing route hash)
  useEffect(() => {
    if (visionScrollToken === 0 || route !== 'home') return;
    const raf = requestAnimationFrame(() => {
      const el = document.getElementById('vision');
      if (el) {
        el.scrollIntoView({
          behavior: reducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      }
    });
    return () => cancelAnimationFrame(raf);
  }, [visionScrollToken, route, reducedMotion]);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: ThemeMode = prev === 'dark' ? 'light' : 'dark';
      saveThemePreference(next);
      return next;
    });
  }, []);

  const handleNavigate = useCallback((nextRoute: PageRoute) => {
    const targetHash = getHashForRoute(nextRoute);
    skipNextScrollTopRef.current = false;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      setRoute(nextRoute);
      window.scrollTo({top: 0, left: 0, behavior: 'auto'});
    }
  }, []);

  // Scroll to #vision using JS without changing the route hash to #vision
  const handleScrollToVision = useCallback(() => {
    if (route === 'home') {
      const el = document.getElementById('vision');
      if (el) {
        el.scrollIntoView({
          behavior: reducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      }
    } else {
      skipNextScrollTopRef.current = true;
      const homeHash = getHashForRoute('home');
      window.history.pushState(null, '', homeHash);
      setRoute('home');
      setVisionScrollToken((n) => n + 1);
    }
  }, [route, reducedMotion]);

  const handleToggleSound = useCallback(() => {
    if (reducedMotion) return;
    const next = !soundEnabled;
    void ambientWindAudio.setEnabled(next).then((active) => {
      setSoundEnabled(active);
    });
  }, [reducedMotion, soundEnabled]);

  return (
    <LightboxProvider>
      <div className="theme-surface flex min-h-[100svh] flex-col bg-[var(--bg-page)] text-[var(--text-primary)]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:border-2 focus:border-[var(--border-color)] focus:bg-[#D9A25E] focus:px-4 focus:py-2 focus:font-bold focus:text-[#23252B]"
        >
          Skip to content
        </a>

        <Navbar
          currentRoute={route}
          onNavigate={handleNavigate}
          theme={theme}
          onToggleTheme={handleToggleTheme}
        />

        <main id="main-content" key={route} className="page-transition flex-1">
          {route === 'home' && (
            <HomePage
              onNavigate={handleNavigate}
              reducedMotion={reducedMotion}
              theme={theme}
            />
          )}
          {route === 'about' && <AboutPage theme={theme} />}
          {route === 'services' && (
            <ServicesPage
              onScrollToVision={handleScrollToVision}
              theme={theme}
            />
          )}
          {route === 'work' && <WorkPage theme={theme} />}
          {route === 'contact' && <ContactPage theme={theme} />}
        </main>

        <Footer
          onNavigate={handleNavigate}
          onScrollToVision={handleScrollToVision}
          theme={theme}
        />

        <MobileStickyBar
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
          reducedMotion={reducedMotion}
        />
      </div>
    </LightboxProvider>
  );
}
