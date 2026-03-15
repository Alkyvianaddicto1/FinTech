import React from 'react';
import { View, Text, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import ProgressBar from './ProgressBar';
import { Lesson } from '../types';

const { height, width } = Dimensions.get('window');

interface LessonCardProps {
  lesson: Lesson;
  onComplete: () => void;
  categoryProgress: number; // Pass progress here (e.g., 60 for 60%)
}

const LessonCard: React.FC<LessonCardProps> = ({ lesson, onComplete, categoryProgress }) => {
  return (
    <View style={styles.container}>
      {/* Category Header with Progress Bar */}
      <View style={styles.headerContainer}>
        <View style={styles.row}>
          <Text style={styles.categoryText}>{lesson.category}</Text>
          <Text style={styles.arrow}>→</Text>
        </View>
        <ProgressBar progress={categoryProgress} />
      </View>

      <View style={styles.contentBody}>
        <Text style={styles.title}>{lesson.title}</Text>
        <Text style={styles.content}>{lesson.content}</Text>
        
        {lesson.example && (
          <View style={styles.exampleBox}>
            <Text style={styles.exampleText}>{lesson.example}</Text>
          </View>
        )}
      </View>

      <TouchableOpacity style={styles.actionButton} onPress={onComplete}>
        <Text style={styles.actionText}>Continue Learning</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: height,
    width: width,
    backgroundColor: '#D8B8B8', // Matching the muted pinkish tone from your screenshot
    padding: 25,
    justifyContent: 'space-between',
  },
  headerContainer: {
    marginTop: 50,
    backgroundColor: 'rgba(255,255,255,0.2)', // Subtle overlay
    padding: 15,
    borderRadius: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryText: {
    fontSize: 22,
    fontWeight: '600',
    color: '#121212',
    fontFamily: 'serif', // Matching the classic font style in your image
  },
  arrow: {
    fontSize: 22,
    color: '#121212',
  },
  contentBody: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#121212',
    marginBottom: 15,
  },
  content: {
    fontSize: 18,
    color: '#333',
    lineHeight: 24,
  },
  exampleBox: {
    marginTop: 20,
    padding: 15,
    backgroundColor: 'rgba(0,0,0,0.05)',
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#121212',
  },
  exampleText: {
    fontStyle: 'italic',
    color: '#444',
  },
  actionButton: {
    backgroundColor: '#121212',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 40,
  },
  actionText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default LessonCard;