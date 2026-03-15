import { useEffect } from 'react';
import { ActivityIndicator, Dimensions, FlatList, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';

import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { LessonCard } from '@/src/components/LessonCard';
import { useLessonStore } from '@/src/store/lessonStore';

const { height } = Dimensions.get('window');

export default function HomeScreen() {
  const { lessons, loading, error, fetchFeed } = useLessonStore();

  useEffect(() => {
    fetchFeed();
  }, [fetchFeed]);

  if (loading && lessons.length === 0) {
    return (
      <ThemedView style={styles.center}>
        <ActivityIndicator />
        <ThemedText style={styles.loadingText}>Loading your first money lessons…</ThemedText>
      </ThemedView>
    );
  }

  if (error) {
    return (
      <ThemedView style={styles.center}>
        <ThemedText>{error}</ThemedText>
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
    gap: 12,
  },
  loadingText: {
    textAlign: 'center',
  },
});

