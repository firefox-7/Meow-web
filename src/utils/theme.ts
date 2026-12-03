export type ThemeMode = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'meow-theme';

export const LOGO_PATHS = {
  light: '/assets/aistudio/file_00000000aab8821195b00035d14979a1_93a61080.png',
  dark: '/assets/aistudio/file_00000000eb2082118be7c80d0ce15bba_fe19d801.png',
  icon: '/assets/aistudio/file_00000000aab8821195b00035d14979a1_93a61080.png',
} as const;

export function resolveInitialTheme(
  stored: string | null | undefined,
  systemPrefersDark: boolean,
): ThemeMode {
  if (stored === 'dark' || stored === 'light') {
    return stored;
  }
  return systemPrefersDark ? 'dark' : 'light';
}

export function getStoredTheme(): ThemeMode | null {
  try {
    const value = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (value === 'dark' || value === 'light') {
      return value;
    }
  } catch {
    // Ignore storage access errors (e.g. private mode or restricted iframe)
  }
  return null;
}

export function saveThemePreference(theme: ThemeMode): void {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Ignore storage access errors
  }
}

export function readInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  const fromDom = document.documentElement.getAttribute('data-theme');
  if (fromDom === 'dark' || fromDom === 'light') {
    return fromDom;
  }
  const stored = getStoredTheme();
  const prefersDark =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches;
  return resolveInitialTheme(stored, prefersDark);
}

export function applyThemeToDocument(theme: ThemeMode): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.setAttribute('data-theme', theme);
  root.classList.toggle('dark', theme === 'dark');
  root.style.colorScheme = theme;

  const meta = document.querySelector<HTMLMetaElement>(
    'meta[name="theme-color"]',
  );
  if (meta) {
    meta.setAttribute('content', theme === 'dark' ? '#1B1D22' : '#9DBFD9');
  }

  const favicon = document.querySelector<HTMLLinkElement>('link#favicon');
  if (favicon) {
    favicon.setAttribute(
      'href',
      theme === 'dark' ? LOGO_PATHS.dark : LOGO_PATHS.light,
    );
  }
}
