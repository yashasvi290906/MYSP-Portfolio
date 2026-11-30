'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, Music } from 'lucide-react';
import { PILLARS } from '@/data/portfolio';
import { FlipCard } from './FlipCard';
import { FloatingElement } from './FloatingElement';
import { useTheme } from './ThemeProvider';

const ABOUT_HIGHLIGHTS = [
  'Interested in backend systems, API design, and scalable architectures',
  'Enjoy building AI/ML applications that address practical problems',
  'Value clean code, thoughtful engineering, and continuous learning',
  'Exploring open-source development and learning from the developer community',
];

export function AboutSection() {
  const { reducedMotion } = useTheme();

  return (
    <section id="about" className="relative z-10 border-t border-[var(--border)] px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-[1280px]">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.88, y: 24 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: false, amount: 0.12 }}
          transition={{ type: 'spring', stiffness: 320, damping: 20 }}
          className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start"
        >
          <FloatingElement amplitude={6} duration={2.7} className="space-y-4">
            <p className="font-mono-code text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
              01 // ABOUT ME
            </p>
            <h2 className="font-display text-[clamp(1.9rem,3.5vw,2.8rem)] font-bold tracking-tight text-[var(--text)]">
              About Me
            </h2>
            <p className="max-w-2xl text-base leading-relaxed text-[var(--text)]/90">
              I&apos;m an AI/ML undergraduate interested in building reliable software and
              intelligent systems. I enjoy exploring the intersection of backend engineering,
              full-stack development, and applied machine learning, with a focus on creating
              solutions that are useful beyond the code itself.
            </p>

            <div className="inline-flex flex-wrap items-center gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--muted)]">
              <Music className="h-4 w-4 shrink-0 text-[var(--accent)]" />
              <span>
                <strong className="text-[var(--text)]">Beyond Code:</strong> I enjoy singing and
                sharing song covers and edits on{' '}
                <a
                  href="https://www.youtube.com/@YashasviSuryaPrakash"
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-[var(--accent)] underline decoration-[var(--accent)]/40 underline-offset-4 hover:decoration-[var(--accent)]"
                >
                  YouTube
                </a>
                .
              </span>
            </div>
          </FloatingElement>

          <FloatingElement amplitude={7} duration={2.5} delay={0.2}>
            <ul className="space-y-3 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-xl">
              {ABOUT_HIGHLIGHTS.map((point, idx) => (
                <motion.li
                  key={point}
                  initial={reducedMotion ? false : { opacity: 0, scale: 0.84, x: 16 }}
                  whileInView={{ opacity: 1, scale: 1, x: 0 }}
                  whileHover={reducedMotion ? undefined : { scale: 1.02, x: 4 }}
                  viewport={{ once: false, amount: 0.15 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 18, delay: idx * 0.05 }}
                  className="flex items-start gap-3 text-sm leading-relaxed text-[var(--muted)]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <span>{point}</span>
                </motion.li>
              ))}
            </ul>
          </FloatingElement>
        </motion.div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar, i) => (
            <FloatingElement key={pillar.id} amplitude={6} duration={2.2 + i * 0.22} delay={i * 0.12}>
              <FlipCard item={pillar} index={i} />
            </FloatingElement>
          ))}
        </div>
      </div>
    </section>
  );
}
