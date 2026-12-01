import React, { useEffect, useState } from 'react';
import { COLOR_SCHEMES, PROFILE, WALLPAPERS } from '../data/portfolioData';
import { DisplayIcon, SpeakerIcon, StartLogoIcon } from './PixelIcons';
import { playClick } from '../utils/soundFx';

function formatClock(date) {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export default function Taskbar({
  apps,
  windows,
  activeWindowId,
  startOpen,
  onToggleStart,
  onOpenApp,
  onTaskbarClick,
  wallpaper,
  onChangeWallpaper,
  colorScheme,
  onChangeColorScheme,
  crtEnabled,
  onToggleCrt,
  muted,
  onToggleMute,
  onCascadeWindows,
  onLaunchScreensaver,
  onResetDesktop,
  onReboot,
}) {
  const [clock, setClock] = useState(() => formatClock(new Date()));

  useEffect(() => {
    const id = setInterval(() => setClock(formatClock(new Date())), 15000);
    return () => clearInterval(id);
  }, []);

  const openWindowIds = Object.keys(windows).filter((id) => windows[id].isOpen);

  return (
    <>
      {startOpen && (
        <div className="start-menu" role="menu" aria-label="Start Menu">
          <div className="start-menu-sidebar">
            <span>{PROFILE.osName}</span>
          </div>
          <div className="start-menu-items">
            <div className="start-menu-section-label">Programs</div>
            {apps.map((app) => (
              <button
                key={app.id}
                type="button"
                className="start-menu-item"
                role="menuitem"
                onClick={() => {
                  onOpenApp(app.id);
                  onToggleStart(false);
                }}
              >
                {app.smallIcon}
                <span>{app.label}</span>
              </button>
            ))}

            <div className="start-menu-sep" />
            <div className="start-menu-section-label">OS Color Scheme</div>
            <div className="wallpaper-row" style={{ paddingBottom: '2px' }}>
              {COLOR_SCHEMES.map((sc) => (
                <button
                  key={sc.id}
                  type="button"
                  title={`Color Scheme: ${sc.name}`}
                  aria-label={`Color Scheme ${sc.name}`}
                  className={`wallpaper-swatch ${colorScheme === sc.id ? 'is-active' : ''}`}
                  style={{ background: `linear-gradient(135deg, ${sc.titleStart} 50%, ${sc.chrome} 50%)` }}
                  onClick={() => {
                    playClick();
                    onChangeColorScheme(sc.id);
                  }}
                />
              ))}
            </div>
            <div className="start-menu-section-label">Classic Wallpapers</div>
            <div className="wallpaper-row" style={{ flexWrap: 'wrap' }}>
              {WALLPAPERS.map((wp) => (
                <button
                  key={wp.id}
                  type="button"
                  title={`Wallpaper: ${wp.name}`}
                  aria-label={`Wallpaper ${wp.name}`}
                  className={`wallpaper-swatch ${wallpaper === wp.id ? 'is-active' : ''}`}
                  style={
                    wp.thumb
                      ? { background: `${wp.swatch} url(${wp.thumb}) center / cover no-repeat`, width: '30px' }
                      : { background: wp.swatch, width: '30px' }
                  }
                  onClick={() => {
                    playClick();
                    onChangeWallpaper(wp.id);
                  }}
                />
              ))}
            </div>

            <div className="start-menu-sep" />
            <button
              type="button"
              className="start-menu-item"
              onClick={() => {
                onLaunchScreensaver();
                onToggleStart(false);
              }}
            >
              <span>✨</span>
              <span>Launch Screensaver</span>
            </button>
            <button
              type="button"
              className="start-menu-item"
              onClick={() => {
                onCascadeWindows();
                onToggleStart(false);
              }}
            >
              <span>🪟</span>
              <span>Cascade Windows</span>
            </button>
            <button
              type="button"
              className="start-menu-item"
              onClick={() => {
                onResetDesktop();
                onToggleStart(false);
              }}
            >
              <span>↺</span>
              <span>Reset Desktop Layout</span>
            </button>
            <button
              type="button"
              className="start-menu-item"
              onClick={() => {
                onReboot();
                onToggleStart(false);
              }}
            >
              <span>⚡</span>
              <span>Restart {PROFILE.osName}</span>
            </button>
          </div>
        </div>
      )}

      <nav className="taskbar" aria-label="Taskbar">
        <button
          type="button"
          className={`start-btn ${startOpen ? 'is-open' : ''}`}
          onClick={() => {
            playClick();
            onToggleStart(!startOpen);
          }}
        >
          <StartLogoIcon size={17} />
          <span>Start</span>
        </button>

        <div className="taskbar-divider" />

        <div className="taskbar-windows">
          {openWindowIds.map((id) => {
            const app = apps.find((a) => a.id === id);
            const win = windows[id];
            if (!app) return null;
            const isActive = activeWindowId === id && !win.isMinimized;
            return (
              <button
                key={id}
                type="button"
                className={`taskbar-item ${isActive ? 'is-active' : ''}`}
                onClick={() => onTaskbarClick(id)}
                title={app.windowTitle}
              >
                {app.smallIcon}
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{app.label}</span>
              </button>
            );
          })}
        </div>

        <div className="system-tray bevel-in-soft">
          <button
            type="button"
            className="tray-btn"
            title="Display Properties (Themes, Wallpapers & Screensaver)"
            aria-label="Open Display Properties"
            onClick={() => onOpenApp('display')}
          >
            <DisplayIcon size={15} />
          </button>

          <button
            type="button"
            className={`tray-btn ${crtEnabled ? 'is-on' : ''}`}
            title="Toggle CRT scanlines"
            onClick={() => {
              playClick();
              onToggleCrt();
            }}
          >
            CRT
          </button>

          <button
            type="button"
            className="tray-btn"
            title={muted ? 'Unmute UI sounds' : 'Mute UI sounds'}
            aria-label={muted ? 'Unmute UI sounds' : 'Mute UI sounds'}
            onClick={onToggleMute}
          >
            <SpeakerIcon muted={muted} size={15} />
          </button>

          <span className="tray-clock" aria-label="System clock">
            {clock}
          </span>
        </div>
      </nav>
    </>
  );
}
