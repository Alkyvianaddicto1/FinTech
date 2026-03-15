import { create } from 'zustand';
import type { Session, User } from '@supabase/supabase-js';

import { supabase } from '@/src/services/supabaseClient';

export type UserProfile = {
  id: string;
  email: string;
  name?: string | null;
  points: number;
  streak: number;
};

type UserState = {
  initialized: boolean;
  session: Session | null;
  user: User | null;
  profile: UserProfile | null;
  setSession: (session: Session | null) => void;
  refreshProfile: () => Promise<void>;
  signOut: () => Promise<void>;
};

export const useUserStore = create<UserState>((set, get) => ({
  initialized: false,
  session: null,
  user: null,
  profile: null,

  setSession: (session) => {
    set({
      session,
      user: session?.user ?? null,
      initialized: true,
    });
  },

  refreshProfile: async () => {
    const currentUser = get().user;
    if (!currentUser) return;

    const { data, error } = await supabase
      .from('users')
      .select('id, email, name, points, streak')
      .eq('id', currentUser.id)
      .maybeSingle();

    if (error) {
      // eslint-disable-next-line no-console
      console.error('Failed to load user profile', error);
      return;
    }

    if (data) {
      set({
        profile: {
          id: data.id,
          email: data.email,
          name: data.name,
          points: data.points,
          streak: data.streak,
        },
      });
    }
  },

  signOut: async () => {
    await supabase.auth.signOut();
    set({
      session: null,
      user: null,
      profile: null,
    });
  },
}));

// Initialize auth listener once (called from root layout)
export async function initAuthListener() {
  const { setSession, refreshProfile } = useUserStore.getState();

  const {
    data: { session },
  } = await supabase.auth.getSession();
  setSession(session);
  if (session?.user) {
    await refreshProfile();
  }

  supabase.auth.onAuthStateChange(async (_event, newSession) => {
    setSession(newSession);
    if (newSession?.user) {
      await refreshProfile();
    }
  });
}

