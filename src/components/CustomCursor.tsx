'use client';

import { useEffect, useRef, useState } from 'react';
import { useTheme } from './ThemeProvider';

export function CustomCursor() {
  const { reducedMotion } = useTheme();
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (reducedMotion || !window.matchMedia('(pointer: fine)').matches) {
      document.body.classList.remove('has-cursor');
      setVisible(false);
      return;
    }

    document.body.classList.add('has-cursor');
    let cx = -100;
    let cy = -100;
    let rx = -100;
    let ry = -100;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      cx = e.clientX;
      cy = e.clientY;
      setVisible(true);
      if (dotRef.current) {
        dotRef.current.style.left = `${cx}px`;
        dotRef.current.style.top = `${cy}px`;
      }
      const target = (e.target as HTMLElement | null)?.closest('a,button,[role="button"]');
      setHovering(Boolean(target));
    };

    const loop = () => {
      rx += (cx - rx) * 0.16;
      ry += (cy - ry) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.left = `${rx}px`;
        ringRef.current.style.top = `${ry}px`;
      }
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    raf = requestAnimationFrame(loop);

    return () => {
      document.body.classList.remove('has-cursor');
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed z-[9999] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent)] transition-opacity duration-200"
        style={{ opacity: visible ? 1 : 0 }}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed z-[9998] -translate-x-1/2 -translate-y-1/2 rounded-full border transition-[width,height,border-color,opacity] duration-200"
        style={{
          opacity: visible ? 1 : 0,
          width: hovering ? 48 : 34,
          height: hovering ? 48 : 34,
          borderColor: hovering ? 'var(--accent)' : 'rgba(226, 160, 63, 0.45)',
        }}
      />
    </>
  );
}
