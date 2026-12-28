import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Eye, EyeOff, KeyRound, Loader2, Lock, Mail, ShieldCheck } from 'lucide-react';
import { signInWithPassword } from '@/lib/auth';
import { isSupabaseConfigured } from '@/lib/supabase';
import Particles from './Particles';

const ACCESS_BG =
  'https://images.pexels.com/photos/11148009/pexels-photo-11148009.jpeg?auto=compress&cs=tinysrgb&w=1920';

export default function AccessGate() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setError(null);
    setSubmitting(true);
    const { error: authError } = await signInWithPassword(email.trim(), password);
    if (authError) {
      setError(authError);
      setSubmitting(false);
    }
    // On success the auth listener in useSession flips the app to the workspace view.
  };

  return (
    <section id="access" className="relative overflow-hidden py-28 sm:py-36">
      <div className="absolute inset-0" aria-hidden="true">
        <img src={ACCESS_BG} alt="" className="h-full w-full object-cover opacity-25" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-b from-midnight-950 via-midnight-950/85 to-midnight-950" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_50%_50%,rgba(139,92,246,0.16),transparent_70%)]" />
      </div>
      <Particles count={20} />

      <div className="relative mx-auto max-w-2xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.85, ease: 'easeOut' }}
          className="glass-strong gradient-border rounded-3xl p-8 shadow-[0_30px_90px_rgba(0,0,0,0.55)] sm:p-12"
        >
          <div className="text-center">
            <span
              className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600/40 to-fuchsia-500/20 ring-1 ring-violet-glow/40 animate-pulse-glow"
              aria-hidden="true"
            >
              <Lock className="h-6 w-6 text-violet-soft" />
            </span>
            <h2 className="mt-6 text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Ready to pick up <span className="text-gradient-name">where he left off?</span>
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-slate-300 sm:text-base">
              His workspace is protected. Enter the credentials to access the knowledge, projects and
              everything preserved here.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-9 space-y-5" noValidate>
            <div>
              <label htmlFor="access-email" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-400">
                Email
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" aria-hidden="true" />
                <input
                  id="access-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-white/10 bg-midnight-950/70 py-3.5 pl-11 pr-4 text-sm text-white placeholder:text-slate-600 transition focus:border-violet-glow/60 focus:outline-none focus:ring-2 focus:ring-violet-glow/30"
                />
              </div>
            </div>

            <div>
              <label htmlFor="access-password" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-400">
                Password
              </label>
              <div className="relative">
                <KeyRound className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" aria-hidden="true" />
                <input
                  id="access-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter the workspace password"
                  className="w-full rounded-xl border border-white/10 bg-midnight-950/70 py-3.5 pl-11 pr-12 text-sm text-white placeholder:text-slate-600 transition focus:border-violet-glow/60 focus:outline-none focus:ring-2 focus:ring-violet-glow/30"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-slate-500 transition hover:text-violet-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-glow"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" aria-hidden="true" /> : <Eye className="h-4 w-4" aria-hidden="true" />}
                </button>
              </div>
            </div>

            {error && (
              <motion.p
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                role="alert"
                className="rounded-xl border border-rose-400/25 bg-rose-500/10 px-4 py-3 text-sm leading-relaxed text-rose-200"
              >
                {error}
              </motion.p>
            )}

            <button
              type="submit"
              disabled={submitting || !isSupabaseConfigured}
              className="group flex w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-violet-600 via-violet-500 to-fuchsia-500 py-3.5 text-base font-semibold text-white shadow-[0_0_30px_rgba(139,92,246,0.45)] transition duration-300 hover:shadow-[0_0_46px_rgba(139,92,246,0.65)] hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-mist disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                  Unlocking...
                </>
              ) : (
                <>
                  Unlock Workspace
                  <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </>
              )}
            </button>

            {!isSupabaseConfigured && (
              <p className="text-center text-xs text-amber-200/80">
                Secure access is being set up. The unlock button will activate once authentication is connected.
              </p>
            )}
          </form>

          <p className="mt-7 flex items-center justify-center gap-2 text-xs text-slate-500">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-400/70" aria-hidden="true" />
            Private workspace · Restricted access
          </p>
        </motion.div>
      </div>
    </section>
  );
}
