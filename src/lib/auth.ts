import { useEffect, useState } from 'react';
import { supabase } from './supabase';
import type { Session } from '@supabase/supabase-js';

export function useSession() {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      return;
    }

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
    });

    return () => subscription.unsubscribe();
  }, []);

  return { session, loading };
}

export async function signInWithPassword(email: string, password: string) {
  if (!supabase) {
    return { error: 'Authentication is not configured yet. Please try again later.' as string };
  }

  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    return { error: friendlyAuthError(error.message) };
  }
  return { error: null };
}

function friendlyAuthError(message: string): string {
  const lowered = message.toLowerCase();
  if (lowered.includes('invalid login') || lowered.includes('invalid credentials')) {
    return "That doesn't match the credentials for this workspace. Please double-check and try again.";
  }
  if (lowered.includes('email not confirmed')) {
    return 'This account still needs email confirmation before the workspace can be unlocked.';
  }
  if (lowered.includes('too many') || lowered.includes('rate')) {
    return 'Too many attempts just now. Take a short break and try again in a moment.';
  }
  return "That doesn't match the credentials for this workspace. Please double-check and try again.";
}
