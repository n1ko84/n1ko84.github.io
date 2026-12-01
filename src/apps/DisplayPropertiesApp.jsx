import React, { useState } from 'react';
import { COLOR_SCHEMES, WALLPAPERS } from '../data/portfolioData';
import { playClick } from '../utils/soundFx';

export default function DisplayPropertiesApp({
  colorScheme,
  onChangeColorScheme,
  wallpaper,
  onChangeWallpaper,
  crtEnabled,
  onToggleCrt,
  pixelCursors,
  onTogglePixelCursors,
  screensaverMode,
  onChangeScreensaverMode,
  screensaverMinutes,
  onChangeScreensaverMinutes,
  onPreviewScreensaver,
}) {
  const [tab, setTab] = useState('appearance'); // appearance | background | screensaver

  const activeScheme = COLOR_SCHEMES.find((s) => s.id === colorScheme) || COLOR_SCHEMES[0];
  const activeWallpaper = WALLPAPERS.find((w) => w.id === wallpaper) || WALLPAPERS[0];

  return (
    <div className="display-props-wrap">
      {/* Classic Win98 Tabs */}
      <div className="win-tabs" role="tablist">
        {[
          { id: 'appearance', label: 'Appearance' },
          { id: 'background', label: 'Background' },
          { id: 'screensaver', label: 'Screen Saver' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            className={`win-tab ${tab === t.id ? 'is-active' : ''}`}
            onClick={() => {
              playClick();
              setTab(t.id);
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Tab Body */}
      <div className="win-tab-panel bevel-out">
        {/* Live Mini CRT Monitor Preview */}
        <div className="mini-crt-stage">
          <div className="mini-crt-bezel">
            <div className={`mini-crt-screen wallpaper-${wallpaper}`}>
              {/* Inactive mini window */}
              <div
                className="mini-win"
                style={{
                  left: '14px',
                  top: '12px',
                  width: '126px',
                  height: '62px',
                  background: activeScheme.chrome,
                  color: activeScheme.text,
                }}
              >
                <div className="mini-win-bar" style={{ background: '#7f7f7f' }}>
                  <span>Inactive</span>
                </div>
                <div className="mini-win-body" />
              </div>

              {/* Active mini window */}
              <div
                className="mini-win"
                style={{
                  left: '44px',
                  top: '30px',
                  width: '142px',
                  height: '68px',
                  background: activeScheme.chrome,
                  color: activeScheme.text,
                }}
              >
                <div
                  className="mini-win-bar"
                  style={{
                    background: `linear-gradient(90deg, ${activeScheme.titleStart}, ${activeScheme.titleEnd})`,
                  }}
                >
                  <span>{activeScheme.name}</span>
                  <span>×</span>
                </div>
                <div className="mini-win-body">
                  <div className="mini-win-line" />
                  <div className="mini-win-line short" />
                </div>
              </div>

              {tab === 'screensaver' && (
                <div className="mini-ss-badge">
                  {screensaverMode === 'starfield' ? '★ 3D STARFIELD ★' : '◆ BOUNCING LOGO ◆'}
                </div>
              )}

              {crtEnabled && <div className="mini-crt-scanlines" />}
            </div>
          </div>
          <div className="mini-crt-stand" />
        </div>

        {tab === 'appearance' && (
          <div className="props-section">
            <div className="props-label">OS Color Scheme:</div>
            <div className="scheme-grid">
              {COLOR_SCHEMES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  className={`scheme-card ${colorScheme === s.id ? 'is-active' : ''}`}
                  onClick={() => {
                    playClick();
                    onChangeColorScheme(s.id);
                  }}
                >
                  <div className="scheme-swatch-bar" style={{ background: `linear-gradient(90deg, ${s.titleStart}, ${s.titleEnd})` }}>
                    <span className="scheme-swatch-chrome" style={{ background: s.chrome }} />
                  </div>
                  <div className="scheme-card-name">{s.name}</div>
                </button>
              ))}
            </div>
            <div className="props-note">{activeScheme.description}</div>

            <div className="props-toggles">
              <label className="props-check">
                <input type="checkbox" checked={crtEnabled} onChange={onToggleCrt} />
                <span>Enable CRT Scanlines &amp; Vignette</span>
              </label>
              <label className="props-check">
                <input type="checkbox" checked={pixelCursors} onChange={onTogglePixelCursors} />
                <span>Use Classic Retro Pixel Cursors</span>
              </label>
            </div>
          </div>
        )}

        {tab === 'background' && (
          <div className="props-section">
            <div className="props-label">Classic OS Wallpapers:</div>
            <div className="scheme-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
              {WALLPAPERS.map((wp) => (
                <button
                  key={wp.id}
                  type="button"
                  className={`scheme-card ${wallpaper === wp.id ? 'is-active' : ''}`}
                  style={{ padding: '4px' }}
                  onClick={() => {
                    playClick();
                    onChangeWallpaper(wp.id);
                  }}
                >
                  <div className={`scheme-swatch-bar wallpaper-${wp.id}`} style={{ height: '30px' }} />
                  <div className="scheme-card-name" style={{ fontSize: '10px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {wp.name}
                  </div>
                </button>
              ))}
            </div>
            <div className="props-note">{activeWallpaper.description}</div>
          </div>
        )}

        {tab === 'screensaver' && (
          <div className="props-section">
            <div className="props-label">Screen Saver Module:</div>
            <div style={{ display: 'flex', gap: '6px', marginBottom: '10px', flexWrap: 'wrap' }}>
              {[
                { id: 'starfield', label: '3D Warp Starfield' },
                { id: 'bouncing', label: 'Bouncing Y2K Logo' },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  className={`win-btn ${screensaverMode === m.id ? 'is-active' : ''}`}
                  onClick={() => {
                    playClick();
                    onChangeScreensaverMode(m.id);
                  }}
                >
                  {m.label}
                </button>
              ))}
              <button
                type="button"
                className="win-btn win-btn-primary"
                style={{ marginLeft: 'auto' }}
                onClick={() => {
                  playClick();
                  onPreviewScreensaver();
                }}
              >
                Preview Now
              </button>
            </div>

            <div className="props-label">Auto-launch after idle:</div>
            <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
              {[
                { val: 0, label: 'Manual Only' },
                { val: 1, label: '1 min' },
                { val: 3, label: '3 min' },
                { val: 5, label: '5 min' },
              ].map((opt) => (
                <button
                  key={opt.val}
                  type="button"
                  className={`win-btn ${screensaverMinutes === opt.val ? 'is-active' : ''}`}
                  style={{ minHeight: '22px', fontSize: '11px' }}
                  onClick={() => {
                    playClick();
                    onChangeScreensaverMinutes(opt.val);
                  }}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <div className="props-note" style={{ marginTop: '8px' }}>
              Move your mouse or press any key to wake from the screensaver.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
