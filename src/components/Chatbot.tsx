'use client';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  MessageCircle,
  X,
  Send,
  RotateCcw,
  RefreshCw,
  ChevronRight,
  Rocket,
  BookOpen,
  TrendingUp,
  ShieldCheck,
} from 'lucide-react';
import ChatMarkdown from '@/components/ui/ChatMarkdown';

type Msg = { role: 'user' | 'assistant'; content: string; error?: boolean; at?: number };

const GREETING: Msg = {
  role: 'assistant',
  content:
    "Hi, I'm the Hatch & Trade AI assistant. Ask me about EtsyBoostPro, our products, pricing, or how to get your Etsy shop selling.",
};

const SUGGESTIONS: { label: string; icon: typeof Rocket }[] = [
  { label: 'Which product should I start with?', icon: Rocket },
  { label: 'How does the Shop Read work?', icon: BookOpen },
  { label: "Why isn't my Etsy shop selling?", icon: TrendingUp },
  { label: "What's your refund policy?", icon: ShieldCheck },
];

const STORE_KEY = 'ht_chat_v1';

function formatTime(at?: number) {
  if (!at) return '';
  return new Date(at).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([GREETING]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length) setMessages(parsed);
      }
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(messages));
    } catch {}
  }, [messages]);

  // Keep the latest message in view.
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
  }, [messages, loading, open]);

  // Focus input on open + close on Escape.
  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 350);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  // Lock background scroll on mobile while the bottom-sheet is open.
  useEffect(() => {
    if (!open || typeof window === 'undefined') return;
    if (!window.matchMedia('(max-width: 639px)').matches) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  // Auto-grow the textarea up to ~5 lines.
  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 116) + 'px';
  }, [input]);

  async function requestReply(history: Msg[]) {
    setLoading(true);
    try {
      const base = process.env.NEXT_PUBLIC_CHATBOT_URL?.replace(/\/$/, '') || '';
      const res = await fetch(`${base}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history.filter((m) => m.content !== GREETING.content) }),
      });
      const data = await res.json();
      setMessages((m) => [
        ...m,
        {
          role: 'assistant',
          content: res.ok ? data.reply : data.error || 'Something went wrong. Please try again.',
          error: !res.ok,
          at: Date.now(),
        },
      ]);
    } catch {
      setMessages((m) => [
        ...m,
        {
          role: 'assistant',
          content: 'Network error. Please check your connection and try again.',
          error: true,
          at: Date.now(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function send(text: string) {
    const content = text.trim();
    if (!content || loading) return;
    const next = [...messages, { role: 'user' as const, content, at: Date.now() }];
    setMessages(next);
    setInput('');
    requestReply(next);
  }

  function retry() {
    if (loading) return;
    // Drop the trailing errored assistant turn(s) and resend the last user message.
    const trimmed = [...messages];
    while (trimmed.length && trimmed[trimmed.length - 1].role === 'assistant') trimmed.pop();
    if (!trimmed.length) return;
    setMessages(trimmed);
    requestReply(trimmed);
  }

  const reset = () => {
    setMessages([GREETING]);
    setInput('');
    try {
      localStorage.removeItem(STORE_KEY);
    } catch {}
    setTimeout(() => inputRef.current?.focus(), 50);
  };

  const fresh = messages.length <= 1;

  return (
    <>
      {/* Launcher + hint */}
      <div className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-[150] flex flex-col items-end gap-3">
        <AnimatePresence>
          {!open && (
            <motion.button
              key="hint"
              initial={{ opacity: 0, x: 14, scale: 0.92 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 14, scale: 0.92 }}
              transition={{ delay: 1.3, type: 'spring', stiffness: 260, damping: 22 }}
              onClick={() => setOpen(true)}
              className="hidden sm:block max-w-[230px] rounded-2xl rounded-br-md border border-ink/5 bg-white px-3.5 py-2 text-left text-[13px] font-medium text-ink shadow-lg shadow-ink/5"
            >
              👋 Need a hand? <span className="text-orange-600">Ask me anything</span>
            </motion.button>
          )}
        </AnimatePresence>

        <motion.button
          onClick={() => setOpen((o) => !o)}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.8, type: 'spring', stiffness: 240, damping: 20 }}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          aria-label={open ? 'Close AI assistant' : 'Open Hatch & Trade AI assistant'}
          aria-expanded={open}
          className="relative grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-orange-400 to-orange-600 text-white shadow-lg shadow-orange-500/40 transition-shadow hover:shadow-xl hover:shadow-orange-500/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange/60 focus-visible:ring-offset-2 sm:h-[60px] sm:w-[60px]"
        >
          {!open && <span className="absolute inset-0 animate-ping rounded-full bg-orange-400/40" />}
          <AnimatePresence mode="wait" initial={false}>
            {open ? (
              <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
                <X size={24} strokeWidth={2.2} />
              </motion.span>
            ) : (
              <motion.span key="c" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
                <MessageCircle size={25} strokeWidth={1.9} />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Mobile backdrop */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[149] bg-ink/40 backdrop-blur-[2px] sm:hidden"
            aria-hidden
          />
        )}
      </AnimatePresence>

      {/* Panel — full-width bottom sheet on mobile, floating card on desktop */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 28, scale: 0.98 }}
            transition={{ type: 'spring', damping: 30, stiffness: 320 }}
            role="dialog"
            aria-modal="true"
            aria-label="Hatch & Trade AI Assistant"
            className="fixed z-[150] flex flex-col overflow-hidden bg-cream shadow-2xl
              inset-x-0 bottom-0 h-[94dvh] max-h-[94dvh] rounded-t-[1.75rem] border-t border-ink/10
              sm:inset-x-auto sm:bottom-[5rem] sm:right-5 sm:h-[680px] sm:max-h-[86vh] sm:w-[440px] sm:max-w-[calc(100vw-2.5rem)] sm:rounded-3xl sm:border sm:border-ink/10"
          >
            {/* Grab handle (mobile only) */}
            <div className="sm:hidden flex justify-center pt-2.5 pb-1 bg-ink">
              <span className="h-1 w-10 rounded-full bg-cream/25" />
            </div>

            {/* Header */}
            <div className="relative overflow-hidden bg-gradient-to-br from-ink via-ink to-[#2a201a] text-cream px-4 py-3.5 flex items-center gap-3 shrink-0">
              <span className="pointer-events-none absolute -right-8 -top-10 h-28 w-28 rounded-full bg-orange-500/25 blur-2xl" />
              <span className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-orange/60 to-transparent" />
              <div className="relative grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-orange-400 to-orange-600 text-white shadow-md shadow-orange-500/30">
                <Rocket size={18} />
                <span className="absolute -bottom-0.5 -right-0.5 flex h-3.5 w-3.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-ink bg-green-400" />
                </span>
              </div>
              <div className="relative flex-1 min-w-0">
                <p className="font-display font-semibold leading-tight text-[15px]">Hatch &amp; Trade</p>
                <p className="text-[11px] text-cream/60">AI Assistant · online</p>
              </div>
              <button onClick={reset} aria-label="Reset conversation" title="Start over" className="relative w-9 h-9 grid place-items-center rounded-full text-cream/70 hover:bg-white/10 hover:text-cream active:bg-white/15 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40">
                <RotateCcw size={16} />
              </button>
              <button onClick={() => setOpen(false)} aria-label="Close" className="relative w-9 h-9 grid place-items-center rounded-full text-cream/70 hover:bg-white/10 hover:text-cream active:bg-white/15 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40">
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              role="log"
              aria-live="polite"
              aria-relevant="additions"
              data-lenis-prevent
              className="flex-1 min-h-0 overflow-y-auto overscroll-contain chat-scroll px-4 py-4 space-y-3.5 bg-gradient-to-b from-cream to-[#f4ece1]"
            >
              {messages.map((m, i) => {
                const isLast = i === messages.length - 1;
                const isUser = m.role === 'user';
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className={`flex gap-2 ${isUser ? 'flex-row-reverse' : ''}`}
                  >
                    {!isUser && (
                      <div className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gradient-to-br from-orange-400 to-orange-600 text-white shadow-sm">
                        <Rocket size={14} />
                      </div>
                    )}
                    <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} min-w-0`}>
                      <div
                        className={`max-w-[100%] px-3.5 py-2.5 text-sm break-words ${
                          isUser
                            ? 'bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-2xl rounded-br-md shadow-sm'
                            : m.error
                              ? 'bg-red-50 text-red-700 border border-red-200 rounded-2xl rounded-bl-md'
                              : 'bg-white text-ink border border-ink/5 rounded-2xl rounded-bl-md shadow-sm'
                        }`}
                      >
                        {m.role === 'assistant' && !m.error ? (
                          <ChatMarkdown text={m.content} onNavigate={() => setOpen(false)} />
                        ) : (
                          <span className="leading-relaxed whitespace-pre-wrap">{m.content}</span>
                        )}
                      </div>

                      {m.at && !m.error && (
                        <span className="mt-1 px-1 text-[10px] text-ink/35">{formatTime(m.at)}</span>
                      )}

                      {m.error && isLast && !loading && (
                        <button
                          onClick={retry}
                          className="mt-1.5 inline-flex items-center gap-1.5 text-[12px] font-medium text-ink/60 hover:text-orange transition focus-visible:outline-none"
                        >
                          <RefreshCw size={12} /> Try again
                        </button>
                      )}
                    </div>
                  </motion.div>
                );
              })}

              {loading && (
                <div className="flex gap-2">
                  <div className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gradient-to-br from-orange-400 to-orange-600 text-white shadow-sm">
                    <Rocket size={14} />
                  </div>
                  <div className="bg-white border border-ink/5 rounded-2xl rounded-bl-md px-4 py-3.5 flex gap-1.5 shadow-sm">
                    {[0, 1, 2].map((d) => (
                      <span key={d} className="w-2 h-2 rounded-full bg-orange/50 animate-bounce" style={{ animationDelay: `${d * 0.15}s` }} />
                    ))}
                  </div>
                </div>
              )}

              {fresh && !loading && (
                <div className="pt-1 space-y-2 pl-9">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-ink/40 pl-1">Try asking</p>
                  {SUGGESTIONS.map((s, idx) => {
                    const Icon = s.icon;
                    return (
                      <motion.button
                        key={s.label}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.05 * idx + 0.1 }}
                        onClick={() => send(s.label)}
                        className="group flex w-full items-center gap-2.5 rounded-xl border border-ink/10 bg-white px-3 py-2.5 text-left text-[13px] text-ink/80 shadow-sm transition hover:border-orange/50 hover:bg-orange-50 hover:text-orange-700 active:scale-[0.99] focus-visible:outline-none focus-visible:border-orange/50"
                      >
                        <Icon size={16} className="shrink-0 text-orange-500" />
                        <span className="flex-1">{s.label}</span>
                        <ChevronRight size={16} className="shrink-0 text-orange-300 transition group-hover:translate-x-0.5 group-hover:text-orange-500" />
                      </motion.button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] bg-white border-t border-ink/10 shrink-0"
            >
              <div className="flex items-end gap-2 rounded-3xl bg-cream px-2 py-1 transition focus-within:ring-2 focus-within:ring-orange/30">
                <textarea
                  ref={inputRef}
                  rows={1}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      send(input);
                    }
                  }}
                  placeholder="Ask about EtsyBoostPro…"
                  aria-label="Type your message"
                  autoComplete="off"
                  enterKeyHint="send"
                  maxLength={1000}
                  className="max-h-[116px] flex-1 min-w-0 resize-none bg-transparent px-2.5 py-2 text-[15px] sm:text-sm outline-none placeholder:text-ink/40"
                />
                <motion.button
                  type="submit"
                  disabled={loading || !input.trim()}
                  whileTap={{ scale: 0.9 }}
                  className="mb-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-orange-500 to-orange-600 text-white shadow-sm transition hover:shadow-md hover:shadow-orange-500/30 disabled:from-neutral-300 disabled:to-neutral-300 disabled:shadow-none disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange/60"
                  aria-label="Send message"
                >
                  <Send size={16} />
                </motion.button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
