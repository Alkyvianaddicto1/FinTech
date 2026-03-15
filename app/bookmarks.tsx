import { useEffect, useState } from 'react';
import { ActivityIndicator, Dimensions, FlatList, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';

import { ThemedText } from '@/src/components/ThemedText';
import { ThemedView } from '@/src/components/ThemedView';
import { LessonCard } from '@/src/components/LessonCard';
import type { Lesson } from '@/src/store/lessonStore';
import { fetchBookmarkedLessons } from '@/src/services/bookmarks';

const { height } = Dimensions.get('window');

export default function BookmarksScreen() {
  const [loading, setLoading] = useState(true);
  const [lessons, setLessons] = useState<Lesson[]>([]);

  useEffect(() => {
    const load = async () => {
      const result = await fetchBookmarkedLessons();
      setLessons(result as Lesson[]);
      setLoading(false);
    };
    load();
  }, []);

  if (loading) {
    return (
      <ThemedView style={styles.center}>
        <ActivityIndicator />
      </ThemedView>
    );
  }

  if (!lessons.length) {
    return (
      <ThemedView style={styles.center}>
        <ThemedText>No bookmarks yet. Save your favorite lessons to find them here.</ThemedText>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <FlatList
        data={lessons}
        keyExtractor={(item) => item.id}
        pagingEnabled
        snapToAlignment="start"
        decelerationRate="fast"
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={{ height }}>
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
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
});

