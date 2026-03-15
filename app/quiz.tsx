import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, StyleSheet, View } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';

import { ThemedText } from '@/src/components/ThemedText';
import { ThemedView } from '@/src/components/ThemedView';
import { QuizCard } from '@/src/components/QuizCard';
import type { Lesson } from '@/src/store/lessonStore';
import { supabase } from '@/src/services/supabaseClient';
import { useUserStore } from '@/src/store/userStore';
import { scheduleDailyReminderIfNeeded } from '@/src/services/notifications';

export default function QuizScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);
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

  const handleSubmit = async () => {
    if (!lesson || selectedIndex === null) return;

    const correctIndex = lesson.content.quiz?.correctIndex ?? -1;
    const quizCorrect = selectedIndex === correctIndex;

    try {
      setSubmitting(true);
      const { error } = await supabase.rpc('complete_lesson', {
        p_lesson_id: lesson.id,
        p_quiz_correct: quizCorrect,
      });
      setSubmitting(false);

      if (error) {
        Alert.alert('Error', 'Could not save your answer.');
        return;
      }

      await refreshProfile();
      await scheduleDailyReminderIfNeeded();
    } catch {
      setSubmitting(false);
      Alert.alert('Error', 'Something went wrong.');
      return;
    }

    Alert.alert(
      quizCorrect ? 'Nice!' : 'Good try',
      quizCorrect ? 'You nailed it.' : 'Check the lesson again and try once more.',
      [{ text: 'Back to lessons', onPress: () => router.back() }]
    );
  };

  if (loading || !lesson?.content.quiz) {
    return (
      <ThemedView style={styles.center}>
        <ActivityIndicator />
      </ThemedView>
    );
  }

  const quiz = lesson.content.quiz;

  return (
    <ThemedView style={styles.container}>
      <QuizCard
        question={quiz.question}
        options={quiz.options}
        selectedIndex={selectedIndex}
        onSelect={setSelectedIndex}
      />
      <View style={styles.footer}>
        <ThemedText
          type="link"
          style={[styles.submit, submitting && styles.submitDisabled]}
          onPress={submitting ? undefined : handleSubmit}>
          {submitting ? 'Submitting…' : 'Submit answer'}
        </ThemedText>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    justifyContent: 'space-between',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  footer: {
    alignItems: 'center',
  },
  submit: {
    paddingVertical: 12,
  },
  submitDisabled: {
    opacity: 0.6,
  },
});

