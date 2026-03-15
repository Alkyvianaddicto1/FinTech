import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'LessonView'>;

const LessonViewScreen: React.FC<Props> = ({ route, navigation }) => {
  const { title } = route.params;

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.categoryLabel}>BUDGETING • LESSON</Text>
        <Text style={styles.title}>{title}</Text>
        
        <View style={styles.divider} />
        
        {/* Fix: Wrap text with quotes/apostrophes in {' '} to satisfy ESLint */}
        <Text style={styles.bodyText}>
          {"Budgeting isn't about restricting your fun; it's about giving your money a mission."}
          {" When you don't track where your money goes, it \"disappears\" on small,"} 
          {" unconscious purchases that don't add value to your life."}
        </Text>

        <View style={styles.exampleBox}>
          <Text style={styles.exampleTitle}>Pro Tip:</Text>
          <Text style={styles.exampleBody}>
            {"Try the \"24-hour rule\" for non-essential purchases. If you still want it tomorrow, "}
            {"see if it fits in your weekly budget."}
          </Text>
        </View>
      </ScrollView>

      <TouchableOpacity 
        style={styles.quizButton} 
        onPress={() => navigation.navigate('QuizScreen', { lessonId: 'mock' })}
      >
        <Text style={styles.quizButtonText}>Take Quick Quiz (+10 pts)</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#D8B8B8' }, // Matching your theme
  content: { padding: 30, paddingTop: 70 },
  categoryLabel: { color: '#444', fontWeight: 'bold', letterSpacing: 1, fontSize: 12 },
  title: { fontSize: 32, fontWeight: 'bold', color: '#121212', marginTop: 10, fontFamily: 'serif' },
  divider: { height: 4, width: 60, backgroundColor: '#121212', marginVertical: 25 },
  bodyText: { fontSize: 19, color: '#222', lineHeight: 28, fontFamily: 'serif' },
  exampleBox: { backgroundColor: 'rgba(0,0,0,0.05)', padding: 20, borderRadius: 12, marginTop: 30, borderStyle: 'dashed', borderWidth: 1, borderColor: '#121212' },
  exampleTitle: { fontWeight: 'bold', color: '#121212', marginBottom: 5 },
  exampleBody: { color: '#444', lineHeight: 20 },
  quizButton: { backgroundColor: '#121212', margin: 25, padding: 20, borderRadius: 15, alignItems: 'center' },
  quizButtonText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 }
});

export default LessonViewScreen;