import { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, View } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';

import { ThemedText } from '@/src/components/ThemedText';
import { ThemedView } from '@/src/components/ThemedView';
import { LessonCard } from '@/src/components/LessonCard';
import type { Lesson } from '@/src/store/lessonStore';
import { supabase } from '@/src/services/supabaseClient';
import { useUserStore } from '@/src/store/userStore';
import { scheduleDailyReminderIfNeeded } from '@/src/services/notifications';

export default function LessonScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [loading, setLoading] = useState(true);
  const [completing, setCompleting] = useState(false);
  const { refreshProfile } = useUserStore();

  useEffect(() => {
    const loadLesson = async () => {
      const { data, error } = await supabase.from('lessons').select('*').eq('id', id).maybeSingle();
      if (!error && data) {
        setLesson({
          id: data.id,
          title: data.title,
          content: data.content,
          category: data.category,
          difficulty: data.difficulty,
          duration_sec: data.duration_sec,
          image_url: data.image_url,
          is_premium: data.is_premium,
        });
      }
      setLoading(false);
    };

    if (id) {
      loadLesson();
    }
  }, [id]);

  if (loading || !lesson) {
    return (
      <ThemedView style={styles.center}>
        <ActivityIndicator />
      </ThemedView>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <LessonCard lesson={lesson} onPress={() => {}} />
      <ThemedView style={styles.body}>
        <ThemedText type="subtitle">Explanation</ThemedText>
        <ThemedText>{lesson.content.explanation}</ThemedText>

        {lesson.content.example ? (
          <>
            <ThemedText type="subtitle" style={styles.sectionTitle}>
              Example
            </ThemedText>
            <ThemedText>{lesson.content.example}</ThemedText>
          </>
        ) : null}

        {lesson.content.quiz ? (
          <View style={styles.quizSection}>
            <ThemedText type="subtitle">Quick quiz</ThemedText>
            <ThemedText
              type="link"
              onPress={() =>
                router.push({
                  pathname: '/quiz',
                  params: { id: lesson.id },
                })
              }>
              Take quiz →
            </ThemedText>
          </View>
        ) : null}

        <View style={styles.completeRow}>
          <ThemedText
            type="link"
            onPress={async () => {
              if (completing) return;
              try {
                setCompleting(true);
                const { error } = await supabase.rpc('complete_lesson', {
                  p_lesson_id: lesson.id,
                  p_quiz_correct: null,
                });
                setCompleting(false);
                if (error) {
                  return;
                }
                await refreshProfile();
                await scheduleDailyReminderIfNeeded();
              } catch {
                setCompleting(false);
              }
            }}>
            {completing ? 'Marking as done…' : 'Mark lesson as done'}
          </ThemedText>
        </View>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  body: {
    padding: 16,
    gap: 8,
  },
  sectionTitle: {
    marginTop: 12,
  },
  quizSection: {
    marginTop: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  completeRow: {
    marginTop: 24,
  },
});

