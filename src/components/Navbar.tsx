import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { KeyRound } from 'lucide-react';

const links = [
  { label: 'About this space', target: 'about' },
  { label: "What you'll find", target: 'discover' },
  { label: 'Meet Adithya', target: 'assistant' },
];

export function Logo() {
  return (
    <span className="relative inline-flex h-8 w-12 items-center justify-center" aria-hidden="true">
      <svg viewBox="0 0 48 24" className="h-7 w-11" fill="none">
        <defs>
          <linearGradient id="inf-gradient" x1="0" y1="0" x2="48" y2="24" gradientUnits="userSpaceOnUse">
            <stop stopColor="#a78bfa" />
            <stop offset="1" stopColor="#e9d5ff" />
          </linearGradient>
        </defs>
        <path
          d="M24 12c-3.5-5-6.5-7-10.5-7C7.5 5 3 8.8 3 12s4.5 7 10.5 7c4 0 7-2 10.5-7 3.5 5 6.5 7 10.5 7 6 0 10.5-3.8 10.5-7S30.5 5 24.5 5c-4 0-7 2-10.5 7z"
          stroke="url(#inf-gradient)"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.9"
        />
        <circle cx="24" cy="12" r="2.4" fill="#e9d5ff" />
      </svg>
    </span>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.header
      initial={{ y: -48, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass-strong py-3 shadow-[0_8px_40px_rgba(0,0,0,0.45)]' : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-3 text-left"
          aria-label="Back to top"
        >
          <Logo />
          <span className="hidden text-[0.7rem] font-bold uppercase tracking-[0.28em] text-slate-100 sm:block">
            The Journey Continues
          </span>
        </button>

        <nav className="flex items-center gap-1 sm:gap-2" aria-label="Main navigation">
          {links.map((link) => (
            <button
              key={link.target}
              onClick={() => scrollTo(link.target)}
              className="hidden rounded-full px-4 py-2 text-sm text-slate-300 transition hover:bg-white/5 hover:text-white md:block"
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => scrollTo('access')}
            className="ml-2 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-violet-500 px-4 py-2 text-sm font-semibold text-white shadow-[0_0_24px_rgba(139,92,246,0.4)] transition hover:shadow-[0_0_36px_rgba(139,92,246,0.6)] hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-glow sm:px-5"
          >
            <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Enter workspace</span>
            <span className="sm:hidden">Enter</span>
          </button>
        </nav>
      </div>
    </motion.header>
  );
}
