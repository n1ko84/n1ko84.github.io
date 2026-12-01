import React, { useRef } from 'react';

export default function WindowFrame({
  id,
  title,
  icon,
  x,
  y,
  width,
  height,
  minWidth = 300,
  minHeight = 220,
  zIndex,
  isActive,
  isMaximized,
  menuItems,
  statusLeft,
  statusRight,
  onFocus,
  onClose,
  onMinimize,
  onToggleMaximize,
  onMove,
  onResize,
  children,
}) {
  const dragRef = useRef(null);
  const resizeRef = useRef(null);

  const handleTitlePointerDown = (e) => {
    if (e.target.closest('button')) return;
    onFocus(id);
    if (isMaximized) return;

    const startX = e.clientX;
    const startY = e.clientY;
    const origX = x;
    const origY = y;

    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = { startX, startY, origX, origY };
  };

  const handleTitlePointerMove = (e) => {
    if (!dragRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    const maxW = window.innerWidth;
    const maxH = window.innerHeight - 36;

    const nextX = Math.max(-width + 110, Math.min(maxW - 110, dragRef.current.origX + dx));
    const nextY = Math.max(0, Math.min(maxH - 36, dragRef.current.origY + dy));
    onMove(id, nextX, nextY);
  };

  const handleTitlePointerUp = (e) => {
    if (!dragRef.current) return;
    dragRef.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleResizePointerDown = (e) => {
    e.stopPropagation();
    onFocus(id);
    if (isMaximized) return;

    e.currentTarget.setPointerCapture(e.pointerId);
    resizeRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origW: width,
      origH: height,
    };
  };

  const handleResizePointerMove = (e) => {
    if (!resizeRef.current) return;
    const dx = e.clientX - resizeRef.current.startX;
    const dy = e.clientY - resizeRef.current.startY;
    const nextW = Math.max(minWidth, Math.min(window.innerWidth - 12, resizeRef.current.origW + dx));
    const nextH = Math.max(minHeight, Math.min(window.innerHeight - 48, resizeRef.current.origH + dy));
    onResize(id, nextW, nextH);
  };

  const handleResizePointerUp = (e) => {
    if (!resizeRef.current) return;
    resizeRef.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <section
      className={`os-window ${isActive ? 'is-active' : ''} ${isMaximized ? 'is-maximized' : ''}`}
      style={{
        left: `${x}px`,
        top: `${y}px`,
        width: `${width}px`,
        height: `${height}px`,
        zIndex,
      }}
      onPointerDown={() => onFocus(id)}
      aria-label={title}
    >
      <header
        className="window-titlebar"
        onPointerDown={handleTitlePointerDown}
        onPointerMove={handleTitlePointerMove}
        onPointerUp={handleTitlePointerUp}
        onDoubleClick={() => onToggleMaximize(id)}
      >
        <div className="window-title-left">
          {icon}
          <span className="window-title-text">{title}</span>
        </div>
        <div className="window-controls">
          <button
            type="button"
            className="win-ctrl-btn"
            title="Minimize"
            aria-label="Minimize"
            onClick={(e) => {
              e.stopPropagation();
              onMinimize(id);
            }}
          >
            <svg width="10" height="10" viewBox="0 0 10 10" shapeRendering="crispEdges">
              <rect x="2" y="7" width="6" height="2" fill="#000" />
            </svg>
          </button>
          <button
            type="button"
            className="win-ctrl-btn"
            title={isMaximized ? 'Restore' : 'Maximize'}
            aria-label={isMaximized ? 'Restore' : 'Maximize'}
            onClick={(e) => {
              e.stopPropagation();
              onToggleMaximize(id);
            }}
          >
            {isMaximized ? (
              <svg width="10" height="10" viewBox="0 0 10 10" shapeRendering="crispEdges">
                <rect x="3" y="1" width="6" height="6" fill="none" stroke="#000" strokeWidth="1" />
                <rect x="1" y="3" width="6" height="6" fill="#c0c0c0" stroke="#000" strokeWidth="1" />
                <rect x="1" y="3" width="6" height="2" fill="#000" />
              </svg>
            ) : (
              <svg width="10" height="10" viewBox="0 0 10 10" shapeRendering="crispEdges">
                <rect x="1" y="1" width="8" height="8" fill="none" stroke="#000" strokeWidth="1" />
                <rect x="1" y="1" width="8" height="2" fill="#000" />
              </svg>
            )}
          </button>
          <button
            type="button"
            className="win-ctrl-btn"
            title="Close"
            aria-label="Close"
            onClick={(e) => {
              e.stopPropagation();
              onClose(id);
            }}
          >
            <svg width="10" height="10" viewBox="0 0 10 10" shapeRendering="crispEdges">
              <line x1="2" y1="2" x2="8" y2="8" stroke="#000" strokeWidth="1.6" />
              <line x1="8" y1="2" x2="2" y2="8" stroke="#000" strokeWidth="1.6" />
            </svg>
          </button>
        </div>
      </header>

      {menuItems && menuItems.length > 0 && (
        <div className="window-menubar">
          {menuItems.map((item) => (
            <span key={item} className="window-menu-item">
              {item}
            </span>
          ))}
        </div>
      )}

      <div className="window-body">{children}</div>

      {(statusLeft || statusRight) && (
        <footer className="window-statusbar bevel-in-soft">
          <span>{statusLeft || ''}</span>
          <span>{statusRight || ''}</span>
        </footer>
      )}

      {!isMaximized && (
        <div
          className="window-resize-handle"
          onPointerDown={handleResizePointerDown}
          onPointerMove={handleResizePointerMove}
          onPointerUp={handleResizePointerUp}
          title="Drag to resize"
        />
      )}
    </section>
  );
}
