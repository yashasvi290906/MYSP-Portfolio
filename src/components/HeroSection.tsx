'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, Download, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';
import { FloatingElement } from './FloatingElement';
import { useTheme } from './ThemeProvider';

// ── Typing animation for the role line ──────────────────────────────────────
const ROLE_PHRASES = [
  "I'm a Backend & AI/ML Enthusiast",
  'Engineering Reliable, Real-World Code',
  'Backend Systems | Applied AI/ML',
  'Also, a Full Stack Enthusiast',
];

function TypingRole({ reducedMotion }: { reducedMotion: boolean }) {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [phase, setPhase] = useState<'typing' | 'hold' | 'erasing'>('typing');

  useEffect(() => {
    if (reducedMotion) {
      setDisplayed(ROLE_PHRASES[ROLE_PHRASES.length - 1]);
      return;
    }

    const phrase = ROLE_PHRASES[phraseIdx];
    let timeout: ReturnType<typeof setTimeout>;

    if (phase === 'typing') {
      if (displayed.length < phrase.length) {
        timeout = setTimeout(() => {
          setDisplayed(phrase.slice(0, displayed.length + 1));
        }, 42);
      } else {
        timeout = setTimeout(() => setPhase('hold'), 1400);
      }
    } else if (phase === 'hold') {
      timeout = setTimeout(() => setPhase('erasing'), 500);
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => {
          setDisplayed(displayed.slice(0, -1));
        }, 24);
      } else {
        const next = (phraseIdx + 1) % ROLE_PHRASES.length;
        setPhraseIdx(next);
        setPhase('typing');
      }
    }

    return () => clearTimeout(timeout);
  }, [displayed, phase, phraseIdx, reducedMotion]);

  return (
    <span className="font-display text-[clamp(1.35rem,3.2vw,2.4rem)] font-semibold tracking-tight text-[var(--text)]">
      {displayed}
      {!reducedMotion && (
        <motion.span
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 0.7, repeat: Infinity }}
          className="ml-0.5 inline-block h-[1.1em] w-[3px] translate-y-[1px] rounded-full bg-[var(--accent)] align-middle"
        />
      )}
    </span>
  );
}

