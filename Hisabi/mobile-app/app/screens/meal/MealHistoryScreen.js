import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, RefreshControl } from 'react-native';
import { mealAPI } from '../../../services/api';

const MealHistoryScreen = ({ route }) => {
  const { mess } = route.params || {};
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchMealHistory();
  }, []);

  const fetchMealHistory = async () => {
    setLoading(true);
    try {
      const response = await mealAPI.getMealHistory(mess?._id);
      setMeals(response.data.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const renderMeal = ({ item }) => (
    <View style={styles.mealCard}>
      <Text style={styles.date}>{new Date(item.date).toLocaleDateString()}</Text>
      <View style={styles.mealDetails}>
        <Text style={styles.mealType}>
          🍳 Breakfast: {item.breakfast.count || 0}
        </Text>
        <Text style={styles.mealType}>🍲 Lunch: {item.lunch.count || 0}</Text>
        <Text style={styles.mealType}>🍽️ Dinner: {item.dinner.count || 0}</Text>
      </View>
      <Text style={styles.total}>Total: {item.totalMealCount} meals</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={meals}
        renderItem={renderMeal}
        keyExtractor={(item) => item._id}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={fetchMealHistory} />}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  listContent: {
    padding: 15,
  },
  mealCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
    elevation: 2,
  },
  date: {
    fontSize: 14,
    color: '#999',
    marginBottom: 10,
  },
  mealDetails: {
    marginBottom: 10,
  },
  mealType: {
    fontSize: 14,
    color: '#333',
    marginBottom: 5,
  },
  total: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#007AFF',
  },
});

export default MealHistoryScreen;
