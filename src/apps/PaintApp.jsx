import React, { useCallback, useEffect, useRef, useState } from 'react';
import { playClick } from '../utils/soundFx';

// Authentic 28-color Windows 95 / 98 MS Paint palette (2 rows x 14 columns)
const PALETTE_ROW_1 = [
  '#000000', '#808080', '#800000', '#808000', '#008000', '#008080', '#000080',
  '#800080', '#808040', '#004040', '#0080ff', '#004080', '#4000ff', '#804000',
];
const PALETTE_ROW_2 = [
  '#ffffff', '#c0c0c0', '#ff0000', '#ffff00', '#00ff00', '#00ffff', '#0000ff',
  '#ff00ff', '#ffff80', '#00ff80', '#80ffff', '#8080ff', '#ff0080', '#ff8040',
];

const CANVAS_W = 480;
const CANVAS_H = 310;

const TOOLS = [
  { id: 'freeSelect', name: 'Free-Form Select', hint: 'Selects a free-form part of the picture to clear.' },
  { id: 'select', name: 'Select', hint: 'Selects a rectangular part of the picture (press Delete to clear).' },
  { id: 'eraser', name: 'Eraser/Color Eraser', hint: 'Erases a portion of the picture using the background color.' },
  { id: 'bucket', name: 'Fill With Color', hint: 'Fills an area with the current drawing color.' },
  { id: 'picker', name: 'Pick Color', hint: 'Picks up a color from the picture for drawing.' },
  { id: 'magnifier', name: 'Magnifier', hint: 'Changes the magnification level.' },
  { id: 'pencil', name: 'Pencil', hint: 'Draws a free-form line one pixel wide.' },
  { id: 'brush', name: 'Brush', hint: 'Draws using a brush with the selected shape and size.' },
  { id: 'airbrush', name: 'Airbrush', hint: 'Draws using an airbrush of the selected size.' },
  { id: 'text', name: 'Text', hint: 'Click anywhere on the canvas to insert text.' },
  { id: 'line', name: 'Line', hint: 'Draws a straight line with the selected line width.' },
  { id: 'curve', name: 'Curve', hint: 'Draws a smooth curved stroke.' },
  { id: 'rect', name: 'Rectangle', hint: 'Draws a rectangle with the selected fill style.' },
  { id: 'polygon', name: 'Polygon', hint: 'Click to place points; double-click to close the polygon.' },
  { id: 'ellipse', name: 'Ellipse', hint: 'Draws an ellipse with the selected fill style.' },
  { id: 'roundRect', name: 'Rounded Rectangle', hint: 'Draws a rounded rectangle with the selected fill style.' },
];

