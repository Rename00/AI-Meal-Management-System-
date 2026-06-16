import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const axiosInstance = axios.create({
  baseURL: API_URL,
  timeout: 10000,
});

axiosInstance.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem('userToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = await AsyncStorage.getItem('refreshToken');
        const response = await axiosInstance.post('/auth/refresh-token', {
          refreshToken,
        });

        const { accessToken, refreshToken: newRefreshToken } = response.data.data.tokens;
        await AsyncStorage.setItem('userToken', accessToken);
        await AsyncStorage.setItem('refreshToken', newRefreshToken);

        originalRequest.headers.Authorization = `Bearer ${accessToken}`;
        return axiosInstance(originalRequest);
      } catch (error) {
        await AsyncStorage.removeItem('userToken');
        await AsyncStorage.removeItem('refreshToken');
        // Redirect to login
        return Promise.reject(error);
      }
    }

    return Promise.reject(error);
  }
);

export const authAPI = {
  register: (data) => axiosInstance.post('/auth/register', data),
  login: (email, password) => axiosInstance.post('/auth/login', { email, password }),
  sendOTP: (email) => axiosInstance.post('/auth/send-otp', { email }),
  verifyOTP: (email, otp) => axiosInstance.post('/auth/verify-otp', { email, otp }),
  logout: () => axiosInstance.post('/auth/logout'),
};

export const messAPI = {
  getUserMesses: () => axiosInstance.get('/mess/my-messes'),
  createMess: (data) => axiosInstance.post('/mess', data),
  joinMess: (inviteCode) => axiosInstance.post('/mess/join', { inviteCode }),
  getMessDetails: (messId) => axiosInstance.get(`/mess/${messId}`),
  getMembers: (messId) => axiosInstance.get(`/mess/${messId}/members`),
};

export const mealAPI = {
  submitMeal: (messId, data) => axiosInstance.post(`/meal/${messId}/submit`, data),
  getMealHistory: (messId, startDate, endDate) =>
    axiosInstance.get(`/meal/${messId}/history`, { params: { startDate, endDate } }),
  turnOffMeal: (messId, data) => axiosInstance.post(`/meal/${messId}/turn-off`, data),
};

export const billAPI = {
  getCurrentBill: (messId) => axiosInstance.get(`/bill/${messId}/current`),
  getBillHistory: (messId) => axiosInstance.get(`/bill/${messId}/history`),
};

export const paymentAPI = {
  initiatePayment: (messId, data) => axiosInstance.post(`/payment/${messId}/initiate`, data),
  getPaymentHistory: (messId) => axiosInstance.get(`/payment/${messId}/history`),
  getPaymentStatus: (transactionId) => axiosInstance.get(`/payment/status/${transactionId}`),
};

export default axiosInstance;
