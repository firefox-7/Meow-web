export const MIN_LIGHTBOX_ZOOM = 1;
export const MAX_LIGHTBOX_ZOOM = 4;

export function clampZoomScale(scale: number): number {
  if (!Number.isFinite(scale)) return MIN_LIGHTBOX_ZOOM;
  return Math.max(MIN_LIGHTBOX_ZOOM, Math.min(MAX_LIGHTBOX_ZOOM, scale));
}

export function calculatePinchScale(
  startScale: number,
  startDistance: number,
  currentDistance: number,
): number {
  if (
    !Number.isFinite(startDistance) ||
    startDistance <= 0 ||
    !Number.isFinite(currentDistance) ||
    currentDistance <= 0
  ) {
    return clampZoomScale(startScale);
  }
  const ratio = currentDistance / startDistance;
  return clampZoomScale(startScale * ratio);
}

export interface AutoLightboxCandidate {
  hasSrc: boolean;
  alt: string;
  ariaHidden: boolean;
  optedOut: boolean;
  alreadyHandled: boolean;
  insideInteractiveControl: boolean;
  insideHeaderOrNav: boolean;
  insideDialog: boolean;
}

/**
 * Determines whether a plain <img> clicked directly (such as a photo, avatar,
 * thumbnail, or project screenshot added later) should automatically open in
 * the global lightbox without hijacking buttons, links, or decorative assets.
 */
export function shouldAutoOpenLightboxForImage(
  candidate: AutoLightboxCandidate,
): boolean {
  if (!candidate.hasSrc) return false;
  if (candidate.optedOut || candidate.alreadyHandled) return false;
  if (candidate.ariaHidden || candidate.alt.trim().length === 0) return false;
  if (candidate.insideDialog) return false;
  if (candidate.insideInteractiveControl || candidate.insideHeaderOrNav) {
    return false;
  }
  return true;
}