function ToolPixelIcon({ id }) {
  switch (id) {
    case 'freeSelect':
      return (
        <svg width="16" height="16" viewBox="0 0 16 16" shapeRendering="crispEdges">
          <polygon
            points="8,1 10,6 15,6 11,9 12,14 8,11 4,14 5,9 1,6 6,6"
            fill="none"
            stroke="#000"
            strokeWidth="1"
            strokeDasharray="2 1"
          />
        </svg>
      );
    case 'select':
      return (
        <svg width="16" height="16" viewBox="0 0 16 16" shapeRendering="crispEdges">
          <rect x="2" y="3" width="12" height="10" fill="none" stroke="#000" strokeWidth="1" strokeDasharray="2 1" />
        </svg>
      );
    case 'eraser':
      return (
        <svg width="16" height="16" viewBox="0 0 16 16" shapeRendering="crispEdges">
          <polygon points="3,10 9,4 14,7 8,13" fill="#fff59d" stroke="#000" strokeWidth="1" />
          <polygon points="3,10 8,13 8,14 3,12" fill="#f48fb1" stroke="#000" strokeWidth="1" />
        </svg>
      );
    case 'bucket':
      return (
        <svg width="16" height="16" viewBox="0 0 16 16" shapeRendering="crispEdges">
          <polygon points="5,6 10,3 14,8 9,11" fill="#c0c0c0" stroke="#000" strokeWidth="1" />
          <polygon points="4,7 7,7 5,13 2,13" fill="#00bcd4" />
          <path d="M7 5 Q8 1 11 4" fill="none" stroke="#000" strokeWidth="1" />
        </svg>
      );
    case 'picker':
      return (
        <svg width="16" height="16" viewBox="0 0 16 16" shapeRendering="crispEdges">
          <line x1="3" y1="13" x2="10" y2="6" stroke="#000" strokeWidth="2.4" />
          <line x1="4" y1="12" x2="9" y2="7" stroke="#00e5ff" strokeWidth="1.2" />
          <rect x="10" y="2" width="4" height="4" fill="#333" stroke="#000" strokeWidth="1" />
        </svg>
      );
    case 'magnifier':
      return (
        <svg width="16" height="16" viewBox="0 0 16 16" shapeRendering="crispEdges">
          <circle cx="6.5" cy="6.5" r="4" fill="#e0f7fa" stroke="#000" strokeWidth="1.3" />
          <line x1="9.5" y1="9.5" x2="14" y2="14" stroke="#000080" strokeWidth="2.2" />
        </svg>
      );
    case 'pencil':
      return (
        <svg width="16" height="16" viewBox="0 0 16 16" shapeRendering="crispEdges">
          <line x1="4" y1="13" x2="12" y2="3" stroke="#000" strokeWidth="3.2" />
          <line x1="5" y1="12" x2="11" y2="4" stroke="#ffca28" strokeWidth="1.8" />
          <rect x="3" y="13" width="2" height="2" fill="#000" />
          <rect x="11" y="2" width="2" height="2" fill="#f06292" />
        </svg>
      );
    case 'brush':
      return (
        <svg width="16" height="16" viewBox="0 0 16 16" shapeRendering="crispEdges">
          <rect x="7" y="1" width="2" height="6" fill="#8d6e63" stroke="#000" strokeWidth="0.8" />
          <rect x="5" y="7" width="6" height="2" fill="#9e9e9e" stroke="#000" strokeWidth="0.8" />
          <polygon points="5,9 11,9 12,14 4,14" fill="#ffca28" stroke="#000" strokeWidth="0.9" />
        </svg>
      );
    case 'airbrush':
      return (
        <svg width="16" height="16" viewBox="0 0 16 16" shapeRendering="crispEdges">
          <rect x="7" y="6" width="5" height="7" fill="#1565c0" stroke="#000" strokeWidth="1" transform="rotate(-25 9 9)" />
          <rect x="2" y="4" width="1" height="1" fill="#000" />
          <rect x="4" y="3" width="1" height="1" fill="#000" />
          <rect x="3" y="6" width="1" height="1" fill="#000" />
          <rect x="5" y="5" width="1" height="1" fill="#000" />
          <rect x="1" y="7" width="1" height="1" fill="#000" />
        </svg>
      );
    case 'text':
      return (
        <svg width="16" height="16" viewBox="0 0 16 16">
          <text x="3" y="13" fontFamily="Georgia, serif" fontWeight="bold" fontSize="14" fill="#000">
            A
          </text>
        </svg>
      );
    case 'line':
      return (
        <svg width="16" height="16" viewBox="0 0 16 16" shapeRendering="crispEdges">
          <line x1="2" y1="3" x2="14" y2="13" stroke="#000" strokeWidth="1.5" />
        </svg>
      );
    case 'curve':
      return (
        <svg width="16" height="16" viewBox="0 0 16 16">
          <path d="M3 13 C3 4, 13 12, 13 3" fill="none" stroke="#000" strokeWidth="1.5" />
        </svg>
      );
    case 'rect':
      return (
        <svg width="16" height="16" viewBox="0 0 16 16" shapeRendering="crispEdges">
          <rect x="2" y="4" width="12" height="8" fill="none" stroke="#000" strokeWidth="1.3" />
        </svg>
      );
    case 'polygon':
      return (
        <svg width="16" height="16" viewBox="0 0 16 16" shapeRendering="crispEdges">
          <polygon points="3,4 11,4 8,9 13,12 3,12" fill="none" stroke="#000" strokeWidth="1.3" />
        </svg>
      );
    case 'ellipse':
      return (
        <svg width="16" height="16" viewBox="0 0 16 16">
          <ellipse cx="8" cy="8" rx="6" ry="4" fill="none" stroke="#000" strokeWidth="1.3" />
        </svg>
      );
    case 'roundRect':
    default:
      return (
        <svg width="16" height="16" viewBox="0 0 16 16">
          <rect x="2" y="4" width="12" height="8" rx="3" ry="3" fill="none" stroke="#000" strokeWidth="1.3" />
        </svg>
      );
  }
}

function hexToRgba(hex) {
  const clean = hex.replace('#', '');
  const n = parseInt(clean, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255, 255];
}

