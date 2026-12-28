import { motion } from 'framer-motion';
import { Bot, FolderGit2, LayoutDashboard, ListTodo, LogOut, Map } from 'lucide-react';
import Particles from './Particles';

interface WorkspaceProps {
  email: string;
  onSignOut: () => void;
}

const tiles = [
  { icon: FolderGit2, title: 'Projects', note: 'Explore everything he built' },
  { icon: Map, title: 'Status board', note: 'Where each effort stands today' },
  { icon: ListTodo, title: 'Open threads', note: 'Unfinished tasks and next steps' },
];

export default function Workspace({ email, onSignOut }: WorkspaceProps) {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <div
        className="absolute inset-0 bg-gradient-hero"
        aria-hidden="true"
      />
      <Particles count={40} />

      <header className="glass-strong relative z-10 flex items-center justify-between px-5 py-4 sm:px-8">
        <div className="flex items-center gap-3">
          <LayoutDashboard className="h-5 w-5 text-violet-soft" aria-hidden="true" />
          <span className="text-sm font-bold uppercase tracking-[0.22em] text-white">Workspace</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden text-xs text-slate-400 sm:block">{email}</span>
          <button
            onClick={onSignOut}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-slate-200 transition hover:border-rose-400/40 hover:bg-rose-500/10 hover:text-rose-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-glow"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            Leave workspace
          </button>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <p className="font-hand text-3xl text-violet-mist">Welcome back.</p>
          <h1 className="mt-3 text-balance text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            The journey continues — <span className="text-gradient-name">with you now.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300">
            Everything preserved here is ready to be explored. Start with a project, check where things
            stand, or ask Adithya to point you to the most important next step.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {tiles.map((tile, i) => (
            <motion.button
              key={tile.title}
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.12, ease: 'easeOut' }}
              className="glass gradient-border group rounded-2xl p-7 text-left transition duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_rgba(139,92,246,0.2)] focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-glow"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600/40 to-fuchsia-500/20 ring-1 ring-violet-glow/30">
                <tile.icon className="h-6 w-6 text-violet-soft" aria-hidden="true" />
              </span>
              <h2 className="mt-5 text-lg font-bold text-white">{tile.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{tile.note}</p>
            </motion.button>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6, ease: 'easeOut' }}
          className="glass mt-12 flex items-start gap-4 rounded-2xl p-6"
        >
          <span
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500/70 shadow-[0_0_18px_rgba(139,92,246,0.5)]"
            aria-hidden="true"
          >
            <Bot className="h-5 w-5 text-white" />
          </span>
          <div>
            <p className="font-hand text-2xl text-violet-mist">I'm here whenever you need me.</p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
              Ask me about any project, any decision, any unfinished thread — I'll ground every answer
              in what's actually documented, and tell you plainly when something isn't known yet.
            </p>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
