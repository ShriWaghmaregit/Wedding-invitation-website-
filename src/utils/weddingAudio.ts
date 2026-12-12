/**
 * Background wedding song player using the user's uploaded MP3 audio file
 * (/wedding-song.mp3). Supports mobile gesture priming, automatic playback
 * upon entering the main wedding invitation screen, seamless looping, and
 * smooth fade-in / pause controls.
 */

const WEDDING_SONG_SRC = '/wedding-song.mp3';

class WeddingAudioPlayer {
  private audio: HTMLAudioElement | null = null;
  private fadeTimer: number | null = null;
  private primed = false;

  private ensureAudio(): HTMLAudioElement {
    if (!this.audio) {
      const el = new Audio(WEDDING_SONG_SRC);
      el.loop = true;
      el.preload = 'auto';
      el.volume = 0.85;
      this.audio = el;
    }
    return this.audio;
  }

  private clearFade(): void {
    if (this.fadeTimer !== null) {
      window.clearInterval(this.fadeTimer);
      this.fadeTimer = null;
    }
  }

  /**
   * Unlocks audio playback on mobile browsers during the user's TAP TO OPEN
   * gesture without producing audible sound during the intro/Ganesh video.
   */
  public prime(): void {
    if (this.primed) return;
    try {
      const el = this.ensureAudio();
      el.muted = true;
      const playPromise = el.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            el.pause();
            el.currentTime = 0;
            el.muted = false;
            this.primed = true;
          })
          .catch(() => {
            el.muted = false;
          });
      }
    } catch {
      // Ignore priming errors on restricted environments
    }
  }

  public isPlaying(): boolean {
    return this.audio !== null && !this.audio.paused && !this.audio.ended;
  }

  public async start(resetToBeginning = false): Promise<boolean> {
    try {
      const el = this.ensureAudio();
      this.clearFade();
      if (resetToBeginning) {
        el.currentTime = 0;
      }
      el.muted = false;
      el.volume = 0.12;

      await el.play();

      // Smooth fade-in to comfortable background level
      const targetVolume = 0.85;
      this.fadeTimer = window.setInterval(() => {
        if (!this.audio || this.audio.paused) {
          this.clearFade();
          return;
        }
        const nextVol = Math.min(targetVolume, this.audio.volume + 0.08);
        this.audio.volume = nextVol;
        if (nextVol >= targetVolume) {
          this.clearFade();
        }
      }, 90);

      return true;
    } catch {
      return false;
    }
  }

  public stop(resetToBeginning = false): void {
    this.clearFade();
    if (!this.audio) return;
    try {
      this.audio.pause();
      if (resetToBeginning) {
        this.audio.currentTime = 0;
      }
    } catch {
      // Ignore pause errors
    }
  }
}

export const weddingAudio = new WeddingAudioPlayer();
