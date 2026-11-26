export type SfxType =
  | 'hover'
  | 'click'
  | 'correct'
  | 'wrong'
  | 'tick'
  | 'alarm'
  | 'round'
  | 'scratch'
  | 'confirm'
  | 'final'

class SoundEngine {
  private ctx: AudioContext | null = null
  public enabled = true

  private init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      if (AudioCtx) this.ctx = new AudioCtx()
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume()
    }
  }

  public unlock() {
    this.init()
  }

  private osc(
    type: OscillatorType,
    f1: number,
    f2: number,
    delay: number,
    dur: number,
    gainVal: number
  ) {
    if (!this.ctx || !this.enabled) return
    const t = this.ctx.currentTime + delay
    const o = this.ctx.createOscillator()
    const g = this.ctx.createGain()

    o.type = type
    o.frequency.setValueAtTime(f1, t)
    o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t + dur)

    g.gain.setValueAtTime(0.001, t)
    g.gain.linearRampToValueAtTime(gainVal, t + 0.015)
    g.gain.exponentialRampToValueAtTime(0.0008, t + dur)

    o.connect(g)
    g.connect(this.ctx.destination)
    o.start(t)
    o.stop(t + dur + 0.02)
  }

  public play(sfx: SfxType) {
    if (!this.enabled) return
    this.init()
    if (!this.ctx) return

    switch (sfx) {
      case 'hover':
        this.osc('sine', 680, 820, 0, 0.035, 0.03)
        break
      case 'click':
        this.osc('triangle', 420, 180, 0, 0.055, 0.09)
        break
      case 'tick':
        this.osc('sine', 1150, 900, 0, 0.04, 0.08)
        break
      case 'correct':
        this.osc('triangle', 523.25, 523.25, 0, 0.11, 0.16)
        this.osc('triangle', 659.25, 659.25, 0.09, 0.11, 0.16)
        this.osc('triangle', 1046.5, 1046.5, 0.18, 0.28, 0.18)
        break
      case 'wrong':
        // Sad comedic trombone slide
        this.osc('sawtooth', 293.66, 277.18, 0, 0.18, 0.13)
        this.osc('sawtooth', 277.18, 261.63, 0.19, 0.18, 0.13)
        this.osc('sawtooth', 261.63, 246.94, 0.38, 0.18, 0.13)
        this.osc('sawtooth', 246.94, 130.81, 0.57, 0.48, 0.16)
        break
      case 'alarm':
        this.osc('square', 880, 620, 0, 0.16, 0.14)
        this.osc('square', 880, 620, 0.2, 0.16, 0.14)
        this.osc('square', 880, 440, 0.4, 0.28, 0.16)
        break
      case 'round':
        // Deep cinema sub-drop + shimmer
        this.osc('sine', 150, 42, 0, 0.55, 0.25)
        this.osc('triangle', 330, 660, 0.1, 0.35, 0.1)
        break
      case 'scratch':
        // Vinyl record scratch
        this.osc('sawtooth', 1400, 110, 0, 0.11, 0.22)
        this.osc('square', 120, 1100, 0.1, 0.09, 0.18)
        this.osc('sawtooth', 980, 75, 0.18, 0.22, 0.22)
        break
      case 'confirm':
        this.osc('triangle', 587.33, 880, 0, 0.14, 0.16)
        this.osc('triangle', 880, 1174.66, 0.11, 0.24, 0.18)
        this.osc('sine', 1760, 1760, 0.18, 0.3, 0.08)
        break
      case 'final':
        this.osc('triangle', 523.25, 523.25, 0, 0.15, 0.18)
        this.osc('triangle', 659.25, 659.25, 0.14, 0.15, 0.18)
        this.osc('triangle', 783.99, 783.99, 0.28, 0.15, 0.18)
        this.osc('triangle', 1046.5, 1046.5, 0.42, 0.55, 0.22)
        this.osc('sine', 1318.51, 1318.51, 0.42, 0.55, 0.14)
        break
    }
  }
}

export const sfx = new SoundEngine()