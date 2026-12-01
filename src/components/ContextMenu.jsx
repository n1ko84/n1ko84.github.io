import React, { useEffect } from 'react';
import { playClick } from '../utils/soundFx';

export default function ContextMenu({
  x,
  y,
  crtEnabled,
  onClose,
  onOpenApp,
  onArrangeIcons,
  onCascadeWindows,
  onResetDesktop,
  onCycleWallpaper,
  onToggleCrt,
  onLaunchScreensaver,
}) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  // Clamp position so menu stays cleanly inside viewport
  const menuW = 216;
  const menuH = 290;
  const clampedX = Math.max(6, Math.min((window.innerWidth || 1280) - menuW - 8, x));
  const clampedY = Math.max(6, Math.min((window.innerHeight || 800) - menuH - 44, y));

  const run = (fn) => {
    playClick();
    fn();
    onClose();
  };

  return (
    <div
      className="context-menu"
      style={{ left: `${clampedX}px`, top: `${clampedY}px` }}
      role="menu"
      aria-label="Desktop Context Menu"
      onPointerDown={(e) => e.stopPropagation()}
    >
      <button type="button" className="context-menu-item" role="menuitem" onClick={() => run(() => onOpenApp('terminal'))}>
        <span>Open Terminal.exe</span>
        <span className="context-menu-hint">CLI</span>
      </button>
      <button type="button" className="context-menu-item" role="menuitem" onClick={() => run(() => onOpenApp('studio3d'))}>
        <span>Open 3D_Studio.exe</span>
        <span className="context-menu-hint">3D</span>
      </button>

      <div className="context-menu-sep" />

      <button type="button" className="context-menu-item" role="menuitem" onClick={() => run(onArrangeIcons)}>
        <span>Arrange Icons</span>
        <span className="context-menu-hint">Auto</span>
      </button>
      <button type="button" className="context-menu-item" role="menuitem" onClick={() => run(onCascadeWindows)}>
        <span>Cascade Open Windows</span>
      </button>
      <button type="button" className="context-menu-item" role="menuitem" onClick={() => run(onResetDesktop)}>
        <span>Reset Desktop Layout</span>
      </button>

      <div className="context-menu-sep" />

      <button type="button" className="context-menu-item" role="menuitem" onClick={() => run(onCycleWallpaper)}>
        <span>Next Wallpaper</span>
      </button>
      <button type="button" className="context-menu-item" role="menuitem" onClick={() => run(onToggleCrt)}>
        <span>CRT Scanlines</span>
        <span className="context-menu-hint">{crtEnabled ? 'ON' : 'OFF'}</span>
      </button>
      <button type="button" className="context-menu-item" role="menuitem" onClick={() => run(onLaunchScreensaver)}>
        <span>Launch Screensaver</span>
      </button>

      <div className="context-menu-sep" />

      <button
        type="button"
        className="context-menu-item"
        role="menuitem"
        style={{ fontWeight: 700 }}
        onClick={() => run(() => onOpenApp('display'))}
      >
        <span>Properties (Display)...</span>
      </button>
    </div>
  );
}
