'use client';

import { FormEvent, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Send, Sparkles, X } from 'lucide-react';
import { AI_KB } from '@/data/portfolio';

interface ChatMessage {
  id: number;
  role: 'user' | 'bot';
  text: string;
  sourceUrl?: string;
  sourceLabel?: string;
}

const QUICK_PROMPTS = [
  'Tell me about VYOM',
  'What are his AI/ML projects?',
  'What internships has he done?',
  'Why should we hire Yashasvi?',
];

export function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 0,
      role: 'bot',
      text: "Hi! I'm Yashasvi's AI portfolio assistant. Ask me anything about his projects, skills, internships or career — or pick a topic below to get started.",
    },
  ]);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const fabRef = useRef<HTMLButtonElement | null>(null);
  const bodyRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        fabRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [messages, open]);

  const ask = (query: string) => {
    const trimmed = query.trim();
    if (!trimmed) return;
    const lower = trimmed.toLowerCase();
    const hit = AI_KB.find((item) => item.keywords.some((kw) => lower.includes(kw)));

    const userMsg: ChatMessage = { id: Date.now(), role: 'user', text: trimmed };
    const botMsg: ChatMessage = hit
      ? {
          id: Date.now() + 1,
          role: 'bot',
          text: hit.answer,
          sourceUrl: hit.sourceUrl,
          sourceLabel: hit.sourceLabel,
        }
      : {
          id: Date.now() + 1,
          role: 'bot',
          text: "I don't have verified details on that specific topic yet. For the latest, check Yashasvi's GitHub or LinkedIn directly.",
        };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    ask(input);
  };

  return (
    <>
      <button
        ref={fabRef}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="ai-assistant-drawer"
        className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-3 font-mono-code text-xs font-bold uppercase tracking-[0.1em] text-[var(--bg)] shadow-2xl transition-transform hover:-translate-y-0.5"
      >
        <Sparkles className="h-3.5 w-3.5" />
        <span>Chat with Me!</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.aside
            id="ai-assistant-drawer"
            role="dialog"
            aria-modal="false"
            aria-label="AI Assistant Prototype"
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="fixed right-5 bottom-20 z-50 flex w-[min(370px,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--bg-2)] px-4 py-3">
              <span className="font-mono-code text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--accent)]">
                YASHASVI'S ASSISTANT
              </span>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  fabRef.current?.focus();
                }}
                aria-label="Close assistant"
                className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] px-2.5 py-1 font-mono-code text-[10px] text-[var(--text)]"
              >
                <X className="h-3 w-3" />
                <span>ESC</span>
              </button>
            </div>

            <div
              ref={bodyRef}
              aria-live="polite"
              className="flex max-h-72 flex-col gap-2.5 overflow-y-auto p-4 text-xs"
            >
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`rounded-xl px-3.5 py-2.5 leading-relaxed ${
                    m.role === 'user'
                      ? 'self-end bg-[var(--accent)] font-medium text-[var(--bg)]'
                      : 'self-start border border-[var(--border)] bg-[var(--bg-2)] text-[var(--text)]'
                  }`}
                >
                  <p>{m.text}</p>
                  {m.sourceUrl && (
                    <a
                      href={m.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1 font-mono-code text-[10px] text-[var(--accent)] hover:underline"
                    >
                      <span>{m.sourceLabel}</span>
                      <ExternalLink className="h-2.5 w-2.5" />
                    </a>
                  )}
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-1.5 border-t border-[var(--border)] bg-[var(--bg-2)] px-3 py-2">
              {QUICK_PROMPTS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => ask(q)}
                  className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono-code text-[10px] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--text)]"
                >
                  {q}
                </button>
              ))}
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-[var(--border)] bg-[var(--surface)] p-3"
            >
              <input
                ref={inputRef}
                type="text"
                maxLength={200}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about VYOM, ResQ, skills, internships..."
                aria-label="Ask a question"
                className="flex-1 rounded-lg border border-[var(--border)] bg-[var(--bg-2)] px-3 py-2 text-xs text-[var(--text)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send question"
                className="inline-flex items-center justify-center rounded-lg bg-[var(--accent)] p-2 text-[var(--bg)]"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
