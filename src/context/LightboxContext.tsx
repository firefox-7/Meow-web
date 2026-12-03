import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type TouchEvent as ReactTouchEvent,
} from 'react';
import {X} from 'lucide-react';
import {
  calculatePinchScale,
  clampZoomScale,
  shouldAutoOpenLightboxForImage,
} from '../utils/lightbox';

export interface LightboxImageItem {
  src: string;
  alt: string;
  caption?: string;
  pixelated?: boolean;
  bgColor?: string;
  triggerEl?: HTMLElement | null;
}

interface LightboxContextValue {
  activeImage: LightboxImageItem | null;
  openLightbox: (item: LightboxImageItem) => void;
  closeLightbox: () => void;
}

const LightboxContext = createContext<LightboxContextValue | null>(null);

export function useLightbox(): LightboxContextValue {
  const ctx = useContext(LightboxContext);
  if (!ctx) {
    throw new Error('useLightbox must be used within a LightboxProvider');
  }
  return ctx;
}

function getTouchDistance(touches: ReactTouchEvent['touches']): number {
  if (touches.length < 2) return 0;
  const dx = touches[0].clientX - touches[1].clientX;
  const dy = touches[0].clientY - touches[1].clientY;
  return Math.hypot(dx, dy);
}

interface ImageLightboxDialogProps {
  item: LightboxImageItem;
  onClose: () => void;
}

function ImageLightboxDialog({item, onClose}: ImageLightboxDialogProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const [zoomScale, setZoomScale] = useState(1);
  const pinchRef = useRef<{startDist: number; startScale: number} | null>(null);

  // Reset zoom when a different image opens
  useEffect(() => {
    setZoomScale(1);
    pinchRef.current = null;
  }, [item.src]);

  // Move focus to the close button on mount & handle Escape + focus trap
  useEffect(() => {
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === 'Tab') {
        // Keep keyboard focus trapped on the close control while dialog is open
        e.preventDefault();
        closeButtonRef.current?.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  // Lock page scroll while open and cleanly restore previous overflow values on close
  useEffect(() => {
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, []);

  const handleTouchStart = (e: ReactTouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 2) {
      pinchRef.current = {
        startDist: getTouchDistance(e.touches),
        startScale: zoomScale,
      };
    }
  };

  const handleTouchMove = (e: ReactTouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 2 && pinchRef.current) {
      const currentDist = getTouchDistance(e.touches);
      const nextScale = calculatePinchScale(
        pinchRef.current.startScale,
        pinchRef.current.startDist,
        currentDist,
      );
      setZoomScale(nextScale);
    }
  };

  const handleTouchEnd = (e: ReactTouchEvent<HTMLDivElement>) => {
    if (e.touches.length < 2) {
      pinchRef.current = null;
      setZoomScale((prev) => (prev < 1.05 ? 1 : clampZoomScale(prev)));
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.caption ? `${item.caption}: ${item.alt}` : item.alt}
      data-testid="image-lightbox"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      className="lightbox-backdrop fixed inset-0 z-50 flex items-center justify-center bg-[#0D1016]/82 p-4 backdrop-blur-[2px] sm:p-6"
    >
      {/* Clear top-right close button */}
      <button
        ref={closeButtonRef}
        type="button"
        onClick={onClose}
        aria-label="Close enlarged image"
        className="theme-surface fixed top-4 right-4 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border-2 border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-[3px_3px_0_var(--shadow-color)] transition-transform hover:-translate-y-0.5 active:translate-y-0.5 sm:top-6 sm:right-6"
      >
        <X className="h-5 w-5" aria-hidden="true" />
      </button>

      {/* Centered cozy pixel-styled image frame: fits within 90vw x 80vh without cropping */}
      <div
        onClick={(e) => e.stopPropagation()}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onDoubleClick={() => setZoomScale((z) => (z > 1 ? 1 : 2))}
        className="lightbox-panel flex max-w-[90vw] flex-col items-center"
        style={{touchAction: 'pinch-zoom'}}
      >
        <div
          className="overflow-hidden rounded-2xl border-[3px] border-[var(--border-color)] shadow-[6px_6px_0_var(--shadow-color)]"
          style={{
            backgroundColor: item.bgColor ?? 'var(--bg-surface)',
          }}
        >
          <img
            src={item.src}
            alt={item.alt}
            referrerPolicy="no-referrer"
            className={`block max-h-[80vh] max-w-[90vw] h-auto w-auto object-contain select-none transition-transform duration-150 ${
              item.pixelated ? 'pixel-render' : ''
            }`}
            style={{
              transform: zoomScale !== 1 ? `scale(${zoomScale})` : undefined,
              transformOrigin: 'center center',
            }}
          />
        </div>

        {item.caption && (
          <p className="mt-3 rounded-lg border-2 border-[var(--border-color)] bg-[var(--bg-surface)] px-3 py-1 font-pixel text-xs font-bold text-[var(--text-primary)] shadow-[3px_3px_0_var(--shadow-color)]">
            {item.caption}
          </p>
        )}
      </div>
    </div>
  );
}

export function LightboxProvider({children}: {children: ReactNode}) {
  const [activeImage, setActiveImage] = useState<LightboxImageItem | null>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  const openLightbox = useCallback((item: LightboxImageItem) => {
    const trigger =
      item.triggerEl ??
      (document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null);
    returnFocusRef.current = trigger;
    setActiveImage(item);
  }, []);

  const closeLightbox = useCallback(() => {
    setActiveImage(null);
    const target = returnFocusRef.current;
    returnFocusRef.current = null;
    if (target && target.isConnected) {
      requestAnimationFrame(() => {
        target.focus();
      });
    }
  }, []);

  // Automatically enable tap-to-enlarge on any standalone <img> added later
  // (photos, avatars, thumbnails, project screenshots) while never touching
  // buttons, nav links, CTA links, or opted-out decorative images.
  useEffect(() => {
    const onDocumentClick = (e: MouseEvent) => {
      const target = e.target;
      if (!(target instanceof HTMLImageElement)) return;

      const src = target.currentSrc || target.getAttribute('src') || '';
      const candidate = {
        hasSrc: src.trim().length > 0,
        alt: target.getAttribute('alt') ?? '',
        ariaHidden:
          target.getAttribute('aria-hidden') === 'true' ||
          Boolean(target.closest('[aria-hidden="true"]')),
        optedOut: Boolean(target.closest('[data-no-lightbox="true"]')),
        alreadyHandled: Boolean(target.closest('[data-lightbox-handled="true"]')),
        insideInteractiveControl: Boolean(
          target.closest('button, a, input, select, textarea, summary'),
        ),
        insideHeaderOrNav: Boolean(target.closest('header, nav')),
        insideDialog: Boolean(target.closest('[role="dialog"]')),
      };

      if (!shouldAutoOpenLightboxForImage(candidate)) return;

      e.preventDefault();
      openLightbox({
        src,
        alt: candidate.alt,
        pixelated: target.classList.contains('pixel-render'),
        triggerEl: target,
      });
    };

    document.addEventListener('click', onDocumentClick);
    return () => document.removeEventListener('click', onDocumentClick);
  }, [openLightbox]);

  return (
    <LightboxContext.Provider
      value={{activeImage, openLightbox, closeLightbox}}
    >
      {children}
      {activeImage && (
        <ImageLightboxDialog item={activeImage} onClose={closeLightbox} />
      )}
    </LightboxContext.Provider>
  );
}
