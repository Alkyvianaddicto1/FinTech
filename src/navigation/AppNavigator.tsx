import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { RootStackParamList } from '../types';

// Import Screens
import SplashScreen from '../screens/SplashScreen';
import AuthScreen from '../screens/AuthScreen';
import HomeScreen from '../screens/HomeScreen';
import QuizScreen from '../screens/QuizScreen';
import ProfileScreen from '../screens/ProfileScreen';
import BookmarkScreen from '../screens/BookmarkScreen';
import LearningPathScreen from '../screens/LearningPathScreen';
import LessonViewScreen from '../screens/LessonViewScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();

// 1. Define the Bottom Tabs for the core app experience
const MainTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false, // Hides the top header for a cleaner look
        tabBarStyle: {
          backgroundColor: '#1E1E1E',
          borderTopColor: '#333',
          height: 60,
          paddingBottom: 10,
          paddingTop: 10,
        },
        tabBarActiveTintColor: '#00E676',
        tabBarInactiveTintColor: '#888',
      }}
    >
      <Tab.Screen 
        name="HomeTab" 
        component={HomeScreen} 
        options={{ tabBarLabel: 'Feed' }}
      />
      <Tab.Screen 
        name="BookmarksTab" 
        component={BookmarkScreen} 
        options={{ tabBarLabel: 'Saved' }}
      />
      <Tab.Screen 
        name="ProfileTab" 
        component={ProfileScreen} 
        options={{ tabBarLabel: 'Profile' }}
      />
    </Tab.Navigator>
  );
};

// 2. Define the Root Stack that wraps everything
const AppNavigator = () => {
  return (
      <Stack.Navigator 
        initialRouteName="Splash"
        screenOptions={{ 
          headerShown: false,
          animation: 'none', // Removed animations for immediate, functional transitions
        }}
      >
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Auth" component={AuthScreen} />
        
        {/* The Tabs act as a single screen in the main stack */}
        <Stack.Screen name="MainTabs" component={MainTabs} />
        
        {/* Quiz sits on top of everything so it hides the bottom tabs when active */}
        <Stack.Screen 
          name="QuizScreen" 
          component={QuizScreen} 
          options={{ presentation: 'fullScreenModal' }} 
        />
        
        <Stack.Screen name="LearningPath" component={LearningPathScreen} /> 
        <Stack.Screen name="LessonView" component={LessonViewScreen} />
      </Stack.Navigator>
  );
};

export default AppNavigator;