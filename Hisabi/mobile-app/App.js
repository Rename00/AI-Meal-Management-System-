import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Provider } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';

import store from './store';
import LoginScreen from './app/screens/auth/LoginScreen';
import RegisterScreen from './app/screens/auth/RegisterScreen';
import OTPVerifyScreen from './app/screens/auth/OTPVerifyScreen';
import DashboardScreen from './app/screens/home/DashboardScreen';
import MealSubmitScreen from './app/screens/meal/MealSubmitScreen';
import MealHistoryScreen from './app/screens/meal/MealHistoryScreen';
import BillScreen from './app/screens/bill/BillScreen';
import PaymentScreen from './app/screens/payment/PaymentScreen';
import NotificationsScreen from './app/screens/notifications/NotificationsScreen';
import ProfileScreen from './app/screens/profile/ProfileScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const AuthStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        cardStyle: { backgroundColor: '#fff' },
      }}
    >
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
      <Stack.Screen name="OTPVerify" component={OTPVerifyScreen} />
    </Stack.Navigator>
  );
};

const HomeStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerTintColor: '#fff',
        headerStyle: { backgroundColor: '#007AFF' },
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Stack.Screen
        name="DashboardHome"
        component={DashboardScreen}
        options={{ title: 'Hisabi' }}
      />
      <Stack.Screen
        name="MealSubmit"
        component={MealSubmitScreen}
        options={{ title: 'Submit Meal' }}
      />
    </Stack.Navigator>
  );
};

const MealStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerTintColor: '#fff',
        headerStyle: { backgroundColor: '#007AFF' },
      }}
    >
      <Stack.Screen
        name="MealHistoryHome"
        component={MealHistoryScreen}
        options={{ title: 'Meal History' }}
      />
    </Stack.Navigator>
  );
};

const BillStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerTintColor: '#fff',
        headerStyle: { backgroundColor: '#007AFF' },
      }}
    >
      <Stack.Screen
        name="BillHome"
        component={BillScreen}
        options={{ title: 'Your Bill' }}
      />
      <Stack.Screen
        name="Payment"
        component={PaymentScreen}
        options={{ title: 'Make Payment' }}
      />
    </Stack.Navigator>
  );
};

const AppStack = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: '#999',
        tabBarStyle: {
          backgroundColor: '#fff',
          borderTopColor: '#e0e0e0',
          height: 60,
          paddingBottom: 8,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeStack}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ color, size }) => (
            <Icon name="home" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Meals"
        component={MealStack}
        options={{
          tabBarLabel: 'Meals',
          tabBarIcon: ({ color, size }) => (
            <Icon name="utensils" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Bill"
        component={BillStack}
        options={{
          tabBarLabel: 'Bill',
          tabBarIcon: ({ color, size }) => (
            <Icon name="file-invoice-dollar" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Notifications"
        component={NotificationsScreen}
        options={{
          tabBarLabel: 'Alerts',
          tabBarIcon: ({ color, size }) => (
            <Icon name="bell" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: ({ color, size }) => (
            <Icon name="user" color={color} size={size} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

const RootNavigator = ({ userToken }) => {
  return (
    <NavigationContainer>
      {userToken ? <AppStack /> : <AuthStack />}
    </NavigationContainer>
  );
};

export default function App() {
  const [state, dispatch] = React.useReducer(authReducer, initialLoginState);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    const bootstrapAsync = async () => {
      try {
        let userToken;
        userToken = await AsyncStorage.getItem('userToken');
        dispatch({ type: 'RESTORE_TOKEN', token: userToken });
      } catch (e) {
        console.error(e);
      }
      setIsLoading(false);
    };

    bootstrapAsync();
  }, []);

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <Provider store={store}>
      <RootNavigator userToken={state.userToken} />
    </Provider>
  );
}

const initialLoginState = {
  isSignout: false,
  userToken: null,
};

const authReducer = (prevState, action) => {
  switch (action.type) {
    case 'RESTORE_TOKEN':
      return {
        ...prevState,
        userToken: action.token,
        isLoading: false,
      };
    case 'SIGN_IN':
      return {
        ...prevState,
        isSignout: false,
        userToken: action.token,
      };
    case 'SIGN_OUT':
      return {
        ...prevState,
        isSignout: true,
        userToken: null,
      };
  }
};
