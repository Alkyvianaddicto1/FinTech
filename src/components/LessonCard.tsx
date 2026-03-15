import { Image } from 'expo-image';
import { Alert, StyleSheet, TouchableOpacity, View } from 'react-native';

import { ThemedText } from '@/src/components/ThemedText';
import { ThemedView } from '@/src/components/ThemedView';
import type { Lesson } from '@/src/store/lessonStore';

type Props = {
  lesson: Lesson;
  onPress: () => void;
  isPremiumUnlocked?: boolean;
};

export function LessonCard({ lesson, onPress, isPremiumUnlocked }: Props) {
  const locked = lesson.is_premium && !isPremiumUnlocked;

  const handlePress = () => {
    if (locked) {
      Alert.alert(
        'Premium lesson',
        'This is a premium lesson. Subscribe to unlock all advanced content.'
      );
      return;
    }
    onPress();
  };

  return (
    <TouchableOpacity style={styles.touchable} activeOpacity={0.9} onPress={handlePress}>
      <ThemedView style={styles.card}>
        {lesson.image_url ? (
          <Image source={{ uri: lesson.image_url }} style={styles.image} contentFit="cover" />
        ) : null}
        <View style={styles.content}>
          <ThemedText type="subtitle" numberOfLines={2}>
            {lesson.title}
          </ThemedText>
          <ThemedText numberOfLines={3}>{lesson.content.explanation}</ThemedText>
          <View style={styles.metaRow}>
            <ThemedText type="defaultSemiBold">
              {lesson.duration_sec}
              s
            </ThemedText>
            <ThemedText>{lesson.category}</ThemedText>
            {lesson.is_premium ? (
              <ThemedText type="defaultSemiBold">{locked ? 'Locked' : 'Premium'}</ThemedText>
            ) : null}
          </View>
        </View>
      </ThemedView>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  touchable: {
    flex: 1,
  },
  card: {
    flex: 1,
    borderRadius: 16,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 220,
  },
  content: {
    padding: 16,
    gap: 8,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
});


