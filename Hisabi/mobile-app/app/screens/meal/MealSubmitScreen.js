import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { mealAPI } from '../../../services/api';

const MealSubmitScreen = ({ route, navigation }) => {
  const { mess } = route.params || {};
  const [breakfast, setBreakfast] = useState(false);
  const [lunch, setLunch] = useState(false);
  const [dinner, setDinner] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!breakfast && !lunch && !dinner) {
      Alert.alert('Error', 'Please select at least one meal');
      return;
    }

    setLoading(true);
    try {
      await mealAPI.submitMeal(mess?._id, {
        date: new Date(),
        breakfast: breakfast ? 1 : 0,
        lunch: lunch ? 1 : 0,
        dinner: dinner ? 1 : 0,
      });

      Alert.alert('Success', 'Meal submitted successfully');
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', error.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  const MealCheckbox = ({ label, value, onChange }) => (
    <TouchableOpacity
      style={[styles.checkboxContainer, value && styles.checkboxActive]}
      onPress={() => onChange(!value)}
    >
      <View style={[styles.checkbox, value && styles.checkboxChecked]}>
        {value && <Text style={styles.checkmark}>✓</Text>}
      </View>
      <Text style={styles.checkboxLabel}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Submit Today's Meal</Text>

      <View style={styles.mealSection}>
        <Text style={styles.subtitle}>Select meals:</Text>
        <MealCheckbox
          label="Breakfast (0.5 meal)"
          value={breakfast}
          onChange={setBreakfast}
        />
        <MealCheckbox label="Lunch (1 meal)" value={lunch} onChange={setLunch} />
        <MealCheckbox label="Dinner (1 meal)" value={dinner} onChange={setDinner} />
      </View>

      <View style={styles.summary}>
        <Text style={styles.summaryTitle}>Total Meals: {breakfast * 0.5 + lunch + dinner}</Text>
      </View>

      <TouchableOpacity
        style={[styles.button, loading && styles.buttonDisabled]}
        onPress={handleSubmit}
        disabled={loading}
      >
        <Text style={styles.buttonText}>{loading ? 'Submitting...' : 'Submit Meal'}</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 30,
  },
  mealSection: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 10,
    marginBottom: 10,
    borderRadius: 8,
    backgroundColor: '#f9f9f9',
  },
  checkboxActive: {
    backgroundColor: '#e3f2fd',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: '#007AFF',
    borderRadius: 6,
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#007AFF',
  },
  checkmark: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  checkboxLabel: {
    fontSize: 16,
    color: '#333',
  },
  summary: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default MealSubmitScreen;
