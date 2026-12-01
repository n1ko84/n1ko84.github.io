import React, { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { PROFILE, WALLPAPERS } from './data/portfolioData';
import BootScreen from './components/BootScreen';
import WindowFrame from './components/WindowFrame';
import Taskbar from './components/Taskbar';
import ContextMenu from './components/ContextMenu';
import ScreensaverOverlay from './components/ScreensaverOverlay';
import {
  Cube3DIcon,
  DisplayIcon,
  FolderIcon,
  GalleryIcon,
  NotepadIcon,
  PaintIcon,
  SynthIcon,
  TerminalIcon,
} from './components/PixelIcons';
import AboutApp from './apps/AboutApp';
import TerminalApp from './apps/TerminalApp';
import ProjectsApp from './apps/ProjectsApp';
import GalleryApp from './apps/GalleryApp';
import PaintApp from './apps/PaintApp';
import WinSynthApp from './apps/WinSynthApp';
import DisplayPropertiesApp from './apps/DisplayPropertiesApp';
import {
  playClick,
  playStartupChime,
  playWindowClose,
  playWindowOpen,
  setSoundMuted,
} from './utils/soundFx';

const Studio3DApp = lazy(() => import('./apps/Studio3DApp'));

const DESKTOP_SHORTCUT_IDS = ['about', 'terminal', 'studio3d', 'projects', 'gallery', 'paint', 'synth'];

function buildDefaultIconPositions() {
  const vh = typeof window !== 'undefined' ? window.innerHeight : 800;
  const usableH = Math.max(320, vh - 70);
  const cellH = 82;
  const maxRows = Math.max(4, Math.floor(usableH / cellH));
  const positions = {};

  DESKTOP_SHORTCUT_IDS.forEach((id, idx) => {
    const col = Math.floor(idx / maxRows);
    const row = idx % maxRows;
    positions[id] = {
      x: 14 + col * 104,
      y: 14 + row * cellH,
    };
  });
  return positions;
}

function resolveDeepLinkApp() {
  if (typeof window === 'undefined') return null;
  const hash = window.location.hash.replace('#', '').toLowerCase();
  const hashMap = {
    '3d': 'studio3d',
    studio3d: 'studio3d',
    projects: 'projects',
    gallery: 'gallery',
    paint: 'paint',
    synth: 'synth',
    terminal: 'terminal',
    about: 'about',
    display: 'display',
  };
  return hashMap[hash] || null;
}

function buildInitialWindows() {
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 800;
  const isCompact = vw < 960;
  const deepApp = resolveDeepLinkApp();

  const base = {
    about: {
      isOpen: true,
      isMinimized: false,
      isMaximized: false,
      x: isCompact ? 18 : 124,
      y: 20,
      width: Math.min(485, vw - 40),
      height: Math.min(585, vh - 76),
      zIndex: 11,
    },
    terminal: {
      isOpen: !isCompact,
      isMinimized: false,
      isMaximized: false,
      x: Math.max(128, Math.min(626, vw - 520)),
      y: 38,
      width: Math.min(505, vw - 60),
      height: Math.min(365, vh - 120),
      zIndex: 12,
    },
    studio3d: {
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      x: Math.max(124, Math.round((vw - 660) / 2)),
      y: 28,
      width: Math.min(660, vw - 50),
      height: Math.min(500, vh - 86),
      zIndex: 10,
    },
    projects: {
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      x: Math.max(124, Math.round((vw - 680) / 2) + 24),
      y: 44,
      width: Math.min(680, vw - 50),
      height: Math.min(490, vh - 95),
      zIndex: 10,
    },
    gallery: {
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      x: Math.max(124, Math.round((vw - 600) / 2) - 18),
      y: 38,
      width: Math.min(600, vw - 50),
      height: Math.min(500, vh - 95),
      zIndex: 10,
    },
    paint: {
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      x: Math.max(124, Math.round((vw - 596) / 2) + 20),
      y: 36,
      width: Math.min(596, vw - 40),
      height: Math.min(474, vh - 80),
      zIndex: 10,
    },
    synth: {
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      x: Math.max(128, vw - 390),
      y: Math.max(40, vh - 300),
      width: 340,
      height: 215,
      zIndex: 10,
    },
    display: {
      isOpen: false,
      isMinimized: false,
      isMaximized: false,
      x: Math.max(128, Math.round((vw - 448) / 2)),
      y: 38,
      width: Math.min(448, vw - 40),
      height: Math.min(542, vh - 80),
      zIndex: 10,
    },
  };

  if (deepApp && base[deepApp]) {
    base[deepApp].isOpen = true;
    base[deepApp].zIndex = 16;
  }

  return base;
}

export default function App() {
  const [booting, setBooting] = useState(true);
  const [windows, setWindows] = useState(() => buildInitialWindows());
  const [activeWindowId, setActiveWindowId] = useState(() => resolveDeepLinkApp() || 'terminal');

  // Desktop icons: draggable positions + multi-select + rubber-band marquee
  const [iconPositions, setIconPositions] = useState(() => buildDefaultIconPositions());
  const [selectedIcons, setSelectedIcons] = useState([]);
  const [draggingIconId, setDraggingIconId] = useState(null);
  const [marquee, setMarquee] = useState(null); // { x, y, w, h }

  // Menus & Display settings
  const [startOpen, setStartOpen] = useState(false);
  const [contextMenu, setContextMenu] = useState(null); // { x, y }
  const [wallpaper, setWallpaper] = useState('blissXp');
  const [colorScheme, setColorScheme] = useState('classic98');
  const [crtEnabled, setCrtEnabled] = useState(false);
  const [pixelCursors, setPixelCursors] = useState(true);
  const [muted, setMuted] = useState(false);
  const [showWidget, setShowWidget] = useState(true);
  const [studioModelId, setStudioModelId] = useState('chrome-knot');

  // Retro Screensaver
  const [screensaverMode, setScreensaverMode] = useState('starfield'); // starfield | bouncing
  const [screensaverMinutes, setScreensaverMinutes] = useState(3);
  const [screensaverActive, setScreensaverActive] = useState(false);

  const zCounterRef = useRef(20);
  const iconDragRef = useRef(null);
  const marqueeRef = useRef(null);
  const desktopAreaRef = useRef(null);

  const apps = useMemo(
    () => [
      {
        id: 'about',
        label: 'README.txt',
        windowTitle: `README.txt — Notepad (${PROFILE.name})`,
        icon: <NotepadIcon size={34} />,
        smallIcon: <NotepadIcon size={16} />,
        menuItems: ['File', 'Edit', 'Format', 'Help'],
        statusLeft: 'Personal Home • IT Student / Dev / Networking / 3D',
        statusRight: 'UTF-8',
        minWidth: 320,
        minHeight: 280,
      },
      {
        id: 'terminal',
        label: 'Terminal.exe',
        windowTitle: `C:\\WINDOWS\\Terminal.exe — ${PROFILE.handle}@home`,
        icon: <TerminalIcon size={34} />,
        smallIcon: <TerminalIcon size={16} />,
        statusLeft: 'Type "help", "scheme cyber", or "screensaver"',
        statusRight: 'SHELL READY',
        minWidth: 340,
        minHeight: 240,
      },
      {
        id: 'studio3d',
        label: '3D_Studio.exe',
        windowTitle: '3D_Studio.exe — Interactive WebGL Viewport',
        icon: <Cube3DIcon size={34} />,
        smallIcon: <Cube3DIcon size={16} />,
        menuItems: ['File', 'Scene', 'Viewport', 'Shaders'],
        statusLeft: 'Drop any .GLB model • Drag to orbit • Snap PNG',
        statusRight: '60 FPS',
        minWidth: 440,
        minHeight: 360,
      },
      {
        id: 'projects',
        label: 'Projects',
        windowTitle: 'Projects Explorer — C:\\Niko\\Projects',
        icon: <FolderIcon size={34} />,
        smallIcon: <FolderIcon size={16} />,
        menuItems: ['File', 'View', 'Go', 'Favorites'],
        statusLeft: 'Filter folders on the left or inspect 3D scenes',
        statusRight: 'Local Disk (C:)',
        minWidth: 420,
        minHeight: 330,
      },
      {
        id: 'gallery',
        label: 'Gallery.exe',
        windowTitle: 'Gallery.exe — Design & Art Viewer',
        icon: <GalleryIcon size={34} />,
        smallIcon: <GalleryIcon size={16} />,
        menuItems: ['File', 'Image', 'View'],
        statusLeft: 'Art, posters & 3D render plates',
        statusRight: '24-bit Color',
        minWidth: 400,
        minHeight: 360,
      },
      {
        id: 'paint',
        label: 'Paint',
        windowTitle: 'untitled - Paint',
        icon: <PaintIcon size={34} />,
        smallIcon: <PaintIcon size={16} />,
        minWidth: 440,
        minHeight: 390,
      },
      {
        id: 'synth',
        label: 'WinSynth',
        windowTitle: 'WinSynth 2000 — Chiptune Player',
        icon: <SynthIcon size={34} />,
        smallIcon: <SynthIcon size={16} />,
        minWidth: 310,
        minHeight: 205,
      },
      {
        id: 'display',
        label: 'Display Properties',
        windowTitle: 'Display Properties — Appearance & Screen Saver',
        icon: <DisplayIcon size={32} />,
        smallIcon: <DisplayIcon size={16} />,
        statusLeft: 'Right-click desktop anytime for quick settings',
        statusRight: '256+ Colors',
        minWidth: 380,
        minHeight: 450,
      },
    ],
    [],
  );

  // Idle timer for automatic screensaver
  useEffect(() => {
    if (booting || screensaverActive || screensaverMinutes <= 0) return;

    let timerId = null;
    const resetTimer = () => {
      if (timerId) clearTimeout(timerId);
      timerId = setTimeout(() => setScreensaverActive(true), screensaverMinutes * 60 * 1000);
    };

    resetTimer();
    const events = ['mousemove', 'keydown', 'pointerdown', 'wheel'];
    events.forEach((ev) => window.addEventListener(ev, resetTimer, { passive: true }));
    return () => {
      if (timerId) clearTimeout(timerId);
      events.forEach((ev) => window.removeEventListener(ev, resetTimer));
    };
  }, [booting, screensaverActive, screensaverMinutes]);

  const focusWindow = useCallback((id) => {
    zCounterRef.current += 1;
    const nextZ = zCounterRef.current;
    setActiveWindowId(id);
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], zIndex: nextZ, isMinimized: false },
    }));
  }, []);

  const openApp = useCallback((id) => {
    playWindowOpen();
    zCounterRef.current += 1;
    const nextZ = zCounterRef.current;
    setActiveWindowId(id);
    setWindows((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        isOpen: true,
        isMinimized: false,
        zIndex: nextZ,
      },
    }));
  }, []);

  const closeWindow = useCallback((id) => {
    playWindowClose();
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], isOpen: false, isMaximized: false },
    }));
    setActiveWindowId((curr) => (curr === id ? null : curr));
  }, []);

  const minimizeWindow = useCallback((id) => {
    playClick();
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], isMinimized: true },
    }));
    setActiveWindowId((curr) => (curr === id ? null : curr));
  }, []);

  const toggleMaximize = useCallback((id) => {
    playClick();
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], isMaximized: !prev[id].isMaximized },
    }));
  }, []);

  const moveWindow = useCallback((id, x, y) => {
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], x, y },
    }));
  }, []);

  const resizeWindow = useCallback((id, width, height) => {
    setWindows((prev) => ({
      ...prev,
      [id]: { ...prev[id], width, height },
    }));
  }, []);

  const handleTaskbarClick = useCallback(
    (id) => {
      playClick();
      const win = windows[id];
      if (!win) return;
      if (!win.isMinimized && activeWindowId === id) {
        minimizeWindow(id);
      } else {
        focusWindow(id);
      }
    },
    [windows, activeWindowId, minimizeWindow, focusWindow],
  );

  const handleInspect3D = useCallback(
    (modelId) => {
      setStudioModelId(modelId);
      openApp('studio3d');
    },
    [openApp],
  );

  const handleCycleWallpaper = useCallback(() => {
    setWallpaper((curr) => {
      const idx = WALLPAPERS.findIndex((w) => w.id === curr);
      return WALLPAPERS[(idx + 1) % WALLPAPERS.length].id;
    });
  }, []);

  const handleToggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      setSoundMuted(next);
      if (!next) playClick();
      return next;
    });
  }, []);

  const handleArrangeIcons = useCallback(() => {
    setIconPositions(buildDefaultIconPositions());
  }, []);

  const handleCascadeWindows = useCallback(() => {
    setWindows((prev) => {
      const next = { ...prev };
      const openIds = Object.keys(next).filter((id) => next[id].isOpen);
      let z = zCounterRef.current;
      openIds.forEach((id, i) => {
        z += 1;
        next[id] = {
          ...next[id],
          isMinimized: false,
          isMaximized: false,
          x: 126 + i * 32,
          y: 22 + i * 28,
          zIndex: z,
        };
      });
      zCounterRef.current = z;
      if (openIds.length > 0) setActiveWindowId(openIds[openIds.length - 1]);
      return next;
    });
  }, []);

  const handleResetDesktop = useCallback(() => {
    playWindowOpen();
    setWindows(buildInitialWindows());
    setIconPositions(buildDefaultIconPositions());
    setActiveWindowId('about');
    setShowWidget(true);
  }, []);

  const handleBootFinish = useCallback(() => {
    setBooting(false);
    playStartupChime();
  }, []);

  // Desktop Icon Drag Handlers
  const handleIconPointerDown = (e, appId) => {
    if (e.button !== 0) return;
    e.stopPropagation();
    setContextMenu(null);
    setStartOpen(false);
    setSelectedIcons([appId]);

    const pos = iconPositions[appId] || { x: 14, y: 14 };
    e.currentTarget.setPointerCapture(e.pointerId);
    iconDragRef.current = {
      appId,
      startX: e.clientX,
      startY: e.clientY,
      origX: pos.x,
      origY: pos.y,
      moved: false,
    };
  };

  const handleIconPointerMove = (e) => {
    const drag = iconDragRef.current;
    if (!drag) return;
    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    if (!drag.moved && Math.hypot(dx, dy) > 5) {
      drag.moved = true;
      setDraggingIconId(drag.appId);
    }
    if (!drag.moved) return;

    const maxX = Math.max(20, window.innerWidth - 104);
    const maxY = Math.max(20, window.innerHeight - 118);
    const nextX = Math.max(6, Math.min(maxX, drag.origX + dx));
    const nextY = Math.max(6, Math.min(maxY, drag.origY + dy));

    setIconPositions((prev) => ({
      ...prev,
      [drag.appId]: { x: nextX, y: nextY },
    }));
  };

  const handleIconPointerUp = (e, appId) => {
    const drag = iconDragRef.current;
    iconDragRef.current = null;
    setDraggingIconId(null);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    if (drag && !drag.moved) {
      playClick();
      if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) {
        openApp(appId);
      }
    }
  };

  // Rubber-Band Marquee Selection Handlers on Empty Desktop
  const handleDesktopPointerDown = (e) => {
    if (e.button !== 0) return;
    if (e.target.closest('.os-window') || e.target.closest('.desktop-icon') || e.target.closest('.indie-widget')) {
      return;
    }
    setSelectedIcons([]);
    setContextMenu(null);
    const rect = desktopAreaRef.current?.getBoundingClientRect();
    if (!rect) return;
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;
    marqueeRef.current = { sx, sy };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleDesktopPointerMove = (e) => {
    if (!marqueeRef.current) return;
    const rect = desktopAreaRef.current?.getBoundingClientRect();
    if (!rect) return;
    const cx = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
    const cy = Math.max(0, Math.min(rect.height, e.clientY - rect.top));
    const x = Math.min(marqueeRef.current.sx, cx);
    const y = Math.min(marqueeRef.current.sy, cy);
    const w = Math.abs(cx - marqueeRef.current.sx);
    const h = Math.abs(cy - marqueeRef.current.sy);

    if (w < 4 && h < 4) return;
    setMarquee({ x, y, w, h });

    // Intersect desktop icons (96x74 footprint)
    const hits = DESKTOP_SHORTCUT_IDS.filter((id) => {
      const p = iconPositions[id];
      if (!p) return false;
      return p.x < x + w && p.x + 96 > x && p.y < y + h && p.y + 74 > y;
    });
    setSelectedIcons(hits);
  };

  const handleDesktopPointerUp = (e) => {
    if (!marqueeRef.current) return;
    marqueeRef.current = null;
    setMarquee(null);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleDesktopContextMenu = (e) => {
    if (e.target.closest('.os-window')) return;
    e.preventDefault();
    playClick();
    setStartOpen(false);
    setContextMenu({ x: e.clientX, y: e.clientY });
  };

  const renderAppContent = (id) => {
    switch (id) {
      case 'about':
        return <AboutApp onOpenApp={openApp} />;
      case 'terminal':
        return (
          <TerminalApp
            onOpenApp={openApp}
            onChangeWallpaper={setWallpaper}
            onChangeColorScheme={setColorScheme}
            onLaunchScreensaver={() => setScreensaverActive(true)}
            onToggleCrt={() => setCrtEnabled((c) => !c)}
            crtEnabled={crtEnabled}
            wallpaper={wallpaper}
            colorScheme={colorScheme}
          />
        );
      case 'studio3d':
        return (
          <Suspense
            fallback={
              <div
                className="bevel-in"
                style={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: '#101626',
                  color: '#7fffe8',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '12px',
                }}
              >
                Initializing Three.js WebGL Viewport...
              </div>
            }
          >
            <Studio3DApp initialModelId={studioModelId} />
          </Suspense>
        );
      case 'projects':
        return <ProjectsApp onInspect3D={handleInspect3D} />;
      case 'gallery':
        return <GalleryApp />;
      case 'paint':
        return <PaintApp />;
      case 'synth':
        return <WinSynthApp />;
      case 'display':
        return (
          <DisplayPropertiesApp
            colorScheme={colorScheme}
            onChangeColorScheme={setColorScheme}
            wallpaper={wallpaper}
            onChangeWallpaper={setWallpaper}
            crtEnabled={crtEnabled}
            onToggleCrt={() => setCrtEnabled((c) => !c)}
            pixelCursors={pixelCursors}
            onTogglePixelCursors={() => setPixelCursors((p) => !p)}
            screensaverMode={screensaverMode}
            onChangeScreensaverMode={setScreensaverMode}
            screensaverMinutes={screensaverMinutes}
            onChangeScreensaverMinutes={setScreensaverMinutes}
            onPreviewScreensaver={() => setScreensaverActive(true)}
          />
        );
      default:
        return null;
    }
  };

  const shortcutApps = apps.filter((a) => DESKTOP_SHORTCUT_IDS.includes(a.id));

  return (
    <div
      className={`desktop-root wallpaper-${wallpaper} scheme-${colorScheme} ${pixelCursors ? 'pixel-cursors' : ''}`}
      onPointerDown={(e) => {
        if (!e.target.closest('.start-menu') && !e.target.closest('.start-btn')) {
          setStartOpen(false);
        }
        if (!e.target.closest('.context-menu')) {
          setContextMenu(null);
        }
      }}
    >
      {booting && <BootScreen onFinish={handleBootFinish} />}

      <main
        ref={desktopAreaRef}
        className="desktop-area"
        onPointerDown={handleDesktopPointerDown}
        onPointerMove={handleDesktopPointerMove}
        onPointerUp={handleDesktopPointerUp}
        onContextMenu={handleDesktopContextMenu}
      >
        {/* Draggable Desktop Icons */}
        <div className="desktop-icons" aria-label="Desktop Shortcuts">
          {shortcutApps.map((app) => {
            const pos = iconPositions[app.id] || { x: 14, y: 14 };
            const isSelected = selectedIcons.includes(app.id);
            return (
              <button
                key={app.id}
                type="button"
                className={`desktop-icon ${isSelected ? 'is-selected' : ''} ${draggingIconId === app.id ? 'is-dragging' : ''}`}
                style={{ left: `${pos.x}px`, top: `${pos.y}px` }}
                onPointerDown={(e) => handleIconPointerDown(e, app.id)}
                onPointerMove={handleIconPointerMove}
                onPointerUp={(e) => handleIconPointerUp(e, app.id)}
                onDoubleClick={() => openApp(app.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') openApp(app.id);
                }}
              >
                <span className="desktop-icon-art">{app.icon}</span>
                <span className="desktop-icon-label">{app.label}</span>
              </button>
            );
          })}
        </div>

        {/* Rubber-band Selection Marquee */}
        {marquee && (
          <div
            className="selection-marquee"
            style={{
              left: `${marquee.x}px`,
              top: `${marquee.y}px`,
              width: `${marquee.w}px`,
              height: `${marquee.h}px`,
            }}
          />
        )}

        {/* Cozy Indie Web / Neocities Desktop Widget */}
        {showWidget && (
          <aside className="indie-widget bevel-out" aria-label="Personal web status card">
            <div className="indie-widget-header">
              <span>
                <span className="online-dot" />
                {PROFILE.handle.toUpperCase()} // ONLINE
              </span>
              <button
                type="button"
                className="win-ctrl-btn"
                title="Hide widget"
                aria-label="Hide widget"
                onClick={() => {
                  playClick();
                  setShowWidget(false);
                }}
              >
                ×
              </button>
            </div>
            <p className="indie-status-text">{PROFILE.status}</p>
            <div className="badges-88x31">
              <span className="badge-mini b1">ARCH + HYPR</span>
              <span className="badge-mini b2">REACT + 3D</span>
              <span className="badge-mini b3">HOMELAB</span>
              <span className="badge-mini b4">DAR ES SALAAM</span>
            </div>
            <div className="hit-counter-row">
              <span>VISITORS:</span>
              <span className="hit-digits">{PROFILE.hitCounter}</span>
            </div>
          </aside>
        )}

        {/* Active OS Windows */}
        {apps.map((app) => {
          const win = windows[app.id];
          if (!win || !win.isOpen || win.isMinimized) return null;
          return (
            <WindowFrame
              key={app.id}
              id={app.id}
              title={app.windowTitle}
              icon={app.smallIcon}
              x={win.x}
              y={win.y}
              width={win.width}
              height={win.height}
              minWidth={app.minWidth}
              minHeight={app.minHeight}
              zIndex={win.zIndex}
              isActive={activeWindowId === app.id}
              isMaximized={win.isMaximized}
              menuItems={app.menuItems}
              statusLeft={app.statusLeft}
              statusRight={app.statusRight}
              onFocus={focusWindow}
              onClose={closeWindow}
              onMinimize={minimizeWindow}
              onToggleMaximize={toggleMaximize}
              onMove={moveWindow}
              onResize={resizeWindow}
            >
              {renderAppContent(app.id)}
            </WindowFrame>
          );
        })}
      </main>

      {contextMenu && (
        <ContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          crtEnabled={crtEnabled}
          onClose={() => setContextMenu(null)}
          onOpenApp={openApp}
          onArrangeIcons={handleArrangeIcons}
          onCascadeWindows={handleCascadeWindows}
          onResetDesktop={handleResetDesktop}
          onCycleWallpaper={handleCycleWallpaper}
          onToggleCrt={() => setCrtEnabled((c) => !c)}
          onLaunchScreensaver={() => setScreensaverActive(true)}
        />
      )}

      <Taskbar
        apps={apps}
        windows={windows}
        activeWindowId={activeWindowId}
        startOpen={startOpen}
        onToggleStart={setStartOpen}
        onOpenApp={openApp}
        onTaskbarClick={handleTaskbarClick}
        wallpaper={wallpaper}
        onChangeWallpaper={setWallpaper}
        colorScheme={colorScheme}
        onChangeColorScheme={setColorScheme}
        crtEnabled={crtEnabled}
        onToggleCrt={() => setCrtEnabled((c) => !c)}
        muted={muted}
        onToggleMute={handleToggleMute}
        onCascadeWindows={handleCascadeWindows}
        onLaunchScreensaver={() => setScreensaverActive(true)}
        onResetDesktop={handleResetDesktop}
        onReboot={() => setBooting(true)}
      />

      {screensaverActive && (
        <ScreensaverOverlay mode={screensaverMode} onDismiss={() => setScreensaverActive(false)} />
      )}

      {crtEnabled && <div className="crt-overlay" aria-hidden="true" />}
    </div>
  );
}
