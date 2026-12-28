import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Moon, Sparkles } from 'lucide-react';
import Particles from './Particles';

const HERO_BG =
  'https://images.pexels.com/photos/633409/pexels-photo-633409.jpeg?auto=compress&cs=tinysrgb&w=1920';
const RAIN_BG =
  'https://images.pexels.com/photos/9712656/pexels-photo-9712656.jpeg?auto=compress&cs=tinysrgb&w=1920';

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: 0.15 * i, ease: 'easeOut' as const },
  }),
};

export default function Hero() {
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      {/* Atmospheric background: developer desk at night */}
      <div className="absolute inset-0" aria-hidden="true">
        <img src={HERO_BG} alt="" className="h-full w-full object-cover" loading="eager" />
        <div className="absolute inset-0 bg-gradient-to-b from-midnight-950/85 via-midnight-950/75 to-midnight-950" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_40%,rgba(139,92,246,0.14),transparent_70%)]" />
        <img
          src={RAIN_BG}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-[0.14] mix-blend-screen"
          loading="lazy"
        />
      </div>
      <Particles count={30} />

      <div className="relative z-10 mx-auto w-full max-w-5xl px-5 pb-24 pt-32 sm:px-8">
        <motion.p
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mb-6 flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.35em] text-violet-soft"
        >
          <span className="h-px w-10 bg-violet-glow/60" aria-hidden="true" />
          A space built to keep things moving
        </motion.p>

        <motion.h1
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="text-balance text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-6xl lg:text-7xl"
        >
          Welcome...
          <span className="mt-3 block font-semibold leading-[1.15] text-slate-300 sm:mt-4">
            Is <span className="text-gradient-name">Adithyan Dileep</span> no more...?
          </span>
        </motion.h1>

        <motion.div custom={2} variants={fadeUp} initial="hidden" animate="show" className="mt-8 max-w-2xl space-y-4">
          <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
            This space exists for a simple reason. Sometimes people are away. Sometimes circumstances
            change. And sometimes, the people who started something aren't able to finish it themselves.
          </p>
          <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
            But the work, the ideas, the dreams and everything built along the way deserve a chance to
            continue.
          </p>
        </motion.div>

        {/* Assistant introduction card */}
        <motion.div
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="glass gradient-border mt-10 max-w-2xl rounded-2xl p-6 shadow-[0_20px_60px_rgba(0,0,0,0.45)] sm:p-8"
        >
          <div className="flex items-start gap-4">
            <span
              className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500/70 shadow-[0_0_20px_rgba(139,92,246,0.55)]"
              aria-hidden="true"
            >
              <Sparkles className="h-5 w-5 text-white" />
            </span>
            <div>
              <p className="font-hand text-2xl text-violet-mist">Hey, I'm Adithya.</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
                I'm his assistant. I've been created to help you understand his work, explore what he
                was building, find where things stand, and help you continue from wherever he left off.
              </p>
            </div>
          </div>
          <div className="mt-6 border-t border-violet-glow/15 pt-5">
            <p className="text-base font-semibold text-white sm:text-lg">"Make sure everything wasn't in vain."</p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
              Whatever he started, whatever he believed in, whatever he was building — let's give it a
              future.
            </p>
          </div>
        </motion.div>

        {/* CTAs */}
        <motion.div custom={4} variants={fadeUp} initial="hidden" animate="show" className="mt-10 flex flex-wrap items-center gap-4">
          <button
            onClick={() => scrollTo('access')}
            className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-violet-600 via-violet-500 to-fuchsia-500 px-7 py-3.5 text-base font-semibold text-white shadow-[0_0_36px_rgba(139,92,246,0.5)] transition duration-300 hover:shadow-[0_0_54px_rgba(139,92,246,0.7)] hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-mist"
          >
            Enter His Workspace
            <ArrowRight className="h-4.5 w-4.5 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </button>
          <button
            onClick={() => scrollTo('about')}
            className="rounded-full border border-white/15 px-7 py-3.5 text-base font-medium text-slate-200 transition duration-300 hover:border-violet-glow/50 hover:bg-white/5 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-glow"
          >
            Get to know this space
          </button>
        </motion.div>

        <motion.p
          custom={5}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mt-8 flex items-center gap-2 text-xs text-slate-500"
        >
          <Moon className="h-3.5 w-3.5" aria-hidden="true" />
          Built with care, kept alive by those who continue it.
        </motion.p>
      </div>

      <button
        onClick={() => scrollTo('about')}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 rounded-full p-2 text-slate-400 transition hover:text-violet-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-glow"
        aria-label="Scroll to next section"
      >
        <ChevronDown className="h-6 w-6 animate-bounce" aria-hidden="true" />
      </button>
    </section>
  );
}
