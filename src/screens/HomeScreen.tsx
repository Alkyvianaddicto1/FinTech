import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import ProgressBar from '../components/ProgressBar';

type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'MainTabs'>;

interface Props {
  navigation: HomeScreenNavigationProp;
}

// Defining the categories for the Dashboard
const CATEGORIES = [
  { id: '1', title: 'Budgeting', progress: 80 },
  { id: '2', title: 'Saving Money', progress: 45 },
  { id: '3', title: 'Investing Basis', progress: 10 },
  { id: '4', title: 'Debt Management', progress: 0 },
  { id: '5', title: 'Crypto & Digital Finance', progress: 0 },
];

const HomeScreen: React.FC<Props> = ({ navigation }) => {
  
  const handleSelectCategory = (categoryId: string, categoryName: string) => {
    // Navigate to a "LearningPath" screen (we will create this next)
    // For now, let's assume it goes to a screen that lists the 60-second lessons
    console.log("Selected Category:", categoryId);

    navigation.navigate('LearningPath', { 
      categoryId: categoryId,
      categoryName: categoryName
     }); 
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.header}>What do you want to learn today?</Text>
      
      {CATEGORIES.map((item) => (
        <TouchableOpacity 
          key={item.id} 
          style={styles.categoryCard}
          // Pass both ID and Name to the function
          onPress={() => handleSelectCategory(item.id, item.title)}
          activeOpacity={0.7}
        >
          <View style={styles.cardTop}>
            <Text style={styles.categoryTitle}>{item.title}</Text>
            <Text style={styles.arrow}>→</Text>
          </View>
          <ProgressBar progress={item.progress} />
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212', // Back to a dark theme, or use #D8B8B8 for the pinkish tone
  },
  content: {
    padding: 20,
    paddingTop: 60,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 30,
    fontFamily: 'serif',
  },
  categoryCard: {
    backgroundColor: '#D8B8B8', // Matches your screenshot
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
    elevation: 3, // Shadow for Android
    shadowColor: '#000', // Shadow for iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  categoryTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#121212',
    fontFamily: 'serif',
  },
  arrow: {
    fontSize: 20,
    color: '#121212',
  },
});

export default HomeScreen;