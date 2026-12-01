import React, { useEffect, useRef } from 'react';
import { PROFILE } from '../data/portfolioData';

const BOUNCE_COLORS = ['#00e5ff', '#ff4dff', '#39ff74', '#ffbe0b', '#7b61ff', '#ff595e'];

export default function ScreensaverOverlay({ mode = 'starfield', onDismiss }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let rafId = 0;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Grace period so clicking "Preview Now" doesn't immediately dismiss
    const armedAt = performance.now() + 420;
    let originPos = null;

    const tryDismiss = () => {
      if (performance.now() < armedAt) return;
      onDismiss();
    };

    const handleMove = (e) => {
      if (performance.now() < armedAt) return;
      if (!originPos) {
        originPos = { x: e.clientX, y: e.clientY };
        return;
      }
      if (Math.hypot(e.clientX - originPos.x, e.clientY - originPos.y) > 14) {
        onDismiss();
      }
    };

    window.addEventListener('mousemove', handleMove);
    window.addEventListener('keydown', tryDismiss);
    window.addEventListener('pointerdown', tryDismiss);

    if (mode === 'starfield') {
      const STAR_COUNT = 260;
      const starColors = ['#ffffff', '#a5f3fc', '#e9d5ff', '#fef08a'];
      const stars = Array.from({ length: STAR_COUNT }, () => ({
        x: (Math.random() - 0.5) * 2000,
        y: (Math.random() - 0.5) * 1400,
        z: Math.random() * 1400 + 80,
        prevZ: 1400,
        color: starColors[Math.floor(Math.random() * starColors.length)],
      }));

      const renderStars = () => {
        const w = canvas.width;
        const h = canvas.height;
        const cx = w / 2;
        const cy = h / 2;

        ctx.fillStyle = 'rgba(2, 4, 12, 0.32)';
        ctx.fillRect(0, 0, w, h);

        for (const s of stars) {
          s.prevZ = s.z;
          s.z -= 11;
          if (s.z <= 8) {
            s.x = (Math.random() - 0.5) * 2000;
            s.y = (Math.random() - 0.5) * 1400;
            s.z = 1400;
            s.prevZ = 1400;
          }

          const sx = cx + (s.x / s.z) * 420;
          const sy = cy + (s.y / s.z) * 420;
          const px = cx + (s.x / s.prevZ) * 420;
          const py = cy + (s.y / s.prevZ) * 420;

          const size = Math.max(0.9, (1 - s.z / 1400) * 3.4);
          ctx.strokeStyle = s.color;
          ctx.lineWidth = size;
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(sx, sy);
          ctx.stroke();
        }

        rafId = requestAnimationFrame(renderStars);
      };

      ctx.fillStyle = '#02040c';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      rafId = requestAnimationFrame(renderStars);
    } else {
      // Bouncing DVD-style Y2K OS logo
      const boxW = 248;
      const boxH = 88;
      let bx = Math.max(40, (canvas.width - boxW) * 0.35);
      let by = Math.max(40, (canvas.height - boxH) * 0.4);
      let vx = 3.1;
      let vy = 2.45;
      let colorIdx = 0;
      let cornerTimer = 0;

      const renderBounce = () => {
        const w = canvas.width;
        const h = canvas.height;

        ctx.fillStyle = '#050712';
        ctx.fillRect(0, 0, w, h);

        // Subtle dark grid
        ctx.strokeStyle = 'rgba(0, 229, 255, 0.06)';
        ctx.lineWidth = 1;
        for (let gx = 0; gx < w; gx += 48) {
          ctx.beginPath();
          ctx.moveTo(gx, 0);
          ctx.lineTo(gx, h);
          ctx.stroke();
        }
        for (let gy = 0; gy < h; gy += 48) {
          ctx.beginPath();
          ctx.moveTo(0, gy);
          ctx.lineTo(w, gy);
          ctx.stroke();
        }

        bx += vx;
        by += vy;
        let hitX = false;
        let hitY = false;

        if (bx <= 0) {
          bx = 0;
          vx = Math.abs(vx);
          hitX = true;
        } else if (bx + boxW >= w) {
          bx = w - boxW;
          vx = -Math.abs(vx);
          hitX = true;
        }

        if (by <= 0) {
          by = 0;
          vy = Math.abs(vy);
          hitY = true;
        } else if (by + boxH >= h) {
          by = h - boxH;
          vy = -Math.abs(vy);
          hitY = true;
        }

        if (hitX || hitY) {
          colorIdx = (colorIdx + 1) % BOUNCE_COLORS.length;
        }
        if (hitX && hitY) {
          cornerTimer = 120;
        }

        const col = BOUNCE_COLORS[colorIdx];
        ctx.save();
        ctx.shadowColor = col;
        ctx.shadowBlur = 22;
        ctx.strokeStyle = col;
        ctx.lineWidth = 3;
        ctx.fillStyle = 'rgba(10, 16, 32, 0.9)';
        ctx.fillRect(bx, by, boxW, boxH);
        ctx.strokeRect(bx, by, boxW, boxH);

        ctx.fillStyle = col;
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(PROFILE.osName, bx + boxW / 2, by + 44);
        ctx.font = '12px monospace';
        ctx.fillStyle = '#e2e8f0';
        ctx.fillText('IT • DEV • NETWORKING • 3D', bx + boxW / 2, by + 68);
        ctx.restore();

        if (cornerTimer > 0) {
          cornerTimer -= 1;
          ctx.fillStyle = '#ffbe0b';
          ctx.font = 'bold 20px monospace';
          ctx.textAlign = 'center';
          ctx.fillText('★ CORNER HIT!! ★', w / 2, 48);
        }

        rafId = requestAnimationFrame(renderBounce);
      };

      rafId = requestAnimationFrame(renderBounce);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('keydown', tryDismiss);
      window.removeEventListener('pointerdown', tryDismiss);
    };
  }, [mode, onDismiss]);

  return (
    <div className="screensaver-overlay" role="dialog" aria-label="Screensaver active">
      <canvas ref={canvasRef} className="screensaver-canvas" />
      <div className="screensaver-hint">
        {mode === 'starfield' ? '3D STARFIELD' : 'Y2K BOUNCING LOGO'} — Move mouse or press any key to wake
      </div>
    </div>
  );
}
