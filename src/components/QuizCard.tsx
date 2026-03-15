import { StyleSheet, TouchableOpacity, View } from 'react-native';

import { ThemedText } from '@/src/components/ThemedText';
import { ThemedView } from '@/src/components/ThemedView';

type Props = {
  question: string;
  options: string[];
  selectedIndex: number | null;
  onSelect: (index: number) => void;
};

export function QuizCard({ question, options, selectedIndex, onSelect }: Props) {
  return (
    <ThemedView style={styles.card}>
      <ThemedText type="subtitle" style={styles.question}>
        {question}
      </ThemedText>
      <View style={styles.options}>
        {options.map((option, index) => {
          const selected = selectedIndex === index;
          return (
            <TouchableOpacity
              key={index}
              style={[styles.option, selected && styles.optionSelected]}
              onPress={() => onSelect(index)}
              activeOpacity={0.8}>
              <ThemedText>{option}</ThemedText>
            </TouchableOpacity>
          );
        })}
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderRadius: 16,
    gap: 12,
  },
  question: {
    marginBottom: 8,
  },
  options: {
    gap: 8,
  },
  option: {
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  optionSelected: {
    borderColor: '#4f46e5',
  },
});

