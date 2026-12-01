import React from 'react';

// Crisp 32x32 pixel-aligned Y2K / Win98 SVG icons

export function TerminalIcon({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" shapeRendering="crispEdges">
      <rect x="2" y="4" width="28" height="24" fill="#c0c0c0" stroke="#000" strokeWidth="2" />
      <rect x="4" y="6" width="24" height="4" fill="#000080" />
      <rect x="24" y="7" width="2" height="2" fill="#fff" />
      <rect x="4" y="11" width="24" height="15" fill="#0a120c" />
      <rect x="6" y="14" width="2" height="2" fill="#33ff66" />
      <rect x="8" y="16" width="2" height="2" fill="#33ff66" />
      <rect x="6" y="18" width="2" height="2" fill="#33ff66" />
      <rect x="12" y="18" width="6" height="2" fill="#33ff66" />
      <rect x="6" y="22" width="10" height="2" fill="#1d8f3b" />
    </svg>
  );
}

export function Cube3DIcon({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" shapeRendering="crispEdges">
      <polygon points="16,3 28,9 16,15 4,9" fill="#5ce1e6" stroke="#000" strokeWidth="1.5" />
      <polygon points="4,9 16,15 16,29 4,23" fill="#2b59c3" stroke="#000" strokeWidth="1.5" />
      <polygon points="28,9 16,15 16,29 28,23" fill="#8b3dff" stroke="#000" strokeWidth="1.5" />
      <line x1="16" y1="3" x2="16" y2="15" stroke="#ffffff" strokeWidth="1" opacity="0.7" />
      <rect x="14" y="13" width="4" height="4" fill="#fff" />
    </svg>
  );
}

export function FolderIcon({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" shapeRendering="crispEdges">
      <path d="M3 8 H13 L15 11 H29 V26 H3 Z" fill="#f2c94c" stroke="#000" strokeWidth="2" />
      <rect x="4" y="12" width="24" height="13" fill="#f7d768" />
      <rect x="4" y="12" width="24" height="2" fill="#fff3b0" />
      <rect x="4" y="23" width="24" height="2" fill="#c99700" />
    </svg>
  );
}

export function GalleryIcon({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" shapeRendering="crispEdges">
      <rect x="3" y="5" width="26" height="22" fill="#dfdfdf" stroke="#000" strokeWidth="2" />
      <rect x="6" y="8" width="20" height="16" fill="#3a86ff" />
      <rect x="6" y="16" width="20" height="8" fill="#8338ec" />
      <rect x="20" y="10" width="4" height="4" fill="#ffbe0b" />
      <polygon points="6,24 13,14 20,24" fill="#06d6a0" />
      <polygon points="14,24 20,16 26,24" fill="#118ab2" />
    </svg>
  );
}

export function NotepadIcon({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" shapeRendering="crispEdges">
      <rect x="5" y="3" width="22" height="26" fill="#ffffff" stroke="#000" strokeWidth="2" />
      <rect x="6" y="4" width="20" height="5" fill="#1084d0" />
      <rect x="9" y="2" width="2" height="4" fill="#333" />
      <rect x="15" y="2" width="2" height="4" fill="#333" />
      <rect x="21" y="2" width="2" height="4" fill="#333" />
      <rect x="8" y="12" width="16" height="2" fill="#444" />
      <rect x="8" y="16" width="14" height="2" fill="#444" />
      <rect x="8" y="20" width="16" height="2" fill="#444" />
      <rect x="8" y="24" width="10" height="2" fill="#888" />
    </svg>
  );
}

