import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const ProfileScreen: React.FC = () => {
  // Mock user data
  const userStats = {
    name: 'Student User',
    points: 450,
    streak: 5,
    completed: 12,
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar} />
        <Text style={styles.name}>{userStats.name}</Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{userStats.points}</Text>
          <Text style={styles.statLabel}>Points</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{userStats.streak} 🔥</Text>
          <Text style={styles.statLabel}>Day Streak</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{userStats.completed}</Text>
          <Text style={styles.statLabel}>Lessons</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.logoutButton}>
        <Text style={styles.logoutText}>Sign Out</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', padding: 20 },
  header: { alignItems: 'center', marginTop: 40, marginBottom: 40 },
  avatar: { width: 100, height: 100, borderRadius: 50, backgroundColor: '#333', marginBottom: 15 },
  name: { fontSize: 24, fontWeight: 'bold', color: '#FFF' },
  statsContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 40 },
  statBox: { flex: 1, backgroundColor: '#1E1E1E', padding: 20, marginHorizontal: 5, borderRadius: 8, alignItems: 'center' },
  statValue: { fontSize: 22, fontWeight: 'bold', color: '#00E676', marginBottom: 5 },
  statLabel: { color: '#B0B0B0', fontSize: 14 },
  logoutButton: { borderColor: '#FF5252', borderWidth: 1, padding: 15, borderRadius: 8, alignItems: 'center' },
  logoutText: { color: '#FF5252', fontWeight: 'bold', fontSize: 16 },
});

export default ProfileScreen;