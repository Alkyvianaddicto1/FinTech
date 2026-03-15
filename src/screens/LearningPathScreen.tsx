import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'LearningPath'>;

// This would eventually come from Supabase based on the categoryId
const BUDGETING_LESSONS = [
  "What is budgeting", "Why most people fail at budgeting", "The 50-30-20 rule",
  "Needs vs wants", "Tracking expenses easily", "Monthly budgeting method",
  "Weekly budgeting method", "Budgeting for students", "Budgeting apps vs manual",
  "Emergency expense planning", "Grocery budgeting tips", "Housing cost rule",
  "Transportation budgeting", "Lifestyle inflation explained", "Budgeting mistakes"
];

const LearningPathScreen: React.FC<Props> = ({ route, navigation }) => {
  const { categoryName } = route.params;

  const renderLessonItem = ({ item, index }: { item: string, index: number }) => {
    // Mock logic: First 3 lessons are 'completed'
    const isCompleted = index < 3;
    const isLocked = index > 4;

    return (
      <TouchableOpacity 
        style={[styles.lessonCard, isLocked && styles.lockedCard]}
        onPress={() => !isLocked && navigation.navigate('LessonView', { lessonId: String(index), title: item })}
        disabled={isLocked}
      >
        <View style={[styles.numberCircle, isCompleted && styles.completedCircle]}>
          <Text style={styles.numberText}>{isCompleted ? '✓' : index + 1}</Text>
        </View>
        <View style={styles.textContainer}>
          <Text style={[styles.lessonTitle, isLocked && styles.lockedText]}>{item}</Text>
          <Text style={styles.durationText}>60 seconds</Text>
        </View>
        {!isLocked && <Text style={styles.arrow}>→</Text>}
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{categoryName}</Text>
      </View>

      <FlatList
        data={BUDGETING_LESSONS}
        keyExtractor={(item) => item}
        renderItem={renderLessonItem}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212' },
  header: { padding: 20, paddingTop: 50, backgroundColor: '#1E1E1E', flexDirection: 'row', alignItems: 'center' },
  backButton: { color: '#00E676', fontSize: 18, marginRight: 20 },
  headerTitle: { color: '#FFF', fontSize: 22, fontWeight: 'bold', fontFamily: 'serif' },
  listContent: { padding: 20 },
  lessonCard: { 
    flexDirection: 'row', 
    backgroundColor: '#1E1E1E', 
    padding: 15, 
    borderRadius: 12, 
    marginBottom: 15, 
    alignItems: 'center',
    borderLeftWidth: 4,
    borderLeftColor: '#00E676'
  },
  lockedCard: { opacity: 0.5, borderLeftColor: '#444' },
  numberCircle: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#333', justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  completedCircle: { backgroundColor: '#00E676' },
  numberText: { color: '#FFF', fontWeight: 'bold' },
  textContainer: { flex: 1 },
  lessonTitle: { color: '#FFF', fontSize: 16, fontWeight: '600' },
  durationText: { color: '#888', fontSize: 12, marginTop: 2 },
  lockedText: { color: '#888' },
  arrow: { color: '#00E676', fontSize: 18 }
});

export default LearningPathScreen;