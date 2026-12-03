declare const __FORMSPREE_ENDPOINT__: string | undefined;

export interface PricingConfig {
  currencySymbol: string;
  pricePerPageMin: number;
  pricePerPageMax: number;
  starterPagesMin: number;
  starterPagesMax: number;
}

export interface StatItem {
  label: string;
  value: string;
}

export interface TestimonialItem {
  name: string;
  role: string;
  business: string;
  quote: string;
}

export interface ClientItem {
  name: string;
  category: string;
  url?: string;
}

export interface RealProjectItem {
  title: string;
  category: string;
  summary: string;
  url?: string;
  bullets: string[];
}

export interface SampleConceptItem {
  id: string;
  title: string;
  tag: string;
  summary: string;
  bullets: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  /** Editable answer text */
  answer: string;
}

function readFormEndpoint(): string {
  let raw = '';
  try {
    if (typeof __FORMSPREE_ENDPOINT__ !== 'undefined' && __FORMSPREE_ENDPOINT__) {
      raw = __FORMSPREE_ENDPOINT__.trim();
    }
  } catch {
    // Ignore when running outside Vite (e.g. Node unit tests)
  }
  if (!raw) {
    const viteEnv =
      typeof import.meta !== 'undefined'
        ? (import.meta as {env?: Record<string, string | undefined>}).env
        : undefined;
    raw = (viteEnv?.VITE_FORMSPREE_ENDPOINT || '').trim();
  }
  return /^https?:\/\/.+/i.test(raw) ? raw : '';
}

/**
 * MEOW WEB — SINGLE SOURCE OF TRUTH CONFIG
 * Edit any contact detail, price, bio, skill, FAQ answer, or page copy here.
 * Leave stats, testimonials, clients, and realProjects empty until real proof exists;
 * empty arrays automatically hide those sections.
 */
