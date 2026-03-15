import React, { useState, useEffect } from 'react';
import { View, FlatList, StyleSheet, ActivityIndicator, ListRenderItem } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import LessonCard from '../components/LessonCard';
import { Lesson, RootStackParamList } from '../types';

// Type the navigation prop for this specific screen
type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

interface HomeScreenProps {
  navigation: HomeScreenNavigationProp;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchLessons = async () => {
      // Mock data structured to match the Lesson interface
      const mockData: Lesson[] = [
        {
          id: '1',
          category: 'Investing',
          title: 'What is Compound Interest?',
          content: 'Money earns interest, and that interest earns more interest over time.',
          example: '$1000 invested at 10%\nYear 1 → $1100\nYear 2 → $1210',
        },
        {
          id: '2',
          category: 'Saving',
          title: 'Why Saving 10% Matters',
          content: 'If you save 10% of your income consistently, you build financial resilience.',
          example: 'Salary: $1000\nSave: $100 monthly\n$1200 yearly',
        }
      ];
      setLessons(mockData);
      setLoading(false);
    };

    fetchLessons();
  }, []);

  const handleCompleteLesson = (lessonId: string) => {
    navigation.navigate('QuizScreen', { lessonId });
  };

  const renderItem: ListRenderItem<Lesson> = ({ item }) => (
    <LessonCard 
      lesson={item} 
      onComplete={() => handleCompleteLesson(item.id)} 
    />
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#00E676" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={lessons}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        pagingEnabled 
        showsVerticalScrollIndicator={false}
        snapToAlignment="start"
        decelerationRate="fast"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
  }
});

export default HomeScreen;