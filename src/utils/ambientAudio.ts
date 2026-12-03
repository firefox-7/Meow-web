/**
 * Procedural soft ambient meadow wind synthesizer using the Web Audio API.
 * No external audio files required. Off by default.
 * Features ~1s fade in/out, low-pass muffle during CTA hold, and auto-pause when hidden.
 */
class AmbientWindAudio {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private filter: BiquadFilterNode | null = null;
  private lfoGain: GainNode | null = null;
  private isEnabled = false;
  private isMuffled = false;
  private visibilityHandler: (() => void) | null = null;

  private ensureContext(): boolean {
    if (typeof window === 'undefined') return false;
    if (this.ctx) return true;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as {webkitAudioContext?: typeof AudioContext})
        .webkitAudioContext;
    if (!AudioCtx) return false;

    const ctx = new AudioCtx();
    const bufferSize = ctx.sampleRate * 3;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    // Pink-ish noise for calm organic foliage wind
    let b0 = 0,
      b1 = 0,
      b2 = 0,
      b3 = 0,
      b4 = 0,
      b5 = 0,
      b6 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.969 * b2 + white * 0.153852;
      b3 = 0.8665 * b3 + white * 0.3104856;
      b4 = 0.55 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.016898;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.04;
      b6 = white * 0.115926;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 540;
    filter.Q.value = 0.8;

    // Gentle 10-second gust LFO modulating filter frequency
    const lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = 0.1; // 10s period
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 180;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);

    const masterGain = ctx.createGain();
    masterGain.gain.value = 0.0001;

    noise.connect(filter);
    filter.connect(masterGain);
    masterGain.connect(ctx.destination);

    noise.start();
    lfo.start();

    this.ctx = ctx;
    this.filter = filter;
    this.masterGain = masterGain;
    this.lfoGain = lfoGain;

    this.visibilityHandler = () => {
      if (!this.ctx || !this.masterGain) return;
      if (document.hidden) {
        this.fadeTo(0.0001, 0.35);
      } else if (this.isEnabled) {
        if (this.ctx.state === 'suspended') {
          void this.ctx.resume();
        }
        this.fadeTo(0.22, 0.8);
      }
    };
    document.addEventListener('visibilitychange', this.visibilityHandler);

    return true;
  }

  private fadeTo(target: number, durationSec: number): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
    this.masterGain.gain.linearRampToValueAtTime(target, now + durationSec);
  }

  public async setEnabled(enable: boolean): Promise<boolean> {
    this.isEnabled = enable;
    if (enable) {
      const ok = this.ensureContext();
      if (!ok || !this.ctx) {
        this.isEnabled = false;
        return false;
      }
      if (this.ctx.state === 'suspended') {
        await this.ctx.resume();
      }
      this.fadeTo(0.22, 1.0);
      this.applyMuffle(this.isMuffled);
      return true;
    } else {
      if (this.ctx && this.masterGain) {
        this.fadeTo(0.0001, 1.0);
      }
      return false;
    }
  }

  public setMuffled(muffled: boolean): void {
    this.isMuffled = muffled;
    this.applyMuffle(muffled);
  }

  private applyMuffle(muffled: boolean): void {
    if (!this.ctx || !this.filter || !this.lfoGain) return;
    const now = this.ctx.currentTime;
    this.filter.frequency.cancelScheduledValues(now);
    this.filter.frequency.setValueAtTime(this.filter.frequency.value, now);
    this.filter.frequency.linearRampToValueAtTime(muffled ? 190 : 540, now + 0.35);
    this.lfoGain.gain.setTargetAtTime(muffled ? 40 : 180, now, 0.2);
  }

  public getEnabled(): boolean {
    return this.isEnabled;
  }
}

export const ambientWindAudio = new AmbientWindAudio();
