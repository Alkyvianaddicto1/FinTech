import { useEffect } from 'react';
import { ActivityIndicator, Dimensions, FlatList, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';

import { ThemedText } from '@/src/components/ThemedText';
import { ThemedView } from '@/src/components/ThemedView';
import { LessonCard } from '@/src/components/LessonCard';
import { useLessonStore } from '@/src/store/lessonStore';
import { AdMobBanner, ENABLE_ADS, BANNER_AD_UNIT_ID } from '@/src/services/adService';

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
      {ENABLE_ADS && (
        <View style={styles.bannerContainer}>
          <AdMobBanner bannerSize="smartBannerPortrait" adUnitID={BANNER_AD_UNIT_ID} />
        </View>
      )}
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
  bannerContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
});

