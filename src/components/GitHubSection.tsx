'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, GitPullRequest, Github } from 'lucide-react';
import { GITHUB_PRS, PROFILE } from '@/data/portfolio';
import { FloatingElement } from './FloatingElement';
import { useTheme } from './ThemeProvider';

interface TelemetryResponse {
  source: string;
  bio: string;
  publicRepos: number;
  pullRequests: number;
  languagesCount: number;
}

function AnimatedCounter({
  target,
  suffix = '',
}: {
  target: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const { reducedMotion } = useTheme();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reducedMotion) {
      setCount(target);
      return;
    }

    let raf = 0;
    const duration = 850;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      // Fast ease-out cubic count-up
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setCount(target);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, reducedMotion]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export function GitHubSection() {
  const { reducedMotion } = useTheme();
  const [telemetry, setTelemetry] = useState<TelemetryResponse>({
    source: 'loading',
    bio: 'Building resilient backend systems, ACID ledgers, and applied AI/ML pipelines. Explore my repositories to see what I have been working on.',
    publicRepos: 18,
    pullRequests: 18,
    languagesCount: 6,
  });

  useEffect(() => {
    fetch('/api/github', { cache: 'no-store' })
      .then((r) => r.json())
      .then((data: Partial<TelemetryResponse>) => {
        if (data && typeof data.publicRepos === 'number') {
          setTelemetry((prev) => ({
            source: data.source || prev.source,
            bio: data.bio || prev.bio,
            publicRepos: data.publicRepos ?? prev.publicRepos,
            pullRequests: data.pullRequests ?? prev.pullRequests,
            languagesCount: data.languagesCount ?? prev.languagesCount,
          }));
        }
      })
      .catch(() => {});
  }, []);

  const stats = [
    { label: 'Repositories', value: telemetry.publicRepos, suffix: '' },
    { label: 'Pull Requests', value: telemetry.pullRequests, suffix: '+' },
    { label: 'Languages', value: telemetry.languagesCount, suffix: '' },
  ];

  return (
    <section
      id="github"
      className="relative z-10 border-t border-[var(--border)] px-5 py-24 sm:px-8"
    >
      <div className="mx-auto max-w-[1280px] space-y-10">
        <div className="text-center">
          <p className="font-mono-code text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
            04 // GITHUB ACTIVITY
          </p>
          <h2 className="font-display mt-2 text-[clamp(1.9rem,3.5vw,2.8rem)] font-bold tracking-tight text-[var(--text)]">
            GitHub Activity
          </h2>
        </div>

        {/* Centered Profile Summary Card matching reference */}
        <FloatingElement amplitude={7} duration={2.6}>
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, scale: 0.86, y: 24 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ type: 'spring', stiffness: 330, damping: 19 }}
            className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] px-6 py-10 text-center shadow-xl sm:px-12 sm:py-12"
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--surface-2)] text-[var(--text)] ring-1 ring-[var(--border)]">
              <Github className="h-8 w-8" />
            </div>

            <h3 className="font-display mt-4 text-2xl font-bold text-[var(--text)]">
              {PROFILE.handle}
            </h3>

            <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-[var(--muted)]">
              {telemetry.bio}
            </p>

            <div className="mx-auto mt-8 grid max-w-xl grid-cols-3 gap-3 sm:gap-5">
              {stats.map((stat, idx) => (
                <FloatingElement
                  key={stat.label}
                  amplitude={5}
                  duration={2.0 + idx * 0.2}
                  delay={idx * 0.1}
                >
                  <motion.div
                    whileHover={reducedMotion ? undefined : { scale: 1.07, y: -4 }}
                    whileTap={reducedMotion ? undefined : { scale: 0.96 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 16 }}
                    className="rounded-2xl border border-[var(--border)] bg-[var(--bg-2)] px-3 py-5 transition-colors hover:border-[var(--accent)]"
                  >
                    <div className="font-display text-2xl font-extrabold text-[var(--accent)] sm:text-3xl">
                      <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                    </div>
                    <div className="mt-1 text-xs text-[var(--muted)]">{stat.label}</div>
                  </motion.div>
                </FloatingElement>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-6 py-3 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <Github className="h-4 w-4" />
                <span>View GitHub Profile</span>
              </a>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-2)] px-4 py-2.5 font-mono-code text-[11px] text-[var(--muted)]">
                <Award className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>Badges: Quickdraw · YOLO</span>
              </span>
            </div>

            <p className="mt-4 font-mono-code text-[10px] uppercase tracking-[0.12em] text-[var(--muted)]">
              Telemetry source:{' '}
              {telemetry.source === 'github-live' ? 'Live GitHub API' : 'Verified GitHub Snapshot'}
            </p>
          </motion.div>
        </FloatingElement>

        {/* Verified Upstream PRs */}
        <FloatingElement amplitude={5} duration={2.8} delay={0.15}>
          <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-lg">
            {GITHUB_PRS.map((group, idx) => (
              <div
                key={group.repo}
                className={`grid items-center gap-3 px-5 py-4 sm:grid-cols-[200px_1fr_90px] ${
                  idx !== GITHUB_PRS.length - 1 ? 'border-b border-[var(--border)]' : ''
                }`}
              >
                <div className="flex items-center gap-2 font-mono-code text-xs font-semibold text-[var(--text)]">
                  <GitPullRequest className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span>{group.repo}</span>
                </div>
                <div className="flex flex-wrap gap-x-3 gap-y-1 text-sm">
                  {group.prs.map((pr, pIdx) => (
                    <a
                      key={pr.url}
                      href={pr.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[var(--muted)] transition-colors hover:text-[var(--accent)] hover:underline"
                    >
                      {pr.label}
                      {pIdx < group.prs.length - 1 ? ' ·' : ''}
                    </a>
                  ))}
                </div>
                <div className="sm:text-right">
                  <span
                    className={`inline-block rounded-full px-2.5 py-0.5 font-mono-code text-[10px] font-bold tracking-[0.12em] ${
                      group.status === 'OPEN'
                        ? 'bg-[var(--accent)]/15 text-[var(--accent)]'
                        : 'bg-[var(--accent-2)]/15 text-[var(--accent-2)]'
                    }`}
                  >
                    {group.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </FloatingElement>
      </div>
    </section>
  );
}
