import AsyncStorage from '@react-native-async-storage/async-storage';

import type { Lesson } from '@/src/store/lessonStore';

const LESSON_CACHE_KEY = 'finshorts.lessonCache.v1';
const NOTIFICATION_FLAG_KEY = 'finshorts.dailyNotificationScheduled.v1';

export async function saveLessonsToCache(lessons: Lesson[]) {
  try {
    const payload = JSON.stringify(lessons);
    await AsyncStorage.setItem(LESSON_CACHE_KEY, payload);
  } catch {
    // ignore cache errors
  }
}

export async function loadLessonsFromCache(): Promise<Lesson[] | null> {
  try {
    const value = await AsyncStorage.getItem(LESSON_CACHE_KEY);
    if (!value) return null;
    return JSON.parse(value) as Lesson[];
  } catch {
    return null;
  }
}

export async function markDailyNotificationScheduled() {
  try {
    await AsyncStorage.setItem(NOTIFICATION_FLAG_KEY, '1');
  } catch {
    // ignore
  }
}

export async function isDailyNotificationScheduled(): Promise<boolean> {
  try {
    const value = await AsyncStorage.getItem(NOTIFICATION_FLAG_KEY);
    return value === '1';
  } catch {
    return false;
  }
}

