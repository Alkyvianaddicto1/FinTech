import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';

type QuizScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'QuizScreen'>;

interface Props {
  navigation: QuizScreenNavigationProp;
}

const QuizScreen: React.FC<Props> = ({ navigation }) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Mock quiz data
  const quiz = {
    question: "What percent should you aim to save?",
    options: [
      { id: 'A', text: "5%" },
      { id: 'B', text: "10%" },
      { id: 'C', text: "20%" },
    ],
    correctOption: 'B',
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
    // Logic to award points would go here
  };

  return (
    <View style={styles.container}>
      <Text style={styles.question}>{quiz.question}</Text>

      {quiz.options.map((option) => {
        const isSelected = selectedOption === option.id;
        const isCorrect = option.id === quiz.correctOption;
        
        let bgColor = '#1E1E1E';
        if (isSubmitted) {
          if (isCorrect) bgColor = '#00E676';
          else if (isSelected && !isCorrect) bgColor = '#FF5252';
        } else if (isSelected) {
          bgColor = '#333';
        }

        return (
          <TouchableOpacity
            key={option.id}
            style={[styles.optionCard, { backgroundColor: bgColor }]}
            onPress={() => !isSubmitted && setSelectedOption(option.id)}
            activeOpacity={0.8}
          >
            <Text style={[styles.optionText, isSubmitted && isCorrect && { color: '#000' }]}>
              {option.id}) {option.text}
            </Text>
          </TouchableOpacity>
        );
      })}

      {isSubmitted ? (
        <TouchableOpacity style={styles.actionButton} onPress={() => navigation.goBack()}>
          <Text style={styles.actionText}>Back to Feed</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity 
          style={[styles.actionButton, !selectedOption && { opacity: 0.5 }]} 
          onPress={handleSubmit}
          disabled={!selectedOption}
        >
          <Text style={styles.actionText}>Submit Answer</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', padding: 20, justifyContent: 'center' },
  question: { fontSize: 24, fontWeight: 'bold', color: '#FFF', marginBottom: 30 },
  optionCard: { padding: 20, borderRadius: 8, marginBottom: 15 },
  optionText: { color: '#FFF', fontSize: 18 },
  actionButton: { backgroundColor: '#00E676', padding: 18, borderRadius: 30, alignItems: 'center', marginTop: 30 },
  actionText: { color: '#000', fontWeight: 'bold', fontSize: 16 },
});

export default QuizScreen;