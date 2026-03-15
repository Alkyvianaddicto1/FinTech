import { supabase } from '@/src/services/supabaseClient';

export async function toggleBookmark(lessonId: string) {
  const { data: existing } = await supabase
    .from('bookmarks')
    .select('id')
    .eq('lesson_id', lessonId)
    .maybeSingle();

  if (existing) {
    await supabase.from('bookmarks').delete().eq('id', existing.id);
  } else {
    await supabase.from('bookmarks').insert({ lesson_id: lessonId });
  }
}

export async function fetchBookmarkedLessons() {
  const { data, error } = await supabase
    .from('bookmarks')
    .select('id, created_at, lessons(*)')
    .order('created_at', { ascending: false });

  if (error) {
    // eslint-disable-next-line no-console
    console.error('Failed to load bookmarks', error);
    return [];
  }

  return (
    data?.map((row: any) => ({
      id: row.lessons.id,
      title: row.lessons.title,
      content: row.lessons.content,
      category: row.lessons.category,
      difficulty: row.lessons.difficulty,
      duration_sec: row.lessons.duration_sec,
      image_url: row.lessons.image_url,
      is_premium: row.lessons.is_premium,
    })) ?? []
  );
}

