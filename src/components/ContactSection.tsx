'use client';

import { FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Linkedin, Mail, Send } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';
import { FloatingElement } from './FloatingElement';
import { useTheme } from './ThemeProvider';

export function ContactSection() {
  const { reducedMotion } = useTheme();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSending(true);
    setStatus(null);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, message }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (res.ok && data.ok) {
        setStatus({ type: 'ok', text: `Message sent automatically to ${PROFILE.email}.` });
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
      } else {
        setStatus({
          type: 'err',
          text: data.error || 'Could not send message automatically.',
        });
      }
    } catch {
      setStatus({ type: 'err', text: 'Network error while sending message.' });
    } finally {
      setSending(false);
    }
  };

  return (
    <footer
      id="contact"
      className="relative z-10 border-t border-[var(--border)] px-5 py-24 sm:px-8"
    >
      <div className="mx-auto max-w-[1280px]">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.84, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ type: 'spring', stiffness: 340, damping: 18 }}
          className="text-center"
        >
          <h2 className="font-display text-[clamp(2.2rem,4.5vw,3.4rem)] font-extrabold tracking-tight text-[var(--accent)]">
            Get In Touch
          </h2>
          <p className="mt-2 text-base text-[var(--muted)]">
            Have a project in mind? Let&apos;s talk!
          </p>
        </motion.div>

        <div className="mt-14 grid items-start gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          {/* Left: Let's Connect */}
          <FloatingElement amplitude={6} duration={2.6} className="space-y-5">
            <h3 className="font-display text-2xl font-bold text-[var(--text)]">
              Let&apos;s Connect
            </h3>
            <p className="max-w-md text-sm leading-relaxed text-[var(--muted)]">
              I&apos;m always open to backend engineering opportunities, applied AI/ML
              collaborations, or discussing systems architecture.
            </p>

            <div className="space-y-3.5 pt-2">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 transition-colors hover:border-[var(--accent)]"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--surface-2)] text-[var(--accent)]">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-mono-code text-[11px] uppercase tracking-[0.12em] text-[var(--muted)]">
                    Email
                  </div>
                  <div className="text-sm font-semibold text-[var(--text)]">{PROFILE.email}</div>
                </div>
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 transition-colors hover:border-[var(--accent)]"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--surface-2)] text-[var(--accent)]">
                  <Code2 className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-mono-code text-[11px] uppercase tracking-[0.12em] text-[var(--muted)]">
                    GitHub
                  </div>
                  <div className="text-sm font-semibold text-[var(--text)]">
                    github.com/yashasvi290906
                  </div>
                </div>
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 transition-colors hover:border-[var(--accent)]"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--surface-2)] text-[var(--accent)]">
                  <Linkedin className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-mono-code text-[11px] uppercase tracking-[0.12em] text-[var(--muted)]">
                    LinkedIn
                  </div>
                  <div className="text-sm font-semibold text-[var(--text)]">
                    {PROFILE.linkedinHandle}
                  </div>
                </div>
              </a>
            </div>
          </FloatingElement>

          {/* Right: Contact Form Card */}
          <FloatingElement amplitude={7} duration={2.8} delay={0.15}>
            <form
              onSubmit={handleSubmit}
              className="space-y-4 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-xl sm:p-8"
            >
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your Name"
              aria-label="Your Name"
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-2)] px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
            />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your Email"
              aria-label="Your Email"
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-2)] px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
            />
            <input
              type="text"
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Subject"
              aria-label="Subject"
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-2)] px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
            />
            <textarea
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Your Message"
              aria-label="Your Message"
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-2)] px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
            />
            <button
              type="submit"
              disabled={sending}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3.5 font-mono-code text-xs font-bold uppercase tracking-[0.12em] text-[var(--bg)] transition-transform hover:-translate-y-0.5 disabled:opacity-60"
            >
              <Send className="h-3.5 w-3.5" />
              <span>{sending ? 'Sending...' : 'Send Message'}</span>
            </button>
            {status && (
              <p
                aria-live="polite"
                className={`text-center font-mono-code text-[11px] ${
                  status.type === 'ok' ? 'text-[var(--accent-2)]' : 'text-[var(--accent)]'
                }`}
              >
                {status.text}
              </p>
            )}
          </form>
          </FloatingElement>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-6 font-mono-code text-[11px] text-[var(--muted)]">
          <span>{PROFILE.fullName}</span>
          <span>GitHub-verified portfolio · ResQ · VYOM · RAILBLOCK</span>
        </div>
      </div>
    </footer>
  );
}
