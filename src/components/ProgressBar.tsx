import React from 'react';
import { View, StyleSheet } from 'react-native';

interface ProgressBarProps {
  progress: number; // Value between 0 and 100
}

const ProgressBar: React.FC<ProgressBarProps> = ({ progress }) => {
  return (
    <View style={styles.container}>
      <View style={[styles.filled, { width: `${progress}%` }]} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 8,
    width: '100%',
    backgroundColor: '#D1D1D1', // The grey background from your screenshot
    borderRadius: 4,
    overflow: 'hidden',
    marginTop: 8,
  },
  filled: {
    height: '100%',
    backgroundColor: '#00E676', // Success green for progress
    borderRadius: 4,
  },
});

export default ProgressBar;