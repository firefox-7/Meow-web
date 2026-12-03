import {type FormEvent, useState} from 'react';
import {
  ChevronDown,
  ExternalLink,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import {PageHeaderParticles} from '../components/PageHeaderParticles';
import {PixelImage} from '../components/PixelImage';
import {Reveal} from '../components/Reveal';
import {SITE_CONFIG} from '../config/siteConfig';
import {getPerPagePriceLine, getStarterWebsiteRange} from '../utils/pricing';
import {
  buildEmailUrl,
  buildInstagramUrl,
  buildPhoneUrl,
  buildWhatsAppUrl,
} from '../utils/routing';
import {
  type ContactFormErrors,
  type ContactFormValues,
  validateContactForm,
} from '../utils/validation';
import type {ThemeMode} from '../utils/theme';

interface ContactPageProps {
  theme: ThemeMode;
}

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  whatsapp: '',
  businessType: '',
  message: '',
  companyWebsite: '',
};

export function ContactPage({theme}: ContactPageProps) {
  const {contact, contactPage, images, brand, pricing} = SITE_CONFIG;
  const formEndpoint = contact.formEndpoint;

  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>(
    'idle',
  );
  const [errorMessage, setErrorMessage] = useState('');
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    contactPage.faq[0]?.id ?? null,
  );

  // Keep FAQ cost answer dynamically synced to config pricing
  const perPageLine = getPerPagePriceLine(pricing);
  const starterRange = getStarterWebsiteRange(pricing);
  const faqItems = contactPage.faq.map((item) =>
    item.id === 'cost'
      ? {
          ...item,
          answer: `${perPageLine}, so a ${starterRange.label}. Extras like booking, galleries, or an online store are quoted separately on request. (Editable in config)`,
        }
      : item,
  );

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formEndpoint) return;

    const result = validateContactForm(values);
    if (result.isSpam) {
      // Quietly pretend success for bots without calling endpoint
      setStatus('success');
      setValues(INITIAL_VALUES);
      return;
    }

    if (!result.isValid) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch(formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: values.name.trim(),
          whatsapp: values.whatsapp.trim(),
          businessType: values.businessType.trim(),
          message: values.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error('Could not send your message right now.');
      }

      setStatus('success');
      setValues(INITIAL_VALUES);
    } catch {
      setStatus('error');
      setErrorMessage(
        'Something went wrong sending the form. Please message me directly on WhatsApp instead.',
      );
    }
  };

  return (
    <div className="theme-surface bg-[var(--bg-page)]">
      {/* Page Header with Image 5 on top & "Taking new projects" badge */}
      <section className="theme-surface relative overflow-hidden border-b-2 border-[var(--border-color)] bg-[var(--bg-header-tint)] px-5 pt-36 pb-12 sm:px-8 sm:pt-28 sm:pb-16">
        <PageHeaderParticles theme={theme} />
        <div className="relative z-10 mx-auto max-w-4xl">
          {/* Image 5 on top */}
          <div className="mx-auto max-w-[310px] sm:max-w-md">
            <PixelImage
              src={images.contact.src}
              alt={images.contact.alt}
              width={images.contact.width}
              height={images.contact.height}
              className="aspect-[4/5] w-full"
            />
          </div>

          <div className="mx-auto mt-6 max-w-2xl text-center sm:mt-8">
            <div className="theme-surface inline-flex items-center rounded-md border-2 border-[var(--border-color)] bg-[var(--bg-surface)] px-3 py-1 shadow-[2px_2px_0_var(--shadow-color)]">
              <span className="font-pixel text-[11px] font-bold text-[var(--text-green)]">
                {brand.availabilityBadge}
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl">
              {contactPage.pageTitle}
            </h1>
            <p className="mt-3 text-base text-[var(--text-muted)] sm:text-lg">
              {contactPage.pageSubline}
            </p>
          </div>
        </div>
      </section>

      {/* Direct Contact Buttons + Visible Tappable Phone & Email */}
      <section className="px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-3xl space-y-10">
          <Reveal className="nexus-card bg-[var(--bg-surface)] p-6 sm:p-8">
            <h2 className="font-pixel text-xs font-bold text-[var(--text-green)]">
              DIRECT CONTACT
            </h2>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="nexus-btn-primary w-full text-base"
              >
                <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>

              <a
                href={buildPhoneUrl()}
                className="nexus-btn-secondary w-full text-base"
              >
                <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Call</span>
              </a>

              <a
                href={buildEmailUrl()}
                className="nexus-btn-secondary w-full text-base"
              >
                <Mail className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Email</span>
              </a>

              <a
                href={buildInstagramUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="nexus-btn-secondary w-full text-base"
              >
                <span>Instagram ({contact.instagramHandle})</span>
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            {/* Visible tappable phone & email text */}
            <div className="mt-6 flex flex-col gap-2 border-t-2 border-[var(--border-subtle)] pt-5 text-base sm:flex-row sm:items-center sm:justify-between">
              <a
                href={buildPhoneUrl()}
                className="inline-flex min-h-[44px] items-center gap-2 font-bold text-[var(--text-primary)] underline decoration-[#D9A25E] decoration-2 underline-offset-4 hover:text-[var(--text-green)]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[var(--text-green)]" aria-hidden="true" />
                <span>{contact.phone}</span>
              </a>

              <a
                href={buildEmailUrl()}
                className="inline-flex min-h-[44px] items-center gap-2 font-bold break-all text-[var(--text-primary)] underline decoration-[#D9A25E] decoration-2 underline-offset-4 hover:text-[var(--text-green)]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[var(--text-denim)]" aria-hidden="true" />
                <span>{contact.email}</span>
              </a>
            </div>
          </Reveal>

          {/* Enquiry Form (or clean WhatsApp fallback when FORMSPREE_ENDPOINT is not configured) */}
          <Reveal className="nexus-card bg-[var(--bg-surface)] p-6 sm:p-8">
            <h2 className="text-2xl font-extrabold text-[var(--text-primary)]">
              {contactPage.formTitle}
            </h2>

            {!formEndpoint ? (
              <div className="mt-4 space-y-5">
                <p className="text-base text-[var(--text-muted)]">
                  {contactPage.missingEndpointNotice}
                </p>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nexus-btn-primary w-full text-base sm:w-auto"
                >
                  <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>{contactPage.whatsappFallbackLabel}</span>
                </a>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="mt-5 space-y-4"
              >
                {/* Hidden honeypot spam field */}
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="companyWebsite">Leave this field empty</label>
                  <input
                    id="companyWebsite"
                    name="companyWebsite"
                    type="text"
                    tabIndex={-1}
                    aria-hidden="true"
                    autoComplete="off"
                    value={values.companyWebsite}
                    onChange={(e) =>
                      setValues((v) => ({...v, companyWebsite: e.target.value}))
                    }
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-sm font-bold text-[var(--text-primary)]"
                  >
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={values.name}
                    onChange={(e) =>
                      setValues((v) => ({...v, name: e.target.value}))
                    }
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    placeholder="e.g. Rohan Sharma"
                    className="theme-surface min-h-[46px] w-full rounded-xl border-2 border-[var(--border-color)] bg-[var(--bg-input)] px-3.5 py-2.5 text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/75"
                  />
                  {errors.name && (
                    <p
                      id="error-name"
                      role="alert"
                      className="mt-1 text-sm font-semibold text-[var(--text-error)]"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-whatsapp"
                    className="mb-1.5 block text-sm font-bold text-[var(--text-primary)]"
                  >
                    WhatsApp number
                  </label>
                  <input
                    id="contact-whatsapp"
                    name="whatsapp"
                    type="tel"
                    required
                    autoComplete="tel"
                    value={values.whatsapp}
                    onChange={(e) =>
                      setValues((v) => ({...v, whatsapp: e.target.value}))
                    }
                    aria-invalid={Boolean(errors.whatsapp)}
                    aria-describedby={
                      errors.whatsapp ? 'error-whatsapp' : undefined
                    }
                    placeholder="e.g. +91 98765 43210"
                    className="theme-surface min-h-[46px] w-full rounded-xl border-2 border-[var(--border-color)] bg-[var(--bg-input)] px-3.5 py-2.5 text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/75"
                  />
                  {errors.whatsapp && (
                    <p
                      id="error-whatsapp"
                      role="alert"
                      className="mt-1 text-sm font-semibold text-[var(--text-error)]"
                    >
                      {errors.whatsapp}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-business"
                    className="mb-1.5 block text-sm font-bold text-[var(--text-primary)]"
                  >
                    Business type
                  </label>
                  <input
                    id="contact-business"
                    name="businessType"
                    type="text"
                    required
                    value={values.businessType}
                    onChange={(e) =>
                      setValues((v) => ({...v, businessType: e.target.value}))
                    }
                    aria-invalid={Boolean(errors.businessType)}
                    aria-describedby={
                      errors.businessType ? 'error-business' : undefined
                    }
                    placeholder="e.g. Restaurant, Salon, Clinic, Shop"
                    className="theme-surface min-h-[46px] w-full rounded-xl border-2 border-[var(--border-color)] bg-[var(--bg-input)] px-3.5 py-2.5 text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/75"
                  />
                  {errors.businessType && (
                    <p
                      id="error-business"
                      role="alert"
                      className="mt-1 text-sm font-semibold text-[var(--text-error)]"
                    >
                      {errors.businessType}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-sm font-bold text-[var(--text-primary)]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={values.message}
                    onChange={(e) =>
                      setValues((v) => ({...v, message: e.target.value}))
                    }
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? 'error-message' : undefined
                    }
                    placeholder="Tell me a little about your business and how many pages you want to start with."
                    className="theme-surface w-full rounded-xl border-2 border-[var(--border-color)] bg-[var(--bg-input)] px-3.5 py-2.5 text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/75"
                  />
                  {errors.message && (
                    <p
                      id="error-message"
                      role="alert"
                      className="mt-1 text-sm font-semibold text-[var(--text-error)]"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                {status === 'success' && (
                  <div
                    role="status"
                    className="rounded-xl border-2 border-[var(--text-green)] bg-[#6F9A5B]/15 p-4 text-sm font-bold text-[var(--text-primary)]"
                  >
                    Thank you! Your enquiry has been sent. Jaijeet will reply soon.
                  </div>
                )}

                {status === 'error' && (
                  <div
                    role="alert"
                    className="rounded-xl border-2 border-[var(--text-error)] bg-[#8A3B2B]/15 p-4 text-sm font-bold text-[var(--text-error)]"
                  >
                    {errorMessage}
                  </div>
                )}

                <div className="flex flex-col items-stretch gap-3 pt-1 sm:flex-row sm:items-center">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="nexus-btn-primary text-base disabled:opacity-60"
                  >
                    <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      {status === 'submitting' ? 'Sending…' : 'Send Enquiry'}
                    </span>
                  </button>

                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center px-2 text-sm font-bold text-[var(--text-green)] underline underline-offset-4 hover:text-[var(--text-primary)]"
                  >
                    {contactPage.whatsappFallbackLabel}
                  </a>
                </div>
              </form>
            )}

            <p className="mt-5 border-t border-[var(--border-subtle)] pt-4 text-sm text-[var(--text-muted)]">
              {contactPage.privacyNote}
            </p>
          </Reveal>

          {/* Short Keyboard-Accessible FAQ Accordion (44px+ rows) */}
          <Reveal className="nexus-card bg-[var(--bg-surface)] p-6 sm:p-8">
            <h2 className="text-2xl font-extrabold text-[var(--text-primary)]">
              {contactPage.faqTitle}
            </h2>
            <div className="mt-5 divide-y-2 divide-[var(--border-subtle)]">
              {faqItems.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div key={item.id} className="py-1">
                    <button
                      type="button"
                      id={`faq-btn-${item.id}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                      className="flex min-h-[52px] w-full cursor-pointer items-center justify-between gap-4 py-3 text-left text-base font-bold text-[var(--text-primary)] hover:text-[var(--text-green)]"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-5 w-5 shrink-0 text-[var(--text-denim)] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div
                        id={`faq-panel-${item.id}`}
                        role="region"
                        aria-labelledby={`faq-btn-${item.id}`}
                        className="pb-4 pr-6 text-base leading-relaxed text-[var(--text-muted)]"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
