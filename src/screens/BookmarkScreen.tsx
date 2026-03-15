import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';

const BookmarkScreen: React.FC = () => {
  // Mock bookmarked lessons
  const bookmarks = [
    { id: '1', title: 'What is Compound Interest?', category: 'Investing' },
    { id: '2', title: 'Debt Snowball Strategy', category: 'Debt' },
  ];

  const renderItem = ({ item }: { item: any }) => (
    <TouchableOpacity style={styles.card} activeOpacity={0.8}>
      <Text style={styles.category}>{item.category.toUpperCase()}</Text>
      <Text style={styles.title}>{item.title}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Saved Lessons</Text>
      <FlatList
        data={bookmarks}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListEmptyComponent={<Text style={styles.emptyText}>No saved lessons yet.</Text>}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', padding: 20 },
  header: { fontSize: 28, fontWeight: 'bold', color: '#FFF', marginTop: 20, marginBottom: 20 },
  card: { backgroundColor: '#1E1E1E', padding: 20, borderRadius: 8, marginBottom: 15, borderLeftWidth: 4, borderLeftColor: '#00E676' },
  category: { color: '#00E676', fontSize: 12, fontWeight: 'bold', marginBottom: 5 },
  title: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  emptyText: { color: '#888', textAlign: 'center', marginTop: 40, fontSize: 16 },
});

export default BookmarkScreen;