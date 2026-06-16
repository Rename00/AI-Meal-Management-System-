import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, TextInput, Picker } from 'react-native';
import { paymentAPI } from '../../../services/api';

const PaymentScreen = ({ route }) => {
  const { bill } = route.params || {};
  const [amount, setAmount] = useState(bill?.dueAmount?.toString() || '');
  const [method, setMethod] = useState('bkash');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    if (!amount || !phoneNumber) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    setLoading(true);
    try {
      const response = await paymentAPI.initiatePayment(bill.mess, {
        amount: parseFloat(amount),
        method,
        billId: bill._id,
        phoneNumber,
        description: `Payment for bill ${bill.month}`,
      });

      Alert.alert(
        'Success',
        `Payment initiated! Transaction ID: ${response.data.data.transactionId}`
      );

      // In production, redirect to payment gateway
    } catch (error) {
      Alert.alert('Error', error.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Payment Details</Text>

        <View style={styles.infoBox}>
          <Text style={styles.infoLabel}>Due Amount</Text>
          <Text style={styles.infoValue}>৳{bill?.dueAmount?.toFixed(2)}</Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>Amount to Pay</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter amount"
            value={amount}
            onChangeText={setAmount}
            editable={!loading}
            keyboardType="decimal-pad"
          />

          <Text style={styles.label}>Payment Method</Text>
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={method}
              onValueChange={(value) => setMethod(value)}
              enabled={!loading}
            >
              <Picker.Item label="bKash" value="bkash" />
              <Picker.Item label="Nagad" value="nagad" />
              <Picker.Item label="Stripe" value="stripe" />
            </Picker>
          </View>

          <Text style={styles.label}>Phone Number</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your phone number"
            value={phoneNumber}
            onChangeText={setPhoneNumber}
            editable={!loading}
            keyboardType="phone-pad"
          />

          <TouchableOpacity
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={handlePayment}
            disabled={loading}
          >
            <Text style={styles.buttonText}>
              {loading ? 'Processing...' : 'Pay Now'}
            </Text>
          </TouchableOpacity>
        </View>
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
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    elevation: 2,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
  },
  infoBox: {
    backgroundColor: '#e3f2fd',
    borderRadius: 8,
    padding: 15,
    marginBottom: 20,
  },
  infoLabel: {
    fontSize: 14,
    color: '#666',
  },
  infoValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  form: {
    gap: 15,
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    overflow: 'hidden',
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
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

export default PaymentScreen;
