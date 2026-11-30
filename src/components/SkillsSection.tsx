'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play, RotateCw } from 'lucide-react';
import { SKILL_CATEGORIES, SKILLS, SkillCategory } from '@/data/portfolio';
import { useTheme } from './ThemeProvider';

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>('All');
  const [paused, setPaused] = useState(false);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [flippedId, setFlippedId] = useState<string | null>(null);
  const [angle, setAngle] = useState(0);
  const [radius, setRadius] = useState(430);
  const { reducedMotion } = useTheme();

  const angleRef = useRef(0);
  const targetAngleRef = useRef<number | null>(null);

  const visibleSkills = useMemo(
    () =>
      selectedCategory === 'All'
        ? SKILLS
        : SKILLS.filter((s) => s.category === selectedCategory),
    [selectedCategory]
  );

  // Responsive 3D ring radius so cards orbit cleanly on desktop & mobile without overflow
  useEffect(() => {
    const updateRadius = () => {
      const w = window.innerWidth;
      if (w < 640) setRadius(230);
      else if (w < 1024) setRadius(360);
      else setRadius(visibleSkills.length <= 5 ? 290 : 510);
    };
    updateRadius();
    window.addEventListener('resize', updateRadius);
    return () => window.removeEventListener('resize', updateRadius);
  }, [visibleSkills.length]);

  // Reset ring angle when category changes
  useEffect(() => {
    angleRef.current = 0;
    targetAngleRef.current = null;
    setAngle(0);
    setFlippedId(null);
  }, [selectedCategory]);

  // Continuous 3D rotary motion
  useEffect(() => {
    if (reducedMotion) return;
    let raf = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(50, now - last);
      last = now;

      if (targetAngleRef.current !== null) {
        const diff = targetAngleRef.current - angleRef.current;
        if (Math.abs(diff) < 0.15) {
          angleRef.current = targetAngleRef.current;
          targetAngleRef.current = null;
        } else {
          angleRef.current += diff * 0.12;
        }
        setAngle(angleRef.current);
      } else if (!paused && !hoverPaused && !flippedId && !document.hidden) {
        angleRef.current += dt * 0.022;
        setAngle(angleRef.current);
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [paused, hoverPaused, flippedId, reducedMotion]);

  const stepDeg = 360 / visibleSkills.length;

  const rotateBy = (delta: number) => {
    const base = targetAngleRef.current ?? angleRef.current;
    targetAngleRef.current = base + delta;
  };

  const focusCard = (idx: number, id: string) => {
    const desired = -idx * stepDeg;
    const current = angleRef.current;
    // Shortest angular path
    const modDiff = ((((desired - current) % 360) + 540) % 360) - 180;
    targetAngleRef.current = current + modDiff;
    setFlippedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="skills"
      className="relative z-10 overflow-hidden border-t border-[var(--border)] px-5 py-24 sm:px-8"
    >
      <div className="mx-auto max-w-[1280px]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, scale: 0.86, y: 22 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ type: 'spring', stiffness: 340, damping: 19 }}
          >
            <p className="font-mono-code text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
              02 // GITHUB PROFILE SKILLS + DSA
            </p>
            <h2 className="font-display mt-2 text-[clamp(1.9rem,3.5vw,2.8rem)] font-bold tracking-tight text-[var(--text)]">
              Technical Skills
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-[var(--muted)]">
              Sourced from{' '}
              <code className="rounded bg-[var(--surface)] px-1.5 py-0.5 text-xs text-[var(--accent)]">
                yashasvi290906/README.md
              </code>{' '}
              + Data Structures &amp; Algorithms. Hover to pause, or click any orbiting card to
              bring it forward and flip for verified evidence.
            </p>
          </motion.div>

          {/* Rotary Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => rotateBy(stepDeg)}
              aria-label="Rotate skills left"
              className="rounded-full border border-[var(--border)] bg-[var(--surface)] p-2.5 text-[var(--text)] transition-colors hover:border-[var(--accent)]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-pressed={paused}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 font-mono-code text-[11px] uppercase tracking-[0.12em] text-[var(--text)] transition-colors hover:border-[var(--accent)]"
            >
              {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
              <span>{paused ? 'Resume Orbit' : 'Pause Orbit'}</span>
            </button>
            <button
              type="button"
              onClick={() => rotateBy(-stepDeg)}
              aria-label="Rotate skills right"
              className="rounded-full border border-[var(--border)] bg-[var(--surface)] p-2.5 text-[var(--text)] transition-colors hover:border-[var(--accent)]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Category Filters */}
        <div
          className="mt-7 flex flex-wrap gap-2"
          role="group"
          aria-label="Filter skills by category"
        >
          {SKILL_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(cat)}
                className={`relative rounded-full border px-4 py-2 font-mono-code text-[11px] uppercase tracking-[0.12em] transition-colors ${active
                    ? 'border-[var(--accent)] font-semibold text-[var(--bg)]'
                    : 'border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--text)]'
                  }`}
              >
                {active && (
                  <motion.span
                    layoutId="skill-filter-pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-[var(--accent)]"
                  />
                )}
                {cat}
              </button>
            );
          })}
        </div>

        {/* 3D Rotary Stage */}
        <div
          onMouseEnter={() => setHoverPaused(true)}
          onMouseLeave={() => setHoverPaused(false)}
          className="relative mt-8 flex h-[400px] w-full items-center justify-center overflow-hidden py-8 sm:h-[450px]"
          style={{ perspective: '1350px' }}
        >
          {/* Ambient orbital ring guide */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[240px] w-[min(92vw,860px)] rounded-[100%] border border-dashed border-[var(--accent)]/25"
            style={{ transform: 'rotateX(72deg)' }}
          />

          <div
            className="relative h-[186px] w-[158px] sm:w-[172px]"
            style={{
              transformStyle: 'preserve-3d',
              transform: `rotateX(-6deg) rotateY(${angle}deg)`,
            }}
          >
            {visibleSkills.map((skill, idx) => {
              const itemAngle = idx * stepDeg;
              const isFlipped = flippedId === skill.id;
              // Compute front-facing factor (-1 to 1) for subtle depth fading
              const relRad = (((itemAngle + angle) % 360) * Math.PI) / 180;
              const depth = Math.cos(relRad);
              const opacity = 0.42 + ((depth + 1) / 2) * 0.58;

              return (
                <div
                  key={skill.id}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isFlipped}
                  aria-label={`${skill.title} — click to flip`}
                  onClick={() => focusCard(idx, skill.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      focusCard(idx, skill.id);
                    }
                  }}
                  className="absolute inset-0 cursor-pointer focus:outline-none"
                  style={{
                    transformStyle: 'preserve-3d',
                    transform: `rotateY(${itemAngle}deg) translateZ(${radius}px)`,
                    opacity,
                  }}
                >
                  <motion.div
                    animate={{ rotateY: isFlipped ? 180 : 0 }}
                    transition={
                      reducedMotion
                        ? { duration: 0.01 }
                        : { type: 'spring', stiffness: 250, damping: 22 }
                    }
                    className="preserve-3d relative h-full w-full"
                  >
                    {/* Front */}
                    <div className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)]/95 p-5 shadow-2xl backdrop-blur-md transition-colors hover:border-[var(--accent)]">
                      <span className="font-mono-code text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">
                        {skill.tag}
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-bold leading-snug text-[var(--text)]">
                          {skill.title}
                        </h3>
                        <p className="mt-1 text-xs text-[var(--muted)]">{skill.subtitle}</p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 font-mono-code text-[10px] uppercase tracking-[0.12em] text-[var(--muted)]">
                        <RotateCw className="h-3 w-3 text-[var(--accent)]" />
                        Flip card
                      </span>
                    </div>

                    {/* Back */}
                    <div
                      className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-2xl border border-[var(--accent-2)] bg-[var(--surface-2)] p-5 shadow-2xl"
                      style={{ transform: 'rotateY(180deg)' }}
                    >
                      <span className="font-mono-code text-[10px] uppercase tracking-[0.14em] text-[var(--accent-2)]">
                        VERIFIED EVIDENCE
                      </span>
                      <p className="text-xs leading-relaxed text-[var(--text)]">{skill.evidence}</p>
                      <span className="inline-flex items-center gap-1.5 font-mono-code text-[10px] uppercase tracking-[0.12em] text-[var(--muted)]">
                        <RotateCw className="h-3 w-3" />
                        Flip back
                      </span>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
