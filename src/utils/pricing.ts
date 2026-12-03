import type {PricingConfig} from '../config/siteConfig';

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function getPerPagePriceLine(pricing: PricingConfig): string {
  const min = formatINR(pricing.pricePerPageMin);
  const max = formatINR(pricing.pricePerPageMax);
  return `${min} to ${max} per page, depending on the work`;
}

export function getPerPageShortRange(pricing: PricingConfig): string {
  const min = formatINR(pricing.pricePerPageMin);
  const max = formatINR(pricing.pricePerPageMax);
  return `${min} to ${max}`;
}

export function getStarterWebsiteRange(pricing: PricingConfig): {
  minTotal: number;
  maxTotal: number;
  label: string;
} {
  const minTotal = pricing.starterPagesMin * pricing.pricePerPageMin;
  const maxTotal = pricing.starterPagesMax * pricing.pricePerPageMax;
  return {
    minTotal,
    maxTotal,
    label: `${pricing.starterPagesMin} to ${pricing.starterPagesMax} page starter website = ${formatINR(minTotal)} to ${formatINR(maxTotal)}`,
  };
}
