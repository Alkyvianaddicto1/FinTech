import * as Notifications from 'expo-notifications';
import { SchedulableTriggerInputTypes } from 'expo-notifications';
import { Platform } from 'react-native';

import { isDailyNotificationScheduled, markDailyNotificationScheduled } from '@/src/services/offline';

export async function requestNotificationPermissions() {
  const { status } = await Notifications.getPermissionsAsync();
  if (status !== 'granted') {
    await Notifications.requestPermissionsAsync();
  }
}

export async function scheduleDailyReminderIfNeeded() {
  const alreadyScheduled = await isDailyNotificationScheduled();
  if (alreadyScheduled) return;

  await requestNotificationPermissions();

  await Notifications.scheduleNotificationAsync({
    content: {
      title: 'Your 60-second finance lesson is ready',
      body: 'Open FinShorts to keep your money streak alive.',
    },
    trigger: Platform.OS === 'ios' 
      ? {
          type: SchedulableTriggerInputTypes.CALENDAR, // Required
          hour: 9,
          minute: 0,
          repeats: true,
        }
      : {
          type: SchedulableTriggerInputTypes.TIME_INTERVAL, // Required
          seconds: 24 * 60 * 60,
          repeats: true,
        },
  });

  await markDailyNotificationScheduled();
}

