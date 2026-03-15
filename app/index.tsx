import React from 'react';
import { StatusBar, LogBox } from 'react-native';
import AppNavigator from '@/src/navigation/AppNavigator';

// Suppress the React Native Web deprecation warning
LogBox.ignoreLogs([
  'props.pointerEvents is deprecated',
]);

export default function App() {
  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#121212" />
      <AppNavigator />
    </>
  );
}