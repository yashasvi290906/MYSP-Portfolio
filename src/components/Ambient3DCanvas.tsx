'use client';

import { useEffect, useRef } from 'react';
import { useTheme } from './ThemeProvider';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  phase: number;
  kind: 'amber' | 'cyan';
}

export function Ambient3DCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme, reducedMotion } = useTheme();
  const stateRef = useRef({ theme, reducedMotion });
  stateRef.current = { theme, reducedMotion };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let angle = 0;
    let mx = -9999;
    let my = -9999;
    let nx = 0.5;
    let ny = 0.5;
    let pts: Particle[] = [];

    const init = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = w < 720 ? 48 : 96;
      pts = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 1.1,
        vy: (Math.random() - 0.5) * 1.1,
        r: 1.4 + Math.random() * 2.1,
        phase: Math.random() * Math.PI * 2,
        kind: idx % 3 === 0 ? 'cyan' : 'amber',
      }));
    };

    const projectAndDraw = (
      rawVerts: [number, number, number][],
      edges: [number, number][],
      cx0: number,
      cy0: number,
      size: number,
      ax: number,
      ay: number,
      color: string
    ) => {
      const verts = rawVerts.map(([x, y, z]) => {
        const x1 = x * Math.cos(ay) - z * Math.sin(ay);
        const z1 = x * Math.sin(ay) + z * Math.cos(ay);
        const y2 = y * Math.cos(ax) - z1 * Math.sin(ax);
        const z2 = y * Math.sin(ax) + z1 * Math.cos(ax);
        const s = size / (3.3 - z2 * 0.65);
        return [cx0 + x1 * s, cy0 + y2 * s] as const;
      });
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.1;
      for (const [a, b] of edges) {
        ctx.beginPath();
        ctx.moveTo(verts[a][0], verts[a][1]);
        ctx.lineTo(verts[b][0], verts[b][1]);
        ctx.stroke();
      }
    };

    const drawOcta = (cx0: number, cy0: number, size: number, ax: number, ay: number, color: string) =>
      projectAndDraw(
        [
          [1, 0, 0], [-1, 0, 0], [0, 1, 0],
          [0, -1, 0], [0, 0, 1], [0, 0, -1],
        ],
        [
          [0, 2], [0, 3], [0, 4], [0, 5],
          [1, 2], [1, 3], [1, 4], [1, 5],
          [2, 4], [4, 3], [3, 5], [5, 2],
        ],
        cx0, cy0, size, ax, ay, color
      );

    const drawCube = (cx0: number, cy0: number, size: number, ax: number, ay: number, color: string) =>
      projectAndDraw(
        [
          [-0.7, -0.7, -0.7], [0.7, -0.7, -0.7], [0.7, 0.7, -0.7], [-0.7, 0.7, -0.7],
          [-0.7, -0.7, 0.7], [0.7, -0.7, 0.7], [0.7, 0.7, 0.7], [-0.7, 0.7, 0.7],
        ],
        [
          [0, 1], [1, 2], [2, 3], [3, 0],
          [4, 5], [5, 6], [6, 7], [7, 4],
          [0, 4], [1, 5], [2, 6], [3, 7],
        ],
        cx0, cy0, size, ax, ay, color
      );

    const drawTetra = (cx0: number, cy0: number, size: number, ax: number, ay: number, color: string) =>
      projectAndDraw(
        [
          [0, -1, 0],
          [0.94, 0.5, 0],
          [-0.47, 0.5, 0.82],
          [-0.47, 0.5, -0.82],
        ],
        [
          [0, 1], [0, 2], [0, 3],
          [1, 2], [2, 3], [3, 1],
        ],
        cx0, cy0, size, ax, ay, color
      );

    const draw = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const { theme: curTheme, reducedMotion: rm } = stateRef.current;
      const isLight = curTheme === 'light';

      const cAmber = isLight ? 'rgba(184, 92, 12, 0.68)' : 'rgba(232, 166, 61, 0.52)';
      const cCyan = isLight ? 'rgba(15, 106, 130, 0.58)' : 'rgba(92, 200, 223, 0.45)';

      ctx.clearRect(0, 0, w, h);

      const pxOff = (nx - 0.5) * 34;
      const pyOff = (ny - 0.5) * 34;

      // Orbital rings
      ctx.strokeStyle = isLight ? 'rgba(17, 19, 24, 0.18)' : 'rgba(242, 239, 233, 0.14)';
      ctx.lineWidth = 1;
      [185, 325, 460].forEach((rad, idx) => {
        ctx.save();
        ctx.translate(w * 0.78 + pxOff * (idx + 1) * 0.35, h * 0.36 + pyOff * (idx + 1) * 0.35);
        ctx.rotate(angle * (idx % 2 ? -0.38 : 0.55));
        ctx.beginPath();
        ctx.ellipse(0, 0, rad, rad * 0.4, 0.28, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      });

      // Floating 3D polyhedra responding to cursor parallax
      const float1 = Math.sin(angle * 1.4) * 15;
      const float2 = Math.cos(angle * 1.1) * 18;
      const float3 = Math.sin(angle * 0.9 + 1.5) * 14;

      drawOcta(w * 0.84 + pxOff * 0.6, h * 0.26 + pyOff * 0.6 + float1, 78, angle * 0.7, angle * 1.1, cAmber);
      drawCube(w * 0.13 - pxOff * 0.5, h * 0.72 - pyOff * 0.5 + float2, 62, -angle * 0.8, angle * 0.65, cCyan);
      drawTetra(w * 0.52 + pxOff * 0.4, h * 0.16 + pyOff * 0.4 + float3, 52, angle * 0.6, -angle * 0.9, cAmber);
      drawOcta(w * 0.88 - pxOff * 0.4, h * 0.78 - pyOff * 0.4 + float2, 46, angle * 0.9, -angle * 0.7, cCyan);

      // Floating + cursor-reactive particles
      for (const p of pts) {
        if (!rm) {
          p.x += p.vx + Math.sin(angle * 1.6 + p.phase) * 0.28;
          p.y += p.vy + Math.cos(angle * 1.3 + p.phase) * 0.28;

          // Cursor magnetic repulsion / swirl
          if (mx > 0 && my > 0) {
            const dx = p.x - mx;
            const dy = p.y - my;
            const dist = Math.hypot(dx, dy);
            if (dist > 1 && dist < 150) {
              const force = ((150 - dist) / 150) * 1.15;
              p.x += (dx / dist) * force;
              p.y += (dy / dist) * force;
            }
          }

          if (p.x < 0) p.x = w;
          if (p.x > w) p.x = 0;
          if (p.y < 0) p.y = h;
          if (p.y > h) p.y = 0;
        }

        ctx.fillStyle = p.kind === 'cyan' ? cCyan : cAmber;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();

        // Connect nearby particles to cursor
        if (!rm && mx > 0 && my > 0) {
          const cd = Math.hypot(p.x - mx, p.y - my);
          if (cd < 165) {
            ctx.strokeStyle = isLight
              ? `rgba(184, 92, 12, ${(0.42 * (1 - cd / 165)).toFixed(3)})`
              : `rgba(232, 166, 61, ${(0.36 * (1 - cd / 165)).toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mx, my);
            ctx.stroke();
          }
        }
      }

      // Inter-particle constellation links
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
          if (d < 125) {
            ctx.strokeStyle = isLight
              ? `rgba(15, 106, 130, ${(0.32 * (1 - d / 125)).toFixed(3)})`
              : `rgba(92, 200, 223, ${(0.24 * (1 - d / 125)).toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.stroke();
          }
        }
      }

      if (!rm && !document.hidden) {
        angle += 0.017;
        raf = requestAnimationFrame(draw);
      }
    };

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      nx = e.clientX / window.innerWidth;
      ny = e.clientY / window.innerHeight;
    };

    const onLeave = () => {
      mx = -9999;
      my = -9999;
    };

    const onResize = () => {
      init();
      cancelAnimationFrame(raf);
      draw();
    };

    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) draw();
    };

    init();
    draw();
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseleave', onLeave);
    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVis);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [theme, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
