import React, { useEffect, useRef, useState } from 'react';
import { playClick } from '../utils/soundFx';

const TRACKS = [
  {
    id: 'dialup',
    title: '01. midnight_dialup.mod',
    bpm: 112,
    wave: 'triangle',
    notes: [261.63, 329.63, 392.0, 493.88, 392.0, 329.63, 293.66, 392.0, 440.0, 523.25, 440.0, 349.23],
    bass: [130.81, 130.81, 146.83, 146.83, 174.61, 164.81],
  },
  {
    id: 'campus',
    title: '02. neon_campus_99.mid',
    bpm: 128,
    wave: 'square',
    notes: [329.63, 392.0, 493.88, 587.33, 659.25, 587.33, 493.88, 440.0, 392.0, 440.0, 523.25, 493.88],
    bass: [164.81, 196.0, 146.83, 130.81, 110.0, 123.47],
  },
  {
    id: 'daydream',
    title: '03. crt_daydream.wav',
    bpm: 96,
    wave: 'sine',
    notes: [293.66, 349.23, 440.0, 523.25, 587.33, 523.25, 440.0, 349.23, 261.63, 329.63, 392.0, 493.88],
    bass: [146.83, 146.83, 116.54, 130.81, 110.0, 130.81],
  },
];

export default function WinSynthApp() {
  const [trackIdx, setTrackIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.35);
  const [bars, setBars] = useState(() => Array.from({ length: 14 }, () => 12));
  const [stepCount, setStepCount] = useState(0);

  const audioCtxRef = useRef(null);
  const intervalRef = useRef(null);
  const volumeRef = useRef(volume);
  const stepRef = useRef(0);

  useEffect(() => {
    volumeRef.current = volume;
  }, [volume]);

  const stopAudioLoop = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  useEffect(() => {
    const track = TRACKS[trackIdx];
    stopAudioLoop();

    if (!playing) {
      setBars(Array.from({ length: 14 }, () => 10));
      return;
    }

    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!audioCtxRef.current) {
      audioCtxRef.current = new Ctx();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    const stepMs = Math.round((60000 / track.bpm) / 2);

    const playStep = () => {
      const idx = stepRef.current;
      const now = ctx.currentTime;
      const vol = volumeRef.current * 0.16;

      // Lead note
      const leadFreq = track.notes[idx % track.notes.length];
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 1800;

      osc.type = track.wave;
      osc.frequency.setValueAtTime(leadFreq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(Math.max(0.001, vol), now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + stepMs / 1000);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + stepMs / 1000 + 0.02);

      // Soft bass pulse every 2 steps
      if (idx % 2 === 0) {
        const bassFreq = track.bass[Math.floor(idx / 2) % track.bass.length];
        const bOsc = ctx.createOscillator();
        const bGain = ctx.createGain();
        bOsc.type = 'triangle';
        bOsc.frequency.setValueAtTime(bassFreq, now);
        bGain.gain.setValueAtTime(0.0001, now);
        bGain.gain.exponentialRampToValueAtTime(Math.max(0.001, vol * 0.8), now + 0.02);
        bGain.gain.exponentialRampToValueAtTime(0.0001, now + (stepMs * 1.8) / 1000);
        bOsc.connect(bGain);
        bGain.connect(ctx.destination);
        bOsc.start(now);
        bOsc.stop(now + (stepMs * 1.9) / 1000);
      }

      stepRef.current = idx + 1;
      setStepCount((c) => c + 1);
      setBars(
        Array.from({ length: 14 }, (_, i) => {
          const wave = Math.sin(idx * 0.7 + i * 0.65) * 0.5 + 0.5;
          return Math.round(16 + wave * 78 * Math.max(0.25, volumeRef.current * 1.4));
        }),
      );
    };

    playStep();
    intervalRef.current = setInterval(playStep, stepMs);

    return () => stopAudioLoop();
  }, [playing, trackIdx]);

  useEffect(() => {
    return () => {
      stopAudioLoop();
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
    };
  }, []);

  const track = TRACKS[trackIdx];
  const mins = String(Math.floor((stepCount * 0.25) / 60)).padStart(2, '0');
  const secs = String(Math.floor((stepCount * 0.25) % 60)).padStart(2, '0');

  return (
    <div className="winsynth-shell">
      <div className="winsynth-lcd">
        <div className="winsynth-meta">
          <span>WINSYNTH v2.0 // {track.bpm} BPM</span>
          <span>{playing ? `PLAY ${mins}:${secs}` : 'STOPPED'}</span>
        </div>
        <div className="winsynth-track">{track.title}</div>
        <div className="winsynth-eq" aria-hidden="true">
          {bars.map((h, idx) => (
            <div key={idx} className="winsynth-bar" style={{ height: `${Math.min(100, h)}%` }} />
          ))}
        </div>
      </div>

      <div className="winsynth-controls">
        <div style={{ display: 'flex', gap: '4px' }}>
          <button
            type="button"
            className="win-btn"
            style={{ minHeight: '24px' }}
            onClick={() => {
              playClick();
              setStepCount(0);
              setTrackIdx((i) => (i - 1 + TRACKS.length) % TRACKS.length);
            }}
          >
            ⏮
          </button>
          <button
            type="button"
            className={`win-btn ${playing ? 'is-active' : 'win-btn-primary'}`}
            style={{ minHeight: '24px', minWidth: '64px' }}
            onClick={() => setPlaying((p) => !p)}
          >
            {playing ? '⏸ Pause' : '▶ Play'}
          </button>
          <button
            type="button"
            className="win-btn"
            style={{ minHeight: '24px' }}
            onClick={() => {
              playClick();
              setPlaying(false);
              setStepCount(0);
            }}
          >
            ⏹
          </button>
          <button
            type="button"
            className="win-btn"
            style={{ minHeight: '24px' }}
            onClick={() => {
              playClick();
              setStepCount(0);
              setTrackIdx((i) => (i + 1) % TRACKS.length);
            }}
          >
            ⏭
          </button>
        </div>

        <label style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '10.5px' }}>
          VOL
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            style={{ width: '74px' }}
          />
        </label>
      </div>

      <div className="winsynth-meta">
        <span>SYNTH: WEB AUDIO API (LIVE)</span>
        <span>STEREO • 44kHz</span>
      </div>
    </div>
  );
}
