export interface ContactFormValues {
  name: string;
  whatsapp: string;
  businessType: string;
  message: string;
  /** Hidden honeypot field — must stay empty for real users */
  companyWebsite: string;
}

export interface ContactFormErrors {
  name?: string;
  whatsapp?: string;
  businessType?: string;
  message?: string;
}

export function validateContactForm(values: ContactFormValues): {
  isValid: boolean;
  isSpam: boolean;
  errors: ContactFormErrors;
} {
  if (values.companyWebsite.trim().length > 0) {
    return {isValid: false, isSpam: true, errors: {}};
  }

  const errors: ContactFormErrors = {};
  const trimmedName = values.name.trim();
  const digits = values.whatsapp.replace(/\D/g, '');
  const trimmedBusiness = values.businessType.trim();
  const trimmedMessage = values.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name.';
  }

  if (digits.length < 10 || digits.length > 15) {
    errors.whatsapp = 'Please enter a valid 10-digit WhatsApp number.';
  }

  if (trimmedBusiness.length < 2) {
    errors.businessType = 'Please tell us your business type (e.g. salon, clinic, cafe).';
  }

  if (trimmedMessage.length < 8) {
    errors.message = 'Please add a short note about the website you need.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    isSpam: false,
    errors,
  };
}
