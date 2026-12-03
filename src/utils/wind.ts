export interface WindSample {
  /** Combined wind strength roughly in [-0.2, 1.35] */
  strength: number;
  /** Gentle gust component in [0, 1] peaking roughly every 10 seconds */
  gust: number;
  /** Stepped horizontal drift offset for pixel-grid snapping */
  steppedShift: number;
}

/**
 * Shared global wind system:
 * One calm continuous breeze with a soft gust roughly every 10 seconds.
 * All hero layers, particles, and Vision leaves read from this same rhythm.
 */
export function sampleGlobalWind(timeSeconds: number): WindSample {
  const baseBreeze =
    0.35 +
    0.22 * Math.sin(timeSeconds * 0.65) +
    0.1 * Math.sin(timeSeconds * 1.45 + 0.8);

  // Soft gust every ~10 seconds using a smooth raised bell pulse
  const gustCycle = ((timeSeconds % 10) + 10) % 10;
  const gustCenter = 5.0;
  const dist = (gustCycle - gustCenter) / 1.45;
  const gust = Math.exp(-(dist * dist));

  const strength = baseBreeze + gust * 0.68;
  const steppedShift = Math.round(strength * 3) / 3;

  return {strength, gust, steppedShift};
}
