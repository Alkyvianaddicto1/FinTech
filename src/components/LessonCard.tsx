import React from 'react';
import { View, Text, StyleSheet, Dimensions, Image, TouchableOpacity } from 'react-native';
import { Lesson } from '../types';

const { height, width } = Dimensions.get('window');

interface LessonCardProps {
  lesson: Lesson;
  onComplete: () => void;
}

const LessonCard: React.FC<LessonCardProps> = ({ lesson, onComplete }) => {
  return (
    <View style={styles.container}>
      <View style={styles.contentContainer}>
        <Text style={styles.category}>{lesson.category.toUpperCase()}</Text>
        <Text style={styles.title}>{lesson.title}</Text>
        
        {lesson.image_url && (
          <Image source={{ uri: lesson.image_url }} style={styles.image} />
        )}
        
        <Text style={styles.content}>{lesson.content}</Text>
        
        {lesson.example && (
          <View style={styles.exampleBox}>
            <Text style={styles.exampleTitle}>Example:</Text>
            <Text style={styles.exampleText}>{lesson.example}</Text>
          </View>
        )}
      </View>

      <TouchableOpacity style={styles.actionButton} onPress={onComplete}>
        <Text style={styles.actionText}>Take Quiz & Earn Points</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: height, 
    width: width,
    backgroundColor: '#121212',
    padding: 20,
    justifyContent: 'center',
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  category: {
    color: '#00E676',
    fontWeight: 'bold',
    marginBottom: 10,
    letterSpacing: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 20,
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    marginBottom: 20,
    backgroundColor: '#333',
  },
  content: {
    fontSize: 18,
    color: '#E0E0E0',
    lineHeight: 26,
    marginBottom: 20,
  },
  exampleBox: {
    backgroundColor: '#1E1E1E',
    padding: 15,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#00E676',
  },
  exampleTitle: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginBottom: 5,
  },
  exampleText: {
    color: '#B0B0B0',
    fontSize: 16,
  },
  actionButton: {
    backgroundColor: '#00E676',
    padding: 18,
    borderRadius: 30,
    alignItems: 'center',
    marginBottom: 40,
  },
  actionText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 16,
  }
});

export default LessonCard;