import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/portfolioData';
import { playClick } from '../utils/soundFx';

function ProceduralArtwork({ variant, width = 420, height = 270 }) {
  if (variant === 'chrome-poster') {
    return (
      <svg viewBox="0 0 420 270" width={width} height={height}>
        <defs>
          <linearGradient id="gChromeBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#090d24" />
            <stop offset="50%" stopColor="#1b2a6b" />
            <stop offset="100%" stopColor="#4c1d95" />
          </linearGradient>
          <linearGradient id="gMetal" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="35%" stopColor="#8ce6ff" />
            <stop offset="50%" stopColor="#1e293b" />
            <stop offset="72%" stopColor="#e2e8f0" />
            <stop offset="100%" stopColor="#f472b6" />
          </linearGradient>
        </defs>
        <rect width="420" height="270" fill="url(#gChromeBg)" />
        <g stroke="rgba(127,255,232,0.16)" strokeWidth="1">
          {Array.from({ length: 14 }).map((_, i) => (
            <line key={`v${i}`} x1={i * 32} y1="0" x2={i * 32} y2="270" />
          ))}
          {Array.from({ length: 9 }).map((_, i) => (
            <line key={`h${i}`} x1="0" y1={i * 32} x2="420" y2={i * 32} />
          ))}
        </g>
        <ellipse cx="210" cy="136" rx="140" ry="42" fill="none" stroke="url(#gMetal)" strokeWidth="12" transform="rotate(-16 210 136)" />
        <ellipse cx="210" cy="136" rx="94" ry="26" fill="none" stroke="#7fffe8" strokeWidth="2.5" transform="rotate(24 210 136)" />
        <circle cx="210" cy="136" r="46" fill="url(#gMetal)" stroke="#ffffff" strokeWidth="1.5" />
        <text x="20" y="34" fill="#7fffe8" fontFamily="monospace" fontSize="13" fontWeight="bold">
          SYS // MILLENNIUM CHROME 01
        </text>
        <text x="20" y="250" fill="#cbd5e1" fontFamily="monospace" fontSize="11">
          Y2K VISUAL STUDY • 2000-2026 • VECTOR/3D
        </text>
        <text x="336" y="34" fill="#ff99e6" fontFamily="monospace" fontSize="12">
          ★ ★ ★
        </text>
      </svg>
    );
  }

  if (variant === 'crt-room') {
    return (
      <svg viewBox="0 0 420 270" width={width} height={height}>
        <defs>
          <radialGradient id="crtGlow" cx="50%" cy="46%" r="55%">
            <stop offset="0%" stopColor="#00e5ff" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#0b1020" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="420" height="270" fill="#0d111d" />
        <rect width="420" height="270" fill="url(#crtGlow)" />
        <rect x="0" y="205" width="420" height="65" fill="#2b211a" />
        <rect x="115" y="54" width="190" height="140" rx="8" fill="#d8d1c2" stroke="#111" strokeWidth="3" />
        <rect x="132" y="70" width="156" height="106" rx="4" fill="#06211c" stroke="#444" strokeWidth="3" />
        <text x="148" y="108" fill="#39ff74" fontFamily="monospace" fontSize="15" fontWeight="bold">
          C:\STUDIO&gt;
        </text>
        <text x="148" y="132" fill="#7fffe8" fontFamily="monospace" fontSize="12">
          RENDERING... 98%
        </text>
        <rect x="148" y="144" width="108" height="10" fill="#0e4a3d" />
        <rect x="148" y="144" width="88" height="10" fill="#39ff74" />
        <circle cx="286" cy="184" r="3.5" fill="#39ff74" />
        <rect x="165" y="194" width="90" height="14" fill="#a8a090" stroke="#111" strokeWidth="2" />
        <polygon points="105,222 315,222 332,248 88,248" fill="#d8d1c2" stroke="#111" strokeWidth="2" />
      </svg>
    );
  }

  if (variant === 'swiss-zine') {
    return (
      <svg viewBox="0 0 420 270" width={width} height={height}>
        <rect width="420" height="270" fill="#f7f3e8" />
        <rect x="0" y="0" width="142" height="270" fill="#e63946" />
        <text x="20" y="112" fill="#fff" fontFamily="sans-serif" fontWeight="900" fontSize="82">04</text>
        <text x="22" y="148" fill="#ffd166" fontFamily="monospace" fontWeight="bold" fontSize="14">ISSUE // 2026</text>
        <text x="165" y="70" fill="#111" fontFamily="sans-serif" fontWeight="900" fontSize="34">HYPERLINK</text>
        <text x="165" y="96" fill="#008080" fontFamily="monospace" fontWeight="bold" fontSize="14">
          INDEPENDENT WEB &amp; 3D ZINE
        </text>
        <rect x="165" y="116" width="225" height="8" fill="#111" />
        <rect x="165" y="136" width="160" height="8" fill="#111" />
        <circle cx="342" cy="198" r="44" fill="#1d3557" />
        <circle cx="342" cy="198" r="24" fill="#a8dadc" />
        <text x="165" y="218" fill="#444" fontFamily="monospace" fontSize="11">GRID SYSTEM: 12-COL SWISS</text>
        <text x="165" y="236" fill="#444" fontFamily="monospace" fontSize="11">PRINTED IN CYBERSPACE</text>
      </svg>
    );
  }

  if (variant === 'sky-isle') {
    return (
      <svg viewBox="0 0 420 270" width={width} height={height}>
        <defs>
          <linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#162049" />
            <stop offset="55%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#99f6e4" />
          </linearGradient>
        </defs>
        <rect width="420" height="270" fill="url(#skyG)" />
        <circle cx="330" cy="64" r="30" fill="#fef08a" opacity="0.92" />
        <polygon points="122,162 298,162 210,236" fill="#475569" />
        <polygon points="210,162 298,162 210,236" fill="#334155" />
        <polygon points="128,152 292,152 298,164 122,164" fill="#10b981" />
        <polygon points="210,56 244,126 210,154 176,126" fill="#67e8f9" />
        <polygon points="210,56 244,126 210,154" fill="#06b6d4" />
        <polygon points="154,112 170,142 154,152 140,142" fill="#f472b6" />
        <polygon points="268,108 282,140 268,152 254,140" fill="#a78bfa" />
      </svg>
    );
  }

  if (variant === 'icon-sheet') {
    const palette = ['#008080', '#ffbe0b', '#3a86ff', '#ff2e63', '#8338ec', '#06d6a0', '#fb5607', '#000080'];
    return (
      <svg viewBox="0 0 420 270" width={width} height={height} shapeRendering="crispEdges">
        <rect width="420" height="270" fill="#c0c0c0" />
        <rect x="14" y="14" width="392" height="242" fill="#e5e5e5" stroke="#000" strokeWidth="2" />
        <rect x="16" y="16" width="388" height="24" fill="#000080" />
        <text x="26" y="33" fill="#fff" fontFamily="monospace" fontSize="12" fontWeight="bold">
          OS2000_ICON_SHEET.ICO — 32×32 BITMAP GRID
        </text>
        {palette.map((color, idx) => {
          const col = idx % 4;
          const row = Math.floor(idx / 4);
          const x = 44 + col * 92;
          const y = 66 + row * 94;
          return (
            <g key={color}>
              <rect x={x} y={y} width="58" height="58" fill="#fff" stroke="#000" strokeWidth="2" />
              <rect x={x + 10} y={y + 10} width="38" height="38" fill={color} stroke="#000" strokeWidth="2" />
              <rect x={x + 16} y={y + 16} width="12" height="12" fill="#fff" opacity="0.6" />
            </g>
          );
        })}
      </svg>
    );
  }

  // horizon-mesh
  return (
    <svg viewBox="0 0 420 270" width={width} height={height}>
      <rect width="420" height="270" fill="#07051a" />
      <circle cx="210" cy="112" r="56" fill="#ff2e63" />
      <rect x="0" y="116" width="420" height="154" fill="#090624" />
      {[124, 136, 152, 174, 202, 236].map((y) => (
        <line key={y} x1="0" y1={y} x2="420" y2={y} stroke="#00e5ff" strokeWidth="1.5" opacity="0.8" />
      ))}
      {[-160, -100, -45, 0, 45, 100, 160].map((offset) => (
        <line key={offset} x1={210 + offset * 0.35} y1="116" x2={210 + offset * 2.2} y2="270" stroke="#f72585" strokeWidth="1.5" />
      ))}
    </svg>
  );
}

