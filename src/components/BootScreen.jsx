import React, { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

const BOOT_LINES = [
  'BIOS v2.000 // Dar es Salaam Workstation Edition',
  'Memory Test: 65536K OK — Arch + Hyprland Profile Loaded',
  'Mounting C:\\NIKO\\DEV, NETWORKING, 3D_STUDIO ... OK',
  'Initializing Three.js WebGL Viewport & Audio Synth ... READY',
];

export default function BootScreen({ onFinish }) {
  const [progress, setProgress] = useState(14);
  const [linesShown, setLinesShown] = useState(1);

  useEffect(() => {
    const start = Date.now();
    const totalMs = 1250;

    const timer = setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, Math.round((elapsed / totalMs) * 100));
      setProgress(pct);
      setLinesShown(Math.min(BOOT_LINES.length, 1 + Math.floor((elapsed / totalMs) * BOOT_LINES.length)));
      if (elapsed >= totalMs) {
        clearInterval(timer);
        onFinish();
      }
    }, 65);

    const handleKey = () => onFinish();
    window.addEventListener('keydown', handleKey);
    return () => {
      clearInterval(timer);
      window.removeEventListener('keydown', handleKey);
    };
  }, [onFinish]);

  return (
    <div className="boot-screen" onClick={onFinish} role="button" tabIndex={0}>
      <div className="boot-card">
        <div className="boot-logo">{PROFILE.osName}</div>
        <div className="boot-sub">
          {PROFILE.tagline} — {PROFILE.osVersion}
        </div>
        <div className="boot-log">
          {BOOT_LINES.slice(0, linesShown).map((line) => (
            <div key={line}>&gt; {line}</div>
          ))}
        </div>
        <div className="boot-bar-track">
          <div className="boot-bar-fill" style={{ width: `${progress}%` }} />
        </div>
        <div className="boot-hint">Click anywhere or press any key to skip...</div>
      </div>
    </div>
  );
}