function rgbaToHex(r, g, b) {
  return (
    '#' +
    [r, g, b]
      .map((v) => v.toString(16).padStart(2, '0'))
      .join('')
  );
}

function floodFillCanvas(ctx, startX, startY, fillHex) {
  const w = ctx.canvas.width;
  const h = ctx.canvas.height;
  const sx = Math.floor(startX);
  const sy = Math.floor(startY);
  if (sx < 0 || sx >= w || sy < 0 || sy >= h) return;

  const imgData = ctx.getImageData(0, 0, w, h);
  const data = imgData.data;
  const baseIdx = (sy * w + sx) * 4;
  const targetR = data[baseIdx];
  const targetG = data[baseIdx + 1];
  const targetB = data[baseIdx + 2];
  const targetA = data[baseIdx + 3];

  const [fillR, fillG, fillB, fillA] = hexToRgba(fillHex);
  if (targetR === fillR && targetG === fillG && targetB === fillB && targetA === fillA) return;

  const stack = [[sx, sy]];
  const visited = new Uint8Array(w * h);

  while (stack.length > 0) {
    const [x, y] = stack.pop();
    if (x < 0 || x >= w || y < 0 || y >= h) continue;
    const pos = y * w + x;
    if (visited[pos]) continue;

    const idx = pos * 4;
    if (
      Math.abs(data[idx] - targetR) <= 12 &&
      Math.abs(data[idx + 1] - targetG) <= 12 &&
      Math.abs(data[idx + 2] - targetB) <= 12 &&
      Math.abs(data[idx + 3] - targetA) <= 12
    ) {
      visited[pos] = 1;
      data[idx] = fillR;
      data[idx + 1] = fillG;
      data[idx + 2] = fillB;
      data[idx + 3] = fillA;
      stack.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
    }
  }

  ctx.putImageData(imgData, 0, 0);
}

function drawRoundedRectPath(ctx, x, y, w, h, r) {
  const rx = w < 0 ? x + w : x;
  const ry = h < 0 ? y + h : y;
  const rw = Math.abs(w);
  const rh = Math.abs(h);
  const rad = Math.min(r, rw / 2, rh / 2);
  ctx.beginPath();
  ctx.moveTo(rx + rad, ry);
  ctx.lineTo(rx + rw - rad, ry);
  ctx.quadraticCurveTo(rx + rw, ry, rx + rw, ry + rad);
  ctx.lineTo(rx + rw, ry + rh - rad);
  ctx.quadraticCurveTo(rx + rw, ry + rh, rx + rw - rad, ry + rh);
  ctx.lineTo(rx + rad, ry + rh);
  ctx.quadraticCurveTo(rx, ry + rh, rx, ry + rh - rad);
  ctx.lineTo(rx, ry + rad);
  ctx.quadraticCurveTo(rx, ry, rx + rad, ry);
  ctx.closePath();
}

