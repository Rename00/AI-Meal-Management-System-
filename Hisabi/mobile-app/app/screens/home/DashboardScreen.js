import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, RefreshControl } from 'react-native';
import { useSelector } from 'react-redux';
import { messAPI, billAPI } from '../../../services/api';

const DashboardScreen = ({ navigation }) => {
  const user = useSelector((state) => state.auth.user);
  const [messes, setMesses] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchMesses();
  }, []);

  const fetchMesses = async () => {
    setLoading(true);
    try {
      const response = await messAPI.getUserMesses();
      setMesses(response.data.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const renderMess = ({ item }) => (
    <TouchableOpacity
      style={styles.messCard}
      onPress={() => navigation.navigate('MealSubmit', { mess: item })}
    >
      <View>
        <Text style={styles.messName}>{item.name}</Text>
        <Text style={styles.messInfo}>Members: {item.memberCount}</Text>
        <Text style={styles.messInfo}>
          Meal Rate: ৳{item.stats.currentMealRate.toFixed(2)}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Hello, {user?.firstName}! 👋</Text>
        <Text style={styles.subtitle}>Your Messes</Text>
      </View>

      <FlatList
        data={messes}
        renderItem={renderMess}
        keyExtractor={(item) => item._id}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={fetchMesses} />}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyText}>No messes yet</Text>
            <TouchableOpacity style={styles.createButton}>
              <Text style={styles.createButtonText}>+ Create or Join Mess</Text>
            </TouchableOpacity>
          </View>
        }
      />

      <View style={styles.quickActions}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => navigation.navigate('MealSubmit')}
        >
          <Text style={styles.actionButtonText}>Submit Meal</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton} onPress={() => navigation.navigate('Bill')}>
          <Text style={styles.actionButtonText}>View Bill</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#007AFF',
    padding: 20,
    paddingTop: 30,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#e0e0e0',
  },
  listContent: {
    padding: 15,
  },
  messCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
    elevation: 2,
  },
  messName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  messInfo: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  empty: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
    marginBottom: 20,
  },
  createButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  createButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  quickActions: {
    flexDirection: 'row',
    padding: 15,
    gap: 10,
  },
  actionButton: {
    flex: 1,
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  actionButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default DashboardScreen;
