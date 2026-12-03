import test from 'node:test';
import assert from 'node:assert/strict';
import {SITE_CONFIG} from '../config/siteConfig';
import {
  formatINR,
  getPerPagePriceLine,
  getStarterWebsiteRange,
} from './pricing';
import {
  buildEmailUrl,
  buildInstagramUrl,
  buildPhoneUrl,
  buildWhatsAppUrl,
  parseHashRoute,
} from './routing';
import {validateContactForm} from './validation';
import {sampleGlobalWind} from './wind';

test('pricing calculations derive strictly from SITE_CONFIG.pricing', () => {
  assert.equal(formatINR(1500), '₹1,500');
  assert.equal(formatINR(6000), '₹6,000');
  assert.equal(
    getPerPagePriceLine(SITE_CONFIG.pricing),
    '₹1,500 to ₹2,000 per page, depending on the work',
  );
  const starter = getStarterWebsiteRange(SITE_CONFIG.pricing);
  assert.equal(starter.minTotal, 3000);
  assert.equal(starter.maxTotal, 6000);
  assert.equal(
    starter.label,
    '2 to 3 page starter website = ₹3,000 to ₹6,000',
  );
});

test('no fake proof arrays exist by default in SITE_CONFIG', () => {
  assert.equal(SITE_CONFIG.stats.length, 0);
  assert.equal(SITE_CONFIG.testimonials.length, 0);
  assert.equal(SITE_CONFIG.clients.length, 0);
  assert.equal(SITE_CONFIG.realProjects.length, 0);
});

test('hash routing resolves all 5 pages and sends unknown routes to Home', () => {
  assert.equal(parseHashRoute(''), 'home');
  assert.equal(parseHashRoute('#/'), 'home');
  assert.equal(parseHashRoute('#/about'), 'about');
  assert.equal(parseHashRoute('#/services'), 'services');
  assert.equal(parseHashRoute('#/work'), 'work');
  assert.equal(parseHashRoute('#/contact'), 'contact');
  assert.equal(parseHashRoute('#/unknown-page'), 'home');
  assert.equal(parseHashRoute('#vision'), 'home');
});

test('contact URLs match exact requested phone, WhatsApp, email, and Instagram', () => {
  assert.equal(
    buildWhatsAppUrl(),
    'https://wa.me/917634090267?text=Hi%20Meow%20Web%2C%20I%20saw%20your%20website%20and%20want%20to%20know%20more',
  );
  assert.equal(buildPhoneUrl(), 'tel:+917634090267');
  assert.equal(
    buildEmailUrl(),
    'mailto:jaijeetsatyam12@gmail.com?subject=Website%20Enquiry%20for%20Meow%20Web',
  );
  assert.equal(buildInstagramUrl(), 'https://instagram.com/gaon.oldways');
});

test('contact form validation catches missing fields and honeypot spam', () => {
  const empty = validateContactForm({
    name: '',
    whatsapp: '',
    businessType: '',
    message: '',
    companyWebsite: '',
  });
  assert.equal(empty.isValid, false);
  assert.equal(empty.isSpam, false);
  assert.ok(empty.errors.name);
  assert.ok(empty.errors.whatsapp);
  assert.ok(empty.errors.businessType);
  assert.ok(empty.errors.message);

  const spam = validateContactForm({
    name: 'Bot',
    whatsapp: '9876543210',
    businessType: 'Shop',
    message: 'Spam link here',
    companyWebsite: 'https://spam.example',
  });
  assert.equal(spam.isValid, false);
  assert.equal(spam.isSpam, true);

  const valid = validateContactForm({
    name: 'Asha Verma',
    whatsapp: '+91 98765 43210',
    businessType: 'Bakery',
    message: 'Need a 2-page starter site for my bakery.',
    companyWebsite: '',
  });
  assert.equal(valid.isValid, true);
  assert.equal(valid.isSpam, false);
});

test('shared wind system produces a soft gust every ~10 seconds', () => {
  const calm = sampleGlobalWind(0);
  const gustPeak = sampleGlobalWind(5);
  const nextGustPeak = sampleGlobalWind(15);
  assert.ok(gustPeak.gust > 0.95);
  assert.ok(calm.gust < 0.05);
  assert.ok(Math.abs(gustPeak.gust - nextGustPeak.gust) < 0.001);
});

test('theme resolution respects saved choice and falls back to system preference', async () => {
  const {resolveInitialTheme} = await import('./theme');
  assert.equal(resolveInitialTheme('dark', false), 'dark');
  assert.equal(resolveInitialTheme('light', true), 'light');
  assert.equal(resolveInitialTheme(null, true), 'dark');
  assert.equal(resolveInitialTheme(null, false), 'light');
  assert.equal(resolveInitialTheme('invalid', true), 'dark');
});

test('lightbox pinch zoom clamps safely between 1x and 4x', async () => {
  const {calculatePinchScale, clampZoomScale} = await import('./lightbox');
  assert.equal(clampZoomScale(0.5), 1);
  assert.equal(clampZoomScale(2.5), 2.5);
  assert.equal(clampZoomScale(10), 4);
  assert.equal(calculatePinchScale(1, 100, 200), 2);
  assert.equal(calculatePinchScale(2, 100, 300), 4);
  assert.equal(calculatePinchScale(1.5, 100, 50), 1);
});

test('auto-lightbox eligibility allows future content photos while excluding buttons, nav, and decorative images', async () => {
  const {shouldAutoOpenLightboxForImage} = await import('./lightbox');
  assert.equal(
    shouldAutoOpenLightboxForImage({
      hasSrc: true,
      alt: 'Restaurant homepage screenshot',
      ariaHidden: false,
      optedOut: false,
      alreadyHandled: false,
      insideInteractiveControl: false,
      insideHeaderOrNav: false,
      insideDialog: false,
    }),
    true,
  );
  assert.equal(
    shouldAutoOpenLightboxForImage({
      hasSrc: true,
      alt: 'Button icon',
      ariaHidden: false,
      optedOut: false,
      alreadyHandled: false,
      insideInteractiveControl: true,
      insideHeaderOrNav: false,
      insideDialog: false,
    }),
    false,
  );
  assert.equal(
    shouldAutoOpenLightboxForImage({
      hasSrc: true,
      alt: '',
      ariaHidden: false,
      optedOut: false,
      alreadyHandled: false,
      insideInteractiveControl: false,
      insideHeaderOrNav: false,
      insideDialog: false,
    }),
    false,
  );
  assert.equal(
    shouldAutoOpenLightboxForImage({
      hasSrc: true,
      alt: 'Hero wallpaper',
      ariaHidden: false,
      optedOut: true,
      alreadyHandled: false,
      insideInteractiveControl: false,
      insideHeaderOrNav: false,
      insideDialog: false,
    }),
    false,
  );
});


