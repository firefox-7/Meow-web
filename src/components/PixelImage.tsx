import {useEffect, useRef, useState} from 'react';
import {useLightbox} from '../context/LightboxContext';

interface PixelImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  eager?: boolean;
  pixelated?: boolean;
  className?: string;
  imgClassName?: string;
  framed?: boolean;
  zoomable?: boolean;
  caption?: string;
}

export function PixelImage({
  src,
  alt,
  width,
  height,
  eager = false,
  pixelated = true,
  className = '',
  imgClassName = '',
  framed = true,
  zoomable = true,
  caption,
}: PixelImageProps) {
  const {openLightbox} = useLightbox();
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [src]);

  const canZoom = zoomable && !errored;

  const content = (
    <>
      {/* Soft matte placeholder while loading */}
      {!loaded && !errored && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[var(--bg-alt)] transition-opacity duration-300"
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="h-3 w-3 rounded-[2px] bg-[#D9A25E] animate-pixel-dot" />
          </div>
        </div>
      )}

      {errored ? (
        <div className="flex aspect-[4/5] w-full flex-col items-center justify-center gap-2 bg-[var(--bg-alt)] p-6 text-center text-sm text-[var(--text-muted)]">
          <span className="font-pixel text-xs text-[var(--text-green)]">MEOW WEB</span>
          <span>{alt}</span>
        </div>
      ) : (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={eager ? 'eager' : 'lazy'}
          decoding={eager ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setErrored(true)}
          className={`page-image-dim block h-full w-full object-cover transition-opacity duration-300 ${
            pixelated ? 'pixel-render' : ''
          } ${loaded ? 'opacity-100' : 'opacity-0'} ${imgClassName}`}
        />
      )}
    </>
  );

  if (canZoom) {
    return (
      <button
        type="button"
        data-lightbox-handled="true"
        onClick={(e) => {
          openLightbox({
            src,
            alt,
            caption,
            pixelated,
            triggerEl: e.currentTarget,
          });
        }}
        aria-label={`Enlarge image: ${alt}`}
        className={`zoomable-trigger relative block overflow-hidden p-0 text-left ${
          framed ? 'pixel-frame' : ''
        } ${className}`}
        style={{
          backgroundColor: 'var(--bg-alt)',
        }}
      >
        {content}
      </button>
    );
  }

  return (
    <div
      className={`relative overflow-hidden ${
        framed ? 'pixel-frame' : ''
      } ${className}`}
      style={{
        backgroundColor: 'var(--bg-alt)',
      }}
    >
      {content}
    </div>
  );
}
