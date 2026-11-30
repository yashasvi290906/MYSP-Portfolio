'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { RotateCw } from 'lucide-react';
import { FlipItem } from '@/data/portfolio';
import { useTheme } from './ThemeProvider';

interface FlipCardProps {
  item: FlipItem;
  dimmed?: boolean;
  index?: number;
}

export function FlipCard({ item, dimmed = false, index = 0 }: FlipCardProps) {
  const [flipped, setFlipped] = useState(false);
  const [spot, setSpot] = useState({ x: 50, y: 50 });
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const { reducedMotion } = useTheme();

  const toggle = () => setFlipped((f) => !f);

  return (
    <motion.div
      layout={!reducedMotion}
      initial={reducedMotion ? false : { opacity: 0, y: 20, scale: 0.97 }}
      whileInView={{ opacity: dimmed ? 0.28 : 1, y: 0, scale: dimmed ? 0.97 : 1 }}
      viewport={{ once: true, amount: 0.12 }}
      animate={{ opacity: dimmed ? 0.28 : 1, scale: dimmed ? 0.97 : 1 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.035, 0.28) }}
      className="perspective-1000 h-44 w-full"
    >
      <div
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-label={`${item.title} — click or press Enter to flip`}
        onClick={toggle}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggle();
          }
        }}
        onMouseMove={(e) => {
          if (reducedMotion) return;
          const rect = e.currentTarget.getBoundingClientRect();
          const px = (e.clientX - rect.left) / rect.width;
          const py = (e.clientY - rect.top) / rect.height;
          setSpot({ x: px * 100, y: py * 100 });
          setTilt({ rx: (0.5 - py) * 10, ry: (px - 0.5) * 12 });
        }}
        onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
        className="group relative h-full w-full cursor-pointer rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
      >
        <motion.div
          className="preserve-3d relative h-full w-full"
          animate={{
            rotateY: flipped ? 180 + tilt.ry : tilt.ry,
            rotateX: flipped ? 0 : tilt.rx,
          }}
          whileHover={reducedMotion ? undefined : { y: -5, scale: 1.015 }}
          transition={
            reducedMotion
              ? { duration: 0.01 }
              : { type: 'spring', stiffness: 240, damping: 20 }
          }
        >
          {/* Front Face */}
          <div
            className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-lg transition-colors group-hover:border-[var(--accent)]"
            style={{
              backgroundImage: reducedMotion
                ? undefined
                : `radial-gradient(circle at ${spot.x}% ${spot.y}%, rgba(226,160,63,0.16), transparent 62%)`,
            }}
          >
            <span className="font-mono-code text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">
              {item.tag}
            </span>
            <div>
              <h3 className="font-display text-lg font-bold leading-snug text-[var(--text)]">
                {item.title}
              </h3>
              <p className="mt-1 text-xs text-[var(--muted)]">{item.subtitle}</p>
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono-code text-[10px] uppercase tracking-[0.12em] text-[var(--muted)] group-hover:text-[var(--accent)]">
              <RotateCw className="h-3 w-3 transition-transform duration-300 group-hover:rotate-90" />
              Flip for evidence
            </span>
          </div>

          {/* Back Face */}
          <div
            className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-2xl border border-[var(--accent-2)] bg-[var(--surface-2)] p-5 shadow-lg"
            style={{ transform: 'rotateY(180deg)' }}
          >
            <span className="font-mono-code text-[10px] uppercase tracking-[0.14em] text-[var(--accent-2)]">
              VERIFIED EVIDENCE
            </span>
            <p className="text-[13px] leading-relaxed text-[var(--text)]">{item.evidence}</p>
            <span className="inline-flex items-center gap-1.5 font-mono-code text-[10px] uppercase tracking-[0.12em] text-[var(--muted)]">
              <RotateCw className="h-3 w-3" />
              Flip back
            </span>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
