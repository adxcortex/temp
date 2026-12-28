import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, X } from 'lucide-react';

export default function FloatingAssistant() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            role="dialog"
            aria-label="Message from Adithya"
            className="glass-strong gradient-border fixed bottom-24 right-5 z-50 w-[calc(100vw-2.5rem)] max-w-xs rounded-2xl p-5 shadow-[0_24px_60px_rgba(0,0,0,0.6)] sm:right-6"
          >
            <div className="flex items-start gap-3">
              <span
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500/70"
                aria-hidden="true"
              >
                <Bot className="h-4.5 w-4.5 h-5 w-5 text-white" />
              </span>
              <p className="text-sm leading-relaxed text-slate-200">
                Hey! I'm Adithya. Once you're inside the workspace, I'll be here to help you find your
                way around.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Close assistant message' : 'Open assistant message'}
        aria-expanded={open}
        className="fixed bottom-6 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-fuchsia-600/80 text-white shadow-[0_0_28px_rgba(139,92,246,0.55)] transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-mist sm:right-6 animate-breathe"
      >
        {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Bot className="h-6 w-6" aria-hidden="true" />}
      </button>
    </>
  );
}