export function PaintIcon({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" shapeRendering="crispEdges">
      <rect x="4" y="6" width="22" height="20" rx="4" fill="#f5e6c8" stroke="#000" strokeWidth="2" />
      <rect x="8" y="10" width="4" height="4" fill="#ff2e63" />
      <rect x="14" y="9" width="4" height="4" fill="#ffbe0b" />
      <rect x="20" y="11" width="4" height="4" fill="#08d9d6" />
      <rect x="8" y="16" width="4" height="4" fill="#3a86ff" />
      <rect x="18" y="18" width="5" height="5" fill="#008080" stroke="#000" strokeWidth="1" />
      <line x1="22" y1="4" x2="29" y2="14" stroke="#8d5524" strokeWidth="3" />
      <rect x="20" y="2" width="4" height="4" fill="#ff2e63" />
    </svg>
  );
}

export function SynthIcon({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" shapeRendering="crispEdges">
      <rect x="3" y="6" width="26" height="20" fill="#2c303a" stroke="#000" strokeWidth="2" />
      <rect x="6" y="9" width="20" height="7" fill="#091f14" />
      <rect x="8" y="13" width="2" height="2" fill="#00ff88" />
      <rect x="11" y="11" width="2" height="4" fill="#00ff88" />
      <rect x="14" y="10" width="2" height="5" fill="#ffff00" />
      <rect x="17" y="12" width="2" height="3" fill="#00ff88" />
      <rect x="20" y="10" width="2" height="5" fill="#ff4d6d" />
      <rect x="6" y="19" width="5" height="4" fill="#c0c0c0" />
      <rect x="13" y="19" width="5" height="4" fill="#c0c0c0" />
      <rect x="20" y="19" width="6" height="4" fill="#ffbe0b" />
    </svg>
  );
}

export function ComputerIcon({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" shapeRendering="crispEdges">
      <rect x="4" y="3" width="24" height="19" fill="#d4d0c8" stroke="#000" strokeWidth="2" />
      <rect x="7" y="6" width="18" height="12" fill="#008080" stroke="#404040" strokeWidth="1" />
      <rect x="9" y="8" width="6" height="2" fill="#9bf6ff" />
      <rect x="9" y="11" width="10" height="2" fill="#ffffff" />
      <rect x="21" y="19" width="3" height="2" fill="#00ff66" />
      <rect x="11" y="22" width="10" height="3" fill="#a0a0a0" stroke="#000" strokeWidth="1" />
      <rect x="6" y="25" width="20" height="4" fill="#d4d0c8" stroke="#000" strokeWidth="2" />
    </svg>
  );
}

export function StartLogoIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges">
      <rect x="1" y="2" width="6" height="5" fill="#ff3b30" />
      <rect x="8" y="1" width="7" height="6" fill="#34c759" />
      <rect x="1" y="8" width="6" height="6" fill="#007aff" />
      <rect x="8" y="8" width="7" height="7" fill="#ffcc00" />
    </svg>
  );
}

export function DisplayIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges">
      <rect x="1" y="2" width="14" height="10" fill="#c0c0c0" stroke="#000" strokeWidth="1" />
      <rect x="3" y="4" width="3" height="6" fill="#00e5ff" />
      <rect x="6" y="4" width="4" height="6" fill="#ff4d6d" />
      <rect x="10" y="4" width="3" height="6" fill="#ffbe0b" />
      <rect x="5" y="12" width="6" height="2" fill="#666" />
      <rect x="3" y="14" width="10" height="1" fill="#000" />
    </svg>
  );
}

export function SpeakerIcon({ muted = false, size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges">
      <rect x="2" y="6" width="3" height="4" fill="#222" />
      <polygon points="5,6 9,3 9,13 5,10" fill="#444" stroke="#000" strokeWidth="1" />
      {muted ? (
        <>
          <line x1="11" y1="5" x2="15" y2="11" stroke="#c1121f" strokeWidth="2" />
          <line x1="15" y1="5" x2="11" y2="11" stroke="#c1121f" strokeWidth="2" />
        </>
      ) : (
        <>
          <rect x="11" y="6" width="1" height="4" fill="#008080" />
          <rect x="13" y="4" width="1" height="8" fill="#008080" />
        </>
      )}
    </svg>
  );
}
