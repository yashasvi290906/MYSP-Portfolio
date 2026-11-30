'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';
import { useTheme } from './ThemeProvider';

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'github', label: 'GitHub' },
  { id: 'contact', label: 'Contact' },
] as const;

export function Navbar() {
  const { theme, toggleTheme, reducedMotion, osReducedMotion, toggleReducedMotion } = useTheme();
  const [activeId, setActiveId] = useState<string>('about');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const menuBtnRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);

  // Scroll-spy: use IntersectionObserver so the active pill always matches
  // the section that is actually occupying the most of the visible viewport.
  useEffect(() => {
    // Map from section-id → how much of it is visible right now
    const ratios: Record<string, number> = {};

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios[entry.target.id] = entry.intersectionRatio;
        }
        // Pick the section with the highest visibility ratio
        let bestId = '';
        let bestRatio = -1;
        for (const link of NAV_LINKS) {
          const r = ratios[link.id] ?? 0;
          if (r > bestRatio) {
            bestRatio = r;
            bestId = link.id;
          }
        }
        if (bestId && bestRatio > 0) {
          setActiveId(bestId);
        }
      },
      {
        // Carve the viewport into 6 horizontal slices so we know which
        // section is dominating the view, not just touching the edge.
        threshold: [0, 0.1, 0.2, 0.35, 0.5, 0.65, 0.8, 1],
        // Shrink the detection zone by the navbar height so a section
        // only "activates" when it clears the top bar.
        rootMargin: '-72px 0px -10% 0px',
      }
    );

    for (const link of NAV_LINKS) {
      const el = document.getElementById(link.id);
      if (el) {
        ratios[link.id] = 0;
        observer.observe(el);
      }
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        menuBtnRef.current?.focus();
        return;
      }
      if (e.key === 'Tab' && drawerRef.current) {
        const focusables = Array.from(
          drawerRef.current.querySelectorAll<HTMLElement>('a[href], button:not(:disabled)')
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen]);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex items-center justify-between gap-3 px-4 py-4 sm:px-7">
        <a
          href="#hero"
          className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--nav-bg)] px-4 py-2 font-mono-code text-[11px] uppercase tracking-[0.14em] text-[var(--text)] backdrop-blur-md transition-colors hover:border-[var(--accent)]"
        >
          {PROFILE.shortName}
        </a>

        <nav
          aria-label="Primary navigation"
          className="pointer-events-auto hidden items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--nav-bg)] p-1.5 backdrop-blur-md md:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setActiveId(link.id)}
                className={`relative rounded-full px-3.5 py-1.5 font-mono-code text-[11px] uppercase tracking-[0.12em] transition-colors ${
                  isActive ? 'text-[var(--bg)] font-semibold' : 'text-[var(--muted)] hover:text-[var(--text)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-[var(--accent)]"
                  />
                )}
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--nav-bg)] px-3.5 py-2 font-mono-code text-[11px] uppercase tracking-[0.12em] text-[var(--text)] backdrop-blur-md transition-colors hover:border-[var(--accent)]"
          >
            {theme === 'light' ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
            <span>{theme === 'light' ? 'Dark' : 'Light'}</span>
          </button>

          <button
            type="button"
            onClick={toggleReducedMotion}
            aria-pressed={reducedMotion}
            className="hidden items-center rounded-full border border-[var(--border)] bg-[var(--nav-bg)] px-3.5 py-2 font-mono-code text-[11px] uppercase tracking-[0.12em] text-[var(--text)] backdrop-blur-md transition-colors hover:border-[var(--accent)] sm:inline-flex"
          >
            {osReducedMotion ? 'RM: ON (OS)' : `RM: ${reducedMotion ? 'ON' : 'OFF'}`}
          </button>

          <button
            ref={menuBtnRef}
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
            aria-label="Open navigation menu"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--nav-bg)] px-3.5 py-2 font-mono-code text-[11px] uppercase tracking-[0.12em] text-[var(--text)] backdrop-blur-md md:hidden"
          >
            <Menu className="h-3.5 w-3.5" />
            <span>Menu</span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            id="mobile-nav-drawer"
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[var(--bg)] p-6"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono-code text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
                Navigation
              </span>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  menuBtnRef.current?.focus();
                }}
                aria-label="Close navigation menu"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] px-3.5 py-2 font-mono-code text-xs text-[var(--text)]"
              >
                <X className="h-4 w-4" />
                <span>ESC</span>
              </button>
            </div>

            <nav className="flex flex-col gap-4">
              {NAV_LINKS.map((link, idx) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => {
                    setActiveId(link.id);
                    setDrawerOpen(false);
                  }}
                  className="font-display text-4xl font-bold tracking-tight text-[var(--text)] transition-colors hover:text-[var(--accent)]"
                >
                  <span className="mr-3 font-mono-code text-sm text-[var(--accent)]">
                    0{idx + 1}
                  </span>
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center justify-between border-t border-[var(--border)] pt-4 font-mono-code text-xs text-[var(--muted)]">
              <span>{PROFILE.handle}</span>
              <button
                type="button"
                onClick={toggleReducedMotion}
                className="rounded-full border border-[var(--border)] px-3 py-1.5 text-[var(--text)]"
              >
                {osReducedMotion ? 'RM: ON (OS)' : `RM: ${reducedMotion ? 'ON' : 'OFF'}`}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