export default function PaintApp() {
  const canvasRef = useRef(null);
  const previewRef = useRef(null);
  const drawingRef = useRef(false);
  const startPtRef = useRef(null);
  const lastPtRef = useRef(null);
  const activeColorRef = useRef('#000000');
  const altColorRef = useRef('#ffffff');
  const undoStackRef = useRef([]);
  const redoStackRef = useRef([]);
  const polyPointsRef = useRef([]);

  const [tool, setTool] = useState('pencil');
  const [fgColor, setFgColor] = useState('#000000');
  const [bgColor, setBgColor] = useState('#ffffff');
  const [strokeSize, setStrokeSize] = useState(3);
  const [fillMode, setFillMode] = useState('outline'); // outline | both | solid
  const [zoom, setZoom] = useState(1);
  const [transparentBg, setTransparentBg] = useState(true);
  const [openMenu, setOpenMenu] = useState(null);
  const [cursorCoords, setCursorCoords] = useState(null);
  const [dragDims, setDragDims] = useState(null);
  const [selectionBox, setSelectionBox] = useState(null);
  const [textInput, setTextInput] = useState(null); // { x, y, value }
  const [fontSize, setFontSize] = useState(18);
  const [statusOverride, setStatusOverride] = useState('');

  const saveSnapshot = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    undoStackRef.current.push(canvas.toDataURL());
    if (undoStackRef.current.length > 25) undoStackRef.current.shift();
    redoStackRef.current = [];
  }, []);

  const clearCanvas = useCallback(
    (useTransparent = transparentBg) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (!useTransparent) {
        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      setSelectionBox(null);
      polyPointsRef.current = [];
    },
    [bgColor, transparentBg],
  );

  // Initialize crisp canvas once on mount
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }, []);

  // Delete key clears active selection box
  useEffect(() => {
    const onKey = (e) => {
      if ((e.key === 'Delete' || e.key === 'Backspace') && selectionBox && !textInput) {
        saveSnapshot();
        const ctx = canvasRef.current?.getContext('2d');
        if (ctx) {
          if (transparentBg) {
            ctx.clearRect(selectionBox.x, selectionBox.y, selectionBox.w, selectionBox.h);
          } else {
            ctx.fillStyle = bgColor;
            ctx.fillRect(selectionBox.x, selectionBox.y, selectionBox.w, selectionBox.h);
          }
        }
        setSelectionBox(null);
      }
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setSelectionBox(null);
        setTextInput(null);
        polyPointsRef.current = [];
        const pCtx = previewRef.current?.getContext('2d');
        if (pCtx) pCtx.clearRect(0, 0, CANVAS_W, CANVAS_H);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectionBox, textInput, transparentBg, bgColor, saveSnapshot]);

  const restoreDataUrl = (url) => {
    const canvas = canvasRef.current;
    if (!canvas || !url) return;
    const img = new Image();
    img.onload = () => {
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
    };
    img.src = url;
  };

  const handleUndo = () => {
    playClick();
    const prev = undoStackRef.current.pop();
    if (!prev) return;
    redoStackRef.current.push(canvasRef.current.toDataURL());
    restoreDataUrl(prev);
  };

  const handleRedo = () => {
    playClick();
    const next = redoStackRef.current.pop();
    if (!next) return;
    undoStackRef.current.push(canvasRef.current.toDataURL());
    restoreDataUrl(next);
  };

  const handleInvertColors = () => {
    playClick();
    saveSnapshot();
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const img = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const d = img.data;
    for (let i = 0; i < d.length; i += 4) {
      if (d[i + 3] > 0) {
        d[i] = 255 - d[i];
        d[i + 1] = 255 - d[i + 1];
        d[i + 2] = 255 - d[i + 2];
      }
    }
    ctx.putImageData(img, 0, 0);
  };

  const handleFlipHorizontal = () => {
    playClick();
    saveSnapshot();
    const canvas = canvasRef.current;
    const temp = document.createElement('canvas');
    temp.width = canvas.width;
    temp.height = canvas.height;
    temp.getContext('2d').drawImage(canvas, 0, 0);
    const ctx = canvas.getContext('2d');
    ctx.save();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.translate(canvas.width, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(temp, 0, 0);
    ctx.restore();
  };

  const handleDownloadPng = () => {
    playClick();
    const canvas = canvasRef.current;
    const out = document.createElement('canvas');
    out.width = canvas.width;
    out.height = canvas.height;
    const octx = out.getContext('2d');
    if (!transparentBg) {
      octx.fillStyle = '#ffffff';
      octx.fillRect(0, 0, out.width, out.height);
    }
    octx.drawImage(canvas, 0, 0);
    const link = document.createElement('a');
    link.download = 'untitled-paint.png';
    link.href = out.toDataURL('image/png');
    link.click();
    setStatusOverride('Saved untitled-paint.png!');
    setTimeout(() => setStatusOverride(''), 2000);
  };

  const getPoint = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    return {
      x: Math.max(0, Math.min(CANVAS_W - 1, Math.round(((e.clientX - rect.left) / rect.width) * CANVAS_W))),
      y: Math.max(0, Math.min(CANVAS_H - 1, Math.round(((e.clientY - rect.top) / rect.height) * CANVAS_H))),
    };
  };

  const drawShape = (ctx, shapeTool, start, end, primary, secondary) => {
    const w = end.x - start.x;
    const h = end.y - start.y;
    ctx.lineWidth = Math.max(1, strokeSize);
    ctx.strokeStyle = primary;
    ctx.fillStyle = fillMode === 'solid' ? primary : secondary;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (shapeTool === 'line') {
      ctx.beginPath();
      ctx.moveTo(start.x, start.y);
      ctx.lineTo(end.x, end.y);
      ctx.stroke();
    } else if (shapeTool === 'curve') {
      const mx = (start.x + end.x) / 2;
      const my = (start.y + end.y) / 2 - Math.min(60, Math.hypot(w, h) * 0.35);
      ctx.beginPath();
      ctx.moveTo(start.x, start.y);
      ctx.quadraticCurveTo(mx, my, end.x, end.y);
      ctx.stroke();
    } else if (shapeTool === 'rect') {
      if (fillMode === 'both' || fillMode === 'solid') ctx.fillRect(start.x, start.y, w, h);
      if (fillMode === 'outline' || fillMode === 'both') ctx.strokeRect(start.x, start.y, w, h);
    } else if (shapeTool === 'roundRect') {
      drawRoundedRectPath(ctx, start.x, start.y, w, h, 14);
      if (fillMode === 'both' || fillMode === 'solid') ctx.fill();
      if (fillMode === 'outline' || fillMode === 'both') ctx.stroke();
    } else if (shapeTool === 'ellipse') {
      ctx.beginPath();
      ctx.ellipse(start.x + w / 2, start.y + h / 2, Math.abs(w / 2), Math.abs(h / 2), 0, 0, Math.PI * 2);
      if (fillMode === 'both' || fillMode === 'solid') ctx.fill();
      if (fillMode === 'outline' || fillMode === 'both') ctx.stroke();
    }
  };

  const commitText = () => {
    if (!textInput || !textInput.value.trim()) {
      setTextInput(null);
      return;
    }
    saveSnapshot();
    const ctx = canvasRef.current.getContext('2d');
    ctx.fillStyle = fgColor;
    ctx.font = `bold ${fontSize}px 'IBM Plex Sans', Tahoma, sans-serif`;
    ctx.textBaseline = 'top';
    ctx.fillText(textInput.value, textInput.x, textInput.y);
    setTextInput(null);
  };

  const handlePointerDown = (e) => {
    setOpenMenu(null);
    if (textInput) commitText();

    const pt = getPoint(e);
    const isRight = e.button === 2;
    const primary = isRight ? bgColor : fgColor;
    const secondary = isRight ? fgColor : bgColor;
    activeColorRef.current = primary;
    altColorRef.current = secondary;

    if (tool === 'picker') {
      const ctx = canvasRef.current.getContext('2d');
      const px = ctx.getImageData(pt.x, pt.y, 1, 1).data;
      const picked = px[3] === 0 ? '#ffffff' : rgbaToHex(px[0], px[1], px[2]);
      if (isRight) setBgColor(picked);
      else setFgColor(picked);
      playClick();
      setTool('pencil');
      return;
    }

    if (tool === 'magnifier') {
      playClick();
      setZoom((z) => (isRight ? Math.max(1, z - 1) : z >= 4 ? 1 : z + 1));
      return;
    }

    if (tool === 'bucket') {
      saveSnapshot();
      const ctx = canvasRef.current.getContext('2d');
      floodFillCanvas(ctx, pt.x, pt.y, primary);
      playClick();
      return;
    }

    if (tool === 'text') {
      setTextInput({ x: pt.x, y: pt.y, value: '' });
      return;
    }

    if (tool === 'polygon') {
      const pts = polyPointsRef.current;
      pts.push(pt);
      const pCtx = previewRef.current.getContext('2d');
      pCtx.clearRect(0, 0, CANVAS_W, CANVAS_H);
      pCtx.strokeStyle = primary;
      pCtx.lineWidth = Math.max(1, strokeSize);
      pCtx.beginPath();
      pCtx.moveTo(pts[0].x, pts[0].y);
      pts.slice(1).forEach((p) => pCtx.lineTo(p.x, p.y));
      pCtx.stroke();
      return;
    }

    e.currentTarget.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    startPtRef.current = pt;
    lastPtRef.current = pt;

    if (['pencil', 'brush', 'eraser', 'airbrush'].includes(tool)) {
      saveSnapshot();
      const ctx = canvasRef.current.getContext('2d');
      drawFreehand(ctx, pt, pt, primary);
    }
  };

  const drawFreehand = (ctx, from, to, color) => {
    if (tool === 'airbrush') {
      ctx.fillStyle = color;
      const radius = Math.max(5, strokeSize * 2.2);
      for (let i = 0; i < 24; i++) {
        const a = Math.random() * Math.PI * 2;
        const r = Math.random() * radius;
        ctx.fillRect(Math.round(to.x + Math.cos(a) * r), Math.round(to.y + Math.sin(a) * r), 1, 1);
      }
      return;
    }

    if (tool === 'eraser') {
      const sz = Math.max(6, strokeSize * 2.5);
      if (transparentBg) {
        ctx.clearRect(to.x - sz / 2, to.y - sz / 2, sz, sz);
      } else {
        ctx.fillStyle = bgColor;
        ctx.fillRect(to.x - sz / 2, to.y - sz / 2, sz, sz);
      }
      return;
    }

    ctx.strokeStyle = color;
    ctx.lineWidth = tool === 'pencil' ? 1 : Math.max(2, strokeSize);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    ctx.stroke();
  };

  const handlePointerMove = (e) => {
    const pt = getPoint(e);
    setCursorCoords(pt);

    if (!drawingRef.current) return;

    if (['pencil', 'brush', 'eraser', 'airbrush'].includes(tool)) {
      const ctx = canvasRef.current.getContext('2d');
      drawFreehand(ctx, lastPtRef.current, pt, activeColorRef.current);
      lastPtRef.current = pt;
      return;
    }

    const start = startPtRef.current;
    const pCtx = previewRef.current.getContext('2d');
    pCtx.clearRect(0, 0, CANVAS_W, CANVAS_H);
    setDragDims({ w: Math.abs(pt.x - start.x), h: Math.abs(pt.y - start.y) });

    if (tool === 'select' || tool === 'freeSelect') {
      pCtx.strokeStyle = '#000080';
      pCtx.lineWidth = 1;
      pCtx.setLineDash([4, 2]);
      pCtx.strokeRect(
        Math.min(start.x, pt.x),
        Math.min(start.y, pt.y),
        Math.abs(pt.x - start.x),
        Math.abs(pt.y - start.y),
      );
      pCtx.setLineDash([]);
    } else {
      drawShape(pCtx, tool, start, pt, activeColorRef.current, altColorRef.current);
    }
  };

  const handlePointerUp = (e) => {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    const pt = getPoint(e);
    const start = startPtRef.current;
    const pCtx = previewRef.current.getContext('2d');
    pCtx.clearRect(0, 0, CANVAS_W, CANVAS_H);

    if (tool === 'select' || tool === 'freeSelect') {
      const w = Math.abs(pt.x - start.x);
      const h = Math.abs(pt.y - start.y);
      if (w > 3 && h > 3) {
        setSelectionBox({ x: Math.min(start.x, pt.x), y: Math.min(start.y, pt.y), w, h });
      } else {
        setSelectionBox(null);
      }
    } else if (['line', 'curve', 'rect', 'roundRect', 'ellipse'].includes(tool)) {
      saveSnapshot();
      const ctx = canvasRef.current.getContext('2d');
      drawShape(ctx, tool, start, pt, activeColorRef.current, altColorRef.current);
    }

    setDragDims(null);
    startPtRef.current = null;
    lastPtRef.current = null;
  };

  const handleDoubleClick = () => {
    if (tool !== 'polygon' || polyPointsRef.current.length < 3) return;
    saveSnapshot();
    const pts = polyPointsRef.current;
    const ctx = canvasRef.current.getContext('2d');
    ctx.strokeStyle = fgColor;
    ctx.fillStyle = fillMode === 'solid' ? fgColor : bgColor;
    ctx.lineWidth = Math.max(1, strokeSize);
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    pts.slice(1).forEach((p) => ctx.lineTo(p.x, p.y));
    ctx.closePath();
    if (fillMode === 'both' || fillMode === 'solid') ctx.fill();
    if (fillMode === 'outline' || fillMode === 'both') ctx.stroke();
    polyPointsRef.current = [];
    previewRef.current.getContext('2d').clearRect(0, 0, CANVAS_W, CANVAS_H);
  };

  const activeToolMeta = TOOLS.find((t) => t.id === tool) || TOOLS[6];

  const menus = {
    File: [
      { label: 'New / Clear Canvas', action: () => { saveSnapshot(); clearCanvas(); } },
      { label: 'Save As PNG...', action: handleDownloadPng },
    ],
    Edit: [
      { label: 'Undo', action: handleUndo },
      { label: 'Redo', action: handleRedo },
      { label: 'Clear Selection', action: () => setSelectionBox(null) },
    ],
    View: [
      { label: `${transparentBg ? '✓ ' : ''}Transparent Checkerboard`, action: () => setTransparentBg((t) => !t) },
      { label: 'Zoom 100%', action: () => setZoom(1) },
      { label: 'Zoom 200%', action: () => setZoom(2) },
      { label: 'Zoom 400%', action: () => setZoom(4) },
    ],
    Image: [
      { label: 'Flip Horizontal', action: handleFlipHorizontal },
      { label: 'Invert Colors', action: handleInvertColors },
      { label: 'Fill with Background', action: () => { saveSnapshot(); clearCanvas(false); } },
    ],
    Options: [
      { label: 'Swap FG / BG Colors', action: () => { setFgColor(bgColor); setBgColor(fgColor); } },
    ],
    Help: [
      {
        label: 'Left-click: FG • Right-click: BG',
        action: () => {
          setStatusOverride('Tip: Left-click draws Foreground color, Right-click draws Background color!');
          setTimeout(() => setStatusOverride(''), 3500);
        },
      },
    ],
  };

  return (
    <div className="mspaint-root" onPointerDown={() => setOpenMenu(null)}>
      {/* Classic 6-item Menu Bar */}
      <div className="mspaint-menubar" onPointerDown={(e) => e.stopPropagation()}>
        {Object.keys(menus).map((menuName) => (
          <div key={menuName} className="mspaint-menu-wrap">
            <button
              type="button"
              className={`mspaint-menu-trigger ${openMenu === menuName ? 'is-open' : ''}`}
              onClick={() => {
                playClick();
                setOpenMenu((curr) => (curr === menuName ? null : menuName));
              }}
            >
              <u>{menuName[0]}</u>
              {menuName.slice(1)}
            </button>
            {openMenu === menuName && (
              <div className="mspaint-dropdown bevel-out">
                {menus[menuName].map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    className="mspaint-dropdown-item"
                    onClick={() => {
                      item.action();
                      setOpenMenu(null);
                    }}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Middle Area: Left 2x8 Tool Box + Recessed Scrollable Canvas Viewport */}
      <div className="mspaint-workspace">
        <aside className="mspaint-toolbox" aria-label="Paint Tools">
          <div className="mspaint-tool-grid">
            {TOOLS.map((t) => (
              <button
                key={t.id}
                type="button"
                title={t.name}
                aria-label={t.name}
                className={`mspaint-tool-btn ${tool === t.id ? 'is-active' : ''}`}
                onClick={() => {
                  playClick();
                  setTool(t.id);
                  polyPointsRef.current = [];
                  previewRef.current?.getContext('2d')?.clearRect(0, 0, CANVAS_W, CANVAS_H);
                }}
              >
                <ToolPixelIcon id={t.id} />
              </button>
            ))}
          </div>

          {/* Iconic Tool Options Recessed Well */}
          <div className="mspaint-options-well bevel-in-soft">
            {['rect', 'roundRect', 'ellipse', 'polygon'].includes(tool) && (
              <div className="mspaint-opt-stack">
                {[
                  { id: 'outline', label: 'Outline' },
                  { id: 'both', label: 'Border+Fill' },
                  { id: 'solid', label: 'Solid' },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    title={m.label}
                    className={`mspaint-opt-row ${fillMode === m.id ? 'is-active' : ''}`}
                    onClick={() => {
                      playClick();
                      setFillMode(m.id);
                    }}
                  >
                    <span className={`mspaint-fill-sample mode-${m.id}`} />
                  </button>
                ))}
              </div>
            )}

            {['brush', 'line', 'curve', 'eraser', 'airbrush'].includes(tool) && (
              <div className="mspaint-opt-stack">
                {[1, 3, 6, 10, 14].map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    title={`Size ${sz}px`}
                    className={`mspaint-opt-row ${strokeSize === sz ? 'is-active' : ''}`}
                    onClick={() => {
                      playClick();
                      setStrokeSize(sz);
                    }}
                  >
                    <span
                      style={{
                        display: 'block',
                        width: '32px',
                        height: `${Math.min(10, Math.max(1, Math.round(sz * 0.7)))}px`,
                        background: 'currentColor',
                      }}
                    />
                  </button>
                ))}
              </div>
            )}

            {tool === 'magnifier' && (
              <div className="mspaint-opt-stack">
                {[1, 2, 3, 4].map((z) => (
                  <button
                    key={z}
                    type="button"
                    className={`mspaint-opt-row ${zoom === z ? 'is-active' : ''}`}
                    onClick={() => {
                      playClick();
                      setZoom(z);
                    }}
                  >
                    {z}x
                  </button>
                ))}
              </div>
            )}

            {tool === 'text' && (
              <div className="mspaint-opt-stack">
                {[12, 18, 26, 36].map((fs) => (
                  <button
                    key={fs}
                    type="button"
                    className={`mspaint-opt-row ${fontSize === fs ? 'is-active' : ''}`}
                    onClick={() => {
                      playClick();
                      setFontSize(fs);
                    }}
                  >
                    {fs}pt
                  </button>
                ))}
              </div>
            )}
          </div>
        </aside>

        {/* Classic Gray Recessed Scrollable Viewport */}
        <div className="mspaint-viewport bevel-in">
          <div
            className={`mspaint-canvas-stage ${transparentBg ? 'is-checker' : ''}`}
            style={{
              width: `${CANVAS_W * zoom}px`,
              height: `${CANVAS_H * zoom}px`,
              backgroundColor: transparentBg ? undefined : '#ffffff',
            }}
          >
            <canvas
              ref={canvasRef}
              width={CANVAS_W}
              height={CANVAS_H}
              className="mspaint-canvas-layer"
              style={{ width: `${CANVAS_W * zoom}px`, height: `${CANVAS_H * zoom}px` }}
            />
            <canvas
              ref={previewRef}
              width={CANVAS_W}
              height={CANVAS_H}
              className="mspaint-canvas-layer mspaint-preview-layer"
              style={{ width: `${CANVAS_W * zoom}px`, height: `${CANVAS_H * zoom}px` }}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onDoubleClick={handleDoubleClick}
              onPointerLeave={() => setCursorCoords(null)}
              onContextMenu={(e) => e.preventDefault()}
            />

            {selectionBox && (
              <div
                className="mspaint-selection-box"
                style={{
                  left: `${selectionBox.x * zoom}px`,
                  top: `${selectionBox.y * zoom}px`,
                  width: `${selectionBox.w * zoom}px`,
                  height: `${selectionBox.h * zoom}px`,
                }}
              />
            )}

            {textInput && (
              <input
                type="text"
                autoFocus
                className="mspaint-text-input"
                style={{
                  left: `${textInput.x * zoom}px`,
                  top: `${textInput.y * zoom}px`,
                  color: fgColor,
                  fontSize: `${fontSize * zoom}px`,
                }}
                value={textInput.value}
                onChange={(e) => setTextInput((t) => ({ ...t, value: e.target.value }))}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') commitText();
                }}
                onBlur={commitText}
              />
            )}
          </div>
        </div>
      </div>

      {/* Classic Bottom 28-Color (2x14) Palette + Overlapping FG/BG Swatch Box */}
      <div className="mspaint-palette-bar">
        <button
          type="button"
          className="mspaint-fgbg-box bevel-in"
          title="Foreground / Background Colors (Click to swap)"
          onClick={() => {
            playClick();
            setFgColor(bgColor);
            setBgColor(fgColor);
          }}
        >
          <span className="mspaint-bg-chip" style={{ background: bgColor }} />
          <span className="mspaint-fg-chip" style={{ background: fgColor }} />
        </button>

        <div className="mspaint-swatches">
          <div className="mspaint-swatch-row">
            {PALETTE_ROW_1.map((c) => (
              <button
                key={c}
                type="button"
                className="mspaint-swatch"
                style={{ background: c }}
                title={`${c} (Left-click: FG, Right-click: BG)`}
                onClick={() => {
                  playClick();
                  setFgColor(c);
                }}
                onContextMenu={(e) => {
                  e.preventDefault();
                  playClick();
                  setBgColor(c);
                }}
              />
            ))}
          </div>
          <div className="mspaint-swatch-row">
            {PALETTE_ROW_2.map((c) => (
              <button
                key={c}
                type="button"
                className="mspaint-swatch"
                style={{ background: c }}
                title={`${c} (Left-click: FG, Right-click: BG)`}
                onClick={() => {
                  playClick();
                  setFgColor(c);
                }}
                onContextMenu={(e) => {
                  e.preventDefault();
                  playClick();
                  setBgColor(c);
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Classic 3-Pane MS Paint Status Bar */}
      <footer className="mspaint-statusbar">
        <div className="mspaint-status-pane main bevel-in-soft">
          {statusOverride || activeToolMeta.hint}
        </div>
        <div className="mspaint-status-pane coords bevel-in-soft">
          <span className="mspaint-coord-icon" aria-hidden="true">⊞</span>
          <span>{cursorCoords ? `${cursorCoords.x}, ${cursorCoords.y}` : ''}</span>
        </div>
        <div className="mspaint-status-pane dims bevel-in-soft">
          <span>{dragDims ? `${dragDims.w}×${dragDims.h}` : `${CANVAS_W}×${CANVAS_H}`}</span>
        </div>
      </footer>
    </div>
  );
}
