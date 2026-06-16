import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const axiosInstance = axios.create({
  baseURL: API_URL,
  timeout: 10000,
});

// Add token to requests
axiosInstance.interceptors.request.use((config) => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('adminToken') : null;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle response errors
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Redirect to login
      if (typeof window !== 'undefined') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export const adminAPI = {
  // Dashboard
  getDashboardStats: () => axiosInstance.get('/admin/dashboard/stats'),
  getRevenueAnalytics: (months) => axiosInstance.get('/admin/dashboard/revenue', { params: { months } }),
  getUserAnalytics: () => axiosInstance.get('/admin/dashboard/users-analytics'),

  // Users
  getAllUsers: (params) => axiosInstance.get('/admin/users', { params }),
  deactivateUser: (userId) => axiosInstance.patch(`/admin/users/${userId}/deactivate`),

  // Messes
  getAllMesses: (params) => axiosInstance.get('/admin/messes', { params }),
  suspendMess: (messId, reason) => axiosInstance.patch(`/admin/messes/${messId}/suspend`, { reason }),

  // Approvals
  getPendingApprovals: () => axiosInstance.get('/admin/approvals/pending'),

  // Support
  getSupportTickets: (params) => axiosInstance.get('/admin/support/tickets', { params }),
};

export default axiosInstance;
