import { motion } from 'framer-motion';
import { BadgeCheck, Bot, ShieldAlert, User } from 'lucide-react';
import Particles from './Particles';

const conversation = [
  {
    from: 'visitor' as const,
    text: 'What was he working on before he left?',
  },
  {
    from: 'adithya' as const,
    text: 'Let me walk you through his active projects and the latest recorded progress.',
  },
  {
    from: 'visitor' as const,
    text: 'The deployment is failing. Any idea why?',
  },
  {
    from: 'adithya' as const,
    text: "Let's look at the deployment notes, previous fixes and the known infrastructure issues.",
  },
  {
    from: 'visitor' as const,
    text: 'What should I work on next?',
  },
  {
    from: 'adithya' as const,
    text: "I'll help you identify the highest-priority unfinished tasks.",
  },
];

export default function AssistantSection() {
  return (
    <section id="assistant" className="relative overflow-hidden py-28 sm:py-36">
      <Particles count={18} />
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_55%_55%_at_15%_50%,rgba(139,92,246,0.12),transparent_65%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <p className="mb-4 text-[0.7rem] font-semibold uppercase tracking-[0.35em] text-violet-soft">
            Meet your assistant
          </p>
          <h2 className="text-balance text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            You won't have to <span className="text-gradient-name">figure everything out alone.</span>
          </h2>

          <div className="mt-7 space-y-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            <p>
              I'm Adithya. Think of me as the person you can ask when something doesn't make sense.
            </p>
            <p>
              I can help you understand the projects, locate important information, explain technical
              decisions, identify unfinished tasks and guide you through the next steps.
            </p>
            <p className="text-slate-200">
              You can ask me questions naturally. No need to understand everything before you begin.
            </p>
          </div>

          <div className="glass mt-8 flex items-start gap-3 rounded-xl border-amber-400/20 bg-amber-400/5 p-4">
            <ShieldAlert className="mt-0.5 h-4.5 w-4.5 h-5 w-5 shrink-0 text-amber-300/90" aria-hidden="true" />
            <p className="text-xs leading-relaxed text-amber-100/80 sm:text-sm">
              Adithya answers only from documented project information, and will always distinguish
              between what is verified and what is simply not known yet.
            </p>
          </div>
        </motion.div>

        {/* Mock chat */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="glass gradient-border relative rounded-3xl p-5 shadow-[0_24px_70px_rgba(0,0,0,0.5)] sm:p-6"
        >
          <div className="flex items-center gap-3 border-b border-white/10 pb-4">
            <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500/70 shadow-[0_0_16px_rgba(139,92,246,0.5)]">
              <Bot className="h-5 w-5 text-white" aria-hidden="true" />
              <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-midnight-900 bg-emerald-400" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-bold text-white">Adithya</p>
              <p className="text-xs text-emerald-400/90">Continuity assistant · online</p>
            </div>
          </div>

          <div className="mt-5 space-y-4">
            {conversation.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.18 }}
                className={`flex items-end gap-2.5 ${msg.from === 'visitor' ? 'flex-row-reverse' : ''}`}
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                    msg.from === 'visitor'
                      ? 'bg-white/10 text-slate-300'
                      : 'bg-gradient-to-br from-violet-500 to-fuchsia-500/70 text-white'
                  }`}
                  aria-hidden="true"
                >
                  {msg.from === 'visitor' ? <User className="h-3.5 w-3.5" /> : <Bot className="h-3.5 w-3.5" />}
                </span>
                <p
                  className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    msg.from === 'visitor'
                      ? 'rounded-br-sm bg-white/[0.07] text-slate-200'
                      : 'rounded-bl-sm bg-gradient-to-br from-violet-600/35 to-violet-800/25 text-violet-mist ring-1 ring-violet-glow/25'
                  }`}
                >
                  {msg.text}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="mt-5 flex items-center gap-2 rounded-full border border-white/10 bg-midnight-950/60 px-4 py-2.5">
            <span className="text-sm text-slate-500">Ask Adithya anything about the work...</span>
            <BadgeCheck className="ml-auto h-4 w-4 text-violet-glow" aria-hidden="true" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
