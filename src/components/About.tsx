import { motion } from 'framer-motion';
import { FolderGit2, Map, Route } from 'lucide-react';

const chapters = [
  {
    icon: FolderGit2,
    number: '01',
    title: 'Everything He Built',
    body: 'Explore his projects, products, codebases, architectures and the ideas behind them.',
  },
  {
    icon: Map,
    number: '02',
    title: 'Where Things Stand',
    body: 'Understand active work, completed milestones, pending tasks, known issues and next steps.',
  },
  {
    icon: Route,
    number: '03',
    title: 'The Bigger Picture',
    body: 'Discover why things were built, what was planned next, and how different projects connect.',
  },
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden py-28 sm:py-36">
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_80%_20%,rgba(139,92,246,0.1),transparent_65%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="mb-4 text-[0.7rem] font-semibold uppercase tracking-[0.35em] text-violet-soft">
            About this space
          </p>
          <h2 className="text-balance text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Not an ending. <span className="text-gradient-name">A continuation.</span>
          </h2>
          <p className="mt-6 text-base leading-relaxed text-slate-300 sm:text-lg">
            This isn't just a collection of files or project notes. It's an attempt to preserve the
            context behind the work — the decisions, the experiments, the unfinished ideas, the little
            details that might otherwise get lost.
          </p>
        </motion.div>

        <div className="relative mx-auto mt-20 max-w-3xl">
          {/* connecting thread */}
          <div
            className="absolute left-[27px] top-4 bottom-4 w-px bg-gradient-to-b from-violet-glow/50 via-violet-glow/20 to-transparent sm:left-1/2"
            aria-hidden="true"
          />

          <div className="space-y-14 sm:space-y-20">
            {chapters.map((chapter, i) => {
              const alignRight = i % 2 === 1;
              return (
                <motion.div
                  key={chapter.title}
                  initial={{ opacity: 0, y: 36 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-70px' }}
                  transition={{ duration: 0.75, ease: 'easeOut' }}
                  className={`relative flex items-start gap-6 sm:w-1/2 sm:gap-0 ${
                    alignRight ? 'sm:ml-auto sm:pl-14' : 'sm:pr-14 sm:text-right'
                  }`}
                >
                  {/* node on the thread */}
                  <span
                    className={`absolute left-0 top-1 flex h-14 w-14 items-center justify-center rounded-full border border-violet-glow/30 bg-midnight-900 shadow-[0_0_24px_rgba(139,92,246,0.35)] sm:left-auto ${
                      alignRight ? 'sm:-left-7' : 'sm:-right-7'
                    }`}
                    aria-hidden="true"
                  >
                    <chapter.icon className="h-5 w-5 text-violet-soft" />
                  </span>

                  <div className={alignRight ? '' : 'sm:ml-auto'}>
                    <span className="font-hand text-xl text-violet-glow/80">{chapter.number}</span>
                    <h3 className="mt-1 text-xl font-bold text-white sm:text-2xl">{chapter.title}</h3>
                    <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400 sm:inline-block">
                      {chapter.body}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
