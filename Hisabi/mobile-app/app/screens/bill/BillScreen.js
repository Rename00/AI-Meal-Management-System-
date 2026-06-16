import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, RefreshControl } from 'react-native';
import { billAPI } from '../../../services/api';

const BillScreen = ({ route, navigation }) => {
  const { mess } = route.params || {};
  const [bill, setBill] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchBill();
  }, []);

  const fetchBill = async () => {
    setLoading(true);
    try {
      const response = await billAPI.getCurrentBill(mess?._id);
      setBill(response.data.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (!bill) {
    return (
      <View style={styles.container}>
        <Text style={styles.emptyText}>No bill generated yet</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.billCard}>
        <Text style={styles.billTitle}>Monthly Bill</Text>
        <Text style={styles.month}>{bill.month}</Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Meal Summary</Text>
          <View style={styles.row}>
            <Text style={styles.label}>Total Meals:</Text>
            <Text style={styles.value}>{bill.totalMeals}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Meal Rate:</Text>
            <Text style={styles.value}>৳{bill.mealRate.toFixed(2)}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Payment Status</Text>
          <View style={styles.row}>
            <Text style={styles.label}>Total Amount:</Text>
            <Text style={styles.amount}>৳{bill.finalAmount.toFixed(2)}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Paid:</Text>
            <Text style={styles.amount}>৳{bill.paidAmount.toFixed(2)}</Text>
          </View>
          <View style={[styles.row, styles.dueRow]}>
            <Text style={styles.label}>Due:</Text>
            <Text style={styles.dueAmount}>৳{bill.dueAmount.toFixed(2)}</Text>
          </View>
        </View>

        <View style={styles.statusBadge}>
          <Text style={styles.statusText}>{bill.status.toUpperCase()}</Text>
        </View>

        {bill.dueAmount > 0 && (
          <TouchableOpacity
            style={styles.payButton}
            onPress={() => navigation.navigate('Payment', { bill })}
          >
            <Text style={styles.payButtonText}>Pay Now</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 15,
  },
  billCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    elevation: 2,
  },
  billTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  month: {
    fontSize: 14,
    color: '#999',
    marginBottom: 20,
  },
  section: {
    marginBottom: 20,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    color: '#666',
  },
  value: {
    fontSize: 14,
    color: '#333',
    fontWeight: 'bold',
  },
  amount: {
    fontSize: 16,
    color: '#007AFF',
    fontWeight: 'bold',
  },
  dueRow: {
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  dueAmount: {
    fontSize: 18,
    color: '#ff6b6b',
    fontWeight: 'bold',
  },
  statusBadge: {
    backgroundColor: '#e3f2fd',
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 8,
    alignSelf: 'flex-start',
    marginBottom: 20,
  },
  statusText: {
    color: '#007AFF',
    fontWeight: 'bold',
    fontSize: 12,
  },
  payButton: {
    backgroundColor: '#007AFF',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  payButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  emptyText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#999',
  },
});

export default BillScreen;
