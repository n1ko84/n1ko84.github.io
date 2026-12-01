// Lightweight Web Audio API retro OS UI sound synthesizer (no external files)

let audioCtx = null;
let muted = false;

function getCtx() {
  if (muted) return null;
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function setSoundMuted(isMuted) {
  muted = isMuted;
}

export function isSoundMuted() {
  return muted;
}

function playTone(freq, duration = 0.06, type = 'triangle', volume = 0.05, delay = 0) {
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.01);
}

export function playClick() {
  playTone(880, 0.025, 'square', 0.02);
}

export function playWindowOpen() {
  playTone(523.25, 0.07, 'triangle', 0.04, 0);
  playTone(783.99, 0.09, 'triangle', 0.035, 0.045);
}

export function playWindowClose() {
  playTone(587.33, 0.055, 'triangle', 0.03, 0);
  playTone(392.0, 0.08, 'triangle', 0.025, 0.04);
}

export function playError() {
  playTone(220, 0.12, 'sawtooth', 0.035, 0);
  playTone(196, 0.16, 'sawtooth', 0.03, 0.08);
}

export function playStartupChime() {
  // Soft nostalgic Y2K crystalline arpeggio
  const notes = [392.0, 493.88, 587.33, 783.99, 987.77];
  notes.forEach((n, idx) => {
    playTone(n, 0.28, 'sine', 0.032, idx * 0.075);
  });
}
