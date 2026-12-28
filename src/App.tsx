import { Logo } from './components/Navbar';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import AssistantSection from './components/AssistantSection';
import AccessGate from './components/AccessGate';
import FinalSection from './components/FinalSection';
import FloatingAssistant from './components/FloatingAssistant';
import Workspace from './components/Workspace';
import { useSession } from './lib/auth';
import { supabase } from './lib/supabase';

function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 text-center sm:flex-row sm:px-8 sm:text-left">
        <div className="flex items-center gap-3">
          <Logo />
          <span className="text-xs uppercase tracking-[0.25em] text-slate-500">The Journey Continues</span>
        </div>
        <p className="text-xs text-slate-600">Preserved with care. Carried forward by you.</p>
      </div>
    </footer>
  );
}

export default function App() {
  const { session, loading } = useSession();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-midnight-950">
        <div
          className="h-10 w-10 animate-spin rounded-full border-2 border-violet-glow/30 border-t-violet-glow"
          role="status"
          aria-label="Loading"
        />
      </div>
    );
  }

  if (session?.user) {
    return (
      <Workspace
        email={session.user.email ?? ''}
        onSignOut={() => supabase?.auth.signOut()}
      />
    );
  }

  return (
    <div className="relative min-h-screen bg-midnight-950">
      <Navbar />
      <main>
        <Hero />
        <About />
        <AssistantSection />
        <AccessGate />
        <FinalSection />
      </main>
      <Footer />
      <FloatingAssistant />
    </div>
  );
}
