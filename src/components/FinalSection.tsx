import { motion } from 'framer-motion';
import { ArrowRight, Compass } from 'lucide-react';
import Particles from './Particles';

const FINAL_BG =
  'https://images.pexels.com/photos/622164/pexels-photo-622164.jpeg?auto=compress&cs=tinysrgb&w=1920';

export default function FinalSection() {
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section className="relative flex min-h-[90vh] items-center overflow-hidden py-28">
      <div className="absolute inset-0" aria-hidden="true">
        <img src={FINAL_BG} alt="" className="h-full w-full object-cover opacity-30" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-b from-midnight-950 via-midnight-950/80 to-midnight-950" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_50%_60%,rgba(139,92,246,0.18),transparent_70%)]" />
      </div>
      <Particles count={34} />

      <div className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          <span
            className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-violet-glow/30 bg-violet-500/10 animate-float-slow"
            aria-hidden="true"
          >
            <Compass className="h-7 w-7 text-violet-soft" />
          </span>

          <h2 className="mt-10 text-balance text-3xl font-extrabold leading-[1.2] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Some journeys don't have to end with{' '}
            <span className="text-gradient-name">the person who started them.</span>
          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Good work deserves to live on. Ideas deserve to be explored. And dreams deserve someone
            willing to carry them forward.
          </p>

          <p className="font-hand mt-10 text-3xl text-violet-mist sm:text-4xl">
            "Where he left off, we'll take it from here."
          </p>

          <button
            onClick={() => scrollTo('access')}
            className="group mt-12 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-violet-600 via-violet-500 to-fuchsia-500 px-9 py-4 text-lg font-semibold text-white shadow-[0_0_40px_rgba(139,92,246,0.55)] transition duration-300 hover:shadow-[0_0_60px_rgba(139,92,246,0.75)] hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-mist"
          >
            Continue the Journey
            <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden="true" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
