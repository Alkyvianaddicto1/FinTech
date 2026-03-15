import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, TextInput, View } from 'react-native';
import debounce from 'lodash.debounce';
import { router } from 'expo-router';

import { ThemedText } from '@/src/components/ThemedText';
import { ThemedView } from '@/src/components/ThemedView';
import { LessonCard } from '@/src/components/LessonCard';
import type { Lesson } from '@/src/store/lessonStore';
import { supabase } from '@/src/services/supabaseClient';

export default function SearchScreen() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<Lesson[]>([]);

  const runSearch = async (text: string) => {
    if (!text.trim()) {
      setResults([]);
      return;
    }

    setLoading(true);
    const { data, error } = await supabase
      .from('lessons')
      .select('*')
      .or(`title.ilike.%${text}%,category.ilike.%${text}%`)
      .limit(50);
    setLoading(false);

    if (error) {
      // eslint-disable-next-line no-console
      console.error('Search failed', error);
      return;
    }

    const normalized =
      data?.map((row: any) => ({
        id: row.id,
        title: row.title,
        content: row.content,
        category: row.category,
        difficulty: row.difficulty,
        duration_sec: row.duration_sec,
        image_url: row.image_url,
        is_premium: row.is_premium,
      })) ?? [];

    setResults(normalized as Lesson[]);
  };

  // Stable debounced search
  const debouncedSearch = debounce(runSearch, 400);

  useEffect(() => {
    debouncedSearch(query);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  return (
    <ThemedView style={styles.container}>
      <TextInput
        placeholder="Search topics (e.g. budgeting, ETF, crypto)…"
        value={query}
        onChangeText={setQuery}
        style={styles.input}
      />
      {loading && <ActivityIndicator style={styles.spinner} />}
      {!loading && !results.length && !!query.trim() && (
        <ThemedText style={styles.empty}>No lessons found. Try a different term.</ThemedText>
      )}
      <FlatList
        data={results}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.resultItem}>
            <LessonCard
              lesson={item}
              onPress={() =>
                router.push({
                  pathname: '/lesson',
                  params: { id: item.id },
                })
              }
            />
          </View>
        )}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    gap: 12,
  },
  input: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  spinner: {
    marginVertical: 8,
  },
  empty: {
    marginTop: 12,
  },
  resultItem: {
    marginTop: 12,
  },
});

