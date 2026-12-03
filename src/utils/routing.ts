import {SITE_CONFIG} from '../config/siteConfig';

export type PageRoute = 'home' | 'about' | 'services' | 'work' | 'contact';

export const NAV_ITEMS: Array<{route: PageRoute; label: string; hash: string}> = [
  {route: 'home', label: 'Home', hash: '#/'},
  {route: 'about', label: 'About', hash: '#/about'},
  {route: 'services', label: 'Services', hash: '#/services'},
  {route: 'work', label: 'Work', hash: '#/work'},
  {route: 'contact', label: 'Contact', hash: '#/contact'},
];

const ROUTE_TITLES: Record<PageRoute, string> = {
  home: 'Meow Web | Affordable Websites by Jaijeet Satyam',
  about: 'About Jaijeet Satyam | Meow Web',
  services: 'Services & Pricing | Meow Web',
  work: 'Sample Work | Meow Web',
  contact: 'Contact | Meow Web',
};

export function parseHashRoute(hash: string): PageRoute {
  const cleaned = hash
    .replace(/^#/, '')
    .replace(/^\/+/, '')
    .replace(/\/+$/, '')
    .toLowerCase();

  if (cleaned === '' || cleaned === 'home') return 'home';
  if (cleaned === 'about') return 'about';
  if (cleaned === 'services') return 'services';
  if (cleaned === 'work') return 'work';
  if (cleaned === 'contact') return 'contact';

  // Unknown route goes to Home
  return 'home';
}

export function getHashForRoute(route: PageRoute): string {
  return route === 'home' ? '#/' : `#/${route}`;
}

export function getPageTitle(route: PageRoute): string {
  return ROUTE_TITLES[route];
}

export function buildWhatsAppUrl(customMessage?: string): string {
  const text = encodeURIComponent(
    customMessage ?? SITE_CONFIG.contact.whatsappPrefill,
  );
  return `https://wa.me/${SITE_CONFIG.contact.whatsapp}?text=${text}`;
}

export function buildPhoneUrl(): string {
  return `tel:${SITE_CONFIG.contact.phoneDigits}`;
}

export function buildEmailUrl(customSubject?: string): string {
  const subject = encodeURIComponent(
    customSubject ?? SITE_CONFIG.contact.emailSubject,
  );
  return `mailto:${SITE_CONFIG.contact.email}?subject=${subject}`;
}

export function buildInstagramUrl(): string {
  return SITE_CONFIG.contact.instagram;
}