export function HeroSection() {
  const { theme, reducedMotion } = useTheme();
  const [lightPos, setLightPos] = useState({ x: 50, y: 35 });
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 72]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      onMouseMove={(e) => {
        if (reducedMotion) return;
        const rect = e.currentTarget.getBoundingClientRect();
        setLightPos({
          x: ((e.clientX - rect.left) / rect.width) * 100,
          y: ((e.clientY - rect.top) / rect.height) * 100,
        });
      }}
      className="relative flex min-h-screen flex-col justify-center overflow-hidden px-5 pt-24 pb-16 sm:px-8"
      style={{
        backgroundImage: `radial-gradient(620px circle at ${lightPos.x}% ${lightPos.y}%, ${theme === 'light' ? 'rgba(201,106,16,0.16)' : 'rgba(232,166,61,0.15)'
          }, transparent 65%)`,
      }}
    >
      <div className="relative z-10 mx-auto w-full max-w-[1280px]">
        <FloatingElement amplitude={4} duration={2.1}>
          <motion.p
            initial={reducedMotion ? false : { y: -10 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.45 }}
            className="font-mono-code text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]"
          >
            ABOUT ME
          </motion.p>
        </FloatingElement>

        <FloatingElement amplitude={7} duration={2.5} delay={0.1}>
          <motion.h1
            initial={reducedMotion ? false : { y: 12 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.55 }}
            className="font-display mt-3 text-[clamp(2.45rem,11.4vw,9.4rem)] font-extrabold leading-[0.88] tracking-[-0.04em] text-[var(--text)]"
          >
            {PROFILE.displayFirst}
            <span className="text-[var(--accent)]">{PROFILE.displayAccent}</span>
          </motion.h1>
        </FloatingElement>

        <div className="mt-6 grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <FloatingElement amplitude={6} duration={2.8} delay={0.2}>
            <motion.div
              initial={reducedMotion ? false : { y: 14 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.55 }}
              className="space-y-6"
            >
              {/* Typing role line */}
              <div className="min-h-[3rem] sm:min-h-[3.6rem]">
                <TypingRole reducedMotion={reducedMotion} />
              </div>

              {/* Row 1: Explore Projects + Download Resume */}
              <div className="flex flex-wrap items-center gap-3">
                <motion.a
                  href="#projects"
                  whileHover={reducedMotion ? undefined : { y: -2, scale: 1.03 }}
                  whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 font-mono-code text-xs font-bold uppercase tracking-[0.12em] text-[var(--bg)] shadow-lg transition-opacity hover:opacity-90"
                >
                  <span>Explore Projects</span>
                  <ArrowDown className="h-3.5 w-3.5" />
                </motion.a>

                <motion.a
                  href="/Yashasvi_Resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  download
                  whileHover={reducedMotion ? undefined : { y: -2, scale: 1.03 }}
                  whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-6 py-3 font-mono-code text-xs uppercase tracking-[0.12em] text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download Resume</span>
                </motion.a>
              </div>

              {/* Row 2: Social icons + Get In Touch */}
              <div className="flex flex-wrap items-center gap-3">
                {/* GitHub icon */}
                <motion.a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                  whileHover={reducedMotion ? undefined : { y: -3, scale: 1.1 }}
                  whileTap={reducedMotion ? undefined : { scale: 0.92 }}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <Github className="h-4 w-4" />
                </motion.a>

                {/* LinkedIn icon */}
                <motion.a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                  whileHover={reducedMotion ? undefined : { y: -3, scale: 1.1 }}
                  whileTap={reducedMotion ? undefined : { scale: 0.92 }}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <Linkedin className="h-4 w-4" />
                </motion.a>

                {/* Email icon */}
                <motion.a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Send email"
                  whileHover={reducedMotion ? undefined : { y: -3, scale: 1.1 }}
                  whileTap={reducedMotion ? undefined : { scale: 0.92 }}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <Mail className="h-4 w-4" />
                </motion.a>

                {/* Divider */}
                <div className="h-8 w-px bg-[var(--border)]" aria-hidden="true" />

                {/* Get In Touch */}
                <motion.a
                  href="#contact"
                  whileHover={reducedMotion ? undefined : { y: -2, scale: 1.03 }}
                  whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-6 py-3 font-mono-code text-xs uppercase tracking-[0.12em] text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  Get In Touch
                </motion.a>
              </div>
            </motion.div>
          </FloatingElement>

          {/* Portrait */}
          <motion.figure
            initial={reducedMotion ? false : { y: -36 }}
            animate={{ y: 0 }}
            transition={
              reducedMotion
                ? { duration: 0.01 }
                : { type: 'spring', stiffness: 120, damping: 16 }
            }
            style={reducedMotion ? undefined : { y: portraitY }}
            className="mx-auto w-full max-w-[350px] lg:-mt-14 lg:ml-auto"
          >
            <FloatingElement amplitude={10} duration={2.4} delay={0.15}>
              <div className="group relative">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-2.5 rounded-3xl bg-gradient-to-tr from-[var(--accent)] via-[var(--accent-2)]/55 to-transparent opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-85"
                />
                <div className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-2 shadow-2xl transition-all duration-500 group-hover:border-[var(--accent)] group-hover:shadow-[0_0_42px_rgba(226,160,63,0.38)]">
                  <img
                    src={PROFILE.portraitSrc}
                    alt={PROFILE.portraitAlt}
                    className="aspect-[3/4] w-full rounded-xl object-cover object-top transition-transform duration-500 group-hover:scale-[1.018]"
                  />
                </div>
              </div>
              <figcaption className="mt-3 flex items-center justify-between font-mono-code text-[11px] uppercase tracking-[0.12em] text-[var(--muted)]">
                <span>{PROFILE.location}</span>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[var(--accent)]"
                >
                  {PROFILE.handle}
                </a>
              </figcaption>
            </FloatingElement>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
