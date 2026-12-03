import {MessageCircle, Phone, Volume2, VolumeX} from 'lucide-react';
import {buildPhoneUrl, buildWhatsAppUrl} from '../utils/routing';

interface MobileStickyBarProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  reducedMotion: boolean;
}

export function MobileStickyBar({
  soundEnabled,
  onToggleSound,
  reducedMotion,
}: MobileStickyBarProps) {
  return (
    <>
      {/* Ambient wind sound toggle: sits neatly above mobile sticky bar, and bottom-right on desktop */}
      {!reducedMotion && (
        <button
          type="button"
          onClick={onToggleSound}
          aria-pressed={soundEnabled}
          aria-label={
            soundEnabled
              ? 'Mute ambient wind sound'
              : 'Play soft ambient wind sound'
          }
          title={soundEnabled ? 'Mute ambient wind' : 'Play ambient wind'}
          className="theme-surface fixed right-3 bottom-[72px] z-30 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-2 border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-[3px_3px_0_var(--shadow-color)] transition-transform hover:-translate-y-0.5 active:translate-y-0.5 md:right-6 md:bottom-6"
        >
          {soundEnabled ? (
            <Volume2
              className="h-5 w-5 text-[var(--text-green)]"
              aria-hidden="true"
            />
          ) : (
            <VolumeX
              className="h-5 w-5 text-[var(--text-muted)]"
              aria-hidden="true"
            />
          )}
        </button>
      )}

      {/* Sticky mobile bottom action bar */}
      <div
        aria-label="Quick contact actions"
        className="theme-surface fixed inset-x-0 bottom-0 z-30 border-t-2 border-[var(--border-color)] bg-[var(--bg-surface-nav)] px-3 pt-1.5 safe-bottom-bar md:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border-2 border-[var(--border-color)] bg-[#D9A25E] px-3 text-sm font-bold text-[#23252B] shadow-[2px_2px_0_var(--shadow-color)] active:translate-y-0.5"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
          <a
            href={buildPhoneUrl()}
            className="theme-surface inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border-2 border-[var(--border-color)] bg-[var(--bg-inset)] px-3 text-sm font-bold text-[var(--text-primary)] shadow-[2px_2px_0_var(--shadow-color)] active:translate-y-0.5"
          >
            <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Call</span>
          </a>
        </div>
      </div>
    </>
  );
}
