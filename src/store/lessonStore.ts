import { create } from 'zustand';

import { supabase } from '@/src/services/supabaseClient';
import { loadLessonsFromCache, saveLessonsToCache } from '@/src/services/offline';

export type Lesson = {
  id: string;
  title: string;
  content: {
    explanation: string;
    example?: string;
    quiz?: {
      question: string;
      options: string[];
      correctIndex: number;
    };
  };
  category: string;
  difficulty: number;
  duration_sec: number;
  image_url?: string | null;
  is_premium: boolean;
};

type LessonState = {
  loading: boolean;
  lessons: Lesson[];
  error?: string;
  fetchFeed: () => Promise<void>;
};

export const useLessonStore = create<LessonState>((set) => ({
  loading: false,
  lessons: [],
  error: undefined,

  fetchFeed: async () => {
    set({ loading: true, error: undefined });

    const cached = await loadLessonsFromCache();
    if (cached && cached.length > 0) {
      set({ lessons: cached, loading: false });
    }

    const { data, error } = await supabase
      .from('lessons')
      .select('*')
      .order('difficulty', { ascending: true })
      .order('created_at', { ascending: false })
      .limit(50);

    if (error) {
      // eslint-disable-next-line no-console
      console.error('Failed to load lessons', error);
      if (!cached) {
        set({ loading: false, error: 'Failed to load lessons.' });
      }
      return;
    }

    const normalized =
      data?.map((row) => ({
        id: row.id,
        title: row.title,
        content: row.content,
        category: row.category,
        difficulty: row.difficulty,
        duration_sec: row.duration_sec,
        image_url: row.image_url,
        is_premium: row.is_premium,
      })) ?? [];

    set({ lessons: normalized, loading: false });
    await saveLessonsToCache(normalized);
  },
}));