export const SITE_CONFIG = {
  brand: {
    name: 'Meow Web',
    owner: 'Jaijeet Satyam',
    ownerRole: 'Web Developer & Founder of Meow Web',
    copyright: '© Meow Web, Jaijeet Satyam',
    availabilityBadge: 'Taking new projects',
    tagline: 'Simple, affordable, mobile-friendly websites for small businesses.',
  },

  contact: {
    email: 'jaijeetsatyam12@gmail.com',
    whatsapp: '917634090267',
    phone: '+91 76340 90267',
    phoneDigits: '+917634090267',
    instagramHandle: '@gaon.oldways',
    instagram: 'https://instagram.com/gaon.oldways',
    whatsappPrefill: 'Hi Meow Web, I saw your website and want to know more',
    emailSubject: 'Website Enquiry for Meow Web',
    formEndpoint: readFormEndpoint(),
  },

  pricing: {
    currencySymbol: '₹',
    pricePerPageMin: 1500,
    pricePerPageMax: 2000,
    starterPagesMin: 2,
    starterPagesMax: 3,
  } satisfies PricingConfig,

  // Keep empty until real proof exists — sections stay hidden when empty
  stats: [] as StatItem[],
  testimonials: [] as TestimonialItem[],
  clients: [] as ClientItem[],
  realProjects: [] as RealProjectItem[],

  images: {
    hero: {
      src: '/images/hero.webp',
      alt: 'Pixel-art meadow with a laptop and notebook on the grass, a big tree and a city skyline in the distance',
      width: 941,
      height: 1672,
    },
    heroDesktop: {
      src: '/images/hero-desktop.webp',
      alt: 'Pixel-art meadow with a laptop and notebook on the grass, a big tree and a city skyline in the distance',
      width: 1376,
      height: 768,
    },
    about: {
      src: '/images/about.webp',
      alt: 'Pixel-art portrait of Jaijeet Satyam holding a film camera, wearing a denim jacket, standing on a grassy hill',
      width: 1122,
      height: 1402,
    },
    services: {
      src: '/images/services.webp',
      alt: 'Pixel-art garden bed with a young sprout, a laptop on a wooden table and four icons for booking, gallery, database and store',
      width: 1122,
      height: 1402,
    },
    work: {
      src: '/images/work.webp',
      alt: 'Three pixel-art website signboards in a meadow showing sample restaurant, salon and clinic sites',
      width: 1122,
      height: 1402,
    },
    contact: {
      src: '/images/contact.webp',
      alt: 'Pixel-art Jaijeet Satyam waving next to a table with a phone, a lantern and an envelope at sunset',
      width: 1122,
      height: 1402,
    },
    realMe: {
      src: '/images/real-me.webp',
      alt: 'Portrait of Jaijeet Satyam holding a film camera on a rooftop at sunset',
      caption: 'The real me',
      width: 1122,
      height: 1402,
    },
  },

  home: {
    heroHeadline: 'Websites that grow with your business.',
    heroSubline:
      'Meow Web by Jaijeet Satyam. Simple, mobile-friendly websites. Pay per page.',
    primaryCta: 'Get a Website',
    secondaryCta: 'View Work',
    scrollHint: 'Scroll',
    trustStrip: [
      'Mobile-friendly',
      'Fast loading',
      'Pay per page',
      'Direct WhatsApp support',
    ],
    pricingTeaserHeadline: 'Pay per page. Add extras only when you need them.',
    pricingTeaserCta: 'See Services & Pricing',
    howItWorksTitle: 'How it works',
    howItWorksSubline: 'Four clear steps from first chat to a site that grows with you.',
    howItWorksSteps: [
      {
        step: '01',
        title: 'Discuss',
        description: 'Share what your business needs on a quick WhatsApp chat or call.',
      },
      {
        step: '02',
        title: 'Design',
        description: 'We build clean, mobile-first pages tailored to your customers.',
      },
      {
        step: '03',
        title: 'Launch',
        description: 'Go live fast with WhatsApp, call buttons, and maps ready.',
      },
      {
        step: '04',
        title: 'Grow',
        description: 'Add booking, galleries, or a store later, only when it helps.',
      },
    ],
    vision: {
      label: 'OUR VISION',
      headline: 'Grow your website, step by step.',
      subline: "We don't sell one big ₹20,000 to ₹50,000 website all at once.",
      lines: [
        'Start small with the pages you need.',
        'Upgrade only when it brings you real benefit.',
      ],
      usualWayTitle: 'The usual way',
      usualWayPoints: [
        'One big website',
        'Big cost upfront',
        'Features you may never use',
      ],
      ourWayTitle: 'Our way',
      ourWayPoints: [
        'Start small',
        'Upgrade step by step',
        'Pay only when it helps',
      ],
      growthSteps: [
        {
          number: 1,
          stage: 'Seed',
          label: 'Starter 2–3 pages',
          shortLabel: 'Starter pages',
          icon: 'page' as const,
        },
        {
          number: 2,
          stage: 'Sprout',
          label: 'Add appointment booking',
          shortLabel: 'Booking',
          icon: 'calendar' as const,
        },
        {
          number: 3,
          stage: 'Sapling',
          label: 'Add extra sections or a gallery',
          shortLabel: 'Gallery',
          icon: 'gallery' as const,
        },
        {
          number: 4,
          stage: 'Full Tree',
          label: 'Add database, store or advanced features',
          shortLabel: 'Store & DB',
          icon: 'store' as const,
        },
      ],
      closingLine: 'Each step only if it benefits your business.',
      ctaLabel: 'Start small on WhatsApp',
    },
    finalCta: {
      headline: 'Ready to start small?',
      subline:
        'Message or call Jaijeet directly. No heavy sales pitch—just a clear plan for your pages.',
    },
  },

  about: {
    pageTitle: 'About Jaijeet Satyam & Meow Web',
    bio: "I'm Jaijeet Satyam, a web developer and the founder of Meow Web. I build simple, fast, mobile-friendly websites for small businesses, and grow them step by step as the business grows.",
    philosophyNote:
      'Small businesses should not have to pay for complex software they are not ready to use. Start with clean pages that bring calls and WhatsApp messages, then expand when the business calls for it.',
    skillsTitle: 'What I focus on',
    skills: [
      'Responsive design',
      'Contact and WhatsApp integration',
      'Basic SEO',
      'Fast-loading pages',
    ],
    // Clearly marked editable placeholder — replace with your exact tools/stack when ready
    toolsLabel: 'Tools & stack',
    toolsPlaceholder: '[Editable: Add your tools, frameworks, and hosting setup here]',
  },

  services: {
    pageTitle: 'Simple, per-page website pricing',
    pageSubline:
      'Start with the pages your business actually needs today. Add extras later whenever they bring you real value.',
    includedTitle: 'Included in the page price',
    included: [
      'Mobile-friendly design',
      'WhatsApp and call button',
      'Google Maps',
      'Basic SEO',
      'Fast loading',
    ],
    extrasTitle: 'Extras (charged separately)',
    extrasPriceLabel: 'Quote on request',
    extras: [
      'Appointment booking',
      'Extra sections',
      'Scrolling gallery / library',
      'Database and backend',
      'Online store',
      'Blog',
      'Payments',
      'Custom domain email',
      'Advanced SEO',
      'Monthly maintenance',
    ],
    extrasNote: 'Need an extra? Tell me on WhatsApp and get a quick quote.',
    quoteCta: 'Get a quote on WhatsApp',
    visionStripTitle: 'Start small, then grow',
    visionStripCta: 'Read Our Vision',
  },

  work: {
    pageTitle: 'Sample website concepts',
    pageSubline:
      'Examples of how a small starter website can be structured for local businesses—and expanded step by step.',
    sampleTag: 'Sample concept, not a real client',
    realWorkNote: 'Real client work will appear here as it happens.',
    ctaLabel: 'Want a site like this? Message me',
    sampleConcepts: [
      {
        id: 'restaurant',
        title: 'Local Restaurant',
        tag: 'Sample concept, not a real client',
        summary: 'A clean mobile-first site so hungry guests find your dishes and order fast.',
        bullets: [
          'Easy-to-read mobile menu with highlights',
          'Google Maps location and opening hours',
          'Direct WhatsApp order and table enquiry button',
        ],
      },
      {
        id: 'salon',
        title: 'Neighbourhood Salon',
        tag: 'Sample concept, not a real client',
        summary: 'Show your services clearly and let regulars book without back-and-forth calls.',
        bullets: [
          'Clear services list and price overview',
          'Photo gallery of styles (available as an extra)',
          'Appointment booking flow (available as an extra)',
        ],
      },
      {
        id: 'clinic',
        title: 'Family Clinic',
        tag: 'Sample concept, not a real client',
        summary: 'Calm, trustworthy patient information that works smoothly on any phone.',
        bullets: [
          'Doctor timings, address, and Google Maps pin',
          'One-tap call button for quick reception help',
          'Online appointment booking (available as an extra)',
        ],
      },
    ] satisfies SampleConceptItem[],
  },

  contactPage: {
    pageTitle: "Let's talk about your website",
    pageSubline:
      'Reach out directly on WhatsApp, phone, email, or Instagram—or send a short note below.',
    formTitle: 'Send an enquiry',
    privacyNote: 'Your details are used only to reply to your enquiry.',
    whatsappFallbackLabel: 'Or WhatsApp me directly',
    missingEndpointNotice:
      'Direct message is the fastest way to reach me right now. Tap below to chat on WhatsApp.',
    faqTitle: 'Common questions',
    // Editable FAQ answers — update in SITE_CONFIG.contact.faq
    faq: [
      {
        id: 'cost',
        question: 'How much does it cost?',
        answer:
          'Pages are ₹1,500 to ₹2,000 per page depending on the work, so a 2 to 3 page starter website is ₹3,000 to ₹6,000. Extras like booking, galleries, or an online store are quoted separately on request. (Editable in config)',
      },
      {
        id: 'timeline',
        question: 'How long does it take?',
        answer:
          'Most 2 to 3 page starter websites take about 5 to 10 days once your business details, photos, and text are ready. (Editable in config)',
      },
      {
        id: 'later',
        question: 'Can I add features later?',
        answer:
          'Yes—that is the core idea behind Meow Web. Start with a simple website today and add appointment booking, galleries, a database, or a store later whenever it helps your business. (Editable in config)',
      },
      {
        id: 'ownership',
        question: 'Who owns the website?',
        answer:
          'You own your domain, your content, and your finished website files completely once the project is handed over. (Editable in config)',
      },
    ] satisfies FaqItem[],
  },
} as const;
