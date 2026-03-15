import React from 'react';
import { StatusBar } from 'react-native';
import AppNavigator from '@/src/navigation/AppNavigator';

const Index = () => {
  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#121212" />
      <AppNavigator />
    </>
  );
};

export default Index;