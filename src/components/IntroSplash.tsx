'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useTheme } from './ThemeProvider';

const LINE_1 = 'Hello There!';
const LINE_2 = "I'm Mandaloju Yashasvi Surya Prakash.";
const NAME_START = 4; // Index where "Mandaloju Yashasvi Surya Prakash." starts

interface IntroSplashProps {
  onComplete: () => void;
}

export function IntroSplash({ onComplete }: IntroSplashProps) {
  const { reducedMotion } = useTheme();
  const [phase, setPhase] = useState<'typing' | 'hold' | 'untyping' | 'exit'>('typing');
  const [count1, setCount1] = useState(0);
  const [count2, setCount2] = useState(0);
  const [showHand, setShowHand] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      onComplete();
      return;
    }

    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];

    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        const t = setTimeout(resolve, ms);
        timers.push(t);
      });

    async function runSequence() {
      // 1. Type Line 1 ("Hello There!") in waving format
      for (let i = 1; i <= LINE_1.length; i++) {
        if (cancelled) return;
        setCount1(i);
        await wait(34);
      }

      if (cancelled) return;
      setShowHand(true);
      await wait(220);

      // 2. Type Line 2 ("I'm Mandaloju Yashasvi Surya Prakash.") in waving format
      for (let i = 1; i <= LINE_2.length; i++) {
        if (cancelled) return;
        setCount2(i);
        await wait(26);
      }

      // 3. Brief hold so user can read it
      if (cancelled) return;
      setPhase('hold');
      await wait(580);

      // 4. Reverse wave-untyping ("disappear in the opposite motion")
      if (cancelled) return;
      setPhase('untyping');

      for (let i = LINE_2.length - 1; i >= 0; i--) {
        if (cancelled) return;
        setCount2(i);
        await wait(16);
      }

      if (cancelled) return;
      setShowHand(false);
      await wait(100);

      for (let i = LINE_1.length - 1; i >= 0; i--) {
        if (cancelled) return;
        setCount1(i);
        await wait(20);
      }

      // 5. Zoom-out reveal into portfolio
      if (cancelled) return;
      setPhase('exit');
      await wait(420);

      if (!cancelled) {
        onComplete();
      }
    }

    runSequence();

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, [reducedMotion, onComplete]);

  if (reducedMotion) return null;

  const isUntyping = phase === 'untyping';
  const progressRatio = (count1 + count2) / (LINE_1.length + LINE_2.length);

  return (
    <AnimatePresence>
      {phase !== 'exit' ? (
        <motion.div
          key="intro-splash"
          initial={{ opacity: 1, scale: 1 }}
          exit={{
            opacity: 0,
            scale: 1.08,
            filter: 'blur(10px)',
            transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden bg-[var(--bg)] px-4 text-center sm:px-8"
        >
          {/* Animated ambient radial glows */}
          <motion.div
            aria-hidden="true"
            animate={{ scale: [1, 1.12, 1], opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                'radial-gradient(680px circle at 50% 45%, rgba(232,166,61,0.18), transparent 65%), radial-gradient(560px circle at 52% 58%, rgba(92,200,223,0.12), transparent 70%)',
            }}
          />

          {/* Rotating orbital rings matching portfolio 3D aesthetic */}
          <motion.div
            aria-hidden="true"
            animate={{ rotate: 360 }}
            transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
            className="pointer-events-none absolute h-[min(78vw,680px)] w-[min(78vw,680px)] rounded-full border border-dashed border-[var(--accent)]/20"
          />
          <motion.div
            aria-hidden="true"
            animate={{ rotate: -360, scale: [0.96, 1.03, 0.96] }}
            transition={{
              rotate: { duration: 16, repeat: Infinity, ease: 'linear' },
              scale: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="pointer-events-none absolute h-[min(58vw,500px)] w-[min(58vw,500px)] rounded-full border border-[var(--accent-2)]/20"
          />

          {/* Floating geometric wireframe accents */}
          <motion.svg
            aria-hidden="true"
            viewBox="0 0 64 64"
            animate={{ y: [-12, 12, -12], rotate: [0, 180, 360] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute top-[16%] left-[10%] h-10 w-10 text-[var(--accent)]/45 sm:h-14 sm:w-14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <polygon points="32,4 60,32 32,60 4,32" />
            <line x1="32" y1="4" x2="32" y2="60" />
            <line x1="4" y1="32" x2="60" y2="32" />
          </motion.svg>

          <motion.svg
            aria-hidden="true"
            viewBox="0 0 64 64"
            animate={{ y: [14, -14, 14], rotate: [360, 180, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute right-[10%] bottom-[18%] h-10 w-10 text-[var(--accent-2)]/45 sm:h-14 sm:w-14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <polygon points="32,6 58,21 58,43 32,58 6,43 6,21" />
          </motion.svg>

          {/* Main full-width intro stage */}
          <div className="relative z-10 flex w-full max-w-[94vw] flex-col items-center space-y-5 sm:space-y-7">
            {/* Top animated status badge */}
            <motion.div
              initial={{ opacity: 0, y: -14, scale: 0.9 }}
              animate={{ opacity: isUntyping && count1 < 3 ? 0 : 1, y: 0, scale: 1 }}
              transition={{ type: 'spring', stiffness: 320, damping: 20 }}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)]/80 px-4 py-1.5 font-mono-code text-[11px] uppercase tracking-[0.18em] text-[var(--muted)] backdrop-blur-md"
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--accent)]" />
              <span>Welcome // @yashasvi290906</span>
            </motion.div>

            {/* Line 1: Hello There! + waving hand */}
            <div className="flex min-h-[3.8rem] flex-wrap items-center justify-center gap-3 sm:min-h-[6rem] sm:gap-5">
              <h1 className="font-display text-[clamp(2.35rem,7.2vw,5.6rem)] font-extrabold leading-none tracking-tight text-[var(--text)]">
                {LINE_1.split('').map((ch, idx) => {
                  const visible = idx < count1;
                  return (
                    <motion.span
                      key={`l1-${idx}`}
                      initial={false}
                      animate={
                        visible
                          ? {
                              opacity: 1,
                              y: [0, -8, 0],
                              scale: 1,
                              rotate: 0,
                            }
                          : {
                              opacity: 0,
                              y: isUntyping ? -22 : 22,
                              scale: 0.5,
                              rotate: isUntyping ? -12 : 12,
                            }
                      }
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 20,
                        y: visible
                          ? {
                              duration: 1.3,
                              repeat: Infinity,
                              repeatType: 'mirror',
                              ease: 'easeInOut',
                              delay: idx * 0.055,
                            }
                          : { duration: 0.16 },
                      }}
                      className="inline-block"
                      style={{ whiteSpace: ch === ' ' ? 'pre' : 'normal' }}
                    >
                      {ch}
                    </motion.span>
                  );
                })}
              </h1>

              {/* Waving Hand Symbol */}
              <AnimatePresence>
                {showHand && (
                  <motion.span
                    aria-label="Waving hand"
                    initial={{ opacity: 0, scale: 0.25, rotate: -25 }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                      rotate: [0, 24, -14, 24, -10, 18, 0],
                    }}
                    exit={{
                      opacity: 0,
                      scale: 0.25,
                      y: -18,
                      rotate: 28,
                      transition: { duration: 0.2 },
                    }}
                    transition={{
                      scale: { type: 'spring', stiffness: 380, damping: 16 },
                      rotate: {
                        duration: 1.15,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      },
                    }}
                    className="inline-block origin-[70%_70%] text-[clamp(2.3rem,6.8vw,5.1rem)] leading-none select-none"
                  >
                    👋
                  </motion.span>
                )}
              </AnimatePresence>

              {/* Active typing cursor on Line 1 */}
              {count2 === 0 && count1 > 0 && count1 < LINE_1.length && (
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.65, repeat: Infinity }}
                  className="inline-block h-[clamp(2.2rem,6vw,4.5rem)] w-[4px] rounded-full bg-[var(--accent)]"
                />
              )}
            </div>

            {/* Line 2: I'm Mandaloju Yashasvi Surya Prakash. — guaranteed single line */}
            <div className="flex min-h-[2.6rem] w-full items-center justify-center sm:min-h-[4.2rem]">
              <p className="font-display whitespace-nowrap text-[clamp(0.95rem,3.35vw,3.15rem)] font-bold leading-tight tracking-tight">
                {LINE_2.split('').map((ch, idx) => {
                  const visible = idx < count2;
                  const isName = idx >= NAME_START;
                  return (
                    <motion.span
                      key={`l2-${idx}`}
                      initial={false}
                      animate={
                        visible
                          ? {
                              opacity: 1,
                              y: [0, -6, 0],
                              scale: 1,
                              rotate: 0,
                            }
                          : {
                              opacity: 0,
                              y: isUntyping ? -18 : 18,
                              scale: 0.5,
                              rotate: isUntyping ? 10 : -10,
                            }
                      }
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 20,
                        y: visible
                          ? {
                              duration: 1.4,
                              repeat: Infinity,
                              repeatType: 'mirror',
                              ease: 'easeInOut',
                              delay: idx * 0.038,
                            }
                          : { duration: 0.14 },
                      }}
                      className={`inline-block ${
                        isName ? 'text-[var(--accent)]' : 'text-[var(--text)]'
                      }`}
                      style={{ whiteSpace: ch === ' ' ? 'pre' : 'normal' }}
                    >
                      {ch}
                    </motion.span>
                  );
                })}

                {/* Active typing cursor on Line 2 */}
                {count2 > 0 && (
                  <motion.span
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 0.65, repeat: Infinity }}
                    className="ml-1 inline-block h-[clamp(1rem,3vw,2.6rem)] w-[3px] translate-y-1 rounded-full bg-[var(--accent)]"
                  />
                )}
              </p>
            </div>

            {/* Animated energy bar beneath the name */}
            <div className="h-[2px] w-[min(60vw,420px)] overflow-hidden rounded-full bg-[var(--border)]">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[var(--accent)] via-[var(--accent-2)] to-[var(--accent)]"
                animate={{ width: `${Math.round(progressRatio * 100)}%` }}
                transition={{ duration: 0.08, ease: 'linear' }}
              />
            </div>
          </div>

          {/* Skip button */}
          <button
            type="button"
            onClick={() => {
              setPhase('exit');
              setTimeout(onComplete, 320);
            }}
            className="fixed right-6 bottom-6 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 font-mono-code text-[11px] uppercase tracking-[0.14em] text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text)]"
          >
            Skip Intro →
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