export default function GalleryApp() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [zoomFull, setZoomFull] = useState(false);

  const item = GALLERY_ITEMS[selectedIdx] || GALLERY_ITEMS[0];

  const handleStep = (delta) => {
    playClick();
    setSelectedIdx((prev) => (prev + delta + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
  };

  return (
    <div className="gallery-layout">
      <div className="studio-toolbar" style={{ justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
          <button type="button" className="win-btn" style={{ minHeight: '22px' }} onClick={() => handleStep(-1)}>
            ◀ Prev
          </button>
          <button type="button" className="win-btn" style={{ minHeight: '22px' }} onClick={() => handleStep(1)}>
            Next ▶
          </button>
          <button
            type="button"
            className={`win-btn ${zoomFull ? 'is-active' : ''}`}
            style={{ minHeight: '22px' }}
            onClick={() => {
              playClick();
              setZoomFull((z) => !z);
            }}
          >
            {zoomFull ? 'Zoom: 125%' : 'Zoom: Fit'}
          </button>
        </div>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', fontWeight: 700 }}>
          {selectedIdx + 1} / {GALLERY_ITEMS.length} — {item.title}
        </span>
      </div>

      <div className="gallery-stage bevel-in">
        <div
          className="gallery-frame"
          style={{
            transform: zoomFull ? 'scale(1.18)' : 'scale(1)',
            transition: 'transform 0.2s ease',
          }}
        >
          {item.image ? (
            <img src={item.image} alt={item.title} style={{ display: 'block', maxWidth: '100%', maxHeight: '300px' }} />
          ) : (
            <ProceduralArtwork variant={item.variant} width={440} height={276} />
          )}
        </div>
      </div>

      <div className="gallery-meta">
        <div>
          <strong>{item.title}</strong> ({item.year}) — {item.notes}
        </div>
        <div style={{ display: 'flex', gap: '5px', flexShrink: 0 }}>
          <span className="retro-chip">{item.medium}</span>
          <span className="retro-chip">{item.dimensions}</span>
        </div>
      </div>

      <div className="gallery-strip">
        {GALLERY_ITEMS.map((entry, idx) => (
          <button
            key={entry.id}
            type="button"
            className={`gallery-thumb-btn ${idx === selectedIdx ? 'is-active' : ''}`}
            onClick={() => {
              playClick();
              setSelectedIdx(idx);
            }}
          >
            <div style={{ width: '76px', height: '48px', overflow: 'hidden', border: '1px solid #000' }}>
              {entry.image ? (
                <img src={entry.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <ProceduralArtwork variant={entry.variant} width={76} height={48} />
              )}
            </div>
            <span className="gallery-thumb-label">{entry.title}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
