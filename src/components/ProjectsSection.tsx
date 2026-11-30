'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, ChevronDown, ExternalLink, GitBranch } from 'lucide-react';
import { PROJECTS, ProjectInfo } from '@/data/portfolio';
import { ArchitectureTheater } from './ArchitectureTheater';
import { FloatingElement } from './FloatingElement';
import { useTheme } from './ThemeProvider';

function ProjectCard({ project, index }: { project: ProjectInfo; index: number }) {
  const [activeImg, setActiveImg] = useState(0);
  const [workflowOpen, setWorkflowOpen] = useState(false);
  const { reducedMotion } = useTheme();
  const currentShot = project.screenshots[activeImg] || project.screenshots[0];

  return (
    <FloatingElement amplitude={6} duration={2.7 + index * 0.25} delay={index * 0.15}>
      <motion.article
        initial={reducedMotion ? false : { opacity: 0, scale: 0.86, y: 28 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        whileHover={reducedMotion ? undefined : { y: -4 }}
        viewport={{ once: false, amount: 0.1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20, delay: index * 0.04 }}
        className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-xl sm:p-9"
      >
      <div className="grid items-start gap-8 lg:grid-cols-[1.05fr_1.15fr]">
        {/* Left Details */}
        <div className="space-y-5">
          <div>
            <p className="font-mono-code text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
              {project.index} · {project.eyebrow}
            </p>
            <h3 className="font-display mt-2 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
              {project.title}
            </h3>
            <p className="mt-2 text-base font-medium text-[var(--text)]">{project.tagline}</p>
          </div>

          <p className="text-sm leading-relaxed text-[var(--muted)]">{project.description}</p>

          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-3 py-1 font-mono-code text-[11px] text-[var(--text)]"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="rounded-xl border border-[var(--accent)]/30 bg-[var(--bg-2)] p-4">
            <div className="flex items-center gap-2 font-mono-code text-[11px] uppercase tracking-[0.12em] text-[var(--accent)]">
              <AlertTriangle className="h-3.5 w-3.5" />
              <span>{project.limitationLabel}</span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)]">
              {project.limitation}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => setWorkflowOpen((o) => !o)}
              aria-expanded={workflowOpen}
              aria-controls={`workflow-${project.id}`}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 font-mono-code text-xs font-semibold uppercase tracking-[0.1em] transition-colors ${
                workflowOpen
                  ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--bg)]'
                  : 'border-[var(--accent)]/50 bg-[var(--surface-2)] text-[var(--accent)] hover:border-[var(--accent)]'
              }`}
            >
              <GitBranch className="h-3.5 w-3.5" />
              <span>Architecture Workflow</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  workflowOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-mono-code text-xs uppercase tracking-[0.12em] text-[var(--muted)] hover:text-[var(--accent)] hover:underline"
            >
              <span>Inspect Source</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Right Interactive Screenshot Frame */}
        <div className="space-y-3">
          <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-2)]">
            <img
              src={currentShot.src}
              alt={currentShot.alt}
              className="aspect-[16/10] w-full object-cover object-top transition-opacity duration-300"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono-code text-[11px] text-[var(--muted)]">
              {currentShot.caption}
            </span>
            {project.screenshots.length > 1 && (
              <div className="flex gap-1.5">
                {project.screenshots.map((shot, idx) => (
                  <button
                    key={shot.src}
                    type="button"
                    onClick={() => setActiveImg(idx)}
                    aria-label={`View screenshot ${idx + 1}: ${shot.caption}`}
                    className={`rounded-md border px-2.5 py-1 font-mono-code text-[10px] transition-colors ${
                      activeImg === idx
                        ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--bg)] font-bold'
                        : 'border-[var(--border)] bg-[var(--surface-2)] text-[var(--muted)] hover:text-[var(--text)]'
                    }`}
                  >
                    0{idx + 1}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Expandable Per-Project Architecture Workflow */}
      <AnimatePresence initial={false}>
        {workflowOpen && (
          <motion.div
            id={`workflow-${project.id}`}
            initial={reducedMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="mt-7 border-t border-[var(--border)] pt-7">
              <ArchitectureTheater projectId={project.id} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      </motion.article>
    </FloatingElement>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="relative z-10 border-t border-[var(--border)] px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-[1280px] space-y-10">
        <div>
          <p className="font-mono-code text-[11px] uppercase tracking-[0.16em] text-[var(--accent)]">
            03 // FEATURED PROJECTS
          </p>
          <h2 className="font-display mt-2 text-[clamp(1.9rem,3.5vw,2.8rem)] font-bold tracking-tight text-[var(--text)]">
            Featured Projects
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-[var(--muted)]">
            Ordered by architectural scope: ResQ, VYOM, and RAILBLOCK. Click{' '}
            <strong className="text-[var(--text)]">Architecture Workflow</strong> inside any project
            card to step through its live system execution.
          </p>
        </div>

        <div className="space-y-8">
          {PROJECTS.map((proj, idx) => (
            <ProjectCard key={proj.id} project={proj} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
